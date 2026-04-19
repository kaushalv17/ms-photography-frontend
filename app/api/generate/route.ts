import { NextResponse } from 'next/server';
import { GoogleAuth } from 'google-auth-library';
import { Storage } from '@google-cloud/storage';
import path from 'path';

export const maxDuration = 300;

let _authClient: any = null;
let _tokenValue: string | null = null;
let _tokenExpiry: number = 0;

async function getToken(): Promise<string> {
  const now = Date.now();
  if (!_authClient || !_tokenValue || now >= _tokenExpiry - 5 * 60 * 1000) {
    let authConfig: any;
    if (process.env.VERTEX_KEY_JSON) {
      authConfig = {
        credentials: JSON.parse(process.env.VERTEX_KEY_JSON),
        scopes: ['https://www.googleapis.com/auth/cloud-platform'],
      };
    } else {
      authConfig = {
        keyFile: path.join(process.cwd(), 'vertex-key.json'),
        scopes: ['https://www.googleapis.com/auth/cloud-platform'],
      };
    }
    const auth = new GoogleAuth(authConfig);
    _authClient = await auth.getClient();
    const tokenResponse = await _authClient.getAccessToken();
    _tokenValue = tokenResponse.token!;
    _tokenExpiry = now + 55 * 60 * 1000;
    console.log('[Auth] Token refreshed. Valid for ~55 minutes.');
  }
  return _tokenValue!;
}

let _storage: Storage | null = null;

function getStorage(): Storage {
  if (!_storage) {
    let storageConfig: any;
    if (process.env.VERTEX_KEY_JSON) {
      storageConfig = {
        credentials: JSON.parse(process.env.VERTEX_KEY_JSON),
        projectId: process.env.VERTEX_PROJECT_ID || 'vertex-image-492807',
      };
    } else {
      storageConfig = {
        keyFilename: path.join(process.cwd(), 'vertex-key.json'),
        projectId: process.env.VERTEX_PROJECT_ID || 'vertex-image-492807',
      };
    }
    _storage = new Storage(storageConfig);
  }
  return _storage;
}

async function saveToGCSAndGetSignedUrl(base64Data: string, mimeType: string): Promise<string> {
  const bucketName = (process.env.GCS_BUCKET_NAME || 'ms-photography-studio-492807').replace('gs://', '').trim();
  const storage = getStorage();
  const bucket = storage.bucket(bucketName);
  const filename = `generated/${Date.now()}-output.jpg`;
  const file = bucket.file(filename);

  const buffer = Buffer.from(base64Data, 'base64');
  await file.save(buffer, { contentType: mimeType || 'image/png', resumable: false });

  const [signedUrl] = await file.getSignedUrl({
    version: 'v4',
    action: 'read',
    expires: Date.now() + 24 * 60 * 60 * 1000,
  });

  console.log(`[GCS] Saved: ${filename}`);
  return signedUrl;
}

const project = process.env.VERTEX_PROJECT_ID || 'vertex-image-492807';

async function callVertex(parts: any[], aspectRatio: string, imageSize: string, targetRegion: string): Promise<any> {
  const token = await getToken();

  const isGlobal = targetRegion === 'global';
  const hostname = isGlobal ? 'aiplatform.googleapis.com' : `${targetRegion}-aiplatform.googleapis.com`;
  const location = isGlobal ? 'global' : targetRegion;
  const url = `https://${hostname}/v1beta1/projects/${project}/locations/${location}/publishers/google/models/gemini-2.0-flash-exp:generateContent`;

  console.log(`[Vertex] Calling: ${targetRegion}`);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        maxOutputTokens: 4096,
        temperature: 0.1,
        topP: 1,
        topK: 32,
        responseModalities: ['IMAGE'],
        imageConfig: {
          aspectRatio: aspectRatio || '1:1',
          imageSize: imageSize || '4K',
        },
      },
    }),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error(`[Vertex Error] Status: ${res.status} | Region: ${targetRegion} | ${errorText.substring(0, 200)}`);
    const err: any = new Error(errorText);
    err.status = res.status;
    err.region = targetRegion;
    throw err;
  }

  return await res.json();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { garments, bgImage, aspectRatio, poseStyle, imageSize, lightingStyle, modelMood } = body;

    const payloadSize = JSON.stringify(body).length;
    console.log(`[Studio] Request | Size: ${(payloadSize / 1024 / 1024).toFixed(2)}MB | Models: ${garments?.length}`);

    if (!garments || garments.length === 0) {
      return NextResponse.json({ error: 'At least one garment/model is required' }, { status: 400 });
    }

    const parts: any[] = [];

    const extractBase64 = (dataUrl: string) => {
      const arr = dataUrl.split(',');
      const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/png';
      return { mime, b64: arr[1] };
    };

    const processAsset = (asset: any, description: string) => {
      if (typeof asset === 'string' && asset.startsWith('gs://')) {
        parts.push({ text: description });
        parts.push({ file_data: { file_uri: asset, mime_type: 'image/jpeg' } });
      } else if (typeof asset === 'object' && asset.uri && asset.uri.startsWith('gs://')) {
        parts.push({ text: description });
        parts.push({ file_data: { file_uri: asset.uri, mime_type: asset.mimeType || 'image/jpeg' } });
      } else if (typeof asset === 'string' && asset.startsWith('data:')) {
        const data = extractBase64(asset);
        parts.push({ text: description });
        parts.push({ inline_data: { data: data.b64, mime_type: data.mime } });
      }
    };

    let modelDescriptions = '';
    garments.forEach((g: any, index: number) => {
      let genderDesc = '';
      if (g.gender === 'Man') genderDesc = 'a handsome and smart man with a happy natural smile';
      else if (g.gender === 'Woman') genderDesc = 'a beautiful and elegant woman with a gorgeous natural smile';
      else if (g.gender === 'Girl') genderDesc = 'a jolly and happy girl with a cute smile';
      else if (g.gender === 'Boy') genderDesc = 'a smart and happy boy with a vibrant cheerful energy';

      processAsset(g.dressImage, `Reference image for Garment ${index + 1} to be worn by Model ${index + 1}:`);
      if (g.faceImage) processAsset(g.faceImage, `Reference face image for Model ${index + 1}:`);

      modelDescriptions += `\n- Model ${index + 1}: Described as ${genderDesc}, wearing EXACTLY the garment shown in Garment ${index + 1} image. Maintain all fabric textures and patterns.`;
    });

    if (bgImage) processAsset(bgImage, 'Reference image for the photoshoot background/environment:');

    const typeOfShot = garments.length > 1
      ? `a group photoshoot with ${garments.length} models standing together`
      : 'a solo photoshoot';

    const finalPrompt = `Create a professional high-end studio photography master, 4K resolution. This is ${typeOfShot} in the provided background.
    
    ${modelDescriptions}

    ARTISTIC DIRECTION & POSE:
    - User Preference: ${poseStyle}.
    - Pose Dynamics: THE MODEL(S) MUST LOOK ALIVE. Avoid any "statue-like" or "stiff" poses. Capture a sense of candid movement, a subtle turn, or a confident editorial stride. 
    - Body Language: Ensure natural, relaxed, and high-fashion body language. No static or robotic positioning.

    CRITICAL REQUIREMENTS:
    1. Every model must wear their assigned garment with absolute fabric integrity.
    2. Maintain pixel-perfect detail of patterns, textures, and fibers of each outfit.
    3. Multi-View Layouts (if requested): If the "Dhamaka" or "Collage" style is mentioned in User Preference, ensure sharp, distinct split-screen divisions without blurring between views.
    4. The lighting should be uniform and studio-perfect, specifically: ${lightingStyle}.
    5. Overall Mood: ${modelMood}.
    
    Output a single masterpiece image that looks like it belongs on the cover of a high-end fashion magazine.`;

    parts.push({ text: finalPrompt });
    console.log('[Studio] Firing parallel: global + us-central1');

    let data: any = null;
    let winningRegion = '';

    try {
      const result = await Promise.any([
        callVertex(parts, aspectRatio, imageSize, 'global').then(d => ({ d, region: 'global' })),
        callVertex(parts, aspectRatio, imageSize, 'us-central1').then(d => ({ d, region: 'us-central1' })),
      ]);
      data = result.d;
      winningRegion = result.region;
      console.log(`[Studio] SUCCESS — region: ${winningRegion}`);
    } catch (aggErr: any) {
      console.warn('[Studio] Both parallel attempts failed. Starting sequential retry...');

      const regions = ['global', 'us-central1'];
      let lastError: any = null;

      for (let cycle = 1; cycle <= 3; cycle++) {
        for (const region of regions) {
          try {
            console.log(`[Studio] Retry | Cycle ${cycle} | Region: ${region}`);
            data = await callVertex(parts, aspectRatio, imageSize, region);
            winningRegion = region;
            console.log(`[Studio] Retry SUCCESS — region: ${region} cycle: ${cycle}`);
            break;
          } catch (e: any) {
            lastError = e;
            const status = e.status || 0;
            if (status === 401 || status === 400) throw e; // fatal, don't retry
            const backoff = 2000 * cycle + Math.random() * 1000;
            console.log(`[Studio] Backoff ${Math.round(backoff)}ms...`);
            await new Promise(r => setTimeout(r, backoff));
          }
        }
        if (data) break;
      }

      if (!data) throw lastError || new Error('All retry attempts exhausted.');
    }
    console.log(`[Vertex Debug] Response:`, JSON.stringify(data, (key, value) => {
      if (typeof value === 'string' && value.length > 100) return value.substring(0, 50) + '...[TRUNCATED]';
      return value;
    }, 2));

    if (data.candidates?.[0]?.finishReason && data.candidates[0].finishReason !== 'STOP') {
      console.warn(`[Vertex] Finish Reason: ${data.candidates[0].finishReason}`);
    }

    let rawBase64: string | null = null;
    let rawMime = 'image/png';
    const responseParts = data.candidates?.[0]?.content?.parts || [];

    for (const part of responseParts) {
      const inlineData = part.inlineData || part.inline_data;
      if (inlineData) {
        rawMime = inlineData.mimeType || inlineData.mime_type || 'image/png';
        rawBase64 = inlineData.data;
        if (rawBase64) break;
      }
      if (part.text) console.log(`[Vertex Model]: ${part.text}`);
    }

    if (!rawBase64) {
      const finishReason = data.candidates?.[0]?.finishReason;
      const errorMsg = finishReason === 'SAFETY'
        ? 'The studio assets or prompt triggered a safety filter. Please try a different pose or check image sensitivity.'
        : `No image was generated by the model. Reason: ${finishReason || 'Unknown Structure'}`;
      throw new Error(errorMsg);
    }
    const signedUrl = await saveToGCSAndGetSignedUrl(rawBase64, rawMime);
    return NextResponse.json({ generatedImage: signedUrl });

  } catch (error: any) {
    console.error('[Studio] Generation error:', error);
    const isQuota = error.message?.includes('429') || error.message?.includes('Quota');

    return NextResponse.json(
      {
        error: error.message || 'An error occurred during generation.',
        errorType: isQuota ? 'QUOTA_EXHAUSTED' : 'GENERIC_ERROR',
        details: typeof error === 'object' ? JSON.stringify(error) : String(error),
      },
      {
        status: isQuota ? 429 : 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
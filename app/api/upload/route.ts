import { NextResponse } from 'next/server';
import { Storage } from '@google-cloud/storage';
import path from 'path';

export async function POST(req: Request) {
  try {
    const { filename, contentType } = await req.json();

    if (!filename || !contentType) {
      return NextResponse.json({ error: 'Filename and content type are required' }, { status: 400 });
    }

    let bucketName = process.env.GCS_BUCKET_NAME || 'ms-photography-studio-492807';
    // Sanitize: Remove gs:// prefix and any trailing whitespace/newlines
    bucketName = bucketName.replace('gs://', '').trim();
    
    console.log(`[Upload API] Initializing bucket: ${bucketName}`);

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

    const storage = new Storage(storageConfig);

    const bucket = storage.bucket(bucketName);
    const file = bucket.file(`uploads/${Date.now()}-${filename}`);

    // Create a signed URL for a direct PUT upload
    const [url] = await file.getSignedUrl({
      version: 'v4',
      action: 'write',
      expires: Date.now() + 15 * 60 * 1000, // 15 minutes
      contentType,
    });

    const gcsUri = `gs://${bucketName}/${file.name}`;

    return NextResponse.json({ uploadUrl: url, gcsUri });
  } catch (error: any) {
    console.error('[Upload API] Error generating signed URL:', error);
    return NextResponse.json({ 
      error: 'Failed to generate upload URL', 
      details: error.message 
    }, { status: 500 });
  }
}

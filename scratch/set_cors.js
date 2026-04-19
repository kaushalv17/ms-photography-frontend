const { Storage } = require('@google-cloud/storage');
const path = require('path');

async function setCors() {
  const bucketName = 'ms-photography-studio-492807';
  
  try {
    const storage = new Storage({
      keyFilename: path.join(process.cwd(), 'vertex-key.json'),
      projectId: 'vertex-image-492807',
    });

    console.log(`[CORS Update] Setting CORS for bucket: ${bucketName}`);

    const corsConfiguration = [
      {
        origin: ['http://localhost:3000', 'https://ms-photography.vercel.app'],
        method: ['GET', 'PUT', 'POST', 'DELETE', 'HEAD', 'OPTIONS'],
        responseHeader: ['Content-Type', 'Access-Control-Allow-Origin', 'x-goog-resumable'],
        maxAgeSeconds: 3600
      }
    ];

    await storage.bucket(bucketName).setCorsConfiguration(corsConfiguration);
    console.log('[CORS Update] SUCCESS: Bucket CORS configuration updated.');
    
    // Verify
    const [metadata] = await storage.bucket(bucketName).getMetadata();
    console.log('[CORS Update] Current CORS:', JSON.stringify(metadata.cors, null, 2));

  } catch (error) {
    console.error('[CORS Update] FAILED:', error);
    process.exit(1);
  }
}

setCors();

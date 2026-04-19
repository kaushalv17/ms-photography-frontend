const { Storage } = require('@google-cloud/storage');
const path = require('path');

async function checkStorage() {
  try {
    const storage = new Storage({
      keyFilename: path.join(process.cwd(), 'vertex-key.json'),
      projectId: 'vertex-image-492807',
    });

    const [buckets] = await storage.getBuckets();
    console.log('Buckets:');
    buckets.forEach(bucket => {
      console.log(bucket.name);
    });
  } catch (error) {
    console.error('Error listing buckets:', error);
  }
}

checkStorage();

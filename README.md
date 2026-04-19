# MS Photography Studio Elite 📸

A premium, professional-grade AI photography studio powered by Google Vertex AI and Gemini 3.1 Flash Image Preview. This portal allows for high-fidelity garment try-ons, multi-model generation, and atmospheric creative control.

## 🚀 Key Features
- **Studio Elite UI**: Premium glassmorphic interface with atmospheric background animations.
- **Advanced Control Center**: Granular control over Lighting Styles and Model Moods.
- **Multi-Slot Generation**: Handle multiple garments and models in a single session.
- **Session Persistence**: Automatic local storage of studio settings and "Recent Shoots" history.
- **High-Fidelity Assets**: Optimized handling for large garment assets (7-8MB).

## 🛠 Working Mechanism & Flow

### 1. Asset Ingestion & Optimization
Users upload garment images (PNG/JPG). The portal handles assets up to 8MB by performing client-side validation and secure binary transfer.

### 2. Direct-to-Cloud Upload (GCS)
- The frontend requests a **Signed URL** from the `/api/upload` endpoint.
- Assets are uploaded directly to a **Google Cloud Storage (GCS)** bucket to minimize server load and ensure reliable processing of high-resolution images.

### 3. Intelligence Layer (Vertex AI)
- The core generation uses the `gemini-3.1-flash-image-preview` model via Google Cloud's **Vertex AI**.
- **Multi-Region Failover**: The backend implements a robust retry strategy across multiple GCP regions (e.g., `us-central1`, `us-east4`) to handle 429 (Quota Exhausted) or 503 (Service Unavailable) errors dynamically.

### 4. Creative Prompt Engineering
The system constructs sophisticated prompts by merging:
- Garment descriptions and GCS links.
- **Lighting Presets**: Cinematic, Golden Hour, Studio Soft, etc.
- **Atmospheric Controls**: Confidence, Stoic, Elegant, etc.
- **Aspect Ratio & Resolution**: High-fidelity control for professional outputs.

### 5. Post-Generation & Session Management
- Generated masterpieces are displayed in a premium viewing modal.
- References to these shoots are stored in the browser's `localStorage`, maintaining a **"Recent Shoots"** gallery across sessions.

## 📦 Deployment & Configuration

### Environment Variables
The following environment variables are required for production:
- `VERTEX_PROJECT_ID`: Your GCP Project ID.
- `GCS_BUCKET_NAME`: Target storage bucket for garment assets.
- `VERTEX_REGION`: Default region for generation.

### Authenticated Access
The system uses a `vertex-key.json` (Service Account Key) to authenticate with GCP services in the backend.

### Development
```bash
npm install
npm run dev
```

---
*Developed for MS Photography - The Future of AI Fashion Photography.*

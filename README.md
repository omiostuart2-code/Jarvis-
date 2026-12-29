# J.A.R.V.I.S. Web Edition

A static GitHub Pages version of the original J.A.R.V.I.S. starter interface.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `app.js`, and this README to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your main branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish and open the URL it provides.

## Current capabilities
- Responsive futuristic interface
- Browser text-to-speech, when supported
- Optional speech recognition, when supported
- Notes saved in the current browser using localStorage

## Important limitations
This is a front-end demo. It does not include the original Python/FastAPI backend, real AI model connection, cross-device synced memory, or permissioned Windows application launching. GitHub Pages cannot run the Python backend. A real AI assistant requires a separately hosted backend; keep any private API keys on that backend, never in `app.js` or other public files.

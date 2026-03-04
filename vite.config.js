import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT for GitHub Pages:
// - If your repo is https://github.com/<user>/<REPO_NAME>
//   set base to '/<REPO_NAME>/'
export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPO_NAME/',
})

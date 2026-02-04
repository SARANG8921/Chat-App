import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",   // ✅ THIS IS VERY IMPORTANT
  ],
  
  theme:{
    extends:{
      colors:{
        primary:'#00adb5'

      }
    },

  },
  plugins: [react(),tailwindcss(),],
})

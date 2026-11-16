import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// Relative asset paths; index.html's <base href="/"> resolves them from the site root on any route.
export default defineConfig({base:'./',plugins:[react(),tailwindcss()]});

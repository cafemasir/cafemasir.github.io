import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', ['VITE_', 'PAGES_']);
  if (mode === 'pages') {
    if (!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(env.VITE_SUPABASE_URL ?? '') ||
        !/^sb_publishable_[a-zA-Z0-9_-]+$/.test(env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '')) {
      throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY for the Pages build.');
    }
  }

  const path = mode === 'pages' ? env.PAGES_BASE_PATH?.replace(/^\/+|\/+$/g, '') : undefined;
  return {
    base: path ? `/${path}/` : '/',
    plugins: [react()],
    server: {
      host: '0.0.0.0',
      port: 5173,
    },
  };
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // calls to /v1/... are forwarded to the NestJS API (used in the next lab when we fetch data)
    proxy: { '/v1': 'http://localhost:5000' },
  },
});

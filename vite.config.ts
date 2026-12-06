import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/TorqueDeck/',
  plugins: [react()],
});

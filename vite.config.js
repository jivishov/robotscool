import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  optimizeDeps: { exclude: ['@mujoco/mujoco'] },
  build: {
    target: 'es2022',
    rollupOptions: { input: ['index.html', 'reef-notebook.html'] },
  },
});

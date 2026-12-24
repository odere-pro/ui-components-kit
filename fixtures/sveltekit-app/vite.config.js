import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const production = process.env.NODE_ENV !== 'development';
const site = production ? 'dist' : 'dist/dev';

const adapter = {
  name: 'fixture',
  adapt(builder) {
    builder.rimraf(site);
    builder.writeClient(site);
    builder.writePrerendered(site);
    if (!production) return;
    builder.writeServer('dist/server');
    builder.generateServerInstance('dist/server.js', { serverDirectory: 'dist/server' });
  },
};

export default defineConfig({
  plugins: [
    sveltekit({
      adapter,
      prerender: { crawl: false },
      compilerOptions: { experimental: { async: true } },
      dynamicCompileOptions: ({ filename }) => ({
        experimental: { async: filename.includes('/routes/texts/') },
      }),
    }),
  ],
});

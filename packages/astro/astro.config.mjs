import { defineConfig } from 'astro/config';
import { storyCode } from '@odere-pro/ui-components-kit-test-kit/code/plugin.ts';

export default defineConfig({ vite: { plugins: [storyCode({ library: 'astro' })] } });

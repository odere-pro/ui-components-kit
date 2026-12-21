/// <reference types="astro/client" />

declare module '*.astro' {
  const Component: (props: Record<string, unknown>) => unknown;
  export default Component;
}

interface ImportMetaEnv {
  readonly VITE_STORY_MODE?: string;
}

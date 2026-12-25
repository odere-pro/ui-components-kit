export type StoryRequest = {
  component: string;
  args?: unknown;
  slots?: unknown;
  node?: unknown;
  story?: { id: string };
};

export type Scripts = Readonly<Record<string, string>>;

export type LiveModule = { renderStory: (request: StoryRequest) => Promise<string> };

const EXTRA = /<style\b[\s\S]*?<\/style>|<script\b[\s\S]*?<\/script>|<link\b[^>]*>/gi;
const SOURCE = /<script\b[^>]*\ssrc="([^"]+)"/i;

export const savedPathOf = (id: string): string => `astro-stories/${id}.html`;

export const SCRIPTS = 'astro-live/scripts.json';

export const markupOf = (html: string): string => html.replace(EXTRA, '').trim();

export const extrasOf = (html: string): string[] => html.match(EXTRA) ?? [];

export const scriptsOf = (html: string): string[] =>
  extrasOf(html).filter((tag) => tag.startsWith('<script') && !tag.includes('application/json'));

export const sourceOf = (tag: string): string | undefined => SOURCE.exec(tag)?.[1];

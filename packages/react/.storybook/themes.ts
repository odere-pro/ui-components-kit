export const themes = ['default', 'classic'] as const;

export type Theme = (typeof themes)[number];

export const isTheme = (value: unknown): value is Theme =>
  typeof value === 'string' && (themes as readonly string[]).includes(value);

export const CLASSIC_STYLE_ID = 'ui-theme-classic';

export function applyTheme(doc: Document, theme: Theme, classicCss: string): void {
  const current = doc.getElementById(CLASSIC_STYLE_ID);
  if (theme !== 'classic') {
    current?.remove();
    return;
  }
  if (current) return;
  const style = doc.createElement('style');
  style.id = CLASSIC_STYLE_ID;
  style.textContent = classicCss;
  doc.head.append(style);
}

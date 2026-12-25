import * as icons from '@odere-pro/ui-components-kit-icons';

type IconSize = 16 | 20;

const drawings: Record<string, unknown> = icons;

export const iconNamed = (name: string, size: IconSize): string | undefined => {
  const key = name.replace(/_(\w)/g, (_, letter: string) => letter.toUpperCase());
  const icon = drawings[`${key}${size}`];
  return typeof icon === 'string' ? icon : undefined;
};

export const missingIcons = (
  items: readonly { icon?: string | undefined }[],
  size: IconSize,
): string[] =>
  items.flatMap(({ icon }, index) =>
    icon !== undefined && icon.trim() !== '' && iconNamed(icon, size) === undefined
      ? [`items[${index}].icon: "${icon}" is not an icon of the library`]
      : [],
  );

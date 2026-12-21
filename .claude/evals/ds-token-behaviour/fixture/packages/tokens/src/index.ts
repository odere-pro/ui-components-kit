export const primitive = {
  red: { 500: '#ef4444', 600: '#dc2626' },
};

export const semantic = {
  color: { accent: '{red.600}' },
};

export const component = {
  button: { bg: '{color.accent}' },
};

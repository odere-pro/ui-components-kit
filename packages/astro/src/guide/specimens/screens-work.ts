export const workParts = (prefix: 'screen' | 'phone', mode: 'dark' | 'light', guide: string) => {
  const id = (name: string) => `${prefix}-${name}-${mode}`;
  const change = `[data-specimen="${id('change-preview')}"]`;
  const chat = `${guide} > div:nth-child(1)`;
  const answer = `${chat} > div:nth-child(1) > div:nth-child(2)`;
  const card = `${guide} > div:nth-child(2)`;
  return [
    { id: id('chat'), drawnBy: 'page' as const, part: 'Chat', guide: chat },
    {
      id: id('chat-bubble'),
      drawnBy: 'component' as const,
      part: 'ChatBubble',
      guide: `${chat} > div:nth-child(1) > div:nth-child(1)`,
      story: `[data-specimen="${id('chat-bubble')}"] > [data-part="bubble"]`,
    },
    {
      id: id('provenance'),
      drawnBy: 'component' as const,
      part: 'ProvenanceBadge',
      guide: `${answer} > span`,
    },
    { id: id('reply'), drawnBy: 'token' as const, part: 'Body type', guide: `${answer} > p` },
    {
      id: id('working-text'),
      drawnBy: 'component' as const,
      part: 'Composer',
      guide: `${chat} > div:nth-child(2) > p`,
      story: `[data-specimen="${id('composer')}"] > [data-part="working-text"]`,
    },
    {
      id: id('composer'),
      drawnBy: 'component' as const,
      part: 'Composer',
      guide: `${chat} > div:nth-child(2) > div`,
      story: `[data-specimen="${id('composer')}"] > [data-part="box"]`,
    },
    { id: id('change-preview'), drawnBy: 'component' as const, part: 'ChangePreview', guide: card },
    {
      id: id('change-state'),
      drawnBy: 'component' as const,
      part: 'AgentLine',
      guide: `${card} > div:nth-child(1)`,
      story: `${change} > .ui-agent-line`,
    },
    {
      id: id('change-title'),
      drawnBy: 'component' as const,
      part: 'ChangePreview',
      guide: `${card} > p`,
      story: `${change} h3`,
    },
    {
      id: id('change-lines'),
      drawnBy: 'component' as const,
      part: 'ChangePreview',
      guide: `${card} > div:nth-child(3)`,
      story: `${change} > ol`,
    },
    {
      id: id('change-accept'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${card} > div:nth-child(4) > span:nth-child(1)`,
      story: `${change} button:nth-of-type(1)`,
    },
    {
      id: id('change-reject'),
      drawnBy: 'component' as const,
      part: 'Button',
      guide: `${card} > div:nth-child(4) > span:nth-child(2)`,
      story: `${change} button:nth-of-type(2)`,
    },
  ];
};

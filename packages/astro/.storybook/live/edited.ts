type Story = { id: string; args: object; initialArgs: object };

let current: string | undefined;

export const markEdited = ({ id, args, initialArgs }: Story): void => {
  current = JSON.stringify(args) === JSON.stringify(initialArgs) ? undefined : id;
};

export const isEdited = (id: string): boolean => current === id;

export const entries = () => ['one', 'two'].map((page) => ({ page }));

export const load = ({ params }: { params: { page: string } }) => ({
  title: `Page ${params.page}`,
});

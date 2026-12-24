import { guides, type GuidePage } from '#lib/guide.ts';

export const entries = () => Object.keys(guides).map((page) => ({ page }));

export const load = ({ params }: { params: { page: string } }) => guides[params.page as GuidePage];

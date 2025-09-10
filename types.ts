
export interface Promotion {
  id: number;
  title: string;
  imageUrl: string;
  tags: string[];
  endDate: string;
  status: 'ongoing' | 'ended';
  contentHtml: string;
}

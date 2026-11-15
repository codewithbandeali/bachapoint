export interface Category {
  id: string | number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string | number | null;
  count?: number;
  featured?: boolean;
}

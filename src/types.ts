export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  mainImage: string;
  beforeImage?: string;
  afterImage?: string;
  gallery?: string[];
}

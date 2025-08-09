export type PostMetadata = {
  title: string;
  description?: string;
  image?: string;
  createdAt: string | Date;
  updatedAt: string | Date;
  category?: string;
  new?: boolean;
};

export type Post = {
  slug: string;
  content: string;
  metadata: PostMetadata;
};



/** Shared schemas used by the content modules. Kept separate from private data. */
interface Skill {
  name: string;
  category: string;
}

interface WorkExperience {
  id: string;
  title: string;
  company: string;
  duration: string;
  description: string;
}

interface Education {
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

interface ContentBlock {
  type: 'text' | 'image' | 'code';
  content?: string;
  src?: string;
  caption?: string;
  align?: 'left' | 'right' | 'center';
  language?: string;
}

interface ProjectType {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  image: string;
  photo_credit?: string;
  tags: string[];
  technologies?: string[];
  externalLinks?: { url: string; label: string; description: string }[];
  date: string;
  blocks?: ContentBlock[];
}

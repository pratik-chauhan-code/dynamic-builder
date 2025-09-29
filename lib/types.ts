export interface Template {
  id: string;
  name: string;
  category: string;
  preview: string;
  sections: Section[];
}

export interface Section {
  id: string;
  type: string;
  category: string;
  name: string;
  content: any;
  order: number;
}

export interface GlobalSettings {
  header: {
    type: string;
    content: any;
  };
  footer: {
    type: string;
    content: any;
  };
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  animations: {
    type: string;
    duration: number;
    ease: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    favicon: string;
    ogImage: string;
  };
}

export interface PageData {
  id: string;
  name: string;
  sections: Section[];
  globalSettings: GlobalSettings;
  lastModified: string;
}

export interface EditableText {
  id: string;
  content: string;
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

export interface EditableButton {
  id: string;
  text: string;
  link: string;
  icon?: string;
}

export interface EditableImage {
  id: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}
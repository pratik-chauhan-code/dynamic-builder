import { GlobalSettings } from './types';

export const defaultGlobalSettings: GlobalSettings = {
  header: {
    type: 'simple',
    content: {
      logo: 'Your Logo',
      navigation: [
        { name: 'Home', link: '#home' },
        { name: 'About', link: '#about' },
        { name: 'Services', link: '#services' },
        { name: 'Contact', link: '#contact' }
      ]
    }
  },
  footer: {
    type: 'simple',
    content: {
      copyright: '© 2024 Your Company. All rights reserved.',
      links: [
        { name: 'Privacy', link: '/privacy' },
        { name: 'Terms', link: '/terms' }
      ]
    }
  },
  theme: {
    primary: '#3B82F6',
    secondary: '#10B981',
    accent: '#F59E0B',
    background: '#FFFFFF',
    text: '#1F2937'
  },
  animations: {
    type: 'fadeInUp',
    duration: 0.6,
    ease: 'easeOut'
  },
  seo: {
    title: 'Your Website',
    description: 'Your website description',
    keywords: ['website', 'business'],
    favicon: '',
    ogImage: ''
  }
};

export const headerVariations = [
  { id: 'simple', name: 'Simple Header', preview: 'Simple navigation with logo' },
  { id: 'centered', name: 'Centered Header', preview: 'Logo centered with navigation' },
  { id: 'sidebar', name: 'Sidebar Header', preview: 'Side navigation menu' },
  { id: 'minimal', name: 'Minimal Header', preview: 'Clean minimal design' },
  { id: 'split', name: 'Split Header', preview: 'Logo left, nav right' },
  { id: 'mega', name: 'Mega Menu', preview: 'Dropdown mega menu' },
  { id: 'transparent', name: 'Transparent', preview: 'Transparent overlay' },
  { id: 'sticky', name: 'Sticky Header', preview: 'Fixed on scroll' },
  { id: 'search', name: 'With Search', preview: 'Includes search bar' },
  { id: 'cta', name: 'With CTA', preview: 'Call-to-action button' }
];

export const footerVariations = [
  { id: 'simple', name: 'Simple Footer', preview: 'Basic copyright and links' },
  { id: 'columns', name: 'Multi-Column', preview: 'Multiple column layout' },
  { id: 'newsletter', name: 'Newsletter', preview: 'Email signup form' },
  { id: 'social', name: 'Social Links', preview: 'Social media icons' },
  { id: 'contact', name: 'Contact Info', preview: 'Address and contact' },
  { id: 'minimal', name: 'Minimal Footer', preview: 'Clean and simple' },
  { id: 'full', name: 'Full Footer', preview: 'Complete site map' },
  { id: 'centered', name: 'Centered Footer', preview: 'Center-aligned content' },
  { id: 'dark', name: 'Dark Footer', preview: 'Dark background theme' },
  { id: 'gradient', name: 'Gradient Footer', preview: 'Gradient background' }
];

export const themeVariations = [
  { id: 'default', name: 'Default', colors: { primary: '#3B82F6', secondary: '#10B981', accent: '#F59E0B' } },
  { id: 'dark', name: 'Dark Mode', colors: { primary: '#1F2937', secondary: '#374151', accent: '#F59E0B' } },
  { id: 'nature', name: 'Nature', colors: { primary: '#16A34A', secondary: '#84CC16', accent: '#EAB308' } },
  { id: 'ocean', name: 'Ocean', colors: { primary: '#0EA5E9', secondary: '#06B6D4', accent: '#8B5CF6' } },
  { id: 'sunset', name: 'Sunset', colors: { primary: '#F97316', secondary: '#EF4444', accent: '#EC4899' } },
  { id: 'minimal', name: 'Minimal', colors: { primary: '#6B7280', secondary: '#9CA3AF', accent: '#374151' } }
];

export const animationTypes = [
  { id: 'fadeInUp', name: 'Fade In Up', preview: 'Elements fade in from bottom' },
  { id: 'fadeInLeft', name: 'Fade In Left', preview: 'Elements slide in from left' },
  { id: 'fadeInRight', name: 'Fade In Right', preview: 'Elements slide in from right' },
  { id: 'scaleIn', name: 'Scale In', preview: 'Elements grow into view' },
  { id: 'slideUp', name: 'Slide Up', preview: 'Elements slide up' },
  { id: 'bounce', name: 'Bounce', preview: 'Elements bounce into view' },
  { id: 'rotate', name: 'Rotate', preview: 'Elements rotate in' },
  { id: 'flip', name: 'Flip', preview: 'Elements flip into view' },
  { id: 'zoom', name: 'Zoom', preview: 'Elements zoom in' },
  { id: 'none', name: 'No Animation', preview: 'No entrance animation' }
];
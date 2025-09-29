import { Template } from './types';

export const templates: Template[] = [
  {
    id: 'business',
    name: 'Business',
    category: 'Professional',
    preview: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: [
      {
        id: 'hero-1',
        type: 'hero',
        category: 'hero',
        name: 'Business Hero',
        content: {
          title: 'Transform Your Business Today',
          subtitle: 'Professional solutions for modern companies',
          buttonText: 'Get Started',
          buttonLink: '#contact',
          backgroundImage: 'https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=1920'
        },
        order: 0
      },
      {
        id: 'services-1',
        type: 'services',
        category: 'services',
        name: 'Service Grid',
        content: {
          title: 'Our Services',
          services: [
            { title: 'Consulting', description: 'Expert business advice', icon: 'briefcase' },
            { title: 'Development', description: 'Custom software solutions', icon: 'code' },
            { title: 'Marketing', description: 'Digital marketing strategies', icon: 'megaphone' }
          ]
        },
        order: 1
      }
    ]
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    category: 'Retail',
    preview: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: [
      {
        id: 'hero-2',
        type: 'hero',
        category: 'hero',
        name: 'Shop Hero',
        content: {
          title: 'Discover Amazing Products',
          subtitle: 'Quality items at unbeatable prices',
          buttonText: 'Shop Now',
          buttonLink: '#products',
          backgroundImage: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1920'
        },
        order: 0
      }
    ]
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    category: 'Creative',
    preview: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: [
      {
        id: 'hero-3',
        type: 'hero',
        category: 'hero',
        name: 'Creative Hero',
        content: {
          title: 'Creative Professional',
          subtitle: 'Bringing ideas to life through design',
          buttonText: 'View Work',
          buttonLink: '#portfolio',
          backgroundImage: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1920'
        },
        order: 0
      }
    ]
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    category: 'Food & Beverage',
    preview: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
    sections: [
      {
        id: 'hero-4',
        type: 'hero',
        category: 'hero',
        name: 'Restaurant Hero',
        content: {
          title: 'Exceptional Dining Experience',
          subtitle: 'Fresh ingredients, authentic flavors',
          buttonText: 'Reserve Table',
          buttonLink: '#reservation',
          backgroundImage: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1920'
        },
        order: 0
      }
    ]
  }
];
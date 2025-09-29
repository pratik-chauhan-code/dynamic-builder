import { Section } from './types';

export const sectionLibrary: Record<string, Section[]> = {
  hero: [
    {
      id: 'hero-fullscreen-bg',
      type: 'hero',
      category: 'hero',
      name: 'Fullscreen Background',
      content: {
        title: 'Transform Your Business Today',
        subtitle: 'We help companies achieve extraordinary results through innovative solutions and strategic partnerships. Join thousands of satisfied clients who have revolutionized their operations.',
        buttonText: 'Get Started',
        buttonLink: '#contact',
        backgroundImage: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920'
      },
      order: 0
    },
    {
      id: 'hero-split-content',
      type: 'hero',
      category: 'hero',
      name: 'Split Content Layout',
      content: {
        title: 'Build Something Amazing',
        subtitle: 'Our cutting-edge platform empowers creators, entrepreneurs, and businesses to bring their vision to life. With powerful tools and intuitive design, success is just a click away.',
        buttonText: 'Start Building',
        buttonLink: '#features',
        image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800'
      },
      order: 0
    },
    {
      id: 'hero-minimal-center',
      type: 'hero',
      category: 'hero',
      name: 'Minimal Centered',
      content: {
        title: 'Welcome to Excellence',
        subtitle: 'Experience the perfect blend of innovation and reliability. Our premium services are designed to exceed expectations and deliver outstanding results for your business.',
        buttonText: 'Discover More',
        buttonLink: '#about'
      },
      order: 0
    },
    {
      id: 'hero-video-bg',
      type: 'hero',
      category: 'hero',
      name: 'Video Background',
      content: {
        title: 'Innovation in Motion',
        subtitle: 'Watch your ideas come to life with our dynamic solutions. We combine creativity with technology to deliver experiences that captivate and convert.',
        buttonText: 'Watch Demo',
        buttonLink: '#demo',
        videoBackground: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1920'
      },
      order: 0
    },
    {
      id: 'hero-gradient-modern',
      type: 'hero',
      category: 'hero',
      name: 'Modern Gradient',
      content: {
        title: 'The Future is Here',
        subtitle: 'Step into tomorrow with our next-generation platform. Designed for forward-thinking businesses ready to embrace change and drive innovation in their industry.',
        buttonText: 'Join the Future',
        buttonLink: '#signup',
        gradientFrom: '#667eea',
        gradientTo: '#764ba2'
      },
      order: 0
    }
  ],
  services: [
    {
      id: 'services-grid-3col',
      type: 'services',
      category: 'services',
      name: '3-Column Service Grid',
      content: {
        title: 'Our Services',
        subtitle: 'We provide comprehensive solutions tailored to your business needs',
        services: [
          { 
            title: 'Strategic Consulting', 
            description: 'Expert guidance to help you navigate complex business challenges and identify growth opportunities with data-driven insights.', 
            icon: 'briefcase' 
          },
          { 
            title: 'Digital Transformation', 
            description: 'Modernize your operations with cutting-edge technology solutions that streamline processes and enhance productivity.', 
            icon: 'zap' 
          },
          { 
            title: 'Custom Development', 
            description: 'Tailored software solutions built to your exact specifications, ensuring perfect alignment with your business goals.', 
            icon: 'code' 
          }
        ]
      },
      order: 0
    },
    {
      id: 'services-feature-list',
      type: 'services',
      category: 'services',
      name: 'Feature List Layout',
      content: {
        title: 'Why Choose Us',
        subtitle: 'Discover the advantages that set us apart from the competition',
        services: [
          { 
            title: '24/7 Expert Support', 
            description: 'Round-the-clock assistance from our dedicated team of professionals, ensuring your success every step of the way.', 
            icon: 'headphones' 
          },
          { 
            title: 'Proven Track Record', 
            description: 'Over 500 successful projects delivered with 99% client satisfaction rate and industry-leading results.', 
            icon: 'award' 
          },
          { 
            title: 'Scalable Solutions', 
            description: 'Future-proof systems that grow with your business, adapting to changing needs and market demands.', 
            icon: 'trending-up' 
          }
        ]
      },
      order: 0
    }
  ],
  about: [
    {
      id: 'about-story-driven',
      type: 'about',
      category: 'about',
      name: 'Story-Driven About',
      content: {
        title: 'Our Story',
        description: 'Founded in 2015 with a vision to revolutionize how businesses operate, we have grown from a small startup to a trusted partner for companies worldwide. Our journey began when our founders recognized the gap between traditional business practices and the digital age demands. Today, we combine years of experience with innovative thinking to deliver solutions that not only meet current needs but anticipate future challenges. Our team of experts brings diverse backgrounds and specialized knowledge, united by a shared commitment to excellence and client success.',
        image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800',
        stats: [
          { number: '500+', label: 'Projects Completed' },
          { number: '50+', label: 'Team Members' },
          { number: '99%', label: 'Client Satisfaction' }
        ]
      },
      order: 0
    }
  ],
  testimonials: [
    {
      id: 'testimonials-carousel',
      type: 'testimonials',
      category: 'testimonials',
      name: 'Testimonial Carousel',
      content: {
        title: 'Client Success Stories',
        subtitle: 'Hear from businesses that have transformed their operations with our solutions',
        testimonials: [
          {
            name: 'Sarah Johnson',
            role: 'CEO',
            company: 'TechStart Inc.',
            content: 'Working with this team has been transformational for our business. Their strategic insights and technical expertise helped us scale from a startup to a market leader in just 18 months. The ROI has exceeded all our expectations.',
            avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
          },
          {
            name: 'Michael Chen',
            role: 'CTO',
            company: 'Innovation Labs',
            content: 'The custom development work they delivered was exceptional. Not only did they meet our complex requirements, but they also provided valuable suggestions that improved our overall system architecture. Highly recommended.',
            avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150'
          },
          {
            name: 'Emily Rodriguez',
            role: 'Operations Director',
            company: 'Global Solutions',
            content: 'Their consulting services helped us identify inefficiencies we never knew existed. The process improvements they implemented saved us over $200K annually while improving our team productivity by 40%.',
            avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
          }
        ]
      },
      order: 0
    }
  ],
  pricing: [
    {
      id: 'pricing-three-tier',
      type: 'pricing',
      category: 'pricing',
      name: 'Three-Tier Pricing',
      content: {
        title: 'Flexible Pricing Plans',
        subtitle: 'Select the perfect plan for your business needs with transparent, competitive pricing',
        plans: [
          {
            name: 'Starter',
            price: '$299',
            period: 'month',
            description: 'Perfect for small businesses getting started',
            features: [
              'Up to 5 team members',
              'Basic analytics dashboard',
              'Email support',
              '10GB storage',
              'Standard integrations'
            ],
            buttonText: 'Get Started',
            buttonLink: '#signup',
            popular: false
          },
          {
            name: 'Professional',
            price: '$599',
            period: 'month',
            description: 'Ideal for growing businesses with advanced needs',
            features: [
              'Up to 25 team members',
              'Advanced analytics & reporting',
              'Priority support',
              '100GB storage',
              'Premium integrations',
              'Custom workflows',
              'API access'
            ],
            buttonText: 'Start Free Trial',
            buttonLink: '#trial',
            popular: true
          },
          {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            description: 'Tailored solutions for large organizations',
            features: [
              'Unlimited team members',
              'Custom analytics & insights',
              'Dedicated account manager',
              'Unlimited storage',
              'All integrations included',
              'Custom development',
              'SLA guarantee',
              'On-premise deployment'
            ],
            buttonText: 'Contact Sales',
            buttonLink: '#contact',
            popular: false
          }
        ]
      },
      order: 0
    }
  ],
  contact: [
    {
      id: 'contact-comprehensive',
      type: 'contact',
      category: 'contact',
      name: 'Comprehensive Contact',
      content: {
        title: 'Let\'s Start a Conversation',
        subtitle: 'Ready to transform your business? Our team is here to help you every step of the way. Reach out today for a free consultation.',
        email: 'hello@yourcompany.com',
        phone: '+1 (555) 123-4567',
        address: '123 Innovation Drive, Tech City, TC 12345',
        hours: 'Monday - Friday: 9:00 AM - 6:00 PM PST',
        formFields: [
          { name: 'name', label: 'Full Name', type: 'text', required: true },
          { name: 'email', label: 'Email Address', type: 'email', required: true },
          { name: 'company', label: 'Company Name', type: 'text', required: false },
          { name: 'phone', label: 'Phone Number', type: 'tel', required: false },
          { name: 'service', label: 'Service Interest', type: 'select', required: true, options: ['Consulting', 'Development', 'Support', 'Other'] },
          { name: 'message', label: 'Project Details', type: 'textarea', required: true }
        ]
      },
      order: 0
    }
  ]
};
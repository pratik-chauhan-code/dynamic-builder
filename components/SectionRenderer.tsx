'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Section } from '@/lib/types';
import { EditableText } from './EditableText';
import { EditableButton } from './EditableButton';
import { EditableImage } from './EditableImage';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trash2, GripVertical } from 'lucide-react';

interface SectionRendererProps {
  section: Section;
  editMode: boolean;
  onUpdate: (updates: any) => void;
  onDelete: () => void;
}

export function SectionRenderer({ section, editMode, onUpdate, onDelete }: SectionRendererProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleTextUpdate = useCallback((field: string, value: string) => {
    onUpdate({ [field]: value });
  }, [onUpdate]);

  const handleButtonUpdate = useCallback((buttonData: any) => {
    onUpdate(buttonData);
  }, [onUpdate]);

  const handleImageUpdate = useCallback((field: string, value: string) => {
    onUpdate({ [field]: value });
  }, [onUpdate]);

  const renderHeroSection = () => {
    const { title, subtitle, buttonText, buttonLink, backgroundImage, image, videoBackground, gradientFrom, gradientTo } = section.content;

    if (backgroundImage) {
      // Full-width hero with background image
      return (
        <div 
          className="relative min-h-screen flex items-center justify-center text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="text-center max-w-4xl px-4">
            <EditableText
              text={title}
              tag="h1"
              className="text-5xl md:text-6xl font-bold mb-6"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            <EditableText
              text={subtitle}
              tag="p"
              className="text-xl md:text-2xl mb-8"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('subtitle', value)}
            />
            <EditableButton
              text={buttonText}
              link={buttonLink}
              editMode={editMode}
              onUpdate={handleButtonUpdate}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold"
            />
          </div>
        </div>
      );
    } else if (videoBackground) {
      // Video background hero
      return (
        <div className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${videoBackground})`
            }}
          />
          <div className="relative z-10 text-center max-w-4xl px-4">
            <EditableText
              text={title}
              tag="h1"
              className="text-5xl md:text-6xl font-bold mb-6"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            <EditableText
              text={subtitle}
              tag="p"
              className="text-xl md:text-2xl mb-8"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('subtitle', value)}
            />
            <EditableButton
              text={buttonText}
              link={buttonLink}
              editMode={editMode}
              onUpdate={handleButtonUpdate}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold"
            />
          </div>
        </div>
      );
    } else if (gradientFrom && gradientTo) {
      // Gradient hero
      return (
        <div 
          className="min-h-screen flex items-center justify-center text-white"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`
          }}
        >
          <div className="text-center max-w-4xl px-4">
            <EditableText
              text={title}
              tag="h1"
              className="text-5xl md:text-6xl font-bold mb-6"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            <EditableText
              text={subtitle}
              tag="p"
              className="text-xl md:text-2xl mb-8"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('subtitle', value)}
            />
            <EditableButton
              text={buttonText}
              link={buttonLink}
              editMode={editMode}
              onUpdate={handleButtonUpdate}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm text-white px-8 py-3 rounded-lg text-lg font-semibold border border-white border-opacity-30"
            />
          </div>
        </div>
      );
    } else if (image) {
      // Split hero with image
      return (
        <div className="min-h-screen flex items-center">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <EditableText
                  text={title}
                  tag="h1"
                  className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
                  editMode={editMode}
                  onUpdate={(value) => handleTextUpdate('title', value)}
                />
                <EditableText
                  text={subtitle}
                  tag="p"
                  className="text-xl text-gray-600 mb-8"
                  editMode={editMode}
                  onUpdate={(value) => handleTextUpdate('subtitle', value)}
                />
                <EditableButton
                  text={buttonText}
                  link={buttonLink}
                  editMode={editMode}
                  onUpdate={handleButtonUpdate}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold"
                />
              </div>
              <div>
                <EditableImage
                  src={image}
                  alt="Hero Image"
                  editMode={editMode}
                  onUpdate={(value) => handleImageUpdate('image', value)}
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Minimal hero
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center max-w-4xl px-4">
          <EditableText
            text={title}
            tag="h1"
            className="text-5xl md:text-6xl font-bold mb-6 text-gray-900"
            editMode={editMode}
            onUpdate={(value) => handleTextUpdate('title', value)}
          />
          <EditableText
            text={subtitle}
            tag="p"
            className="text-xl md:text-2xl mb-8 text-gray-600"
            editMode={editMode}
            onUpdate={(value) => handleTextUpdate('subtitle', value)}
          />
          <EditableButton
            text={buttonText}
            link={buttonLink}
            editMode={editMode}
            onUpdate={handleButtonUpdate}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold"
          />
        </div>
      </div>
    );
  };

  const renderServicesSection = () => {
    const { title, subtitle, services } = section.content;

    return (
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <EditableText
              text={title}
              tag="h2"
              className="text-4xl font-bold text-gray-900"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            {subtitle && (
              <EditableText
                text={subtitle}
                tag="p"
                className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto"
                editMode={editMode}
                onUpdate={(value) => handleTextUpdate('subtitle', value)}
              />
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service: any, index: number) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <EditableText
                  text={service.title}
                  tag="h3"
                  className="text-xl font-semibold mb-3"
                  editMode={editMode}
                  onUpdate={(value) => {
                    const newServices = [...services];
                    newServices[index] = { ...service, title: value };
                    onUpdate({ services: newServices });
                  }}
                />
                <EditableText
                  text={service.description}
                  tag="p"
                  className="text-gray-600"
                  editMode={editMode}
                  onUpdate={(value) => {
                    const newServices = [...services];
                    newServices[index] = { ...service, description: value };
                    onUpdate({ services: newServices });
                  }}
                />
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderAboutSection = () => {
    const { title, description, image } = section.content;

    return (
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <EditableText
                text={title}
                tag="h2"
                className="text-4xl font-bold text-gray-900 mb-6"
                editMode={editMode}
                onUpdate={(value) => handleTextUpdate('title', value)}
              />
              <EditableText
                text={description}
                tag="p"
                className="text-lg text-gray-600 leading-relaxed"
                editMode={editMode}
                onUpdate={(value) => handleTextUpdate('description', value)}
              />
            </div>
            <div>
              <EditableImage
                src={image}
                alt="About Us"
                editMode={editMode}
                onUpdate={(value) => handleImageUpdate('image', value)}
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTestimonialsSection = () => {
    const { title, subtitle, testimonials } = section.content;

    return (
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <EditableText
              text={title}
              tag="h2"
              className="text-4xl font-bold text-gray-900"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            {subtitle && (
              <EditableText
                text={subtitle}
                tag="p"
                className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto"
                editMode={editMode}
                onUpdate={(value) => handleTextUpdate('subtitle', value)}
              />
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial: any, index: number) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <EditableText
                      text={testimonial.name}
                      tag="h4"
                      className="font-semibold text-gray-900"
                      editMode={editMode}
                      onUpdate={(value) => {
                        const newTestimonials = [...testimonials];
                        newTestimonials[index] = { ...testimonial, name: value };
                        onUpdate({ testimonials: newTestimonials });
                      }}
                    />
                    <EditableText
                      text={`${testimonial.role}, ${testimonial.company}`}
                      tag="p"
                      className="text-sm text-gray-600"
                      editMode={editMode}
                      onUpdate={(value) => {
                        const [role, company] = value.split(', ');
                        const newTestimonials = [...testimonials];
                        newTestimonials[index] = { ...testimonial, role, company };
                        onUpdate({ testimonials: newTestimonials });
                      }}
                    />
                  </div>
                </div>
                <EditableText
                  text={testimonial.content}
                  tag="p"
                  className="text-gray-700 italic"
                  editMode={editMode}
                  onUpdate={(value) => {
                    const newTestimonials = [...testimonials];
                    newTestimonials[index] = { ...testimonial, content: value };
                    onUpdate({ testimonials: newTestimonials });
                  }}
                />
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderPricingSection = () => {
    const { title, subtitle, plans } = section.content;

    return (
      <div className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <EditableText
              text={title}
              tag="h2"
              className="text-4xl font-bold text-gray-900"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            {subtitle && (
              <EditableText
                text={subtitle}
                tag="p"
                className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto"
                editMode={editMode}
                onUpdate={(value) => handleTextUpdate('subtitle', value)}
              />
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan: any, index: number) => (
              <Card key={index} className={`p-8 relative ${plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <EditableText
                    text={plan.name}
                    tag="h3"
                    className="text-2xl font-bold text-gray-900 mb-2"
                    editMode={editMode}
                    onUpdate={(value) => {
                      const newPlans = [...plans];
                      newPlans[index] = { ...plan, name: value };
                      onUpdate({ plans: newPlans });
                    }}
                  />
                  <div className="mb-4">
                    <EditableText
                      text={plan.price}
                      tag="span"
                      className="text-4xl font-bold text-blue-600"
                      editMode={editMode}
                      onUpdate={(value) => {
                        const newPlans = [...plans];
                        newPlans[index] = { ...plan, price: value };
                        onUpdate({ plans: newPlans });
                      }}
                    />
                    {plan.period && (
                      <EditableText
                        text={`/${plan.period}`}
                        tag="span"
                        className="text-gray-600 ml-1"
                        editMode={editMode}
                        onUpdate={(value) => {
                          const newPlans = [...plans];
                          newPlans[index] = { ...plan, period: value.replace('/', '') };
                          onUpdate({ plans: newPlans });
                        }}
                      />
                    )}
                  </div>
                  <EditableText
                    text={plan.description}
                    tag="p"
                    className="text-gray-600"
                    editMode={editMode}
                    onUpdate={(value) => {
                      const newPlans = [...plans];
                      newPlans[index] = { ...plan, description: value };
                      onUpdate({ plans: newPlans });
                    }}
                  />
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature: string, featureIndex: number) => (
                    <li key={featureIndex} className="flex items-center">
                      <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm mr-3">
                        ✓
                      </span>
                      <EditableText
                        text={feature}
                        tag="span"
                        className="text-gray-700"
                        editMode={editMode}
                        onUpdate={(value) => {
                          const newPlans = [...plans];
                          const newFeatures = [...plan.features];
                          newFeatures[featureIndex] = value;
                          newPlans[index] = { ...plan, features: newFeatures };
                          onUpdate({ plans: newPlans });
                        }}
                      />
                    </li>
                  ))}
                </ul>
                <EditableButton
                  text={plan.buttonText}
                  link={plan.buttonLink}
                  editMode={editMode}
                  onUpdate={(buttonData) => {
                    const newPlans = [...plans];
                    newPlans[index] = { 
                      ...plan, 
                      buttonText: buttonData.buttonText,
                      buttonLink: buttonData.buttonLink 
                    };
                    onUpdate({ plans: newPlans });
                  }}
                  className={`w-full py-3 rounded-lg font-semibold ${
                    plan.popular 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                />
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderContactSection = () => {
    const { title, subtitle, email, phone, address, hours } = section.content;

    return (
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <EditableText
              text={title}
              tag="h2"
              className="text-4xl font-bold text-gray-900"
              editMode={editMode}
              onUpdate={(value) => handleTextUpdate('title', value)}
            />
            {subtitle && (
              <EditableText
                text={subtitle}
                tag="p"
                className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto"
                editMode={editMode}
                onUpdate={(value) => handleTextUpdate('subtitle', value)}
              />
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-blue-600">📧</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <EditableText
                      text={email}
                      tag="p"
                      className="text-gray-600"
                      editMode={editMode}
                      onUpdate={(value) => handleTextUpdate('email', value)}
                    />
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-blue-600">📞</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <EditableText
                      text={phone}
                      tag="p"
                      className="text-gray-600"
                      editMode={editMode}
                      onUpdate={(value) => handleTextUpdate('phone', value)}
                    />
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-blue-600">📍</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <EditableText
                      text={address}
                      tag="p"
                      className="text-gray-600"
                      editMode={editMode}
                      onUpdate={(value) => handleTextUpdate('address', value)}
                    />
                  </div>
                </div>
                {hours && (
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <span className="text-blue-600">🕒</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Hours</p>
                      <EditableText
                        text={hours}
                        tag="p"
                        className="text-gray-600"
                        editMode={editMode}
                        onUpdate={(value) => handleTextUpdate('hours', value)}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div>
              <Card className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderSection = () => {
    switch (section.type) {
      case 'hero':
        return renderHeroSection();
      case 'services':
        return renderServicesSection();
      case 'about':
        return renderAboutSection();
      case 'testimonials':
        return renderTestimonialsSection();
      case 'pricing':
        return renderPricingSection();
      case 'contact':
        return renderContactSection();
      default:
        return (
          <div className="py-20 bg-white">
            <div className="container mx-auto px-4 text-center">
              <p className="text-gray-500">Section type "{section.type}" not implemented yet</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative ${editMode ? 'hover:outline hover:outline-2 hover:outline-dashed hover:outline-blue-500' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {editMode && isHovered && (
        <div className="absolute top-4 right-4 z-10 flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            className="bg-white"
          >
            <GripVertical className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onDelete}
            className="bg-white text-red-600 hover:text-red-700"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {renderSection()}
      </motion.div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TemplateSelector } from '@/components/TemplateSelector';
import { BuilderEditor } from '@/components/BuilderEditor';
import { Template } from '@/lib/types';

export default function Home() {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleBack = () => {
    setSelectedTemplate(null);
  };

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {!selectedTemplate ? (
          <motion.div
            key="template-selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TemplateSelector onSelectTemplate={handleTemplateSelect} />
          </motion.div>
        ) : (
          <motion.div
            key="builder-editor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <BuilderEditor template={selectedTemplate} onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
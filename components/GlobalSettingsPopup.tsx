'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlobalSettings } from '@/lib/types';
import { headerVariations, footerVariations, themeVariations, animationTypes } from '@/lib/globalSettings';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { X, Upload, Palette } from 'lucide-react';

interface GlobalSettingsPopupProps {
  settings: GlobalSettings;
  onUpdate: (settings: GlobalSettings) => void;
  onClose: () => void;
}

export function GlobalSettingsPopup({ settings, onUpdate, onClose }: GlobalSettingsPopupProps) {
  const [activeTab, setActiveTab] = useState('headers');
  const [showSubPopup, setShowSubPopup] = useState<string | null>(null);

  const handleHeaderSelect = (headerType: string) => {
    onUpdate({
      ...settings,
      header: { ...settings.header, type: headerType }
    });
    setShowSubPopup(null);
  };

  const handleFooterSelect = (footerType: string) => {
    onUpdate({
      ...settings,
      footer: { ...settings.footer, type: footerType }
    });
    setShowSubPopup(null);
  };

  const handleThemeSelect = (theme: any) => {
    onUpdate({
      ...settings,
      theme: { ...settings.theme, ...theme.colors }
    });
    setShowSubPopup(null);
  };

  const handleAnimationSelect = (animationType: string) => {
    onUpdate({
      ...settings,
      animations: { ...settings.animations, type: animationType }
    });
    setShowSubPopup(null);
  };

  const handleSEOUpdate = (field: string, value: string) => {
    onUpdate({
      ...settings,
      seo: { ...settings.seo, [field]: value }
    });
  };

  const renderSubPopup = () => {
    switch (showSubPopup) {
      case 'headers':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {headerVariations.map((header) => (
              <Card
                key={header.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleHeaderSelect(header.id)}
              >
                <CardContent className="p-4">
                  <div className="aspect-video bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg mb-3 flex items-center justify-center">
                    <p className="text-xs text-gray-600">Header Preview</p>
                  </div>
                  <h3 className="font-medium text-sm">{header.name}</h3>
                  <p className="text-xs text-gray-500">{header.preview}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'footers':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {footerVariations.map((footer) => (
              <Card
                key={footer.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleFooterSelect(footer.id)}
              >
                <CardContent className="p-4">
                  <div className="aspect-video bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg mb-3 flex items-center justify-center">
                    <p className="text-xs text-gray-600">Footer Preview</p>
                  </div>
                  <h3 className="font-medium text-sm">{footer.name}</h3>
                  <p className="text-xs text-gray-500">{footer.preview}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'themes':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themeVariations.map((theme) => (
              <Card
                key={theme.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleThemeSelect(theme)}
              >
                <CardContent className="p-4">
                  <div className="aspect-video rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`
                      }}
                    />
                    <div className="relative z-10 bg-white rounded p-2 text-xs">
                      <Palette className="w-4 h-4 mx-auto" />
                    </div>
                  </div>
                  <h3 className="font-medium text-sm">{theme.name}</h3>
                  <div className="flex space-x-1 mt-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.primary }}
                    />
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.secondary }}
                    />
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.accent }}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'animations':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animationTypes.map((animation) => (
              <Card
                key={animation.id}
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleAnimationSelect(animation.id)}
              >
                <CardContent className="p-4">
                  <div className="aspect-video bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg mb-3 flex items-center justify-center">
                    <motion.div
                      className="w-8 h-8 bg-purple-500 rounded"
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: animation.id === 'rotate' ? [0, 360] : 0,
                        y: animation.id === 'fadeInUp' ? [20, 0] : 0,
                        x: animation.id === 'fadeInLeft' ? [-20, 0] : animation.id === 'fadeInRight' ? [20, 0] : 0
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatDelay: 1
                      }}
                    />
                  </div>
                  <h3 className="font-medium text-sm">{animation.name}</h3>
                  <p className="text-xs text-gray-500">{animation.preview}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 'seo':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Site Title</Label>
                  <Input
                    id="title"
                    value={settings.seo.title}
                    onChange={(e) => handleSEOUpdate('title', e.target.value)}
                    placeholder="Your Website Title"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Meta Description</Label>
                  <Textarea
                    id="description"
                    value={settings.seo.description}
                    onChange={(e) => handleSEOUpdate('description', e.target.value)}
                    placeholder="Describe your website..."
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="keywords">Keywords</Label>
                  <Input
                    id="keywords"
                    value={settings.seo.keywords.join(', ')}
                    onChange={(e) => handleSEOUpdate('keywords', e.target.value)}
                    placeholder="keyword1, keyword2, keyword3"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label>Favicon</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-500">Upload Favicon (.ico)</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Choose File
                    </Button>
                  </div>
                </div>
                <div>
                  <Label>Open Graph Image</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-500">Upload OG Image (1200x630)</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Choose File
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Main Popup */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-bold">Global Settings</h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="p-6">
            <Tabs defaultValue="headers" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="headers" onClick={() => setShowSubPopup('headers')}>
                  Headers
                </TabsTrigger>
                <TabsTrigger value="footers" onClick={() => setShowSubPopup('footers')}>
                  Footers
                </TabsTrigger>
                <TabsTrigger value="themes" onClick={() => setShowSubPopup('themes')}>
                  Themes
                </TabsTrigger>
                <TabsTrigger value="animations" onClick={() => setShowSubPopup('animations')}>
                  Animations
                </TabsTrigger>
                <TabsTrigger value="seo" onClick={() => setShowSubPopup('seo')}>
                  SEO
                </TabsTrigger>
              </TabsList>

              <div className="mt-6">
                <div className="text-center py-12">
                  <p className="text-gray-500">Select a tab above to configure your global settings</p>
                </div>
              </div>
            </Tabs>
          </div>
        </motion.div>
      </motion.div>

      {/* Sub Popup */}
      {showSubPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-60 p-4"
          onClick={() => setShowSubPopup(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[85vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b">
              <h3 className="text-xl font-bold capitalize">{showSubPopup}</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowSubPopup(null)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(85vh-100px)]">
              {renderSubPopup()}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
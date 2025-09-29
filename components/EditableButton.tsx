'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditableButtonProps {
  text: string;
  link: string;
  icon?: string;
  editMode: boolean;
  className?: string;
  onUpdate: (data: { buttonText: string; buttonLink: string; icon?: string }) => void;
}

export function EditableButton({ text, link, icon, editMode, className, onUpdate }: EditableButtonProps) {
  const [showPopup, setShowPopup] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [formData, setFormData] = useState({
    buttonText: text,
    buttonLink: link,
    icon: icon || ''
  });

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (editMode) {
      setShowPopup(true);
      setFormData({ buttonText: text, buttonLink: link, icon: icon || '' });
    } else if (link) {
      window.open(link, '_blank');
    }
  };

  const handleSave = () => {
    onUpdate({
      buttonText: formData.buttonText,
      buttonLink: formData.buttonLink,
      icon: formData.icon
    });
    setShowPopup(false);
  };

  const handleCancel = () => {
    setFormData({ buttonText: text, buttonLink: link, icon: icon || '' });
    setShowPopup(false);
  };

  return (
    <>
      <motion.div
        className={cn(
          'inline-block',
          editMode && isHovered && 'outline outline-2 outline-dashed outline-gray-400 outline-offset-2'
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={editMode ? { scale: 1.05 } : {}}
      >
        <Button
          className={cn(className, editMode && 'cursor-pointer')}
          onClick={handleClick}
        >
          {icon && <span className="mr-2">{icon}</span>}
          {text}
        </Button>
      </motion.div>

      {/* Edit Popup */}
      {showPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={handleCancel}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="w-96">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Edit Button</CardTitle>
                  <Button variant="ghost" size="sm" onClick={handleCancel}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="buttonText">Button Text</Label>
                  <Input
                    id="buttonText"
                    value={formData.buttonText}
                    onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
                    placeholder="Enter button text"
                  />
                </div>
                <div>
                  <Label htmlFor="buttonLink">Link/Path</Label>
                  <Input
                    id="buttonLink"
                    value={formData.buttonLink}
                    onChange={(e) => setFormData({ ...formData, buttonLink: e.target.value })}
                    placeholder="https://example.com or /path"
                  />
                </div>
                <div>
                  <Label>Icon (optional)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                    <Upload className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-gray-500">Upload icon or emoji</p>
                    <Input
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      placeholder="📎 or upload file"
                      className="mt-2"
                    />
                  </div>
                </div>
                <div className="flex space-x-2 pt-4">
                  <Button onClick={handleSave} className="flex-1">
                    Save
                  </Button>
                  <Button variant="outline" onClick={handleCancel} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
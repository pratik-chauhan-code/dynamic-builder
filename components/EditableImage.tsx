'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { StorageManager } from '@/lib/storage';

interface EditableImageProps {
  src: string;
  alt: string;
  editMode: boolean;
  className?: string;
  onUpdate: (src: string) => void;
}

export function EditableImage({ src, alt, editMode, className, onUpdate }: EditableImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const storage = StorageManager.getInstance();

  const handleImageClick = () => {
    if (editMode && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const imagePath = await storage.uploadImage(file);
      onUpdate(imagePath);
    } catch (error) {
      console.error('Failed to upload image:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <motion.div
      className={cn(
        'relative inline-block',
        editMode && isHovered && 'outline outline-2 outline-dashed outline-blue-400 outline-offset-2'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={editMode ? { scale: 1.02 } : {}}
    >
      <img
        src={src}
        alt={alt}
        className={cn(
          className,
          editMode && 'cursor-pointer',
          isUploading && 'opacity-50'
        )}
        onClick={handleImageClick}
      />
      
      {editMode && isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-2 left-2 bg-blue-600 text-white p-2 rounded-full shadow-lg cursor-pointer"
          onClick={handleImageClick}
        >
          <Upload className="w-4 h-4" />
        </motion.div>
      )}

      {isUploading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 rounded">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </motion.div>
  );
}
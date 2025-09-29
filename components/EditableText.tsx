'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EditableTextProps {
  text: string;
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  className?: string;
  editMode: boolean;
  onUpdate: (value: string) => void;
}

export function EditableText({ text, tag: Tag, className, editMode, onUpdate }: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(text);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setValue(text);
  }, [text]);

  useEffect(() => {
    if (isEditing) {
      if (inputRef.current) inputRef.current.focus();
      if (textareaRef.current) textareaRef.current.focus();
    }
  }, [isEditing]);

  const handleClick = () => {
    if (editMode) {
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    if (value !== text) {
      onUpdate(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      setValue(text);
      setIsEditing(false);
    }
  };

  const isMultiline = Tag === 'p' && text.length > 100;

  if (isEditing) {
    return isMultiline ? (
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full bg-transparent border-none outline-none resize-none',
          className
        )}
        rows={3}
      />
    ) : (
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full bg-transparent border-none outline-none',
          className
        )}
      />
    );
  }

  return (
    <motion.div
      className={cn(
        'relative',
        editMode && isHovered && 'outline outline-2 outline-dashed outline-gray-400 outline-offset-2'
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={editMode ? { scale: 1.01 } : {}}
    >
      <Tag
        className={cn(className, editMode && 'cursor-text')}
        onClick={handleClick}
      >
        {text}
      </Tag>
    </motion.div>
  );
}
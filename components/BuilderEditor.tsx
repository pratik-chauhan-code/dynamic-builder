'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Template, Section, GlobalSettings, PageData } from '@/lib/types';
import { defaultGlobalSettings } from '@/lib/globalSettings';
import { StorageManager } from '@/lib/storage';
import { GlobalSettingsPopup } from './GlobalSettingsPopup';
import { SectionLibrary } from './SectionLibrary';
import { SectionRenderer } from './SectionRenderer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Settings, Plus, Eye, Download, Smartphone, Tablet, Monitor, Undo, Redo } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface BuilderEditorProps {
  template: Template;
  onBack: () => void;
}

type ViewMode = 'desktop' | 'tablet' | 'mobile';

export function BuilderEditor({ template, onBack }: BuilderEditorProps) {
  const [sections, setSections] = useState<Section[]>(template.sections || []);
  const [globalSettings, setGlobalSettings] = useState<GlobalSettings>(defaultGlobalSettings);
  const [showGlobalSettings, setShowGlobalSettings] = useState(false);
  const [showSectionLibrary, setShowSectionLibrary] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [history, setHistory] = useState<Section[][]>([template.sections || []]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [editMode, setEditMode] = useState(true);

  const storage = StorageManager.getInstance();

  const saveToHistory = useCallback((newSections: Section[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newSections);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setSections(history[historyIndex - 1]);
    }
  }, [history, historyIndex]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setSections(history[historyIndex + 1]);
    }
  }, [history, historyIndex]);

  const handleAddSection = useCallback((section: Section) => {
    const newSection = {
      ...section,
      id: `${section.id}-${Date.now()}`,
      order: sections.length
    };
    const newSections = [...sections, newSection];
    setSections(newSections);
    saveToHistory(newSections);
    setShowSectionLibrary(false);
  }, [sections, saveToHistory]);

  const handleDeleteSection = useCallback((sectionId: string) => {
    const newSections = sections.filter(s => s.id !== sectionId);
    setSections(newSections);
    saveToHistory(newSections);
  }, [sections, saveToHistory]);

  const handleUpdateSection = useCallback((sectionId: string, updates: any) => {
    const newSections = sections.map(s => 
      s.id === sectionId ? { ...s, content: { ...s.content, ...updates } } : s
    );
    setSections(newSections);
    saveToHistory(newSections);
  }, [sections, saveToHistory]);

  const handleReorderSections = useCallback((dragIndex: number, dropIndex: number) => {
    const newSections = [...sections];
    const draggedSection = newSections[dragIndex];
    newSections.splice(dragIndex, 1);
    newSections.splice(dropIndex, 0, draggedSection);
    
    // Update order values
    newSections.forEach((section, index) => {
      section.order = index;
    });
    
    setSections(newSections);
    saveToHistory(newSections);
  }, [sections, saveToHistory]);

  const handleSave = useCallback(async () => {
    const pageData: PageData = {
      id: template.id,
      name: template.name,
      sections,
      globalSettings,
      lastModified: new Date().toISOString()
    };
    
    await storage.savePage(template.id, pageData);
  }, [template, sections, globalSettings, storage]);

  const handleExport = useCallback(async () => {
    const pageData: PageData = {
      id: template.id,
      name: template.name,
      sections,
      globalSettings,
      lastModified: new Date().toISOString()
    };
    
    const exportData = await storage.exportSite(pageData);
    const blob = new Blob([exportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.toLowerCase().replace(/\s+/g, '-')}-export.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [template, sections, globalSettings, storage]);

  const getViewModeStyles = () => {
    switch (viewMode) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-2xl mx-auto';
      default:
        return 'w-full';
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Top Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack}>
            ← Back
          </Button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">{template.name}</h1>
            <p className="text-sm text-gray-500">Website Builder</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <Button
              variant={viewMode === 'desktop' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('desktop')}
            >
              <Monitor className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'tablet' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('tablet')}
            >
              <Tablet className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'mobile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('mobile')}
            >
              <Smartphone className="w-4 h-4" />
            </Button>
          </div>

          {/* Undo/Redo */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleUndo}
            disabled={historyIndex === 0}
          >
            <Undo className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRedo}
            disabled={historyIndex === history.length - 1}
          >
            <Redo className="w-4 h-4" />
          </Button>

          {/* Edit Mode Toggle */}
          <Badge variant={editMode ? 'default' : 'secondary'}>
            {editMode ? 'Edit Mode' : 'Preview Mode'}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setEditMode(!editMode)}
          >
            <Eye className="w-4 h-4" />
          </Button>

          <Button variant="outline" onClick={handleSave}>
            Save
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button onClick={() => setShowGlobalSettings(true)}>
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Sidebar */}
        {editMode && (
          <div className="w-80 bg-white border-r border-gray-200 p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Customize</h2>
              <Button
                onClick={() => setShowSectionLibrary(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Section
              </Button>
            </div>

            {/* Section List */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Page Sections</h3>
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">{section.name}</p>
                        <p className="text-xs text-gray-500 capitalize">{section.category}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteSection(section.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ×
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Canvas Area */}
        <div className="flex-1 overflow-auto">
          <div className={`transition-all duration-300 ${getViewModeStyles()}`}>
            <div className="bg-white min-h-full">
              {sections.map((section) => (
                <SectionRenderer
                  key={section.id}
                  section={section}
                  editMode={editMode}
                  onUpdate={(updates) => handleUpdateSection(section.id, updates)}
                  onDelete={() => handleDeleteSection(section.id)}
                />
              ))}
              
              {sections.length === 0 && (
                <div className="flex items-center justify-center h-96 text-gray-500">
                  <div className="text-center">
                    <p className="text-lg mb-4">No sections added yet</p>
                    <Button onClick={() => setShowSectionLibrary(true)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Your First Section
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Popups */}
      <AnimatePresence>
        {showGlobalSettings && (
          <GlobalSettingsPopup
            settings={globalSettings}
            onUpdate={setGlobalSettings}
            onClose={() => setShowGlobalSettings(false)}
          />
        )}

        {showSectionLibrary && (
          <SectionLibrary
            onAddSection={handleAddSection}
            onClose={() => setShowSectionLibrary(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
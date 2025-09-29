import { PageData, GlobalSettings } from './types';

export class StorageManager {
  private static instance: StorageManager;
  private pages: Map<string, PageData> = new Map();

  static getInstance(): StorageManager {
    if (!StorageManager.instance) {
      StorageManager.instance = new StorageManager();
    }
    return StorageManager.instance;
  }

  async savePage(pageId: string, data: PageData): Promise<void> {
    this.pages.set(pageId, { ...data, lastModified: new Date().toISOString() });
    
    // In a real app, this would save to backend/database
    if (typeof window !== 'undefined') {
      localStorage.setItem(`page_${pageId}`, JSON.stringify(data));
    }
  }

  async loadPage(pageId: string): Promise<PageData | null> {
    if (this.pages.has(pageId)) {
      return this.pages.get(pageId)!;
    }

    // Try loading from localStorage
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(`page_${pageId}`);
      if (stored) {
        const data = JSON.parse(stored);
        this.pages.set(pageId, data);
        return data;
      }
    }

    return null;
  }

  async saveGlobalSettings(pageId: string, settings: GlobalSettings): Promise<void> {
    const page = await this.loadPage(pageId);
    if (page) {
      page.globalSettings = settings;
      await this.savePage(pageId, page);
    }
  }

  async uploadImage(file: File): Promise<string> {
    // In a real app, this would upload to a server or cloud storage
    // For now, we'll simulate it with a blob URL
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imagePath = `/uploads/${Date.now()}_${file.name}`;
        // In production, you'd actually save to public/uploads
        resolve(imagePath);
      };
      reader.readAsDataURL(file);
    });
  }

  async exportSite(pageData: PageData): Promise<string> {
    // Generate Next.js file structure
    const exportData = {
      pages: [pageData],
      timestamp: new Date().toISOString()
    };
    
    return JSON.stringify(exportData, null, 2);
  }
}
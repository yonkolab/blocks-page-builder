import Dexie, { Table } from 'dexie';

export interface Page {
  id: string;
  title: string;
  description?: string;
  state: string; // JSON serializado e comprimido
  thumbnail?: string; // Base64 da thumbnail
  created_at: string;
  updated_at: string;
}

class PageBuilderDatabase extends Dexie {
  pages!: Table<Page>;

  constructor() {
    super('PageBuilderDatabase');
    
    this.version(1).stores({
      pages: 'id, title, created_at, updated_at' // Indexes
    });
  }
}

class DatabaseManager {
  private db: PageBuilderDatabase;

  constructor() {
    this.db = new PageBuilderDatabase();
    this.initializeDatabase();
  }

  private async initializeDatabase() {
    try {
      console.log('✅ IndexedDB inicializado com sucesso');
    } catch (error) {
      console.error('❌ Erro ao inicializar IndexedDB:', error);
    }
  }

  // Salvar uma nova página
  async savePage(page: Omit<Page, 'created_at' | 'updated_at'>): Promise<boolean> {
    try {
      const now = new Date().toISOString();
      const pageToSave: Page = {
        ...page,
        created_at: now,
        updated_at: now
      };

      await this.db.pages.add(pageToSave);
      return true;
    } catch (error) {
      console.error('❌ Erro ao salvar página:', error);
      return false;
    }
  }

  // Atualizar uma página existente
  async updatePage(id: string, updates: Partial<Omit<Page, 'id' | 'created_at'>>): Promise<boolean> {
    try {
      const now = new Date().toISOString();
      const updateData = {
        ...updates,
        updated_at: now
      };

      await this.db.pages.update(id, updateData);
      return true;
    } catch (error) {
      console.error('❌ Erro ao atualizar página:', error);
      return false;
    }
  }

  // Obter todas as páginas
  async getAllPages(): Promise<Page[]> {
    try {
      const pages = await this.db.pages
        .orderBy('updated_at')
        .reverse()
        .toArray();
      
      return pages;
    } catch (error) {
      console.error('❌ Erro ao obter páginas:', error);
      return [];
    }
  }

  // Obter uma página específica
  async getPage(id: string): Promise<Page | null> {
    try {
      const page = await this.db.pages.get(id);
      return page || null;
    } catch (error) {
      console.error('❌ Erro ao obter página:', error);
      return null;
    }
  }

  // Deletar uma página
  async deletePage(id: string): Promise<boolean> {
    try {
      await this.db.pages.delete(id);
      return true;
    } catch (error) {
      console.error('❌ Erro ao deletar página:', error);
      return false;
    }
  }

  // Fechar conexão
  close() {
    // IndexedDB não precisa de fechamento explícito
    console.log('Database connection closed');
  }
}

// Singleton instance
export const databaseManager = new DatabaseManager();

import { databaseManager, Page } from '../database/database';
import lz from 'lzutf8';

export interface SavePageRequest {
  title: string;
  description?: string;
  state: any; // Estado do Craft.js
  thumbnail?: string; // Base64 da thumbnail
}

export interface SavePageResponse {
  success: boolean;
  id?: string;
  error?: string;
}

export interface LoadPageResponse {
  success: boolean;
  page?: Page;
  error?: string;
}

export interface PageListResponse {
  success: boolean;
  pages?: Page[];
  error?: string;
}

// Gerar ID único para a página
function generatePageId(): string {
  return `page_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Comprimir o estado do Craft.js
function compressState(state: any): string {
  try {
    const jsonString = JSON.stringify(state);
    const compressed = lz.compress(jsonString);
    return lz.encodeBase64(compressed);
  } catch (error) {
    console.error('❌ Erro ao comprimir estado:', error);
    throw new Error('Falha ao comprimir estado da página');
  }
}

// Descomprimir o estado do Craft.js
function decompressState(compressedState: string): any {
  try {
    const decompressed = lz.decompress(lz.decodeBase64(compressedState));
    return JSON.parse(decompressed);
  } catch (error) {
    console.error('❌ Erro ao descomprimir estado:', error);
    throw new Error('Falha ao descomprimir estado da página');
  }
}

// Salvar uma página
export async function savePage(request: SavePageRequest): Promise<SavePageResponse> {
  try {
    const id = generatePageId();
    const compressedState = compressState(request.state);

    const pageData: Omit<Page, 'created_at' | 'updated_at'> = {
      id,
      title: request.title,
      description: request.description,
      state: compressedState,
      thumbnail: request.thumbnail,
    };

    const success = await databaseManager.savePage(pageData);
    
    if (success) {
      return { success: true, id };
    } else {
      return { success: false, error: 'Falha ao salvar página no banco de dados' };
    }
  } catch (error) {
    console.error('❌ Erro ao salvar página:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

// Atualizar uma página existente
export async function updatePage(
  id: string, 
  request: Partial<SavePageRequest>
): Promise<SavePageResponse> {
  try {
    const updates: any = {};
    
    if (request.title) updates.title = request.title;
    if (request.description !== undefined) updates.description = request.description;
    if (request.state) updates.state = compressState(request.state);
    if (request.thumbnail !== undefined) updates.thumbnail = request.thumbnail;

    const success = await databaseManager.updatePage(id, updates);
    
    if (success) {
      return { success: true, id };
    } else {
      return { success: false, error: 'Falha ao atualizar página no banco de dados' };
    }
  } catch (error) {
    console.error('❌ Erro ao atualizar página:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

// Carregar uma página específica
export async function loadPage(id: string): Promise<LoadPageResponse> {
  try {
    const page = await databaseManager.getPage(id);
    
    if (!page) {
      return { success: false, error: 'Página não encontrada' };
    }

    // Descomprimir o estado
    try {
      const decompressedState = decompressState(page.state);
      
      return {
        success: true,
        page: {
          ...page,
          state: decompressedState
        }
      };
    } catch (decompressError) {
      return { success: false, error: 'Falha ao descomprimir estado da página' };
    }
  } catch (error) {
    console.error('❌ Erro ao carregar página:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

// Listar todas as páginas
export async function listPages(): Promise<PageListResponse> {
  try {
    const pages = await databaseManager.getAllPages();
    return { success: true, pages };
  } catch (error) {
    console.error('❌ Erro ao listar páginas:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

// Deletar uma página
export async function deletePage(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const success = await databaseManager.deletePage(id);
    
    if (success) {
      return { success: true };
    } else {
      return { success: false, error: 'Falha ao deletar página' };
    }
  } catch (error) {
    console.error('❌ Erro ao deletar página:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    };
  }
}

// Gerar thumbnail da página (mock - em produção seria implementado com canvas/screenshot)
export function generateThumbnail(_state: any): string {
  // Por enquanto, retorna uma string base64 vazia
  // Em produção, isso seria implementado para capturar uma screenshot da página
  return '';
}

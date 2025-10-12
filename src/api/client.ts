/**
 * Native fetch-based API client to replace axios
 * This provides a cleaner, dependency-free HTTP client using the native fetch API
 */

export interface ApiClientConfig {
  baseURL: string;
  headers: Record<string, string>;
}

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
  headers: Headers;
}

export class ApiClient {
  private config: ApiClientConfig;

  constructor(config: ApiClientConfig) {
    this.config = config;
  }

  /**
   * Create a new API client instance with authentication
   */
  static create(userToken: string): ApiClient {
    const url = import.meta.env.VITE_API_URL || '';
    const apiKey = import.meta.env.VITE_API_KEY || '';

    return new ApiClient({
      baseURL: url,
      headers: {
        'apiKey': apiKey,
        'ad-token': userToken,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });
  }

  /**
   * Make a GET request
   */
  async get<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    const url = `${this.config.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: this.config.headers,
      });

      const data = await response.json();

      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      };
    } catch (error) {
      console.error('❌ GET request failed:', error);
      throw error;
    }
  }

  /**
   * Make a POST request
   */
  async post<T = any>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    const url = `${this.config.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: this.config.headers,
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await response.json();

      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      };
    } catch (error) {
      console.error('❌ POST request failed:', error);
      throw error;
    }
  }

  /**
   * Make a PUT request
   */
  async put<T = any>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    const url = `${this.config.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: this.config.headers,
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await response.json();

      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      };
    } catch (error) {
      console.error('❌ PUT request failed:', error);
      throw error;
    }
  }

  /**
   * Make a DELETE request
   */
  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    const url = `${this.config.baseURL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        method: 'DELETE',
        headers: this.config.headers,
      });

      const data = await response.json();

      return {
        data,
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      };
    } catch (error) {
      console.error('❌ DELETE request failed:', error);
      throw error;
    }
  }
}

/**
 * Legacy compatibility function to maintain the same API as the old axios-based client
 * @deprecated Use ApiClient.create() instead
 */
export const createApiClient = (userToken: string) => ApiClient.create(userToken);

export default ApiClient;

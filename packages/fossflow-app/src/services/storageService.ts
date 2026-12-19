import { Model } from 'fossflow/dist/types';

export interface DiagramInfo {
  id: string;
  name: string;
  lastModified: Date;
  size?: number;
}

export interface StorageService {
  isAvailable(): Promise<boolean>;
  listDiagrams(): Promise<DiagramInfo[]>;
  loadDiagram(id: string): Promise<Model>;
  saveDiagram(id: string, data: Model): Promise<void>;
  deleteDiagram(id: string): Promise<void>;
  createDiagram(data: Model): Promise<string>;
}

/**
 * Diagram ids become filenames on the server. Mirror the server-side rule so
 * bad input fails fast in the UI instead of on a round trip.
 */
const DIAGRAM_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;

const API_TOKEN_KEY = 'fossflow-api-token';

export const getApiToken = (): string => {
  try {
    return localStorage.getItem(API_TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setApiToken = (token: string): void => {
  try {
    if (token) localStorage.setItem(API_TOKEN_KEY, token);
    else localStorage.removeItem(API_TOKEN_KEY);
  } catch {
    /* storage unavailable - token simply will not persist */
  }
};

/** Thrown when the server requires a bearer token we do not have. */
export class UnauthorizedError extends Error {
  constructor() {
    super('Unauthorized');
    this.name = 'UnauthorizedError';
  }
}

const isDev = process.env.NODE_ENV !== 'production';
const debug = (...args: unknown[]) => {
  if (isDev) console.debug(...args);
};

// Server Storage Implementation
class ServerStorage implements StorageService {
  private baseUrl: string;
  private available: boolean | null = null;
  private availabilityCheckedAt: number | null = null;
  private readonly AVAILABILITY_CACHE_MS = 60000; // Re-check every 60 seconds

  constructor(baseUrl: string = '') {
    // In production (Docker), use relative paths (nginx proxy)
    // In development, use localhost:3001
    const isDevelopment = window.location.hostname === 'localhost' && window.location.port === '3000';
    this.baseUrl = baseUrl || (isDevelopment ? 'http://localhost:3001' : '');
  }

  /** Single place that attaches auth, timeouts and uniform error handling. */
  private async request(
    path: string,
    init: RequestInit = {},
    timeoutMs = 10000
  ): Promise<Response> {
    const headers = new Headers(init.headers);
    if (init.body) headers.set('Content-Type', 'application/json');
    const token = getApiToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);

    const response = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers,
      signal: AbortSignal.timeout(timeoutMs)
    });

    if (response.status === 401) throw new UnauthorizedError();
    return response;
  }

  private static assertValidId(id: string): void {
    if (!DIAGRAM_ID_RE.test(id)) {
      throw new Error('Invalid diagram id');
    }
  }

  async isAvailable(): Promise<boolean> {
    // Re-check availability if cache is stale
    const now = Date.now();
    if (this.available !== null &&
        this.availabilityCheckedAt !== null &&
        (now - this.availabilityCheckedAt) < this.AVAILABILITY_CACHE_MS) {
      return this.available;
    }

    try {
      const response = await this.request('/api/storage/status', { method: 'GET' }, 5000);
      const data = await response.json();
      this.available = Boolean(data.enabled);
      this.availabilityCheckedAt = Date.now();
      return this.available;
    } catch {
      // Offline or storage disabled: fall back to local storage silently.
      this.available = false;
      this.availabilityCheckedAt = Date.now();
      return false;
    }
  }

  async listDiagrams(): Promise<DiagramInfo[]> {
    const response = await this.request('/api/diagrams', { method: 'GET' });

    if (!response.ok) {
      throw new Error(`Failed to list diagrams (${response.status})`);
    }

    const diagrams = await response.json();
    debug(`Received ${diagrams.length} diagrams from server`);

    return diagrams.map((d: any) => ({
      ...d,
      lastModified: new Date(d.lastModified)
    }));
  }

  async loadDiagram(id: string): Promise<Model> {
    ServerStorage.assertValidId(id);
    const response = await this.request(`/api/diagrams/${encodeURIComponent(id)}`, {
      method: 'GET'
    });

    if (!response.ok) {
      if (response.status === 404) throw new Error('Diagram not found');
      throw new Error(`Failed to load diagram (${response.status})`);
    }

    return response.json();
  }

  async saveDiagram(id: string, data: Model): Promise<void> {
    ServerStorage.assertValidId(id);
    const response = await this.request(
      `/api/diagrams/${encodeURIComponent(id)}`,
      { method: 'PUT', body: JSON.stringify(data) },
      15000 // saves get a longer budget
    );

    if (!response.ok) {
      if (response.status === 413) throw new Error('Diagram is too large to save');
      throw new Error(`Failed to save diagram (${response.status})`);
    }
  }

  async deleteDiagram(id: string): Promise<void> {
    ServerStorage.assertValidId(id);
    const response = await this.request(`/api/diagrams/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete diagram');
  }

  async createDiagram(data: Model): Promise<string> {
    const response = await this.request('/api/diagrams', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      if (response.status === 507) throw new Error('Diagram limit reached on server');
      throw new Error('Failed to create diagram');
    }
    const result = await response.json();
    return result.id;
  }
}

// Session Storage Implementation (existing functionality)
class SessionStorage implements StorageService {
  private readonly KEY_PREFIX = 'fossflow_diagram_';
  private readonly LIST_KEY = 'fossflow_diagrams';

  async isAvailable(): Promise<boolean> {
    return true; // Session storage is always available
  }

  async listDiagrams(): Promise<DiagramInfo[]> {
    const listStr = sessionStorage.getItem(this.LIST_KEY);
    if (!listStr) return [];
    
    const list = JSON.parse(listStr);
    return list.map((item: any) => ({
      ...item,
      lastModified: new Date(item.lastModified)
    }));
  }

  async loadDiagram(id: string): Promise<Model> {
    const data = sessionStorage.getItem(`${this.KEY_PREFIX}${id}`);
    if (!data) throw new Error('Diagram not found');
    return JSON.parse(data);
  }

  async saveDiagram(id: string, data: Model): Promise<void> {
    sessionStorage.setItem(`${this.KEY_PREFIX}${id}`, JSON.stringify(data));
    
    // Update list
    const list = await this.listDiagrams();
    const existing = list.findIndex(d => d.id === id);
    const info: DiagramInfo = {
      id,
      name: (data as any).name || 'Untitled Diagram',
      lastModified: new Date(),
      size: JSON.stringify(data).length
    };
    
    if (existing >= 0) {
      list[existing] = info;
    } else {
      list.push(info);
    }
    
    sessionStorage.setItem(this.LIST_KEY, JSON.stringify(list));
  }

  async deleteDiagram(id: string): Promise<void> {
    sessionStorage.removeItem(`${this.KEY_PREFIX}${id}`);
    
    // Update list
    const list = await this.listDiagrams();
    const filtered = list.filter(d => d.id !== id);
    sessionStorage.setItem(this.LIST_KEY, JSON.stringify(filtered));
  }

  async createDiagram(data: Model): Promise<string> {
    const id = `diagram_${Date.now()}`;
    await this.saveDiagram(id, data);
    return id;
  }
}

// Storage Manager - decides which storage to use
class StorageManager {
  private serverStorage: ServerStorage;
  private sessionStorage: SessionStorage;
  private activeStorage: StorageService | null = null;

  constructor() {
    this.serverStorage = new ServerStorage();
    this.sessionStorage = new SessionStorage();
  }

  async initialize(): Promise<StorageService> {
    // Try server storage first
    if (await this.serverStorage.isAvailable()) {
      console.log('Using server storage');
      this.activeStorage = this.serverStorage;
    } else {
      console.log('Using session storage');
      this.activeStorage = this.sessionStorage;
    }
    return this.activeStorage;
  }

  getStorage(): StorageService {
    if (!this.activeStorage) {
      throw new Error('Storage not initialized. Call initialize() first.');
    }
    return this.activeStorage;
  }

  isServerStorage(): boolean {
    return this.activeStorage === this.serverStorage;
  }
}

// Export singleton instance
export const storageManager = new StorageManager();

import { Property, Visit, User, SiteSettings } from '../types';
import { PROPERTIES as INITIAL_PROPERTIES, INITIAL_USERS } from '../constants';

const DB_NAME = 'luxhome_v5_stable';
const DB_VERSION = 1;
const STORES = {
  PROPERTIES: 'properties',
  VISITS: 'visits',
  USERS: 'users',
  SETTINGS: 'settings'
};

const STORAGE_KEYS = {
  SESSION: 'luxhome_auth_session'
};

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 'default',
  companyName: 'LuxHome Imóveis',
  phone: '(11) 3456-7890',
  email: 'contato@luxhome.com',
  address: 'Av. Paulista, 1000 - São Paulo',
  whatsapp: '551134567890',
  aboutHistory: `Tudo começou há trinta anos, com a visão de Helena e Roberto.\n\nEles acreditavam que um lar é onde a luz da família brilha mais forte. Desde então, a LuxHome se dedica a encontrar o cenário perfeito para as melhores memórias de nossos clientes.\n\nHoje somos referência em alto padrão, mantendo a mesma essência e dedicação do primeiro dia.`,
  officeImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
  officeDescription: 'Um espaço projetado para receber você com conforto e exclusividade. Venha tomar um café e conhecer as melhores oportunidades.',
  excellenceText: 'Excelência em cada detalhe desde 1995'
};

const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        Object.values(STORES).forEach(store => {
          if (!db.objectStoreNames.contains(store)) {
            db.createObjectStore(store, { keyPath: 'id' });
          }
        });
      };
    } catch (e) {
      reject(e);
    }
  });
};

export const initDB = async (): Promise<{ properties: Property[], users: User[], settings: SiteSettings }> => {
  try {
    const db = await openDB();
    const props = await getAllProperties();
    const allUsers = await getAllUsers();
    const settings = await getSettings();

    if (props.length === 0) {
      for (const p of INITIAL_PROPERTIES) await addPropertyToDB(p);
      for (const u of INITIAL_USERS) await addUserToDB(u);
      await updateSettingsInDB(DEFAULT_SETTINGS);
      return { properties: INITIAL_PROPERTIES, users: INITIAL_USERS, settings: DEFAULT_SETTINGS };
    }

    const mergedSettings = settings ? { ...DEFAULT_SETTINGS, ...settings } : DEFAULT_SETTINGS;

    return { 
      properties: props, 
      users: allUsers, 
      settings: mergedSettings
    };
  } catch (error) {
    console.warn("Utilizando dados iniciais devido a erro no DB:", error);
    return { properties: INITIAL_PROPERTIES, users: INITIAL_USERS, settings: DEFAULT_SETTINGS };
  }
};

export const getAllProperties = async (): Promise<Property[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.PROPERTIES, 'readonly');
      const request = transaction.objectStore(STORES.PROPERTIES).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => resolve([]);
    });
  } catch { return INITIAL_PROPERTIES; }
};

export const addPropertyToDB = async (property: Property): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORES.PROPERTIES, 'readwrite');
    transaction.objectStore(STORES.PROPERTIES).put(property);
  } catch (e) { console.error(e); }
};

export const updatePropertyInDB = async (property: Property): Promise<void> => {
  return addPropertyToDB(property);
};

export const deletePropertyFromDB = async (id: number): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORES.PROPERTIES, 'readwrite');
    transaction.objectStore(STORES.PROPERTIES).delete(id);
  } catch (e) { console.error(e); }
};

export const addVisitToDB = async (visit: Omit<Visit, 'id'>): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORES.VISITS, 'readwrite');
    transaction.objectStore(STORES.VISITS).add({ ...visit, id: Date.now() });
  } catch (e) { console.error(e); }
};

export const deleteVisitFromDB = async (id: number): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORES.VISITS, 'readwrite');
    transaction.objectStore(STORES.VISITS).delete(id);
  } catch (e) { console.error(e); }
};

export const getAllVisits = async (): Promise<Visit[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.VISITS, 'readonly');
      const request = transaction.objectStore(STORES.VISITS).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => resolve([]);
    });
  } catch { return []; }
};

export const getAllUsers = async (): Promise<User[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.USERS, 'readonly');
      const request = transaction.objectStore(STORES.USERS).getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => resolve([]);
    });
  } catch { return INITIAL_USERS; }
};

export const addUserToDB = async (user: User): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORES.USERS, 'readwrite');
    transaction.objectStore(STORES.USERS).put(user);
  } catch (e) { console.error(e); }
};

export const updateUserInDB = async (user: User): Promise<void> => {
  return addUserToDB(user);
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const users = await getAllUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
};

export const getSettings = async (): Promise<SiteSettings | null> => {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORES.SETTINGS, 'readonly');
      const request = transaction.objectStore(STORES.SETTINGS).get('default');
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => resolve(null);
    });
  } catch { return null; }
};

export const updateSettingsInDB = async (settings: SiteSettings): Promise<void> => {
  try {
    const db = await openDB();
    const transaction = db.transaction(STORES.SETTINGS, 'readwrite');
    transaction.objectStore(STORES.SETTINGS).put({ ...settings, id: 'default' });
  } catch (e) { console.error(e); }
};

export const saveUserSession = (user: User | null) => {
  if (user) localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEYS.SESSION);
};

export const getUserSession = (): User | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SESSION);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
};

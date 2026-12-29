/** Named records, kept in the browser. */
export interface Records {
  /** False when nothing will be left after the page closes, because the browser blocks storage. */
  lasting: boolean;
  /** Every record whose name starts with `prefix`, by the rest of its name. */
  all(prefix: string): Promise<Record<string, unknown>>;
  put(name: string, value: unknown): Promise<void>;
  remove(name: string): Promise<void>;
}

const STORE = "records";

/** Opens the browser's database (IndexedDB), or keeps records in memory when that isn't possible. */
export async function openRecords(): Promise<Records> {
  try {
    const opening = indexedDB.open("jacquard", 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore(STORE);
    const database = await done(opening);
    const store = (mode: IDBTransactionMode) => database.transaction(STORE, mode).objectStore(STORE);
    return {
      lasting: true,
      async all(prefix) {
        const range = IDBKeyRange.bound(prefix, `${prefix}\uffff`);
        const from = store("readonly");
        const [names, values] = await Promise.all([done(from.getAllKeys(range)), done(from.getAll(range))]);
        return Object.fromEntries(names.map((name, i) => [String(name).slice(prefix.length), values[i]]));
      },
      put: async (name, value) => void (await done(store("readwrite").put(value, name))),
      remove: async (name) => void (await done(store("readwrite").delete(name))),
    };
  } catch {
    return memoryRecords();
  }
}

export function memoryRecords(): Records {
  const kept = new Map<string, unknown>();
  return {
    lasting: false,
    all: async (prefix) => Object.fromEntries([...kept]
      .filter(([name]) => name.startsWith(prefix)).map(([name, value]) => [name.slice(prefix.length), structuredClone(value)])),
    put: async (name, value) => void kept.set(name, structuredClone(value)),
    remove: async (name) => void kept.delete(name),
  };
}

function done<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

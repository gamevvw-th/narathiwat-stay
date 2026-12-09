export class DataStore<T extends { id: string }> {
  constructor(private readonly storageKey: string) {}

  getAll(): T[] {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? (JSON.parse(raw) as T[]) : [];
    } catch {
      return [];
    }
  }

  saveAll(items: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  add(item: T): void {
    this.saveAll([...this.getAll(), item]);
  }

  update(id: string, changes: Partial<T>): void {
    this.saveAll(this.getAll().map((item) => item.id === id ? { ...item, ...changes } : item));
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Category } from '../models/category.model';
import { LocalStorageService } from './local-storage.service';
import { STORAGE_KEYS } from './storage-keys';
import { generateId } from './id.util';
import { ContactsService } from './contacts.service';

@Injectable({ providedIn: 'root' })
export class CategoriesService {
  private readonly categories$ = new BehaviorSubject<Category[]>(this.loadFromStorage());

  constructor(
    private readonly localStorageService: LocalStorageService,
    private readonly contactsService: ContactsService,
  ) {}

  private loadFromStorage(): Category[] {
    const stored = this.localStorageService.getItem<Category[]>(STORAGE_KEYS.CATEGORIES);
    return stored ?? [];
  }

  private persist(categories: Category[]): void {
    this.localStorageService.setItem(STORAGE_KEYS.CATEGORIES, categories);
    this.categories$.next(categories);
  }

  getAll$(): Observable<Category[]> {
    return this.categories$.asObservable();
  }

  getSnapshot(): Category[] {
    return this.categories$.value;
  }

  getById(id: string): Category | undefined {
    return this.categories$.value.find((c) => c.id === id);
  }

  create(name: string, color: string): Category {
    const now = new Date().toISOString();
    const category: Category = {
      id: generateId(),
      name,
      color,
      createdAt: now,
    };
    const categories = [...this.categories$.value, category];
    this.persist(categories);
    return category;
  }

  update(id: string, changes: Partial<Omit<Category, 'id' | 'createdAt'>>): Category | undefined {
    const categories = this.categories$.value;
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return undefined;

    const updated: Category = {
      ...categories[index],
      ...changes,
    };

    const newList = [...categories];
    newList[index] = updated;
    this.persist(newList);

    return updated;
  }

  canDeleteCategory(id: string): boolean {
    const contacts = this.contactsService.getSnapshot();
    return contacts.every((c) => c.categoryId !== id);
  }

  delete(id: string): boolean {
    if (!this.canDeleteCategory(id)) {
      return false;
    }
    const newList = this.categories$.value.filter((c) => c.id !== id);
    this.persist(newList);
    return true;
  }

  replaceAll(categories: Category[]): void {
    this.persist(categories);
  }
}

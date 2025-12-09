import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Contact } from '../models/contact.model';
import { LocalStorageService } from './local-storage.service';
import { STORAGE_KEYS } from './storage-keys';
import { generateId } from './id.util';

@Injectable({ providedIn: 'root' })
export class ContactsService {
  private readonly contacts$ = new BehaviorSubject<Contact[]>(this.loadFromStorage());

  constructor(private readonly localStorageService: LocalStorageService) {}

  private loadFromStorage(): Contact[] {
    const stored = this.localStorageService.getItem<Contact[]>(STORAGE_KEYS.CONTACTS);
    return stored ?? [];
  }

  private persist(contacts: Contact[]): void {
    this.localStorageService.setItem(STORAGE_KEYS.CONTACTS, contacts);
    this.contacts$.next(contacts);
  }

  getAll$(): Observable<Contact[]> {
    return this.contacts$.asObservable();
  }

  getById$(id: string): Observable<Contact | undefined> {
    return this.contacts$.pipe(map((contacts) => contacts.find((c) => c.id === id)));
  }

  getSnapshot(): Contact[] {
    return this.contacts$.value;
  }

  create(partial: Omit<Contact, 'id' | 'createdAt' | 'updatedAt' | 'favorite'>): Contact {
    const now = new Date().toISOString();
    const newContact: Contact = {
      ...partial,
      id: generateId(),
      favorite: false,
      createdAt: now,
      updatedAt: now,
    };

    const contacts = [...this.contacts$.value, newContact];
    this.persist(contacts);
    return newContact;
  }

  update(id: string, changes: Partial<Omit<Contact, 'id' | 'createdAt'>>): Contact | undefined {
    const contacts = this.contacts$.value;
    const index = contacts.findIndex((c) => c.id === id);

    if (index === -1) {
      return undefined;
    }

    const updated: Contact = {
      ...contacts[index],
      ...changes,
      updatedAt: new Date().toISOString(),
    };

    const newList = [...contacts];
    newList[index] = updated;
    this.persist(newList);

    return updated;
  }

  delete(id: string): void {
    const newList = this.contacts$.value.filter((c) => c.id !== id);
    this.persist(newList);
  }

  toggleFavorite(id: string): void {
    const contact = this.contacts$.value.find((c) => c.id === id);
    if (!contact) return;

    this.update(id, { favorite: !contact.favorite });
  }

  replaceAll(contacts: Contact[]): void {
    this.persist(contacts);
  }
}

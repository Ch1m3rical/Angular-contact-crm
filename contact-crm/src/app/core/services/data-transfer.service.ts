import { Injectable } from '@angular/core';
import { ContactsService } from './contacts.service';
import { CategoriesService } from './categories.service';
import { Contact } from '../models/contact.model';
import { Category } from '../models/category.model';

interface BackupPayload {
  version: number;
  exportedAt: string;
  contacts: Contact[];
  categories: Category[];
}

@Injectable({ providedIn: 'root' })
export class DataTransferService {
  private readonly version = 1;

  constructor(
    private readonly contactsService: ContactsService,
    private readonly categoriesService: CategoriesService,
  ) {}

  createPayload(): BackupPayload {
    return {
      version: this.version,
      exportedAt: new Date().toISOString(),
      contacts: this.contactsService.getSnapshot(),
      categories: this.categoriesService.getSnapshot(),
    };
  }

  downloadBackup(): void {
    const payload = this.createPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `contact-crm-backup-${payload.exportedAt}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  importBackup(json: string): { contacts: number; categories: number } {
    let parsed: unknown;
    try {
      parsed = JSON.parse(json);
    } catch {
      throw new Error('The selected file is not a valid JSON document.');
    }

    if (!parsed || typeof parsed !== 'object') {
      throw new Error('The backup file has an invalid structure.');
    }

    const payload = parsed as Partial<BackupPayload>;
    if (!Array.isArray(payload.contacts) || !Array.isArray(payload.categories)) {
      throw new Error('Backup must include both contacts and categories arrays.');
    }

    const sanitizedCategories = this.sanitizeCategories(payload.categories);
    const sanitizedContacts = this.sanitizeContacts(payload.contacts);

    this.categoriesService.replaceAll(sanitizedCategories);
    this.contactsService.replaceAll(sanitizedContacts);

    return {
      contacts: sanitizedContacts.length,
      categories: sanitizedCategories.length,
    };
  }

  private sanitizeContacts(raw: Contact[]): Contact[] {
    raw.forEach((contact) => this.assertContact(contact));
    return raw.map((contact) => ({ ...contact }));
  }

  private sanitizeCategories(raw: Category[]): Category[] {
    raw.forEach((category) => this.assertCategory(category));
    return raw.map((category) => ({ ...category }));
  }

  private assertContact(contact: Contact): void {
    if (!contact || typeof contact !== 'object') {
      throw new Error('A contact entry is malformed.');
    }

    const requiredStringFields: (keyof Contact)[] = [
      'id',
      'firstName',
      'lastName',
      'email',
      'phone',
      'company',
      'jobTitle',
      'notes',
      'createdAt',
      'updatedAt',
    ];

    requiredStringFields.forEach((field) => {
      if (typeof contact[field] !== 'string') {
        throw new Error(`Contact field "${field}" must be a string.`);
      }
    });

    if (typeof contact.favorite !== 'boolean') {
      throw new Error('Contact field "favorite" must be a boolean.');
    }

    if (contact.categoryId !== null && typeof contact.categoryId !== 'string') {
      throw new Error('Contact field "categoryId" must be a string or null.');
    }
  }

  private assertCategory(category: Category): void {
    if (!category || typeof category !== 'object') {
      throw new Error('A category entry is malformed.');
    }

    const requiredStringFields: (keyof Category)[] = ['id', 'name', 'color', 'createdAt'];
    requiredStringFields.forEach((field) => {
      if (typeof category[field] !== 'string') {
        throw new Error(`Category field "${field}" must be a string.`);
      }
    });
  }
}

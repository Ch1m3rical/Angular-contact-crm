import { Component, OnInit } from '@angular/core';
import { Observable, combineLatest, map } from 'rxjs';
import { ContactsService } from '../../core/services/contacts.service';
import { CategoriesService } from '../../core/services/categories.service';
import { Contact } from '../../core/models/contact.model';
import { Category } from '../../core/models/category.model';
import { DataTransferService } from '../../core/services/data-transfer.service';

interface DashboardStats {
  totalContacts: number;
  totalFavorites: number;
  totalCategories: number;
  latestContacts: Contact[];
}

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  stats$!: Observable<DashboardStats>;
  importSuccess: string | null = null;
  importError: string | null = null;

  constructor(
    private readonly contactsService: ContactsService,
    private readonly categoriesService: CategoriesService,
    private readonly dataTransferService: DataTransferService,
  ) {}

  ngOnInit(): void {
    this.stats$ = combineLatest([
      this.contactsService.getAll$(),
      this.categoriesService.getAll$(),
    ]).pipe(
      map(([contacts, categories]: [Contact[], Category[]]) => {
        const sorted = [...contacts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        return {
          totalContacts: contacts.length,
          totalFavorites: contacts.filter((c) => c.favorite).length,
          totalCategories: categories.length,
          latestContacts: sorted.slice(0, 5),
        };
      }),
    );
  }

  onExportBackup(): void {
    this.dataTransferService.downloadBackup();
  }

  onImportBackup(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const summary = this.dataTransferService.importBackup(String(reader.result ?? ''));
        this.importSuccess = `Imported ${summary.contacts} contacts and ${summary.categories} categories.`;
        this.importError = null;
      } catch (error) {
        this.importSuccess = null;
        this.importError = error instanceof Error ? error.message : 'Unable to import data.';
      }
    };
    reader.readAsText(file);
    input.value = '';
  }
}

import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
} from '@angular/forms';
import { Observable, combineLatest } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

import { ContactsService } from '../../../core/services/contacts.service';
import { CategoriesService } from '../../../core/services/categories.service';
import { Contact } from '../../../core/models/contact.model';
import { Category } from '../../../core/models/category.model';

type SortBy = 'name-asc' | 'name-desc' | 'date-newest' | 'date-oldest';

interface ContactsFilterForm {
  search: FormControl<string>;
  categoryId: FormControl<string>;
  favoritesOnly: FormControl<boolean>;
  sortBy: FormControl<SortBy>;
}

@Component({
  selector: 'app-contacts-list',
  standalone: false,
  templateUrl: './contacts-list.component.html',
})
export class ContactsListComponent implements OnInit {
  contacts$!: Observable<Contact[]>;
  categories$!: Observable<Category[]>;

  readonly filterForm: FormGroup<ContactsFilterForm>;

  readonly sortOptions: { value: SortBy; label: string }[] = [
    { value: 'name-asc', label: 'Name A–Z' },
    { value: 'name-desc', label: 'Name Z–A' },
    { value: 'date-newest', label: 'Newest first' },
    { value: 'date-oldest', label: 'Oldest first' },
  ];

  constructor(
    private readonly fb: NonNullableFormBuilder,
    private readonly contactsService: ContactsService,
    private readonly categoriesService: CategoriesService,
  ) {
    this.filterForm = this.fb.group<ContactsFilterForm>({
      search: this.fb.control(''),
      categoryId: this.fb.control('all'),
      favoritesOnly: this.fb.control(false),
      sortBy: this.fb.control('name-asc'),
    });
  }

  ngOnInit(): void {
    this.categories$ = this.categoriesService.getAll$();

    const filterChanges$ = this.filterForm.valueChanges.pipe(
      startWith(this.filterForm.getRawValue()),
    );

    this.contacts$ = combineLatest([
      this.contactsService.getAll$(),
      filterChanges$,
    ]).pipe(
      map(([contacts, filter]) =>
        this.applyFilters(contacts, {
          search: filter?.search ?? '',
          categoryId: filter?.categoryId ?? 'all',
          favoritesOnly: filter?.favoritesOnly ?? false,
          sortBy: filter?.sortBy ?? 'name-asc',
        }),
      ),
    );
  }

  get currentSearchTerm(): string {
    return this.filterForm.controls.search.value;
  }

  private applyFilters(
    contacts: Contact[],
    filter: {
      search: string;
      categoryId: string;
      favoritesOnly: boolean;
      sortBy: SortBy;
    },
  ): Contact[] {
    let result = [...contacts];

    if (filter.search.trim()) {
      const term = filter.search.trim().toLowerCase();
      result = result.filter((c) =>
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(term),
      );
    }

    if (filter.categoryId !== 'all') {
      result = result.filter((c) => c.categoryId === filter.categoryId);
    }

    if (filter.favoritesOnly) {
      result = result.filter((c) => c.favorite);
    }

    switch (filter.sortBy) {
      case 'name-asc':
        result.sort((a, b) =>
          a.lastName.localeCompare(b.lastName, undefined, { sensitivity: 'base' }),
        );
        break;
      case 'name-desc':
        result.sort((a, b) =>
          b.lastName.localeCompare(a.lastName, undefined, { sensitivity: 'base' }),
        );
        break;
      case 'date-newest':
        result.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        break;
      case 'date-oldest':
        result.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
        break;
    }

    return result;
  }

  onToggleFavorite(contact: Contact): void {
    this.contactsService.toggleFavorite(contact.id);
  }

  onDelete(contact: Contact): void {
    const confirmed = window.confirm(
      `Delete contact ${contact.firstName} ${contact.lastName} ?`,
    );
    if (!confirmed) return;

    this.contactsService.delete(contact.id);
  }

  trackByContactId(_: number, contact: Contact): string {
    return contact.id;
  }
}

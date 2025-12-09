import { Component, OnInit } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Contact } from '../../../core/models/contact.model';
import { ContactsService } from '../../../core/services/contacts.service';

@Component({
  selector: 'app-favorites-list',
  standalone: false,
  templateUrl: './favorites-list.component.html',
})
export class FavoritesListComponent implements OnInit {
  favorites$!: Observable<Contact[]>;

  constructor(private readonly contactsService: ContactsService) {}

  ngOnInit(): void {
    this.favorites$ = this.contactsService.getAll$().pipe(
      map((contacts) => contacts.filter((c) => c.favorite)),
    );
  }

  onToggleFavorite(contact: Contact): void {
    this.contactsService.toggleFavorite(contact.id);
  }
}

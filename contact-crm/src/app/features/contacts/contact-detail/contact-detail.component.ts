import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Contact } from '../../../core/models/contact.model';
import { ContactsService } from '../../../core/services/contacts.service';
import { CategoriesService } from '../../../core/services/categories.service';

@Component({
  selector: 'app-contact-detail',
  standalone: false,
  templateUrl: './contact-detail.component.html',
})
export class ContactDetailComponent implements OnInit {
  contact?: Contact;
  categoryName = 'No category';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly contactsService: ContactsService,
    private readonly categoriesService: CategoriesService,
  ) {}

  ngOnInit(): void {
    const resolvedContact = this.route.snapshot.data['contact'] as Contact | undefined;
    if (!resolvedContact) {
      this.router.navigate(['/contacts']).catch(() => {});
      return;
    }
    this.contact = resolvedContact;

    if (this.contact.categoryId) {
      const cat = this.categoriesService.getById(this.contact.categoryId);
      this.categoryName = cat ? cat.name : 'Unknown category';
    }
  }

  onToggleFavorite(): void {
    if (!this.contact) return;
    this.contactsService.toggleFavorite(this.contact.id);
    this.contact = {
      ...this.contact,
      favorite: !this.contact.favorite,
    };
  }

  onDelete(): void {
    if (!this.contact) return;
    const confirmed = window.confirm(
      `Delete contact ${this.contact.firstName} ${this.contact.lastName} ?`,
    );
    if (!confirmed) return;

    this.contactsService.delete(this.contact.id);
    this.router.navigate(['/contacts']).catch(() => {});
  }
}

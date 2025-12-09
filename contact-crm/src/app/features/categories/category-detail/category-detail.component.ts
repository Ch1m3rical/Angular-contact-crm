import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from '../../../core/models/category.model';
import { CategoriesService } from '../../../core/services/categories.service';
import { ContactsService } from '../../../core/services/contacts.service';
import { Contact } from '../../../core/models/contact.model';

@Component({
  selector: 'app-category-detail',
  standalone: false,
  templateUrl: './category-detail.component.html',
})
export class CategoryDetailComponent implements OnInit {
  category?: Category;
  contacts: Contact[] = [];
  deleteError: string | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly categoriesService: CategoriesService,
    private readonly contactsService: ContactsService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/categories']).catch(() => {});
      return;
    }

    const cat = this.categoriesService.getById(id);
    if (!cat) {
      this.router.navigate(['/categories']).catch(() => {});
      return;
    }

    this.category = cat;
    this.contacts = this.contactsService.getSnapshot().filter((c) => c.categoryId === id);
  }

  onDeleteCategory(): void {
    if (!this.category) return;

    if (!this.categoriesService.canDeleteCategory(this.category.id)) {
      this.deleteError = 'Cannot delete category while it is used by contacts.';
      return;
    }

    const confirmed = window.confirm(
      `Delete category "${this.category.name}" ? This cannot be undone.`,
    );
    if (!confirmed) return;

    this.categoriesService.delete(this.category.id);
    this.router.navigate(['/categories']).catch(() => {});
  }
}

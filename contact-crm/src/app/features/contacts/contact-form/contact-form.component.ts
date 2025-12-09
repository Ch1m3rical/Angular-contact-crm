import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CategoriesService } from '../../../core/services/categories.service';
import { ContactsService } from '../../../core/services/contacts.service';
import { Category } from '../../../core/models/category.model';
import { Contact } from '../../../core/models/contact.model';
import { emailValidator, phoneValidator } from '../../../core/validators/custom-validators';
import { HasUnsavedChanges } from '../../../core/guards/unsaved-changes.guard';

interface ContactFormValue {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  categoryId: string | null;
  notes: string;
}

@Component({
  selector: 'app-contact-form',
  standalone: false,
  templateUrl: './contact-form.component.html',
})
export class ContactFormComponent implements OnInit, HasUnsavedChanges {
  form!: FormGroup;
  categories$!: Observable<Category[]>;
  isEditMode = false;
  currentContactId: string | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly contactsService: ContactsService,
    private readonly categoriesService: CategoriesService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.categories$ = this.categoriesService.getAll$();

    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, emailValidator]],
      phone: ['', [phoneValidator]],
      company: ['', [Validators.maxLength(100)]],
      jobTitle: ['', [Validators.maxLength(100)]],
      categoryId: [null],
      notes: ['', [Validators.maxLength(1000)]],
    });

    const resolvedContact = this.route.snapshot.data['contact'] as Contact | undefined;
    if (resolvedContact) {
      this.isEditMode = true;
      this.currentContactId = resolvedContact.id;
      const { id, favorite, createdAt, updatedAt, ...rest } = resolvedContact;
      this.form.patchValue(rest);
      this.form.markAsPristine();
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value as ContactFormValue;

    if (this.isEditMode && this.currentContactId) {
      this.contactsService.update(this.currentContactId, value);
    } else {
      this.contactsService.create(value);
    }

    this.form.markAsPristine();
    this.router.navigate(['/contacts']).catch(() => {});
  }

  hasUnsavedChanges(): boolean {
    return this.form?.dirty ?? false;
  }

  getError(controlName: string): string | null {
    const control = this.form.get(controlName);
    if (!control || !control.touched || !control.errors) {
      return null;
    }

    if (control.errors['required']) {
      return 'This field is required.';
    }
    if (control.errors['maxlength']) {
      return `Maximum length is ${control.errors['maxlength'].requiredLength} characters.`;
    }
    if (control.errors['emailInvalid']) {
      return 'Email format is invalid.';
    }
    if (control.errors['phoneInvalid']) {
      return 'Phone format is invalid.';
    }

    return 'Invalid field.';
  }
}

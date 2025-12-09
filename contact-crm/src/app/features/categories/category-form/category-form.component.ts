import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoriesService } from '../../../core/services/categories.service';
import { Category } from '../../../core/models/category.model';
import { HasUnsavedChanges } from '../../../core/guards/unsaved-changes.guard';

interface CategoryFormValue {
  name: string;
  color: string;
}

@Component({
  selector: 'app-category-form',
  standalone: false,
  templateUrl: './category-form.component.html',
})
export class CategoryFormComponent implements OnInit, HasUnsavedChanges {
  form!: FormGroup;
  isEditMode = false;
  currentCategoryId: string | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly categoriesService: CategoriesService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      color: ['#3b82f6', [Validators.required]],
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const existing = this.categoriesService.getById(id);
      if (existing) {
        this.isEditMode = true;
        this.currentCategoryId = id;
        this.form.patchValue({
          name: existing.name,
          color: existing.color,
        });
        this.form.markAsPristine();
      } else {
        this.router.navigate(['/categories']).catch(() => {});
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value as CategoryFormValue;

    if (this.isEditMode && this.currentCategoryId) {
      this.categoriesService.update(this.currentCategoryId, value);
    } else {
      this.categoriesService.create(value.name, value.color);
    }

    this.form.markAsPristine();
    this.router.navigate(['/categories']).catch(() => {});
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

    return 'Invalid field.';
  }
}

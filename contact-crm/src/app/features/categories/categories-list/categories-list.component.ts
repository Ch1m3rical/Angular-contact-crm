import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../../../core/models/category.model';
import { CategoriesService } from '../../../core/services/categories.service';

@Component({
  selector: 'app-categories-list',
  standalone: false,
  templateUrl: './categories-list.component.html',
})
export class CategoriesListComponent implements OnInit {
  categories$!: Observable<Category[]>;

  constructor(private readonly categoriesService: CategoriesService) {}

  ngOnInit(): void {
    this.categories$ = this.categoriesService.getAll$();
  }
}

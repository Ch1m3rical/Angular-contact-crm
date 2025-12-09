import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ContactsListComponent } from './features/contacts/contacts-list/contacts-list.component';
import { ContactFormComponent } from './features/contacts/contact-form/contact-form.component';
import { ContactDetailComponent } from './features/contacts/contact-detail/contact-detail.component';
import { CategoriesListComponent } from './features/categories/categories-list/categories-list.component';
import { CategoryFormComponent } from './features/categories/category-form/category-form.component';
import { CategoryDetailComponent } from './features/categories/category-detail/category-detail.component';
import { FavoritesListComponent } from './features/favorites/favorites-list/favorites-list.component';
import { UnsavedChangesGuard } from './core/guards/unsaved-changes.guard';
import { ContactResolver } from './core/resolvers/contact.resolver';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  {
    path: 'contacts',
    children: [
      { path: '', component: ContactsListComponent },
      {
        path: 'new',
        component: ContactFormComponent,
        canDeactivate: [UnsavedChangesGuard],
      },
      {
        path: ':id',
        component: ContactDetailComponent,
        resolve: { contact: ContactResolver },
      },
      {
        path: ':id/edit',
        component: ContactFormComponent,
        resolve: { contact: ContactResolver },
        canDeactivate: [UnsavedChangesGuard],
      },
    ],
  },
  {
    path: 'categories',
    children: [
      { path: '', component: CategoriesListComponent },
      {
        path: 'new',
        component: CategoryFormComponent,
        canDeactivate: [UnsavedChangesGuard],
      },
      {
        path: ':id/edit',
        component: CategoryFormComponent,
        canDeactivate: [UnsavedChangesGuard],
      },
      {
        path: ':id',
        component: CategoryDetailComponent,
      },
    ],
  },
  { path: 'favorites', component: FavoritesListComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

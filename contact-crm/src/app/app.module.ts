import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { SharedModule } from './shared/shared.module';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ContactsListComponent } from './features/contacts/contacts-list/contacts-list.component';
import { ContactFormComponent } from './features/contacts/contact-form/contact-form.component';
import { ContactDetailComponent } from './features/contacts/contact-detail/contact-detail.component';
import { CategoriesListComponent } from './features/categories/categories-list/categories-list.component';
import { CategoryFormComponent } from './features/categories/category-form/category-form.component';
import { CategoryDetailComponent } from './features/categories/category-detail/category-detail.component';
import { FavoritesListComponent } from './features/favorites/favorites-list/favorites-list.component';
import { FullNamePipe } from './core/pipes/full-name.pipe';
import { AutofocusDirective } from './core/directives/autofocus.directive';
import { HighlightPipe } from './core/pipes/highlight.pipe';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    ContactsListComponent,
    ContactFormComponent,
    ContactDetailComponent,
    CategoriesListComponent,
    CategoryFormComponent,
    CategoryDetailComponent,
    FavoritesListComponent,
    FullNamePipe,
    HighlightPipe,
    AutofocusDirective,
  ],
  imports: [BrowserModule, FormsModule, ReactiveFormsModule, SharedModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { take, tap } from 'rxjs/operators';
import { ContactsService } from '../services/contacts.service';
import { Contact } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactResolver implements Resolve<Contact | undefined> {
  constructor(
    private readonly contactsService: ContactsService,
    private readonly router: Router,
  ) {}

  resolve(route: ActivatedRouteSnapshot): Observable<Contact | undefined> {
    const id = route.paramMap.get('id');
    if (!id) {
      this.router.navigate(['/contacts']).catch(() => {});
      return of(undefined);
    }

    return this.contactsService.getById$(id).pipe(
      take(1),
      tap((contact) => {
        if (!contact) {
          this.router.navigate(['/contacts']).catch(() => {});
        }
      }),
    );
  }
}

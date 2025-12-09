import { Pipe, PipeTransform } from '@angular/core';
import { Contact } from '../models/contact.model';

@Pipe({ name: 'fullName', standalone: false })
export class FullNamePipe implements PipeTransform {
  transform(contact: Pick<Contact, 'firstName' | 'lastName'>): string {
    return `${contact.firstName} ${contact.lastName}`.trim();
  }
}

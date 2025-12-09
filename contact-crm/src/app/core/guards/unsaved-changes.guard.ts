import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { Observable } from 'rxjs';

export interface HasUnsavedChanges {
  hasUnsavedChanges: () => boolean;
}

@Injectable({ providedIn: 'root' })
export class UnsavedChangesGuard implements CanDeactivate<HasUnsavedChanges> {
  canDeactivate(component: HasUnsavedChanges): boolean | Observable<boolean> {
    if (!component.hasUnsavedChanges()) {
      return true;
    }

    return window.confirm('You have unsaved changes. Do you really want to leave this page?');
  }
}

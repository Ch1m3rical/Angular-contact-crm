import { AbstractControl, ValidationErrors } from '@angular/forms';

export function emailValidator(control: AbstractControl<string | null>): ValidationErrors | null {
  const value = control.value;
  if (!value) {
    return null;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
  return emailRegex.test(value) ? null : { emailInvalid: true };
}

export function phoneValidator(control: AbstractControl<string | null>): ValidationErrors | null {
  const value = control.value;
  if (!value) {
    return null;
  }

  const phoneRegex = /^[0-9+().\s-]{6,20}$/u;
  return phoneRegex.test(value) ? null : { phoneInvalid: true };
}

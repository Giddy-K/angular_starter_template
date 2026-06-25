import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  static email(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(control.value) ? null : { invalidEmail: true };
  }

  static passwordStrength(control: AbstractControl): ValidationErrors | null {
    const value: string = control.value ?? '';
    if (!value) return null;

    const errors: ValidationErrors = {};
    if (value.length < 8) errors['minLength'] = true;
    if (!/[A-Z]/.test(value)) errors['requiresUppercase'] = true;
    if (!/[a-z]/.test(value)) errors['requiresLowercase'] = true;
    if (!/\d/.test(value)) errors['requiresNumber'] = true;
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) errors['requiresSpecial'] = true;

    return Object.keys(errors).length > 0 ? errors : null;
  }

  static matchFields(field1: string, field2: string): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const val1 = group.get(field1)?.value;
      const val2 = group.get(field2)?.value;
      if (val1 !== val2) {
        group.get(field2)?.setErrors({ fieldsMismatch: true });
        return { fieldsMismatch: true };
      }
      return null;
    };
  }

  static noWhitespace(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    return (control.value as string).trim().length === 0 ? { whitespace: true } : null;
  }
}

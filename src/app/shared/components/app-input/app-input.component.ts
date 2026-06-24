import { Component, input, computed, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

const ERROR_MESSAGES: Record<string, (err: unknown) => string> = {
  required: () => 'This field is required',
  email: () => 'Please enter a valid email address',
  invalidEmail: () => 'Please enter a valid email address',
  minlength: (e: unknown) => `Minimum ${(e as { requiredLength: number }).requiredLength} characters`,
  maxlength: (e: unknown) => `Maximum ${(e as { requiredLength: number }).requiredLength} characters`,
  min: (e: unknown) => `Minimum value is ${(e as { min: number }).min}`,
  max: (e: unknown) => `Maximum value is ${(e as { max: number }).max}`,
  pattern: () => 'Invalid format',
  fieldsMismatch: () => 'Fields do not match',
  whitespace: () => 'Cannot be empty or whitespace',
};

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AppInputComponent),
      multi: true,
    },
  ],
  template: `
    <mat-form-field class="app-input" [class.app-input--full]="fullWidth()" appearance="outline">
      <mat-label>{{ label() }}</mat-label>

      @if (prefixIcon()) {
        <mat-icon matPrefix>{{ prefixIcon() }}</mat-icon>
      }

      <input
        matInput
        [type]="type()"
        [placeholder]="placeholder()"
        [disabled]="isDisabled"
        [value]="value"
        (input)="onInput($event)"
        (blur)="onTouched()"
      />

      @if (suffixIcon()) {
        <mat-icon matSuffix>{{ suffixIcon() }}</mat-icon>
      }

      @if (hint()) {
        <mat-hint>{{ hint() }}</mat-hint>
      }

      @if (resolvedError()) {
        <mat-error>{{ resolvedError() }}</mat-error>
      }
    </mat-form-field>
  `,
  styleUrl: './app-input.component.scss',
})
export class AppInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('');
  readonly type = input<'text' | 'email' | 'password' | 'number' | 'tel'>('text');
  readonly hint = input('');
  readonly errorMessage = input('');
  readonly prefixIcon = input('');
  readonly suffixIcon = input('');
  readonly fullWidth = input(true);
  readonly control = input<AbstractControl | null>(null);

  readonly resolvedError = computed(() => {
    const manual = this.errorMessage();
    if (manual) return manual;

    const ctrl = this.control();
    if (!ctrl || !ctrl.invalid || !ctrl.touched) return '';

    const errors = ctrl.errors;
    if (!errors) return '';

    const firstKey = Object.keys(errors)[0];
    const handler = ERROR_MESSAGES[firstKey];
    return handler ? handler(errors[firstKey]) : 'Invalid value';
  });

  value = '';
  isDisabled = false;

  onChange: (value: string) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: string): void {
    this.value = value ?? '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(this.value);
  }
}

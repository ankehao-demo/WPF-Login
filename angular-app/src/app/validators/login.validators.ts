import { AbstractControl, ValidationErrors, ValidatorFn, FormGroup } from '@angular/forms';

/**
 * Custom validators ported from WPF-Login MainWindow.xaml.cs validation methods (lines 111-158)
 * These validators implement the same validation rules as the original WPF application.
 */

/**
 * Validates that the username is not empty or whitespace only.
 * Ported from: AccountCreate validation - string.IsNullOrEmpty(Username.Text)
 */
export function usernameRequiredValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined || value.trim() === '') {
      return { usernameRequired: { message: 'Please specify a username to register.' } };
    }
    return null;
  };
}

/**
 * Validates that the password is not empty or whitespace only.
 * Ported from: AccountCreate validation - string.IsNullOrEmpty(Password.Text)
 */
export function passwordRequiredValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined || value.trim() === '') {
      return { passwordRequired: { message: 'Please specify a password to register.' } };
    }
    return null;
  };
}

/**
 * Validates that both username and password are provided.
 * Ported from: AccountCreate validation - checks both fields are not empty
 * This is a form-level validator that checks both fields together.
 */
export function bothFieldsRequiredValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const formGroup = control as FormGroup;
    const username = formGroup.get('username')?.value;
    const password = formGroup.get('password')?.value;

    const usernameEmpty = username === null || username === undefined || username.trim() === '';
    const passwordEmpty = password === null || password === undefined || password.trim() === '';

    if (usernameEmpty && passwordEmpty) {
      return {
        bothFieldsRequired: {
          message: 'Please specify a username and password to register.',
        },
      };
    }

    return null;
  };
}

/**
 * Factory function to create a validator that checks if an account already exists.
 * Ported from: AccountCreate validation - CheckAccountFolder(Username.Text, Password.Text) == true
 * 
 * In the web context, this would typically be an async validator that checks against a backend.
 * For now, this is a synchronous validator that can be used with a provided check function.
 * 
 * @param checkAccountExists - A function that returns true if the account exists
 */
export function accountExistsValidator(
  checkAccountExists: (username: string, password: string) => boolean
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const formGroup = control as FormGroup;
    const username = formGroup.get('username')?.value;
    const password = formGroup.get('password')?.value;

    if (username && password && checkAccountExists(username, password)) {
      return {
        accountExists: {
          message: 'Cannot overwrite existing account from login window.',
        },
      };
    }

    return null;
  };
}

/**
 * Validates maximum length for username/password fields.
 * Ported from: MainWindow.xaml - MaxLength="30" attribute on TextBox elements
 */
export function maxLengthValidator(maxLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value && value.length > maxLength) {
      return {
        maxLengthExceeded: {
          message: `Field cannot exceed ${maxLength} characters.`,
          maxLength,
          actualLength: value.length,
        },
      };
    }
    return null;
  };
}

/**
 * Helper function to get all validation error messages from a form group.
 * This mimics the WPF MessageBox error display behavior.
 */
export function getFormValidationErrors(formGroup: FormGroup): string[] {
  const errors: string[] = [];

  // Check form-level errors
  if (formGroup.errors) {
    Object.keys(formGroup.errors).forEach((key) => {
      const error = formGroup.errors?.[key];
      if (error?.message) {
        errors.push(error.message);
      }
    });
  }

  // Check field-level errors
  Object.keys(formGroup.controls).forEach((controlName) => {
    const control = formGroup.get(controlName);
    if (control?.errors) {
      Object.keys(control.errors).forEach((key) => {
        const error = control.errors?.[key];
        if (error?.message) {
          errors.push(error.message);
        }
      });
    }
  });

  return errors;
}

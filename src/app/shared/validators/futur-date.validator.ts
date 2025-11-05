import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function futurDateValidator(days: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // Let required validator handle empty values
    }

    // Get the date selected by the user from the form control's value
    const selectedDate = new Date(control.value);
    // Get today's date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Calculate the minimum allowed date: today + 'days'
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + days);
    minDate.setHours(0, 0, 0, 0);
    
    selectedDate.setHours(0, 0, 0, 0);

    // Check if the selected date is invalid (NaN) or if it's before the minimum allowed date
    if (isNaN(selectedDate.getTime()) || selectedDate < minDate) {
      // If invalid, return a validation error object with a specific message
      return { futureDateInvalid: 'La date doit être dans le futur, minimum ' + days + ' jours à partir d\'aujourd\'hui.' };
    }
    // If valid, return null (no errors)
    return null;
  };
}


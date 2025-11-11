import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function futurDateValidator(days: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const selectedDate = new Date(control.value);
    const today = new Date();
    const minDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    minDate.setDate(minDate.getDate() + days);

    if (isNaN(selectedDate.getTime()) || selectedDate < minDate) {
      return { futureDateInvalid: `La date doit être dans le futur, minimum ${days} jours à partir d'aujourd'hui.` };
    }
    return null;
  };
}



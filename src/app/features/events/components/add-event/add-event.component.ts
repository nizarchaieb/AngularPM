import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Event } from '../../../../models/event.model';
import { futurDateValidator } from '../../../../shared/validators/futur-date.validator';

@Component({
  selector: 'app-add-event',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-event.component.html',
  styleUrl: './add-event.component.css'
})
export class AddEventComponent implements OnInit {
  eventForm!: FormGroup;
  events: Event[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.eventForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[a-zA-Z ]+$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30),
        Validators.pattern('^[a-zA-Z ]*$')
      ]],
      date: ['', [
        Validators.required,
        futurDateValidator(7)
      ]],
      price: ['', [
        Validators.required,
        Validators.pattern('^\\d+(\\.\\d+)?$')
      ]],
      nbPlaces: ['', [
        Validators.required,
        Validators.pattern('^([1-9][0-9]?|100)$')
      ]],
      place: ['', [Validators.required]],
      imageUrl: ['']
    });
  }

  onSubmit(): void {
    if (this.eventForm.valid) {
      const formValue = this.eventForm.value;
      const newEvent: Event = {
        id: this.events.length + 1,
        title: formValue.title,
        description: formValue.description,
        date: new Date(formValue.date),
        place: formValue.place,
        price: parseFloat(formValue.price),
        organizerId: 1,
        imageUrl: formValue.imageUrl || '',
        nbPlaces: parseInt(formValue.nbPlaces),
        nbLikes: 0
      };
      
      this.events.push(newEvent);
      console.log('Event added:', newEvent);
      // In a real app, you would save to a service/store
      this.router.navigate(['/events']);
    }
  }

  getErrorMessage(fieldName: string): string {
    const control = this.eventForm.get(fieldName);
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    const errors = control.errors;

    if (errors['required']) {
      return `${this.getFieldLabel(fieldName)} est obligatoire`;
    }

    if (errors['minlength']) {
      const requiredLength = errors['minlength'].requiredLength;
      if (fieldName === 'title') {
        return `Le titre doit contenir au moins ${requiredLength} caractères`;
      }
      if (fieldName === 'description') {
        return `La description doit contenir au moins ${requiredLength} caractères`;
      }
    }

    if (errors['pattern']) {
      if (fieldName === 'title') {
        return 'Le titre doit contenir uniquement des lettres';
      }
      if (fieldName === 'description') {
        return 'La description doit contenir uniquement des lettres';
      }
      if (fieldName === 'price') {
        return 'Le prix doit être un nombre valide (chiffres et point décimal)';
      }
      if (fieldName === 'nbPlaces') {
        return 'Le nombre de places doit être entre 1 et 100';
      }
    }

    if (errors['futureDateInvalid']) {
      return errors['futureDateInvalid'];
    }

    return '';
  }

  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      title: 'Le titre',
      description: 'La description',
      date: 'La date',
      price: 'Le prix',
      nbPlaces: 'Le nombre de places',
      place: 'Le lieu',
      imageUrl: 'L\'URL de l\'image'
    };
    return labels[fieldName] || fieldName;
  }
}

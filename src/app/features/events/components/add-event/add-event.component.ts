import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EventsService } from '../../../../data-access/events.service';
import { futurDateValidator } from '../../../../shared/validators/futur-date.validator';

@Component({
  selector: 'app-add-event',
  templateUrl: './add-event.component.html',
  styleUrl: './add-event.component.css'
})
export class AddEventComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private eventsService: EventsService, private router: Router) {
    this.form = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(5), Validators.pattern(/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/)]],
      description: ['', [Validators.required, Validators.minLength(30)]],
      date: ['', [Validators.required, futurDateValidator(7)]],
      prix: ['', [Validators.required, Validators.pattern(/^\d+(\.\d+)?$/)]],
      nbPlaces: ['', [Validators.required, Validators.pattern(/^(?:[1-9]\d?|100)$/)]],
      lieu: ['', [Validators.required]],
      imageUrl: ['']
    });
  }

  getControl(name: string): AbstractControl {
    return this.form.get(name) as AbstractControl;
  }

  submit(): void {
    if (this.form.invalid) return;
    const value = this.form.value;
    let imageUrl: string = value.imageUrl || '';
    if (imageUrl && !/^https?:\/\//i.test(imageUrl) && !imageUrl.startsWith('image/')) {
      imageUrl = `image/${imageUrl}`;
    }
    this.eventsService.add({
      titre: value.titre,
      description: value.description,
      date: new Date(value.date),
      prix: Number(value.prix),
      nbPlaces: Number(value.nbPlaces),
      lieu: value.lieu,
      imageUrl,
      // defaults set in service: id, organisateurId, nbrLike
    });
    this.router.navigate(['../'], { relativeTo: this.router.routerState.root.firstChild });
  }
}



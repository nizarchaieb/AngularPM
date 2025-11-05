import { Routes } from '@angular/router';
import { ListEventComponent } from './components/list-event/list-event.component';
import { AddEventComponent } from './components/add-event/add-event.component';

export const eventsRoutes: Routes = [
  { path: '', component: ListEventComponent },
  { path: 'add', component: AddEventComponent }
];


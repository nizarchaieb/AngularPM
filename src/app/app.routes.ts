import { Routes } from '@angular/router';
import { eventsRoutes } from './features/events/events-routing.module';

export const routes: Routes = [
  { path: 'events', children: eventsRoutes },
  { path: '', redirectTo: '/events', pathMatch: 'full' }
];

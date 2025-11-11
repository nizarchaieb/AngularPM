import { Component } from '@angular/core';
import { Event } from '../../../../models/event';
import { EventsService } from '../../../../data-access/events.service';

@Component({
  selector: 'app-events-list',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent {
  searchTerm: string = '';

  constructor(private eventsService: EventsService) {}

  get events(): Event[] {
    return this.eventsService.getAll();
  }

  get filteredEvents(): Event[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.events;
    return this.events.filter(ev =>
      ev.titre.toLowerCase().includes(q) || ev.lieu.toLowerCase().includes(q)
    );
  }

  isExpired(ev: Event): boolean {
    const today = new Date();
    return ev.date.getTime() < new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  }

  like(ev: Event): void {
    if (this.isExpired(ev)) return;
    this.eventsService.like(ev.id);
  }
}




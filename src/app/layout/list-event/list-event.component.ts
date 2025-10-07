import { Component } from '@angular/core';
import { Event } from '../../models/event';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent {
  searchTerm: string = '';

  // Static events list (mock data)
  events: Event[] = [
    {
      id: 1,
      titre: 'Angular Summit',
      description: "Conférence sur Angular et l'écosystème front-end.",
      date: new Date('2025-11-10'),
      lieu: 'Tunis',
      prix: 50_000,
      organisateurId: 101,
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop',
      nbPlaces: 25,
      nbrLike: 4
    },
    {
      id: 2,
      titre: 'Web Dev Days',
      description: 'Journée dédiée aux frameworks web modernes.',
      date: new Date('2025-01-05'),
      lieu: 'Ariana',
      prix: 30_000,
      organisateurId: 102,
      imageUrl: 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=1600&auto=format&fit=crop',
      nbPlaces: 0,
      nbrLike: 3
    },
      {
      id: 3,
      titre: 'spring boot',
      description: 'Journée dédiée aux frameworks spring.',
      date: new Date('2025-11-11'),
      lieu: 'Mahdia',
      prix: 40_000,
      organisateurId: 103,
      imageUrl: 'image/spring.png',
      nbPlaces: 50,
      nbrLike: 20
    }
  ];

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
    ev.nbrLike += 1;
  }
}



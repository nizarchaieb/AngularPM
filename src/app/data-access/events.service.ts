import { Injectable } from '@angular/core';
import { Event } from '../models/event';

@Injectable({ providedIn: 'root' })
export class EventsService {
  private events: Event[] = [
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

  private readonly STORAGE_KEY = 'events_data';

  constructor() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as any[];
        // revive dates
        this.events = parsed.map(e => ({ ...e, date: new Date(e.date) }));
      } catch {
        // ignore broken localStorage
      }
    }
  }

  private persist(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.events));
  }

  getAll(): Event[] {
    return this.events;
  }

  add(partial: Partial<Event>): Event {
    const nextId = this.events.length ? Math.max(...this.events.map(e => e.id)) + 1 : 1;
    const newEvent: Event = {
      id: nextId,
      titre: partial.titre ?? '',
      description: partial.description ?? '',
      date: partial.date ?? new Date(),
      lieu: partial.lieu ?? '',
      prix: partial.prix ?? 0,
      organisateurId: 1,
      imageUrl: partial.imageUrl ?? '',
      nbPlaces: partial.nbPlaces ?? 0,
      nbrLike: 0
    };
    this.events.push(newEvent);
    this.persist();
    return newEvent;
  }

  getById(id: number): Event | undefined {
    return this.events.find(e => e.id === id);
  }

  like(id: number): void {
    const e = this.getById(id);
    if (e) {
      e.nbrLike += 1;
      this.persist();
    }
  }
}




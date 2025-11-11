import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventsService } from '../../../../data-access/events.service';
import { Event } from '../../../../models/event';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.css'
})
export class EventDetailComponent {
  event?: Event;

  constructor(private route: ActivatedRoute, private eventsService: EventsService) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.event = this.eventsService.getById(id);
  }
}




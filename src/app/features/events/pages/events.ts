import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '@core/service/api.service';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.scss',
  standalone: true,
})
export class EventsComponent implements OnInit {
  private apiService = inject(ApiService);
  constructor() {}

  ngOnInit(): void {
    this.apiService.get('/events').subscribe((res) => {
      console.log(res);
    });
  }
}

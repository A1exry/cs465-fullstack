import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Trip } from '../models/trip';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css'],
})
export class TripCard {
  @Input() trip!: Trip;

  constructor(private router: Router, private authenticationService: AuthenticationService) {}

  editTrip(trip: Trip) {
    this.router.navigate(['/edit-trip', trip.code]);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}
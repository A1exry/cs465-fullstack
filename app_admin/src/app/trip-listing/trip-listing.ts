import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './trip-listing.html',
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];

  constructor(
    private tripData: TripData,
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (data) => {
        console.log('Trips loaded:', data);
        this.trips = data || [];
      },
      error: (err) => console.error('Error loading trips:', err),
    });
  }

  isLoggedIn(): boolean { return this.authenticationService.isLoggedIn(); }
  goToAddTrip(): void { this.router.navigate(['/add-trip']); }
}
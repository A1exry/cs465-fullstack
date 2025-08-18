// src/app/edit-trip/edit-trip.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTripComponent implements OnInit {
  editForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private tripData: TripData
  ) {}

  ngOnInit(): void {
    const tripCode = localStorage.getItem('tripCode') || '';

    // Build the form (disable code so it can’t be changed)
    this.editForm = this.fb.group({
      _id: [],
      code: [{ value: tripCode, disabled: true }, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required],
    });

    if (!tripCode) {
      // No code stashed — bounce back to list
      this.router.navigate(['']);
      return;
    }

    // Load existing trip and patch form
    this.tripData.getTrip(tripCode).subscribe({
      next: (value: any) => {
        // backend returns an array; take first element
        if (Array.isArray(value) && value[0]) {
          // Normalize start to yyyy-MM-dd for the date input
          const v = { ...value[0] };
          if (v.start) {
            const d = new Date(v.start);
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            v.start = `${yyyy}-${mm}-${dd}`;
          }
          this.editForm.patchValue(v);
        }
      },
      error: err => console.log('Error loading trip:', err)
    });
  }

  get f() { return this.editForm.controls; }

  onSubmit(): void {
    this.submitted = true;
    if (this.editForm.invalid) return;

    // Include disabled controls (code) with getRawValue()
    const payload = this.editForm.getRawValue();

    this.tripData.updateTrip(payload).subscribe({
      next: () => this.router.navigate(['']),
      error: err => console.log('Error updating trip:', err)
    });
  }
}
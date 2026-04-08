// src/app/missionfilter/missionfilter.component.ts
// Allows filtering SpaceX launches by launch year via the v3 API
// COMP3133 Lab Test 2 - Student ID: 101429091

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { SpaceXApiService } from '../network/spacexapi.service';
import { Mission } from '../models/mission';

@Component({
  selector: 'app-missionfilter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatDividerModule
  ],
  templateUrl: './missionfilter.component.html',
  styleUrls: ['./missionfilter.component.scss']
})
export class MissionfilterComponent implements OnInit {

  allYears: string[] = [];
  selectedYear = '';
  missions: Mission[] = [];
  loading = false;
  initialLoading = true;
  error = '';

  constructor(
    private spaceXApi: SpaceXApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Load all missions to extract unique years for the dropdown
    this.spaceXApi.getAllLaunches().subscribe({
      next: (data: Mission[]) => {
        const years = [...new Set(data.map(m => m.launch_year))].sort();
        this.allYears = years;
        this.initialLoading = false;
      },
      error: (err: Error) => {
        this.error = err.message;
        this.initialLoading = false;
      }
    });
  }

  onYearChange(): void {
    if (!this.selectedYear) {
      this.missions = [];
      return;
    }
    this.loading = true;
    this.error = '';
    // Use the filter endpoint: GET /launches?launch_year=YYYY
    this.spaceXApi.getLaunchesByYear(this.selectedYear).subscribe({
      next: (data: Mission[]) => {
        this.missions = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  viewDetails(mission: Mission): void {
    this.router.navigate(['/details', mission.flight_number]);
  }

  clearFilter(): void {
    this.selectedYear = '';
    this.missions = [];
    this.error = '';
  }

  trackByFlight(_index: number, mission: Mission): number {
    return mission.flight_number;
  }
}

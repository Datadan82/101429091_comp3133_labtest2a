// src/app/missiondetails/missiondetails.component.ts
// Displays full details for a single SpaceX mission
// Receives flight_number via route parameter (:id)
// COMP3133 Lab Test 2 - Student ID: 101429091

import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SpaceXApiService } from '../network/spacexapi.service';
import { Mission } from '../models/mission';

@Component({
  selector: 'app-missiondetails',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatTooltipModule
  ],
  templateUrl: './missiondetails.component.html',
  styleUrls: ['./missiondetails.component.scss']
})
export class MissiondetailsComponent implements OnInit {

  /**
   * @Input() allows the parent component (missionlist) to pass a mission directly
   * if rendered as a child component.
   * When used via routing, the route param :id is used instead.
   */
  @Input() inputMission?: Mission;

  mission: Mission | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private spaceXApi: SpaceXApiService
  ) {}

  ngOnInit(): void {
    // If passed via @Input(), use that directly
    if (this.inputMission) {
      this.mission = this.inputMission;
      this.loading = false;
      return;
    }

    // Otherwise read flight number from route param
    const idParam = this.route.snapshot.paramMap.get('id');
    const flightNumber = Number(idParam);

    if (!idParam || isNaN(flightNumber)) {
      this.error = 'Invalid or missing flight number in route.';
      this.loading = false;
      return;
    }

    this.spaceXApi.getMissionDetails(flightNumber).subscribe({
      next: (data: Mission) => {
        this.mission = data;
        this.loading = false;
      },
      error: (err: Error) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/missions']);
  }

  goToFilter(): void {
    this.router.navigate(['/filter']);
  }
}

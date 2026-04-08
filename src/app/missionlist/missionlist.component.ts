// src/app/missionlist/missionlist.component.ts
// Displays all SpaceX launches from the v3 REST API
// COMP3133 Lab Test 2 - Student ID: 101429091

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { SpaceXApiService } from '../network/spacexapi.service';
import { Mission } from '../models/mission';

@Component({
  selector: 'app-missionlist',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    MatTooltipModule,
    MatChipsModule
  ],
  templateUrl: './missionlist.component.html',
  styleUrls: ['./missionlist.component.scss']
})
export class MissionlistComponent implements OnInit {

  missions: Mission[] = [];
  loading = true;
  error = '';

  constructor(
    private spaceXApi: SpaceXApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.spaceXApi.getAllLaunches().subscribe({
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

  trackByFlight(_index: number, mission: Mission): number {
    return mission.flight_number;
  }
}

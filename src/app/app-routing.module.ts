// src/app/app-routing.module.ts
// Application routes
// COMP3133 Lab Test 2 - Student ID: 101429091

import { Routes } from '@angular/router';
import { MissionlistComponent } from './missionlist/missionlist.component';
import { MissionfilterComponent } from './missionfilter/missionfilter.component';
import { MissiondetailsComponent } from './missiondetails/missiondetails.component';

export const routes: Routes = [
  { path: '',            redirectTo: 'missions', pathMatch: 'full' },
  { path: 'missions',    component: MissionlistComponent },
  { path: 'filter',      component: MissionfilterComponent },
  { path: 'details/:id', component: MissiondetailsComponent }
];

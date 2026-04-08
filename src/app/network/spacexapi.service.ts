// src/app/network/spacexapi.service.ts
// Service to fetch data from the SpaceX REST API v3
// COMP3133 Lab Test 2 - Student ID: 101429091

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { Mission } from '../models/mission';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SpaceXApiService {

  private readonly baseUrl = environment.spaceXApiBase;

  constructor(private http: HttpClient) {}

  /**
   * Fetch all SpaceX launches
   * Endpoint: GET /launches
   */
  getAllLaunches(): Observable<Mission[]> {
    return this.http.get<Mission[]>(`${this.baseUrl}/launches`).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  /**
   * Fetch launches filtered by launch year
   * Endpoint: GET /launches?launch_year=YYYY
   * @param year - 4-digit launch year string
   */
  getLaunchesByYear(year: string): Observable<Mission[]> {
    const params = new HttpParams().set('launch_year', year);
    return this.http.get<Mission[]>(`${this.baseUrl}/launches`, { params }).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  /**
   * Fetch a single mission by flight number
   * Endpoint: GET /launches/:flight_number
   * @param flightNumber - flight number of the launch
   */
  getMissionDetails(flightNumber: number): Observable<Mission> {
    return this.http.get<Mission>(`${this.baseUrl}/launches/${flightNumber}`).pipe(
      retry(2),
      catchError(this.handleError)
    );
  }

  /**
   * Get unique list of launch years from all launches
   * Used to populate the filter dropdown
   */
  getAvailableYears(): Observable<Mission[]> {
    return this.getAllLaunches().pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unknown error occurred.';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Server Error (${error.status}): ${error.message}`;
    }
    console.error('[SpaceXApiService]', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}

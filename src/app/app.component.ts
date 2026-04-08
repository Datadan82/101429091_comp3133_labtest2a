// src/app/app.component.ts
// Root application component with navigation toolbar
// COMP3133 Lab Test 2 - Student ID: 101429091

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ],
  template: `
    <mat-toolbar>
      <div class="toolbar-left">
        <mat-icon class="rocket-icon">rocket_launch</mat-icon>
        <span class="toolbar-title" routerLink="/">SpaceX Mission Explorer</span>
        <span class="student-id">101429091</span>
      </div>

      <span class="spacer"></span>

      <nav class="toolbar-nav">
        <a mat-button
           routerLink="/missions"
           routerLinkActive="nav-active"
           matTooltip="View all launches">
          <mat-icon>format_list_bulleted</mat-icon>
          <span class="nav-label">Missions</span>
        </a>
        <a mat-button
           routerLink="/filter"
           routerLinkActive="nav-active"
           matTooltip="Filter by year">
          <mat-icon>manage_search</mat-icon>
          <span class="nav-label">Filter</span>
        </a>
      </nav>
    </mat-toolbar>

    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    mat-toolbar {
      position: sticky;
      top: 0;
      z-index: 100;
      padding: 0 1.5rem;
      min-height: 56px;
    }

    .toolbar-left {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    .rocket-icon {
      color: var(--accent-orange);
      font-size: 1.4rem !important;
      animation: pulse-rocket 3s ease-in-out infinite;
    }

    @keyframes pulse-rocket {
      0%, 100% { opacity: 1; transform: translateY(0); }
      50%       { opacity: 0.7; transform: translateY(-2px); }
    }

    .toolbar-title {
      font-family: var(--font-display);
      font-size: 0.95rem;
      letter-spacing: 0.1em;
      color: var(--accent-cyan);
      text-shadow: 0 0 12px rgba(0, 212, 255, 0.5);
      cursor: pointer;
      white-space: nowrap;
    }

    .student-id {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--text-muted);
      background: rgba(0, 212, 255, 0.06);
      border: 1px solid var(--card-border);
      padding: 1px 8px;
      border-radius: 3px;
      letter-spacing: 0.06em;
    }

    .spacer { flex: 1; }

    .toolbar-nav {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .toolbar-nav a {
      color: var(--text-secondary) !important;
      font-family: var(--font-display) !important;
      font-size: 0.75rem !important;
      letter-spacing: 0.06em !important;
      border-radius: 4px;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .toolbar-nav a:hover {
      color: var(--text-primary) !important;
      background: rgba(0, 212, 255, 0.08) !important;
    }

    .toolbar-nav a.nav-active {
      color: var(--accent-cyan) !important;
      background: rgba(0, 212, 255, 0.1) !important;
      border-bottom: 2px solid var(--accent-cyan);
    }

    .nav-label {
      display: inline;
      @media (max-width: 480px) { display: none; }
    }

    main {
      position: relative;
      z-index: 1;
      min-height: calc(100vh - 56px);
    }
  `]
})
export class AppComponent {
  title = '101429091-lab-test2-comp3133';
}

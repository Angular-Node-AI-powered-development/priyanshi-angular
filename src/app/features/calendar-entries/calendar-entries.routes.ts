import { Routes } from '@angular/router';

export const calendarEntriesRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/calendar-entries/calendar-entries.component').then(
        (m) => m.CalendarEntriesComponent
      ),
  },
];

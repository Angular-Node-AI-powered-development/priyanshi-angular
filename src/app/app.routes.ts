import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/home/home.routes').then((m) => m.homeRoutes),
  },
  {
    path: 'calendar',
    loadChildren: () =>
      import('./features/calendar-entries/calendar-entries.routes').then(
        (m) => m.calendarEntriesRoutes
      ),
  },
];

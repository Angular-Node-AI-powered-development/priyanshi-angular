import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { TimeEntryApi, TimeEntriesResponse } from '../models/time-entry.model';

export type CalendarEntriesState = 'loading' | 'empty' | 'error' | 'populated';

export interface CalendarEntriesResult {
  entries: TimeEntryApi[];
  state: CalendarEntriesState;
  error?: string;
}

/**
 * Fetches time entries for the calendar. Per contract: GET /timeEntries, query start_date, end_date (snake_case).
 */
@Injectable({ providedIn: 'root' })
export class CalendarEntriesService {
  private readonly http = inject(HttpClient);

  /** Base URL for API; can be overridden via environment or injection token. */
  private readonly baseUrl = '/api';

  getTimeEntries(startDate: string, endDate: string): Observable<CalendarEntriesResult> {
    const params = new HttpParams()
      .set('start_date', startDate)
      .set('end_date', endDate);

    return this.http
      .get<TimeEntriesResponse>(`${this.baseUrl}/timeEntries`, { params })
      .pipe(
        map((res): CalendarEntriesResult => ({
          entries: res?.data ?? [],
          state: (res?.data?.length ?? 0) > 0 ? 'populated' : 'empty',
        })),
        catchError((err) =>
          of({
            entries: [],
            state: 'error' as const,
            error: err?.message ?? 'Failed to load entries',
          })
        )
      );
  }
}

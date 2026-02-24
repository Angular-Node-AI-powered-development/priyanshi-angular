import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CalendarEntriesService } from './calendar-entries.service';

describe('CalendarEntriesService', () => {
  let service: CalendarEntriesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CalendarEntriesService],
    });
    service = TestBed.inject(CalendarEntriesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('requests GET /api/timeEntries with start_date and end_date', () => {
    service.getTimeEntries('2025-02-01', '2025-02-07').subscribe((result) => {
      expect(result.state).toBe('empty');
      expect(result.entries).toEqual([]);
    });

    const req = httpMock.expectOne((r) => r.url.includes('/timeEntries'));
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('start_date')).toBe('2025-02-01');
    expect(req.request.params.get('end_date')).toBe('2025-02-07');
    req.flush({ data: [] });
  });

  it('returns populated state and entries when data is non-empty', () => {
    const apiEntry = {
      id: '1',
      user_id: 'u1',
      task_id: 't1',
      description: 'Work',
      start_time: '09:00',
      end_time: '17:00',
      date: '2025-02-03',
    };

    service.getTimeEntries('2025-02-01', '2025-02-07').subscribe((result) => {
      expect(result.state).toBe('populated');
      expect(result.entries).toHaveLength(1);
      expect(result.entries[0].id).toBe('1');
      expect(result.entries[0].description).toBe('Work');
    });

    const req = httpMock.expectOne((r) => r.url.includes('/timeEntries'));
    req.flush({ data: [apiEntry] });
  });

  it('returns empty state when response data is empty array', () => {
    service.getTimeEntries('2025-02-01', '2025-02-07').subscribe((result) => {
      expect(result.state).toBe('empty');
      expect(result.entries).toEqual([]);
    });

    const req = httpMock.expectOne((r) => r.url.includes('/timeEntries'));
    req.flush({ data: [] });
  });

  it('returns error state and message when request fails', () => {
    service.getTimeEntries('2025-02-01', '2025-02-07').subscribe((result) => {
      expect(result.state).toBe('error');
      expect(result.entries).toEqual([]);
      expect(result.error).toBeDefined();
    });

    const req = httpMock.expectOne((r) => r.url.includes('/timeEntries'));
    req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
  });
});

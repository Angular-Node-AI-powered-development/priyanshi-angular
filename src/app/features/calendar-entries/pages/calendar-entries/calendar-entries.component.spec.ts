import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CalendarEntriesComponent } from './calendar-entries.component';
import { FullCalendarModule } from '@fullcalendar/angular';

describe('CalendarEntriesComponent', () => {
  let fixture: ComponentFixture<CalendarEntriesComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CalendarEntriesComponent,
        HttpClientTestingModule,
        FullCalendarModule,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CalendarEntriesComponent);
    compiled = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('displays Calendar Entries title in header', () => {
    const title = compiled.querySelector('.calendar-title');
    expect(title?.textContent?.trim()).toBe('Calendar Entries');
  });

  it('displays metadata line in header', () => {
    const meta = compiled.querySelector('.calendar-metadata');
    expect(meta?.textContent).toContain('Ready to review');
  });

  it('has Day, Week, Month view buttons', () => {
    const viewBtns = compiled.querySelectorAll('.view-btn');
    const labels = Array.from(viewBtns).map((b) => b.textContent?.trim());
    expect(labels).toContain('Day');
    expect(labels).toContain('Week');
    expect(labels).toContain('Month');
  });

  it('has Previous and Next navigation buttons', () => {
    const navBtns = compiled.querySelectorAll('.nav-btn');
    expect(navBtns.length).toBe(2);
    expect(navBtns[0].getAttribute('aria-label')).toBe('Previous');
    expect(navBtns[1].getAttribute('aria-label')).toBe('Next');
  });

  it('has Add entry button disabled (display-only)', () => {
    const addBtn = compiled.querySelector('.add-entry-btn');
    expect(addBtn).toBeTruthy();
    expect((addBtn as HTMLButtonElement).disabled).toBe(true);
    expect(addBtn?.getAttribute('aria-disabled')).toBe('true');
  });

  it('renders full-calendar element', () => {
    const calendar = compiled.querySelector('full-calendar');
    expect(calendar).toBeTruthy();
  });
});

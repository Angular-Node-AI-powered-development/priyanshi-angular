import {
  Component,
  ViewChild,
  OnInit,
  signal,
  computed,
  inject,
} from '@angular/core';
import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventInput, DatesSetArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarEntriesService } from '../../services/calendar-entries.service';
import { TimeEntryApi } from '../../models/time-entry.model';

type ViewType = 'day' | 'week' | 'month';

function timeEntryToEvent(entry: TimeEntryApi): EventInput {
  const start = `${entry.date}T${entry.start_time}`;
  const end = `${entry.date}T${entry.end_time}`;
  const title = entry.description?.trim() || 'Entry';
  return {
    id: entry.id,
    title,
    start,
    end,
    extendedProps: {
      description: entry.description,
      start_time: entry.start_time,
      end_time: entry.end_time,
      date: entry.date,
      task_id: entry.task_id,
      project_name: entry.project_name,
      task_name: entry.task_name,
    },
    editable: false,
  };
}

function formatDateRangeForApi(start: Date, end: Date): { start_date: string; end_date: string } {
  const toYmd = (d: Date) => d.toISOString().slice(0, 10);
  return { start_date: toYmd(start), end_date: toYmd(end) };
}

@Component({
  selector: 'app-calendar-entries',
  standalone: true,
  imports: [FullCalendarModule],
  templateUrl: './calendar-entries.component.html',
  styleUrl: './calendar-entries.component.scss',
})
export class CalendarEntriesComponent implements OnInit {
  @ViewChild('calendar') calendarRef!: FullCalendarComponent;

  private readonly calendarEntriesService = inject(CalendarEntriesService);

  viewType = signal<ViewType>('week');
  state = signal<'loading' | 'empty' | 'error' | 'populated'>('loading');
  errorMessage = signal<string | null>(null);
  events = signal<EventInput[]>([]);

  calendarOptions = signal<CalendarOptions>({
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: 'timeGridWeek',
    headerToolbar: false,
    editable: false,
    droppable: false,
    slotMinTime: '00:00:00',
    slotMaxTime: '24:00:00',
    slotLabelFormat: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    },
    eventTimeFormat: {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    },
    datesSet: (arg: DatesSetArg) => this.onDatesSet(arg),
  });

  isLoading = computed(() => this.state() === 'loading');
  isEmpty = computed(() => this.state() === 'empty');
  isError = computed(() => this.state() === 'error');
  isPopulated = computed(() => this.state() === 'populated');

  get todayLabel(): string {
    return new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }

  ngOnInit(): void {
    this.updateCalendarOptionsView(this.viewType());
  }

  handlePrev(): void {
    const api = this.calendarRef?.getApi();
    if (api) api.prev();
  }

  handleNext(): void {
    const api = this.calendarRef?.getApi();
    if (api) api.next();
  }

  setView(type: ViewType): void {
    this.viewType.set(type);
    this.updateCalendarOptionsView(type);
    const api = this.calendarRef?.getApi();
    if (api) {
      const viewMap = { day: 'timeGridDay', week: 'timeGridWeek', month: 'dayGridMonth' } as const;
      api.changeView(viewMap[type]);
    }
  }

  private updateCalendarOptionsView(type: ViewType): void {
    const viewMap = { day: 'timeGridDay', week: 'timeGridWeek', month: 'dayGridMonth' } as const;
    this.calendarOptions.update((opts) => ({
      ...opts,
      initialView: viewMap[type],
    }));
  }

  private onDatesSet(arg: DatesSetArg): void {
    const { start_date, end_date } = formatDateRangeForApi(arg.start, arg.end);
    this.state.set('loading');
    this.errorMessage.set(null);
    this.calendarEntriesService.getTimeEntries(start_date, end_date).subscribe((result) => {
      this.state.set(result.state);
      if (result.error) this.errorMessage.set(result.error);
      const eventInputs = result.entries.map(timeEntryToEvent);
      this.events.set(eventInputs);
    });
  }
}

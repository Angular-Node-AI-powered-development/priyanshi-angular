/**
 * Time entry as returned by GET /timeEntries (snake_case per contract).
 */
export interface TimeEntryApi {
  id: string;
  user_id: string;
  task_id: string;
  description: string | null;
  start_time: string;
  end_time: string;
  date: string;
  project_id?: string;
  project_name?: string;
  task_name?: string;
}

export interface TimeEntriesResponse {
  data: TimeEntryApi[];
}

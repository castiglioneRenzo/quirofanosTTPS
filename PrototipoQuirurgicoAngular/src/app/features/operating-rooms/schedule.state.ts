import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScheduleStateService {
  readonly modal = signal(false);
  readonly calendar = signal(false);
  readonly selected = signal('');
}

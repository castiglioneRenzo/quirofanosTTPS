import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SurgeryWizardStateService {
  readonly step = signal(1);
  readonly calendarModal = signal(false);
}

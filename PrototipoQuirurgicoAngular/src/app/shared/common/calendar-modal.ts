import { Component, input, output } from '@angular/core';
import { BadgeComponent, ButtonComponent, ModalComponent } from '../ui';

@Component({
  selector: 'app-calendar-modal',
  imports: [BadgeComponent, ButtonComponent, ModalComponent],
  template: `
    <app-modal title="Agregar al calendario" (closed)="closed.emit()">
      <span class="eyebrow">CIRUGÍA PROGRAMADA</span>
      <div class="section-heading">Colecistectomía laparoscópica · 30/09 · 08:00 – 10:00</div>
      <p>Agregá el evento al calendario personal del cirujano a cargo.</p>
      <div class="selected-patient">
        <span class="patient-avatar">MP</span>
        <div><strong>Dr. Martín Pérez</strong><small>martin.perez@hospital.ar</small></div>
        <app-badge tone="info">Cuenta asociada</app-badge>
      </div>
      <div class="calendar-providers">
        <app-button variant="secondary" icon="calendar">Google Calendar</app-button>
        <app-button variant="secondary" icon="calendar">Apple Calendar</app-button>
      </div>
      <small class="demo-note">Demo: la integración con calendarios estará disponible en una próxima versión.</small>
      <div class="modal-actions"><app-button (clicked)="done.emit()">Listo</app-button></div>
    </app-modal>
  `,
})
export class CalendarModalComponent {
  readonly closed = output<void>();
  readonly done = output<void>();
}

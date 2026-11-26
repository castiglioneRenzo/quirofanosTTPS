import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CheckComponent,
  CrumbComponent,
  ModalComponent,
  PageHeaderComponent,
  SelectComponent,
} from '../../shared/ui';
import { CalendarModalComponent } from '../../shared/common';
import { times } from '../../data/operatingRooms';
import { ScheduleStateService } from './schedule.state';

@Component({
  selector: 'app-schedule',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CheckComponent,
    CrumbComponent,
    ModalComponent,
    PageHeaderComponent,
    SelectComponent,
    CalendarModalComponent,
  ],
  template: `
    <app-crumb [items]="['Quirófanos', reserve() ? 'Nueva reserva' : 'Cronograma']" />
    @if (reserve()) {
      <app-page-header
        title="Reservar quirófano"
        subtitle="Seleccioná paciente, sala y franja horaria."
      />
    } @else {
      <app-page-header
        title="Cronograma quirúrgico"
        subtitle="Agenda semanal del 30 de septiembre al 4 de octubre."
      >
        <ng-template #actions>
          <app-button variant="secondary">Día</app-button>
          <app-button variant="soft">Semana</app-button>
          <app-button icon="plus" (clicked)="go('/quirofanos/reservar')">Nueva reserva</app-button>
        </ng-template>
      </app-page-header>
    }
    @if (!reserve()) {
      <div class="schedule-metrics">
        <span><i class="dot blue"></i>3 quirófanos ocupados</span>
        <span><i class="dot green"></i>8 cirugías programadas</span>
        <span><i class="dot amber"></i>2 pendientes de confirmar</span>
        <app-badge tone="warning">Cierre de agenda mañana · 18:00</app-badge>
      </div>
    }
    @if (reserve()) {
      <app-card className="reserve-fields">
        <app-select label="Paciente"><option>María González</option><option>Carlos Fernández</option></app-select>
        <app-select label="Cirugía"><option>Colecistectomía laparoscópica</option></app-select>
        <app-select label="Servicio"><option>Cirugía General</option></app-select>
        <app-select label="Quirófano"><option>Quirófano 1</option><option>Quirófano 2</option></app-select>
      </app-card>
    }
    <app-card className="calendar-card">
      <div class="calendar-head">
        <span>Horario</span>
        @for (day of dayLabels; track day; let i = $index) {
          <strong [class]="i === 0 ? 'today' : ''">{{ day }}</strong>
        }
      </div>
      @for (time of times; track time; let row = $index) {
        <div class="calendar-row">
          <span>{{ time }}</span>
          @for (day of days; track day) {
            <div
              [class]="'calendar-cell ' + (isOccupied(day, row) ? 'occupied' : 'available') + ' ' + (state.selected() === (day + '-' + row) ? 'selected' : '')"
              (click)="select(day, row)"
              role="button"
              tabindex="0"
            >
              @if (isOccupied(day, row)) {
                <strong>{{ row % 2 ? 'Artroscopia' : 'Colecistectomía' }}</strong>
                <small>{{ row % 2 ? 'C. Fernández · Q2' : 'M. González · Q1' }}</small>
              }
              @if (!isOccupied(day, row) && reserve()) {
                <small>Disponible</small>
              }
            </div>
          }
        </div>
      }
    </app-card>
    @if (reserve()) {
      <app-card className="reservation-summary">
        <div>
          <span class="eyebrow">RESUMEN DE RESERVA</span>
          <div class="section-heading">{{ state.selected() ? 'Lunes 30 · 11:00–13:00' : 'Seleccioná una franja disponible' }}</div>
          <p>Quirófano 1 · María González · Dr. Martín Pérez</p>
          <app-check label="Agregar a mi calendario" />
        </div>
        <div class="header-actions">
          <app-button variant="secondary" (clicked)="go('/quirofanos/cronograma')">Cancelar</app-button>
          <app-button (clicked)="state.modal.set(true)">Confirmar reserva</app-button>
        </div>
      </app-card>
    }
    @if (state.modal()) {
      <app-modal title="¿Desea confirmar esta reserva?" (closed)="state.modal.set(false)">
        <p>Se reservará el Quirófano 1 el lunes 30 de septiembre de 11:00 a 13:00.</p>
        <div class="modal-actions">
          <app-button variant="secondary" (clicked)="state.modal.set(false)">Cancelar</app-button>
          <app-button (clicked)="confirmReservation()">Confirmar</app-button>
        </div>
      </app-modal>
    }
    @if (state.calendar()) {
      <app-calendar-modal
        (closed)="state.calendar.set(false)"
        (done)="onCalendarDone()"
      />
    }
  `,
})
export class ScheduleComponent {
  private readonly router = inject(Router);

  readonly reserve = input(false);

  protected readonly state = inject(ScheduleStateService);
  protected readonly times = times;
  protected readonly dayLabels = ['Lun 30', 'Mar 1', 'Mié 2', 'Jue 3', 'Vie 4'];
  protected readonly days = [0, 1, 2, 3, 4];

  protected isOccupied(day: number, row: number): boolean {
    return (
      (day === 0 && [0, 1, 4, 7].includes(row)) ||
      (day === 1 && [2, 5].includes(row)) ||
      (day === 2 && [0, 4].includes(row)) ||
      (day === 3 && [1, 6].includes(row))
    );
  }

  protected select(day: number, row: number): void {
    if (!this.isOccupied(day, row)) {
      this.state.selected.set(day + '-' + row);
    }
  }

  protected confirmReservation(): void {
    this.state.modal.set(false);
    this.state.calendar.set(true);
  }

  protected onCalendarDone(): void {
    this.state.calendar.set(false);
    void this.router.navigateByUrl('/quirofanos/cronograma');
  }

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  DetailRowsComponent,
  IconComponent,
  InputComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  SelectComponent,
} from '../../shared/ui';
import { CalendarModalComponent } from '../../shared/common';
import { SurgeryWizardStateService } from './surgery-wizard.state';

@Component({
  selector: 'app-surgery-wizard',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    DetailRowsComponent,
    IconComponent,
    InputComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    SelectComponent,
    CalendarModalComponent,
  ],
  template: `
    <app-crumb [items]="edit() ? ['Cirugías', 'Editar cirugía'] : ['Cirugías', 'Nueva cirugía']" />
    <app-page-header
      [title]="edit() ? 'Editar cirugía' : 'Programar nueva cirugía'"
      [subtitle]="edit() ? 'Modificá los datos de la programación seleccionada.' : 'Completá los pasos para crear una nueva programación.'"
    />
    <div class="stepper">
      @for (label of labels; track label; let i = $index) {
        <div [class]="'step ' + (state.step() >= i + 1 ? 'active' : '')">
          <span>
            @if (state.step() > i + 1) {
              <app-icon name="check" [size]="15" />
            } @else {
              {{ i + 1 }}
            }
          </span>
          <small>{{ label }}</small>
        </div>
      }
    </div>
    <app-card className="wizard-card">
      @if (state.step() === 1) {
        <app-section-title title="Seleccionar paciente" subtitle="Buscá por nombre, apellido o DNI." />
        <div class="search-large"><app-icon name="search" /><app-input placeholder="Buscar paciente..." /></div>
        <div class="selected-patient">
          <span class="patient-avatar blue">MG</span>
          <div><strong>María González</strong><small>DNI 28.456.789 · 42 años · OSDE</small></div>
          <app-badge tone="success">Seleccionada</app-badge>
        </div>
      }
      @if (state.step() === 2) {
        <app-section-title title="Datos del procedimiento" />
        <div class="form-grid">
          <app-input label="Procedimiento" value="Colecistectomía laparoscópica" [readonly]="true" />
          <app-select label="Servicio"><option>Cirugía General</option></app-select>
          <app-select label="Cirujano"><option>Dr. Martín Pérez</option></app-select>
          <app-select label="Tipo de cirugía"><option>Con internación</option><option>Ambulatoria</option></app-select>
        </div>
      }
      @if (state.step() === 3) {
        <app-section-title title="Verificación prequirúrgica" />
        <div class="readiness compact">
          <div class="readiness-icon"><app-icon name="check" /></div>
          <div>
            <div class="section-heading">Estudios completos</div>
            <p>4 de 4 estudios requeridos fueron validados.</p>
          </div>
          <app-button variant="secondary" (clicked)="go('/pacientes/1/prequirurgicos')">Ver detalle</app-button>
        </div>
      }
      @if (state.step() === 4) {
        <app-section-title title="Fecha y quirófano" />
        <div class="form-grid">
          <app-input label="Fecha" type="date" />
          <app-select label="Quirófano"><option>Quirófano 1</option><option>Quirófano 2</option></app-select>
          <app-select label="Horario"><option>08:00 – 10:00</option><option>12:00 – 14:00</option></app-select>
        </div>
      }
      @if (state.step() === 5) {
        <app-section-title title="Revisar y confirmar" />
        <div class="summary-box"><app-detail-rows [rows]="summaryRows" /></div>
      }
      <div class="wizard-actions">
        <app-button variant="secondary" (clicked)="back()">
          {{ state.step() === 1 ? 'Cancelar' : 'Volver' }}
        </app-button>
        <app-button (clicked)="next()">
          {{ state.step() === 5 ? (edit() ? 'Guardar cambios' : 'Confirmar programación') : 'Continuar' }}
        </app-button>
      </div>
    </app-card>
    @if (state.calendarModal()) {
      <app-calendar-modal
        (closed)="state.calendarModal.set(false)"
        (done)="onCalendarDone()"
      />
    }
  `,
})
export class SurgeryWizardComponent {
  private readonly router = inject(Router);

  readonly edit = input(false);

  protected readonly state = inject(SurgeryWizardStateService);
  protected readonly labels = [
    'Paciente',
    'Procedimiento',
    'Prequirúrgicos',
    'Programación',
    'Confirmación',
  ];
  protected readonly summaryRows: string[][] = [
    ['Paciente', 'María González'],
    ['Procedimiento', 'Colecistectomía laparoscópica'],
    ['Cirujano', 'Dr. Martín Pérez'],
    ['Fecha', '30/09/2025 · 08:00'],
    ['Quirófano', 'Quirófano 1'],
  ];

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }

  protected back(): void {
    if (this.state.step() === 1) {
      void this.router.navigateByUrl(this.edit() ? '/cirugias/1' : '/cirugias');
    } else {
      this.state.step.update((step) => step - 1);
    }
  }

  protected next(): void {
    if (this.state.step() === 5) {
      if (this.edit()) {
        void this.router.navigateByUrl('/cirugias/1');
      } else {
        this.state.calendarModal.set(true);
      }
    } else {
      this.state.step.update((step) => step + 1);
    }
  }

  protected onCalendarDone(): void {
    this.state.calendarModal.set(false);
    void this.router.navigateByUrl('/cirugias/1');
  }
}

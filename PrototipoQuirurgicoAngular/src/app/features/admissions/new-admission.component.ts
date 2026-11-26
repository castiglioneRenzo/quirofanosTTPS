import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  FormCardComponent,
  IconComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  TextareaComponent,
} from '../../shared/ui';

type PatientMode = 'search' | 'new';

@Component({
  selector: 'app-new-admission',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    FormCardComponent,
    IconComponent,
    InputComponent,
    PageHeaderComponent,
    SelectComponent,
    TextareaComponent,
  ],
  template: `
    @if (saved()) {
      <app-crumb [items]="['Ingresos', 'Nuevo ingreso']" />
      <app-card className="success-panel">
        <span class="success-check"><app-icon name="check" [size]="24" /></span>
        <div>
          <div class="page-title">Ingreso registrado correctamente</div>
          <p>El ingreso de {{ patient() }} fue incorporado al circuito quirúrgico.</p>
        </div>
        <div class="header-actions">
          <app-button variant="secondary" (clicked)="go('/ingresos')">Ver ingresos</app-button>
          <app-button (clicked)="reset()">Registrar otro ingreso</app-button>
        </div>
      </app-card>
    } @else {
      <app-crumb [items]="['Ingresos', 'Nuevo ingreso']" />
      <app-page-header
        title="Registrar ingreso"
        subtitle="Buscá un paciente existente o cargá sus datos para continuar con el ingreso."
      />
      <app-form-card title="1. Identificar paciente" subtitle="El ingreso debe quedar asociado a un paciente." number="01">
        <div class="choice-tabs">
          <button [class]="patientMode() === 'search' ? 'choice active' : 'choice'" (click)="setMode('search')">
            <app-icon name="search" />
            <span><strong>Paciente existente</strong><small>Buscar en el padrón</small></span>
          </button>
          <button [class]="patientMode() === 'new' ? 'choice active' : 'choice'" (click)="setMode('new')">
            <app-icon name="plus" />
            <span><strong>Nuevo paciente</strong><small>Cargar datos personales</small></span>
          </button>
        </div>
        @if (patientMode() === 'search') {
          <div class="patient-search-result">
            <app-input
              label="Buscar por nombre, apellido o DNI"
              [value]="patient()"
              placeholder="Ej. María González"
              (valueChange)="patient.set($event)"
            />
            <div class="selected-patient">
              <span class="patient-avatar blue">MG</span>
              <div><strong>María González</strong><small>DNI 28.456.789 · 42 años · OSDE 210</small></div>
              <app-badge tone="success">Paciente encontrado</app-badge>
            </div>
          </div>
        } @else {
          <div class="form-grid">
            <app-input label="Apellido" placeholder="Ej. González" />
            <app-input label="Nombres" placeholder="Ej. María Elena" />
            <app-input label="DNI" placeholder="00.000.000" />
            <app-input label="Fecha de nacimiento" type="date" />
            <app-input label="Teléfono" placeholder="+54 11 0000 0000" />
            <app-select label="Obra social">
              <option>Seleccionar cobertura</option>
              <option>OSDE</option>
              <option>IOMA</option>
              <option>PAMI</option>
            </app-select>
          </div>
        }
      </app-form-card>
      <app-form-card
        title="2. Datos del ingreso"
        subtitle="Completá la información clínica y administrativa de la admisión."
        number="02"
      >
        <div class="form-grid">
          <app-input label="Fecha de registro" type="date" [value]="'2025-09-30'" [readonly]="true" />
          <app-input label="Contacto" placeholder="Nombre y teléfono de contacto" />
          <app-select label="Especialidad">
            <option>Cirugía General</option>
            <option>Traumatología</option>
            <option>Ginecología</option>
            <option>Urología</option>
          </app-select>
          <app-textarea label="Diagnóstico" placeholder="Descripción del diagnóstico..." />
          <app-select label="Grado de urgencia">
            <option>Seleccionar urgencia</option>
            <option>Emergencia</option>
            <option>Urgente</option>
            <option>Programado</option>
          </app-select>
          <app-select label="Riesgo quirúrgico">
            <option>Seleccionar riesgo</option>
            <option>ASA I</option>
            <option>ASA II</option>
            <option>ASA III</option>
            <option>ASA IV</option>
          </app-select>
          <app-select label="Cirujano tratante">
            <option>Dr. Martín Pérez</option>
            <option>Dra. Lucía Ruiz</option>
            <option>Dr. Pablo Romero</option>
          </app-select>
          <app-textarea label="Descripción" placeholder="Motivo y detalle del ingreso..." />
          <app-textarea label="Comentarios" placeholder="Observaciones adicionales..." />
        </div>
      </app-form-card>
      <div class="form-actions">
        <app-button variant="secondary" (clicked)="go('/ingresos')">Cancelar</app-button>
        <app-button icon="check" (clicked)="register()">Registrar ingreso</app-button>
      </div>
    }
  `,
})
export class NewAdmissionComponent {
  private readonly router = inject(Router);
  protected readonly patientMode = signal<PatientMode>('search');
  protected readonly patient = signal('María González');
  protected readonly saved = signal(false);

  protected setMode(mode: PatientMode): void {
    this.patientMode.set(mode);
  }

  protected register(): void {
    this.saved.set(true);
  }

  protected reset(): void {
    this.saved.set(false);
    this.patientMode.set('search');
  }

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

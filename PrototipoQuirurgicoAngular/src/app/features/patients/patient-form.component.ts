import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  ButtonComponent,
  CrumbComponent,
  FormCardComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  TextareaComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-patient-form',
  imports: [
    ButtonComponent,
    CrumbComponent,
    FormCardComponent,
    InputComponent,
    PageHeaderComponent,
    SelectComponent,
    TextareaComponent,
  ],
  template: `
    <app-crumb [items]="['Pacientes', 'Nuevo paciente']" />
    <app-page-header title="Nuevo paciente" subtitle="Completá los datos para registrar un paciente en el sistema." />
    <app-form-card title="Datos personales" number="01">
      <div class="form-grid">
        <app-input label="Apellido" placeholder="Ej. González" />
        <app-input label="Nombres" placeholder="Ej. María Elena" />
        <app-input label="DNI" placeholder="00.000.000" />
        <app-select label="Género">
          <option>Seleccionar</option>
          <option>Femenino</option>
          <option>Masculino</option>
          <option>Otro</option>
        </app-select>
        <app-input label="Fecha de nacimiento" type="date" />
        <app-input label="Edad" [value]="'42 años'" [readonly]="true" />
        <app-input label="Localidad" placeholder="Seleccionar localidad" />
      </div>
    </app-form-card>
    <app-form-card title="Información de contacto" number="02">
      <div class="form-grid">
        <app-input label="Teléfono" placeholder="+54 11 0000 0000" />
        <app-input label="Email" placeholder="paciente@email.com" type="email" />
        <app-input label="Contacto alternativo / familiar" placeholder="Nombre y teléfono" />
      </div>
    </app-form-card>
    <app-form-card title="Cobertura médica" number="03">
      <div class="form-grid">
        <app-select label="Obra social">
          <option>Seleccionar cobertura</option>
          <option>OSDE</option>
          <option>IOMA</option>
          <option>PAMI</option>
        </app-select>
        <app-input label="Número de afiliado" placeholder="Número de credencial" />
      </div>
    </app-form-card>
    <app-form-card title="Información médica inicial" number="04">
      <div class="form-grid">
        <app-textarea label="Antecedentes patológicos" placeholder="Ingresar antecedentes relevantes..." />
        <app-textarea label="Medicación habitual" placeholder="Ingresar medicación habitual..." />
        <app-textarea label="Comentarios" placeholder="Observaciones adicionales..." />
      </div>
    </app-form-card>
    <div class="form-actions">
      <app-button variant="secondary" (clicked)="go('/pacientes')">Cancelar</app-button>
      <app-button (clicked)="go('/pacientes/1')">Guardar paciente</app-button>
    </div>
  `,
})
export class PatientFormComponent {
  private readonly router = inject(Router);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  IconComponent,
  InputComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  SelectComponent,
  TableComponent,
} from '../../shared/ui';
import { PatientLinkComponent } from '../../shared/common';

@Component({
  selector: 'app-consultations',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    IconComponent,
    InputComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    SelectComponent,
    TableComponent,
    PatientLinkComponent,
  ],
  template: `
    <app-crumb [items]="['Consultas']" />
    <app-page-header title="Consultas" subtitle="Buscá información clínica y administrativa en todo el sistema." />
    <app-card className="search-hero">
      <span class="search-hero-icon"><app-icon name="search" [size]="24" /></span>
      <app-input placeholder="Buscar paciente, DNI, cirugía, médico..." />
      <app-button>Buscar</app-button>
    </app-card>
    <app-card className="advanced">
      <app-section-title title="Filtros avanzados" />
      <div class="form-grid">
        <app-select label="Servicio"><option>Todos</option></app-select>
        <app-select label="Especialidad"><option>Todas</option></app-select>
        <app-select label="Cirujano"><option>Todos</option></app-select>
        <app-select label="Obra social"><option>Todas</option></app-select>
        <app-input label="Diagnóstico" placeholder="Buscar diagnóstico" />
        <app-input label="Fecha" type="date" />
        <app-select label="Estado"><option>Todos</option></app-select>
        <app-select label="Prioridad"><option>Todas</option></app-select>
      </div>
    </app-card>
    <app-card>
      <app-section-title title="Resultados recientes" />
      <app-table [headers]="['Tipo', 'Resultado', 'Información', 'Estado', '']">
        <ng-template #body>
          <tr>
            <td>Paciente</td>
            <td><app-patient-link /></td>
            <td>DNI 28.456.789 · OSDE</td>
            <td><app-badge tone="info">En preparación</app-badge></td>
            <td><app-button variant="ghost" (clicked)="go('/pacientes/1')">Abrir</app-button></td>
          </tr>
          <tr>
            <td>Cirugía</td>
            <td>Colecistectomía laparoscópica</td>
            <td>María González · 30/09/2025</td>
            <td><app-badge tone="success">Confirmada</app-badge></td>
            <td><app-button variant="ghost" (clicked)="go('/cirugias/1')">Abrir</app-button></td>
          </tr>
          <tr>
            <td>Profesional</td>
            <td>Dr. Martín Pérez</td>
            <td>Cirugía General · Cirujano</td>
            <td><app-badge tone="success">Activo</app-badge></td>
            <td><app-button variant="ghost">Abrir</app-button></td>
          </tr>
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class ConsultationsComponent {
  private readonly router = inject(Router);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

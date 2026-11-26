import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  PageHeaderComponent,
  TableComponent,
} from '../../shared/ui';
import { FiltersComponent, PatientLinkComponent } from '../../shared/common';

@Component({
  selector: 'app-admitted',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    PageHeaderComponent,
    TableComponent,
    FiltersComponent,
    PatientLinkComponent,
  ],
  template: `
    <app-crumb [items]="['Seguimiento', 'Pacientes internados']" />
    <app-page-header title="Pacientes internados" subtitle="Seguimiento postoperatorio durante la internación." />
    <app-filters />
    <app-card>
      <app-table
        [headers]="['Paciente', 'Cirugía', 'Fecha cirugía', 'Habitación', 'Días', 'Última evolución', 'Médico', 'Estado', '']"
      >
        <ng-template #body>
          <tr>
            <td><app-patient-link /></td>
            <td>Colecistectomía</td>
            <td>30/09/2025</td>
            <td>302</td>
            <td>1</td>
            <td>Hoy · 08:15</td>
            <td>Dr. Martín Pérez</td>
            <td><app-badge tone="success">Favorable</app-badge></td>
            <td><app-button (clicked)="go('/cirugias/1/evolucion')">Registrar evolución</app-button></td>
          </tr>
          <tr>
            <td><app-patient-link name="Jorge López" /></td>
            <td>Colectomía</td>
            <td>28/09/2025</td>
            <td>218</td>
            <td>3</td>
            <td>Ayer · 14:30</td>
            <td>Dra. Lucía Ruiz</td>
            <td><app-badge tone="warning">En observación</app-badge></td>
            <td><app-button variant="secondary" (clicked)="go('/cirugias/1/evolucion')">Registrar evolución</app-button></td>
          </tr>
          <tr>
            <td><app-patient-link name="Miguel Sánchez" /></td>
            <td>Ureteroscopía</td>
            <td>29/09/2025</td>
            <td>405</td>
            <td>2</td>
            <td>Ayer · 10:15</td>
            <td>Dr. Javier Mora</td>
            <td><app-badge tone="success">Favorable</app-badge></td>
            <td><app-button variant="secondary" (clicked)="go('/cirugias/1/evolucion')">Registrar evolución</app-button></td>
          </tr>
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class AdmittedComponent {
  private readonly router = inject(Router);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import {
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  PageHeaderComponent,
  TableComponent,
} from '../../shared/ui';
import { PatientLinkComponent } from '../../shared/common';

@Component({
  selector: 'app-ambulatory',
  imports: [ButtonComponent, CardComponent, CrumbComponent, PageHeaderComponent, TableComponent, PatientLinkComponent],
  template: `
    @if (!embedded()) {
      <app-crumb [items]="['Seguimiento', 'Ambulatorio']" />
      <app-page-header title="Seguimiento ambulatorio" subtitle="Visitas posteriores al alta y próximos controles.">
        <ng-template #actions>
          <app-button icon="plus" (clicked)="go('/pacientes/1/seguimiento/nuevo')">Nueva visita</app-button>
        </ng-template>
      </app-page-header>
    }
    <app-card>
      <app-table [headers]="['Fecha', 'Paciente', 'Médico', 'Comentario', 'Tratamiento', 'Próximo control']">
        <ng-template #body>
          <tr>
            <td>14/10/2025</td>
            <td><app-patient-link /></td>
            <td>Dr. Martín Pérez</td>
            <td>Control posoperatorio favorable.</td>
            <td>Continuar cuidados</td>
            <td>En 30 días</td>
          </tr>
          <tr>
            <td>10/10/2025</td>
            <td><app-patient-link name="Carlos Fernández" /></td>
            <td>Dra. Lucía Ruiz</td>
            <td>Buena movilidad articular.</td>
            <td>Kinesiología</td>
            <td>24/10/2025</td>
          </tr>
          <tr>
            <td>08/10/2025</td>
            <td><app-patient-link name="Ana Martínez" /></td>
            <td>Dr. Martín Pérez</td>
            <td>Herida en buen estado.</td>
            <td>Alta de curaciones</td>
            <td>Sin control</td>
          </tr>
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class AmbulatoryComponent {
  private readonly router = inject(Router);
  readonly embedded = input(false);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  IconComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  TableComponent,
} from '../../shared/ui';
import { PatientLinkComponent } from '../../shared/common';
import { admissions } from '../../data/admissions';
import type { Tone } from '../../models';

@Component({
  selector: 'app-admissions-list',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    IconComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    TableComponent,
    PatientLinkComponent,
  ],
  template: `
    <app-crumb [items]="['Ingresos']" />
    <app-page-header
      title="Ingresos"
      subtitle="Registrá y consultá los ingresos de pacientes al circuito quirúrgico."
    >
      <ng-template #actions>
        <app-button icon="plus" (clicked)="go('/ingresos/nuevo')">Registrar ingreso</app-button>
      </ng-template>
    </app-page-header>
    <app-card>
      <app-section-title title="Ingresos recientes" subtitle="Últimos pacientes incorporados al circuito quirúrgico." />
      <app-table [headers]="['Fecha de registro', 'Paciente', 'Descripción', 'Especialidad', 'Urgencia', 'Estado', '']">
        <ng-template #body>
          @for (entry of entries; track entry.date) {
            <tr>
              <td>{{ entry.date }}</td>
              <td><app-patient-link [name]="entry.patient" /></td>
              <td>{{ entry.description }}</td>
              <td>{{ entry.service }}</td>
              <td><app-badge [tone]="urgencyTone(entry.urgency)">{{ entry.urgency }}</app-badge></td>
              <td><app-badge tone="info">{{ entry.status }}</app-badge></td>
              <td><app-button variant="ghost">Ver detalle <app-icon name="arrow" [size]="14" /></app-button></td>
            </tr>
          }
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class AdmissionsListComponent {
  private readonly router = inject(Router);
  protected readonly entries = admissions;

  protected urgencyTone(urgency: string): Tone {
    return urgency === 'Alta' ? 'danger' : 'warning';
  }

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

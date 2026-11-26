import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  IconComponent,
  PageHeaderComponent,
  PaginationComponent,
  TableComponent,
} from '../../shared/ui';
import { FiltersComponent, PatientLinkComponent } from '../../shared/common';
import { patients } from '../../data/patients';
import type { Tone } from '../../models';

@Component({
  selector: 'app-patients-list',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    IconComponent,
    PageHeaderComponent,
    PaginationComponent,
    TableComponent,
    FiltersComponent,
    PatientLinkComponent,
  ],
  template: `
    <app-crumb [items]="waiting() ? ['Pacientes', 'Lista de espera'] : ['Pacientes']" />
    <app-page-header
      [title]="waiting() ? 'Lista de espera quirúrgica' : 'Pacientes'"
      [subtitle]="waiting() ? 'Pacientes pendientes de programación y estado de preparación.' : 'Administrá pacientes y consultá su información clínica.'"
    >
      <ng-template #actions>
        <app-button variant="secondary" icon="search">Buscar</app-button>
        <app-button icon="plus" (clicked)="go(waiting() ? '/cirugias/nueva' : '/pacientes/nuevo')">
          {{ waiting() ? 'Agregar a lista' : 'Nuevo paciente' }}
        </app-button>
      </ng-template>
    </app-page-header>
    <app-filters [wait]="waiting()" />
    <app-card>
      <div class="results-bar">
        <span><strong>{{ waiting() ? '24' : '128' }} pacientes</strong> encontrados</span>
        <span>Ordenar por: <strong>{{ waiting() ? 'Prioridad' : 'Apellido' }}</strong></span>
      </div>
      <app-table [headers]="waiting() ? waitingHeaders : headers">
        <ng-template #body>
          @for (p of entries; track p.dni; let i = $index) {
            @if (waiting()) {
              <tr>
                <td>{{ i === 0 ? '18/09/2025' : (20 + i) + '/09/2025' }}</td>
                <td><app-patient-link [name]="p.name" /></td>
                <td>{{ p.diagnosis }}</td>
                <td>{{ i === 0 ? 'Colecistectomía laparoscópica' : waitingSurgeries[i - 1] }}</td>
                <td>{{ p.service }}</td>
                <td>{{ i % 2 ? 'Dra. Lucía Ruiz' : 'Dr. Martín Pérez' }}</td>
                <td><app-badge [tone]="waitingPriorityTone(p.priority)">{{ p.priority }}</app-badge></td>
                <td>
                  @if (i === 0 || i === 4) {
                    <app-badge tone="success">Completos</app-badge>
                  } @else {
                    <app-badge tone="warning">Pendientes</app-badge>
                  }
                </td>
                <td><app-badge tone="info">{{ p.status }}</app-badge></td>
              </tr>
            } @else {
              <tr>
                <td><app-patient-link [name]="p.name" /></td>
                <td>{{ p.dni }}</td>
                <td>{{ p.age }} años</td>
                <td>{{ p.insurance }}</td>
                <td>{{ p.service }}</td>
                <td>{{ p.diagnosis }}</td>
                <td><app-badge [tone]="priorityTone(p.priority)">{{ p.priority }}</app-badge></td>
                <td><app-badge tone="info">{{ p.status }}</app-badge></td>
                <td><app-button variant="ghost" (clicked)="go('/pacientes/1')">Ver detalle <app-icon name="arrow" [size]="14" /></app-button></td>
              </tr>
            }
          }
        </ng-template>
      </app-table>
      <app-pagination />
    </app-card>
  `,
})
export class PatientsListComponent {
  private readonly router = inject(Router);
  readonly waiting = input(false);

  protected readonly entries = patients;
  protected readonly waitingSurgeries = ['Artroscopia', 'Histerectomía', 'Ureteroscopía', 'Hernioplastia'];
  protected readonly headers = [
    'Paciente',
    'DNI',
    'Edad',
    'Obra social',
    'Servicio',
    'Diagnóstico',
    'Prioridad',
    'Estado',
    '',
  ];
  protected readonly waitingHeaders = [
    'Registro',
    'Paciente',
    'Diagnóstico',
    'Cirugía',
    'Servicio',
    'Cirujano',
    'Prioridad',
    'Prequirúrgicos',
    'Estado',
  ];

  protected waitingPriorityTone(priority: string): Tone {
    return priority === 'Alta' ? 'danger' : 'warning';
  }

  protected priorityTone(priority: string): Tone {
    return priority === 'Alta' ? 'danger' : priority === 'Media' ? 'warning' : 'neutral';
  }

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

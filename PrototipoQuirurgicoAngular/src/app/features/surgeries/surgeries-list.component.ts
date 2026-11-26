import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  TableComponent,
} from '../../shared/ui';
import { DeleteSurgeryModalComponent, FiltersComponent, PatientLinkComponent } from '../../shared/common';
import { patients } from '../../data/patients';

@Component({
  selector: 'app-surgeries-list',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    TableComponent,
    DeleteSurgeryModalComponent,
    FiltersComponent,
    PatientLinkComponent,
  ],
  template: `
    <app-crumb [items]="['Cirugías']" />
    <app-page-header
      title="Cirugías"
      subtitle="Consultá y gestioná las atenciones quirúrgicas."
    >
      <ng-template #actions>
        <app-button icon="plus" (clicked)="go('/cirugias/nueva')">Nueva cirugía</app-button>
      </ng-template>
    </app-page-header>
    <app-filters />
    <app-card>
      <app-section-title title="Cirugías programadas" />
      <app-table [headers]="headers">
        <ng-template #body>
          @for (p of patients.slice(0, 4); track $index; let i = $index) {
            <tr>
              <td>{{ 30 + i }}/09 · {{ 8 + i * 2 }}:00</td>
              <td><app-patient-link [name]="p.name" /></td>
              <td>{{ procedures[i] }}</td>
              <td>{{ p.service }}</td>
              <td>{{ i % 2 ? 'Dra. Lucía Ruiz' : 'Dr. Martín Pérez' }}</td>
              <td>Q{{ i + 1 }}</td>
              <td>
                @if (i === 0) {
                  <app-badge tone="success">Confirmada</app-badge>
                } @else {
                  <app-badge tone="info">Programada</app-badge>
                }
              </td>
              <td>
                <div class="row-actions">
                  <app-button variant="ghost" (clicked)="go('/cirugias/1')">Ver detalle</app-button>
                  <app-button
                    variant="ghost"
                    [iconOnly]="true"
                    icon="edit"
                    title="Editar"
                    (clicked)="go('/cirugias/1/editar')"
                  />
                  <app-button
                    variant="ghost"
                    [iconOnly]="true"
                    icon="trash"
                    title="Eliminar"
                    className="btn-danger-ghost"
                    (clicked)="toDelete.set(i)"
                  />
                </div>
              </td>
            </tr>
          }
        </ng-template>
      </app-table>
    </app-card>
    @if (toDelete() !== null) {
      <app-delete-surgery-modal
        (closed)="toDelete.set(null)"
        (confirmed)="confirmDelete()"
      />
    }
  `,
})
export class SurgeriesListComponent {
  private readonly router = inject(Router);

  protected readonly patients = patients;
  protected readonly headers: string[] = [
    'Fecha',
    'Paciente',
    'Procedimiento',
    'Servicio',
    'Cirujano',
    'Quirófano',
    'Estado',
    '',
  ];
  protected readonly procedures = [
    'Colecistectomía laparoscópica',
    'Artroscopia',
    'Histerectomía',
    'Ureteroscopía',
  ];
  protected readonly toDelete = signal<number | null>(null);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }

  protected confirmDelete(): void {
    this.toDelete.set(null);
    void this.router.navigateByUrl('/cirugias');
  }
}

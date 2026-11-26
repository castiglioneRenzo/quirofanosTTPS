import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FiltersComponent } from '../../shared/common';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  PageHeaderComponent,
  TableComponent,
} from '../../shared/ui';

interface UserRow {
  lastName: string;
  firstName: string;
  email: string;
  specialty: string;
  service: string;
  role: string;
}

@Component({
  selector: 'app-users-list',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    FiltersComponent,
    PageHeaderComponent,
    TableComponent,
  ],
  template: `
    <app-crumb [items]="['Administración', 'Usuarios']" />
    <app-page-header title="Usuarios" subtitle="Administrá el equipo, sus roles y permisos.">
      <ng-template #actions>
        <app-button icon="plus" (clicked)="newUser()">Nuevo usuario</app-button>
      </ng-template>
    </app-page-header>
    <app-filters />
    <app-card>
      <app-table [headers]="headers">
        <ng-template #body>
          @for (user of users; track user.email) {
            <tr>
              <td>{{ user.lastName }}</td>
              <td>{{ user.firstName }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.specialty }}</td>
              <td>{{ user.service }}</td>
              <td>{{ user.role }}</td>
              <td><app-badge tone="success">Activo</app-badge></td>
              <td><app-button variant="ghost">Ver · Editar · Permisos</app-button></td>
            </tr>
          }
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class UsersListComponent {
  protected readonly headers = [
    'Apellido',
    'Nombre',
    'Email',
    'Especialidad',
    'Servicio',
    'Cargo',
    'Estado',
    'Acciones',
  ];
  protected readonly users: readonly UserRow[] = [
    {
      lastName: 'Pérez',
      firstName: 'Martín',
      email: 'martin.perez@hospital.ar',
      specialty: 'Cirugía General',
      service: 'Cirugía General',
      role: 'Cirujano',
    },
    {
      lastName: 'Ruiz',
      firstName: 'Lucía',
      email: 'lucia.ruiz@hospital.ar',
      specialty: 'Cirugía General',
      service: 'Cirugía General',
      role: 'R4',
    },
    {
      lastName: 'Romero',
      firstName: 'Pablo',
      email: 'pablo.romero@hospital.ar',
      specialty: 'Anestesiología',
      service: 'Anestesia',
      role: 'Jefe',
    },
  ];
  private readonly router = inject(Router);

  protected newUser(): void {
    void this.router.navigateByUrl('/administracion/usuarios/nuevo');
  }
}

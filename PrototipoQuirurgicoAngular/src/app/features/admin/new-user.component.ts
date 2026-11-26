import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { permissions } from '../../data/admin';
import {
  ButtonComponent,
  CheckComponent,
  CrumbComponent,
  FormCardComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-new-user',
  imports: [
    ButtonComponent,
    CheckComponent,
    CrumbComponent,
    FormCardComponent,
    InputComponent,
    PageHeaderComponent,
    SelectComponent,
  ],
  template: `
    <app-crumb [items]="['Administración', 'Usuarios', 'Nuevo usuario']" />
    <app-page-header
      title="Nuevo usuario"
      subtitle="Creá un perfil y asignale los permisos necesarios."
    />
    <app-form-card title="Información personal" number="01">
      <div class="form-grid">
        <app-input label="Apellido" />
        <app-input label="Nombres" />
        <app-input label="Email" type="email" />
        <app-select label="Especialidad">
          <option>Cirugía General</option>
          <option>Anestesiología</option>
        </app-select>
        <app-select label="Servicio">
          <option>Cirugía General</option>
        </app-select>
        <app-select label="Cargo">
          <option>R1</option>
          <option>R2</option>
          <option>R3</option>
          <option>R4</option>
          <option>Cirujano</option>
          <option>Jefe</option>
          <option>Administrativo</option>
        </app-select>
      </div>
    </app-form-card>
    <app-form-card title="Roles y permisos" number="02">
      <div class="permissions">
        @for (permission of permissions; track permission; let i = $index) {
          <app-check [label]="permission" [checked]="i % 2 === 0" />
        }
      </div>
    </app-form-card>
    <div class="form-actions">
      <app-button variant="secondary" (clicked)="cancel()">Cancelar</app-button>
      <app-button (clicked)="cancel()">Crear usuario</app-button>
    </div>
  `,
})
export class NewUserComponent {
  protected readonly permissions = permissions;
  private readonly router = inject(Router);

  protected cancel(): void {
    void this.router.navigateByUrl('/administracion/usuarios');
  }
}

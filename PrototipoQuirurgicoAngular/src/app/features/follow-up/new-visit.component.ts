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
  selector: 'app-new-visit',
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
    <app-crumb [items]="['Pacientes', 'María González', 'Nueva visita']" />
    <app-page-header title="Nueva visita ambulatoria" subtitle="Registrá el control posterior al alta." />
    <app-form-card title="Datos de la visita" number="01">
      <div class="form-grid">
        <app-input label="Fecha" type="date" />
        <app-select label="Médico"><option>Dr. Martín Pérez</option></app-select>
        <app-textarea label="Comentario" placeholder="Evolución y hallazgos del control..." />
        <app-textarea label="Tratamiento posible" placeholder="Indicaciones o cambios..." />
        <app-input label="Próximo control" type="date" />
      </div>
    </app-form-card>
    <div class="form-actions">
      <app-button variant="secondary" (clicked)="go('/seguimiento/ambulatorio')">Cancelar</app-button>
      <app-button (clicked)="go('/seguimiento/ambulatorio')">Registrar visita</app-button>
    </div>
  `,
})
export class NewVisitComponent {
  private readonly router = inject(Router);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

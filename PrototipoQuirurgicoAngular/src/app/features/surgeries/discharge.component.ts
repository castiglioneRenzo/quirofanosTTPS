import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  ButtonComponent,
  CrumbComponent,
  FormCardComponent,
  IconComponent,
  InputComponent,
  PageHeaderComponent,
  SelectComponent,
  TextareaComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-discharge',
  imports: [
    ButtonComponent,
    CrumbComponent,
    FormCardComponent,
    IconComponent,
    InputComponent,
    PageHeaderComponent,
    SelectComponent,
    TextareaComponent,
  ],
  template: `
    <app-crumb [items]="['Cirugías', 'Colecistectomía', 'Alta médica']" />
    <app-page-header title="Alta médica" subtitle="María González · Colecistectomía laparoscópica" />
    <app-form-card title="Datos del alta" number="01">
      <div class="form-grid">
        <app-input label="Fecha de alta" type="date" />
        <app-select label="Médico que otorga el alta"><option>Dr. Martín Pérez</option></app-select>
      </div>
    </app-form-card>
    <app-form-card title="Epicrisis" number="02">
      <div class="ai-panel">
        <span class="ai-icon"><app-icon name="sparkles" /></span>
        <div>
          <strong>Generar epicrisis con IA</strong>
          <p>Creá un borrador a partir del diagnóstico, procedimiento y evoluciones registradas.</p>
        </div>
        <app-button icon="sparkles" (clicked)="go('/cirugias/1/epicrisis')">Generar borrador</app-button>
      </div>
      <app-textarea label="Epicrisis" placeholder="Ingresá o generá el resumen de alta..." />
    </app-form-card>
    <app-form-card title="Indicaciones al alta" number="03">
      <div class="form-grid">
        <app-textarea label="Medicación" />
        <app-textarea label="Cuidados" />
        <app-textarea label="Controles" />
        <app-textarea label="Signos de alarma" />
        <app-textarea label="Recomendaciones" />
      </div>
    </app-form-card>
    <div class="form-actions">
      <app-button variant="secondary">Guardar borrador</app-button>
      <app-button (clicked)="go('/seguimiento/ambulatorio')">Finalizar alta</app-button>
    </div>
  `,
})
export class DischargeComponent {
  private readonly router = inject(Router);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

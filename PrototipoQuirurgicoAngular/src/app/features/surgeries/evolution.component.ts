import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  FormCardComponent,
  InputComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  SelectComponent,
  TextareaComponent,
} from '../../shared/ui';
import { TimelineComponent } from '../../shared/common';

@Component({
  selector: 'app-evolution',
  imports: [
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    FormCardComponent,
    InputComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    SelectComponent,
    TextareaComponent,
    TimelineComponent,
  ],
  template: `
    <app-crumb [items]="['Cirugías', 'Colecistectomía', 'Evolución']" />
    <app-page-header
      title="Evolución postoperatoria"
      subtitle="María González · Habitación 302"
    >
      <ng-template #actions>
        <app-button variant="secondary" (clicked)="go('/cirugias/1/alta')">Registrar alta</app-button>
        <app-button icon="plus" (clicked)="form.set(!form())">Registrar evolución</app-button>
      </ng-template>
    </app-page-header>
    @if (form()) {
      <app-form-card title="Nueva evolución" number="HOY">
        <div class="form-grid">
          <app-input label="Día" type="date" />
          <app-input label="Habitación" value="302" [readonly]="true" />
          <app-select label="Médico"><option>Dr. Martín Pérez</option></app-select>
          <app-textarea label="Evolución" placeholder="Describa el estado y evolución del paciente..." />
          <app-textarea label="Tratamiento postquirúrgico" placeholder="Indicaciones y tratamiento..." />
          <app-textarea label="Tratamiento de base" placeholder="Medicación habitual..." />
        </div>
        <div class="form-actions">
          <app-button variant="secondary" (clicked)="form.set(false)">Cancelar</app-button>
          <app-button (clicked)="form.set(false)">Guardar evolución</app-button>
        </div>
      </app-form-card>
    }
    <app-card>
      <app-section-title title="Historial de evolución" subtitle="Registro clínico durante la internación" />
      <app-timeline />
    </app-card>
  `,
})
export class EvolutionComponent {
  private readonly router = inject(Router);

  protected readonly form = signal(false);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

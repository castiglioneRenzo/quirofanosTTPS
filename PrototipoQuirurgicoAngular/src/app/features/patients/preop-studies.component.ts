import { Component, inject, input } from '@angular/core';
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

@Component({
  selector: 'app-preop-studies',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    IconComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    TableComponent,
  ],
  template: `
    @if (!embedded()) {
      <app-crumb [items]="['Pacientes', 'María González', 'Prequirúrgicos']" />
      <app-page-header title="Estudios prequirúrgicos" subtitle="María González · Colecistectomía laparoscópica">
        <ng-template #actions>
          <app-button (clicked)="go('/cirugias/nueva')">Programar cirugía</app-button>
        </ng-template>
      </app-page-header>
    }
    <app-card className="readiness">
      <div class="readiness-icon"><app-icon name="check" /></div>
      <div>
        <span class="eyebrow">PREPARACIÓN COMPLETA</span>
        <div class="section-heading">Paciente listo para programación</div>
        <p>Todos los estudios requeridos fueron realizados y validados.</p>
      </div>
      <strong>4 de 4</strong>
    </app-card>
    <app-card>
      <app-section-title title="Estudios requeridos" subtitle="Última actualización: hoy, 09:20" />
      <app-table [headers]="['Estudio', 'Estado', 'Fecha', 'Resultado', 'Validado por']">
        <ng-template #body>
          <tr>
            <td>Laboratorio completo</td>
            <td><app-badge tone="success">Validado</app-badge></td>
            <td>26/09/2025</td>
            <td>Sin hallazgos relevantes</td>
            <td>Dra. Fernández</td>
          </tr>
          <tr>
            <td>Electrocardiograma</td>
            <td><app-badge tone="success">Validado</app-badge></td>
            <td>27/09/2025</td>
            <td>Ritmo sinusal normal</td>
            <td>Dr. Molina</td>
          </tr>
          <tr>
            <td>Radiografía de tórax</td>
            <td><app-badge tone="success">Validado</app-badge></td>
            <td>27/09/2025</td>
            <td>Sin particularidades</td>
            <td>Dra. Silva</td>
          </tr>
          <tr>
            <td>Evaluación anestésica</td>
            <td><app-badge tone="success">Validado</app-badge></td>
            <td>29/09/2025</td>
            <td>ASA II</td>
            <td>Dr. Romero</td>
          </tr>
        </ng-template>
      </app-table>
    </app-card>
  `,
})
export class PreopStudiesComponent {
  private readonly router = inject(Router);
  readonly embedded = input(false);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

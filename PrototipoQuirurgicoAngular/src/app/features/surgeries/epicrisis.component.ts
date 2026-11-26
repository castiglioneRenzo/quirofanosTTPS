import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  DetailRowsComponent,
  IconComponent,
  PageHeaderComponent,
  SectionTitleComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-epicrisis',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    DetailRowsComponent,
    IconComponent,
    PageHeaderComponent,
    SectionTitleComponent,
  ],
  template: `
    <app-crumb [items]="['Cirugías', 'Alta', 'Epicrisis asistida']" />
    <app-page-header
      title="Borrador de epicrisis"
      subtitle="Revisá cuidadosamente el contenido antes de aceptarlo."
    >
      <ng-template #actions><app-badge tone="info">Borrador generado por IA</app-badge></ng-template>
    </app-page-header>
    <div class="ai-warning">
      <app-icon name="sparkles" />
      <div>
        <strong>Contenido asistido</strong>
        <p>La IA genera únicamente un borrador. La revisión y validación final corresponde al profesional tratante.</p>
      </div>
    </div>
    <div class="epicrisis-grid">
      <app-card>
        <app-section-title title="Información disponible" />
        <app-detail-rows [rows]="informationRows" />
        <div class="source-block">
          <strong>Tratamientos registrados</strong>
          <p>Analgesia, hidratación, control de herida y progresión de dieta.</p>
        </div>
      </app-card>
      <app-card className="draft">
        <app-section-title title="Borrador de epicrisis">
          <ng-template #action><app-badge tone="warning">Sin validar</app-badge></ng-template>
        </app-section-title>
        <div class="draft-section">
          <strong>Motivo de ingreso</strong>
          <p>Paciente de 42 años que ingresa para resolución quirúrgica programada de colelitiasis sintomática.</p>
        </div>
        <div class="draft-section">
          <strong>Procedimiento</strong>
          <p>Se realiza colecistectomía laparoscópica sin complicaciones intraoperatorias.</p>
        </div>
        <div class="draft-section">
          <strong>Evolución</strong>
          <p>Presenta evolución postoperatoria favorable, afebril, hemodinámicamente estable y con buena tolerancia oral.</p>
        </div>
        <div class="draft-section">
          <strong>Indicaciones</strong>
          <p>Continuar analgesia según pauta, cuidados de heridas y control por consultorio externo en 7 días.</p>
        </div>
      </app-card>
    </div>
    <div class="form-actions spaced">
      <app-button variant="secondary" (clicked)="go('/cirugias/1/alta')">Volver</app-button>
      <div>
        <app-button variant="secondary" icon="sparkles">Regenerar borrador</app-button>
        <app-button variant="secondary">Editar</app-button>
        <app-button (clicked)="go('/cirugias/1/alta')">Aceptar borrador</app-button>
      </div>
    </div>
  `,
})
export class EpicrisisComponent {
  private readonly router = inject(Router);

  protected readonly informationRows: string[][] = [
    ['Diagnóstico', 'Colelitiasis sintomática'],
    ['Procedimiento', 'Colecistectomía laparoscópica'],
    ['Fecha', '30/09/2025'],
    ['Evoluciones', '2 registros'],
    ['Estudios', '4 validados'],
  ];

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

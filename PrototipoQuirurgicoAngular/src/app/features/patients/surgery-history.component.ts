import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  IconComponent,
  PageHeaderComponent,
} from '../../shared/ui';

@Component({
  selector: 'app-surgery-history',
  imports: [BadgeComponent, ButtonComponent, CardComponent, CrumbComponent, IconComponent, PageHeaderComponent],
  template: `
    @if (!embedded()) {
      <app-crumb [items]="['Pacientes', 'María González', 'Historia quirúrgica']" />
      <app-page-header title="Historia quirúrgica" subtitle="Atenciones y procedimientos de María González" />
    }
    <div class="surgery-list">
      <app-card className="surgery-item">
        <span class="surgery-date">30<span>SEP<br />2025</span></span>
        <div class="surgery-info">
          <div><app-badge tone="info">Programada</app-badge><app-badge tone="neutral">Internación</app-badge></div>
          <div class="section-heading">Colecistectomía laparoscópica</div>
          <p>Colelitiasis sintomática</p>
          <small>Cirugía General · Dr. Martín Pérez · Quirófano 1</small>
        </div>
        <app-button variant="secondary" (clicked)="go('/cirugias/1')">Ver detalle <app-icon name="arrow" [size]="14" /></app-button>
      </app-card>
      <app-card className="surgery-item">
        <span class="surgery-date muted">12<span>JUN<br />2019</span></span>
        <div class="surgery-info">
          <div><app-badge tone="success">Realizada</app-badge><app-badge tone="neutral">Ambulatoria</app-badge></div>
          <div class="section-heading">Resección de lesión cutánea</div>
          <p>Nevus melanocítico benigno</p>
          <small>Dermatología · Dra. Sofía Costa</small>
        </div>
        <app-button variant="secondary">Ver detalle <app-icon name="arrow" [size]="14" /></app-button>
      </app-card>
    </div>
  `,
})
export class SurgeryHistoryComponent {
  private readonly router = inject(Router);
  readonly embedded = input(false);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

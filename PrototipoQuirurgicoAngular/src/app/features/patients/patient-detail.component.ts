import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  DetailRowsComponent,
  IconComponent,
  SectionTitleComponent,
  TabsComponent,
} from '../../shared/ui';
import { TimelineComponent } from '../../shared/common';
import { patientTabs } from '../../data/patients';
import { PreopStudiesComponent } from './preop-studies.component';
import { SurgeryHistoryComponent } from './surgery-history.component';

@Component({
  selector: 'app-patient-detail',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    DetailRowsComponent,
    IconComponent,
    SectionTitleComponent,
    TabsComponent,
    TimelineComponent,
    PreopStudiesComponent,
    SurgeryHistoryComponent,
  ],
  template: `
    <app-crumb [items]="['Pacientes', 'María González']" />
    <app-card className="patient-hero">
      <div class="patient-main">
        <span class="large-avatar">MG</span>
        <div>
          <div class="patient-name">María González</div>
          <div class="patient-meta"><span>DNI 28.456.789</span><span>42 años</span><span>Femenino</span><span>OSDE 210</span></div>
        </div>
        <app-badge tone="info">En preparación</app-badge>
      </div>
      <div class="header-actions">
        <app-button variant="secondary">Editar paciente</app-button>
        <app-button (clicked)="go('/cirugias/nueva')">Programar cirugía</app-button>
      </div>
    </app-card>
    <app-tabs [items]="tabs" [active]="tab()" (changed)="tab.set($event)" />
    @if (tab() === 'Información personal') {
      <div class="detail-grid">
        <app-card>
          <app-section-title title="Datos personales" />
          <app-detail-rows [rows]="personalRows" />
        </app-card>
        <app-card>
          <app-section-title title="Contacto y cobertura" />
          <app-detail-rows [rows]="contactRows" />
        </app-card>
      </div>
    }
    @if (tab() === 'Antecedentes') {
      <div class="detail-grid">
        <app-card>
          <app-section-title title="Antecedentes patológicos" />
          <p>Hipertensión arterial controlada. Sin antecedentes quirúrgicos de relevancia.</p>
        </app-card>
        <app-card>
          <app-section-title title="Medicación y alergias" />
          <app-detail-rows [rows]="allergyRows" />
        </app-card>
      </div>
    }
    @if (tab() === 'Cirugías') {
      <app-surgery-history [embedded]="true" />
    }
    @if (tab() === 'Estudios') {
      <app-preop-studies [embedded]="true" />
    }
    @if (tab() === 'Seguimiento') {
      <app-card>
        <app-section-title title="Historial de seguimiento" />
        <app-timeline [compact]="true" />
      </app-card>
    }
    <app-card className="active-surgery">
      <div>
        <span class="eyebrow">ATENCIÓN QUIRÚRGICA ACTIVA</span>
        <div class="section-heading">Colecistectomía laparoscópica</div>
        <p>Colelitiasis sintomática · Cirugía General</p>
      </div>
      <div class="active-status">
        <app-badge tone="success">Prequirúrgicos completos</app-badge>
        <app-button (clicked)="go('/cirugias/1')">Ver cirugía <app-icon name="arrow" [size]="15" /></app-button>
      </div>
    </app-card>
  `,
})
export class PatientDetailComponent {
  private readonly router = inject(Router);
  protected readonly tab = signal('Información personal');
  protected readonly tabs = patientTabs;
  protected readonly personalRows = [
    ['Nombre completo', 'María Elena González'],
    ['DNI', '28.456.789'],
    ['Fecha de nacimiento', '12 de marzo de 1983'],
    ['Género', 'Femenino'],
    ['Localidad', 'La Plata, Buenos Aires'],
  ];
  protected readonly contactRows = [
    ['Teléfono', '+54 221 555-0184'],
    ['Email', 'maria.gonzalez@email.com'],
    ['Contacto familiar', 'Pablo González · +54 221 555-0162'],
    ['Obra social', 'OSDE 210'],
    ['N.º afiliado', '28-456789-01'],
  ];
  protected readonly allergyRows = [
    ['Medicación habitual', 'Losartán 50 mg / día'],
    ['Alergias', 'Niega alergias conocidas'],
    ['Tabaquismo', 'No'],
  ];

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

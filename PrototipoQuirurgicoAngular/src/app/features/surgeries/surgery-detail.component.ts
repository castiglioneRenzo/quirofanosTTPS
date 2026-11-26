import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  CrumbComponent,
  DetailRowsComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  TabsComponent,
} from '../../shared/ui';
import { DeleteSurgeryModalComponent } from '../../shared/common';
import { PreopStudiesComponent } from '../patients/preop-studies.component';
import { AmbulatoryComponent } from '../follow-up/ambulatory.component';

@Component({
  selector: 'app-surgery-detail',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    CrumbComponent,
    DetailRowsComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    TabsComponent,
    DeleteSurgeryModalComponent,
    PreopStudiesComponent,
    AmbulatoryComponent,
  ],
  template: `
    <app-crumb [items]="['Cirugías', 'Colecistectomía laparoscópica']" />
    <div class="surgery-header">
      <div>
        <app-badge tone="success">Confirmada</app-badge>
        <app-page-header
          title="Colecistectomía laparoscópica"
          subtitle="María González · DNI 28.456.789"
        />
      </div>
      <div class="header-actions">
        <app-button variant="secondary" (clicked)="go('/cirugias/1/evolucion')">Ver evolución</app-button>
        <app-button variant="secondary" icon="edit" (clicked)="go('/cirugias/1/editar')">Editar</app-button>
        <app-button variant="danger" icon="trash" (clicked)="confirmDelete.set(true)">Eliminar</app-button>
        <app-button (clicked)="go('/cirugias/1/alta')">Registrar alta</app-button>
      </div>
    </div>
    <div class="mini-stats">
      <div><span>Fecha y hora</span><strong>30 sep · 08:00</strong></div>
      <div><span>Quirófano</span><strong>Quirófano 1</strong></div>
      <div><span>Servicio</span><strong>Cirugía General</strong></div>
      <div><span>Cirujano</span><strong>Dr. Martín Pérez</strong></div>
    </div>
    <app-tabs [items]="tabs" [active]="tab()" (changed)="selectTab($event)" />
    @if (tab() === 'Resumen') {
      <div class="detail-grid">
        <app-card>
          <app-section-title title="Información clínica" />
          <app-detail-rows [rows]="clinicalRows" />
        </app-card>
        <app-card>
          <app-section-title title="Equipo quirúrgico" />
          <app-detail-rows [rows]="teamRows" />
        </app-card>
      </div>
    }
    @if (tab() === 'Prequirúrgicos') {
      <app-preop-studies [embedded]="true" />
    }
    @if (tab() === 'Programación') {
      <app-card>
        <app-section-title title="Programación" />
        <app-detail-rows [rows]="schedulingRows" />
      </app-card>
    }
    @if (tab() === 'Seguimiento ambulatorio') {
      <app-ambulatory [embedded]="true" />
    }
    @if (confirmDelete()) {
      <app-delete-surgery-modal
        (closed)="confirmDelete.set(false)"
        (confirmed)="confirmDeletion()"
      />
    }
  `,
})
export class SurgeryDetailComponent {
  private readonly router = inject(Router);

  protected readonly tabs = [
    'Resumen',
    'Prequirúrgicos',
    'Programación',
    'Evolución',
    'Epicrisis',
    'Seguimiento ambulatorio',
  ];
  protected readonly clinicalRows: string[][] = [
    ['Diagnóstico', 'Colelitiasis sintomática'],
    ['Procedimiento', 'Colecistectomía laparoscópica'],
    ['Tipo de cirugía', 'Con internación'],
    ['Riesgo quirúrgico', 'ASA II'],
    ['Prioridad', 'Alta'],
  ];
  protected readonly teamRows: string[][] = [
    ['Cirujano principal', 'Dr. Martín Pérez'],
    ['Ayudante', 'Dra. Lucía Ruiz'],
    ['Anestesiólogo', 'Dr. Pablo Romero'],
    ['Instrumentador', 'Marcos Díaz'],
  ];
  protected readonly schedulingRows: string[][] = [
    ['Quirófano', 'Quirófano 1'],
    ['Fecha', '30 de septiembre de 2025'],
    ['Horario', '08:00 – 10:00'],
    ['Duración estimada', '2 horas'],
    ['Estado', 'Confirmada'],
  ];
  protected readonly tab = signal('Resumen');
  protected readonly confirmDelete = signal(false);

  protected selectTab(tab: string): void {
    this.tab.set(tab);
    if (tab === 'Evolución') {
      void this.router.navigateByUrl('/cirugias/1/evolucion');
    }
    if (tab === 'Epicrisis') {
      void this.router.navigateByUrl('/cirugias/1/epicrisis');
    }
  }

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }

  protected confirmDeletion(): void {
    this.confirmDelete.set(false);
    void this.router.navigateByUrl('/cirugias');
  }
}

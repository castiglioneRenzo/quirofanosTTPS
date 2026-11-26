import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  BadgeComponent,
  ButtonComponent,
  CardComponent,
  IconComponent,
  PageHeaderComponent,
  SectionTitleComponent,
  StatCardComponent,
  TableComponent,
} from '../../shared/ui';
import { FollowComponent, PatientLinkComponent } from '../../shared/common';
import { quickActions } from '../../data/navigation';

@Component({
  selector: 'app-dashboard',
  imports: [
    BadgeComponent,
    ButtonComponent,
    CardComponent,
    IconComponent,
    PageHeaderComponent,
    SectionTitleComponent,
    StatCardComponent,
    TableComponent,
    FollowComponent,
    PatientLinkComponent,
  ],
  template: `
    <app-page-header
      eyebrow="LUNES, 30 DE SEPTIEMBRE"
      title="Buenos días, Dr. García"
      subtitle="Este es el resumen de la actividad quirúrgica de hoy."
    >
      <ng-template #actions>
        <app-button icon="plus" (clicked)="go('/cirugias/nueva')">Programar cirugía</app-button>
      </ng-template>
    </app-page-header>
    <div class="stats-grid">
      <app-stat-card icon="calendar" value="8" label="Cirugías programadas" meta="2 pendientes de confirmar" />
      <app-stat-card icon="clock" value="24" label="En lista de espera" meta="5 con prioridad alta" tone="cyan" />
      <app-stat-card icon="bed" value="12" label="Pacientes internados" meta="3 altas previstas hoy" tone="green" />
      <app-stat-card icon="clipboard" value="7" label="Seguimientos pendientes" meta="Requieren atención" tone="amber" />
      <app-stat-card icon="activity" value="3 / 4" label="Quirófanos ocupados" meta="75% de ocupación" tone="purple" />
    </div>
    <app-section-title title="Acciones rápidas" subtitle="Accesos directos a las tareas más frecuentes" />
    <div class="quick-grid">
      @for (action of quickActionItems; track action[1]) {
        <app-card className="quick-card">
          <div class="quick-click" (click)="go(action[3])" role="button" tabindex="0">
            <span class="quick-icon"><app-icon [name]="action[0]" /></span>
            <div><strong>{{ action[1] }}</strong><small>{{ action[2] }}</small></div>
            <app-icon name="arrow" [size]="16" />
          </div>
        </app-card>
      }
    </div>
    <div class="dashboard-columns">
      <app-card>
        <app-section-title title="Próximas cirugías" subtitle="Cronograma de hoy">
          <ng-template #action>
            <app-button variant="ghost" (clicked)="go('/quirofanos/cronograma')">Ver cronograma <app-icon name="arrow" [size]="15" /></app-button>
          </ng-template>
        </app-section-title>
        <app-table [headers]="['Hora', 'Paciente', 'Procedimiento', 'Quirófano', 'Estado']">
          <ng-template #body>
            <tr>
              <td>08:00</td>
              <td><app-patient-link name="María González" /></td>
              <td>Colecistectomía laparoscópica</td>
              <td>Q1</td>
              <td><app-badge tone="success">Confirmada</app-badge></td>
            </tr>
            <tr>
              <td>10:30</td>
              <td><app-patient-link name="Carlos Fernández" /></td>
              <td>Artroscopia de rodilla</td>
              <td>Q2</td>
              <td><app-badge tone="warning">En revisión</app-badge></td>
            </tr>
            <tr>
              <td>12:00</td>
              <td><app-patient-link name="Laura Rodríguez" /></td>
              <td>Histerectomía</td>
              <td>Q3</td>
              <td><app-badge tone="info">Preparación</app-badge></td>
            </tr>
            <tr>
              <td>15:30</td>
              <td><app-patient-link name="Ana Martínez" /></td>
              <td>Hernioplastia inguinal</td>
              <td>Q1</td>
              <td><app-badge tone="neutral">Pendiente</app-badge></td>
            </tr>
          </ng-template>
        </app-table>
      </app-card>
      <app-card>
        <app-section-title title="Seguimientos pendientes">
          <ng-template #action>
            <app-button variant="ghost" (clicked)="go('/seguimiento/internados')">Ver todos</app-button>
          </ng-template>
        </app-section-title>
        <div class="follow-list">
          <app-follow initials="MG" name="María González" room="Hab. 302" time="Hace 18 h" tone="blue" />
          <app-follow initials="JL" name="Jorge López" room="Hab. 218" time="Ayer, 14:30" tone="green" />
          <app-follow initials="MS" name="Miguel Sánchez" room="Hab. 405" time="Ayer, 10:15" tone="purple" />
          <app-follow initials="AR" name="Ana Ruiz" room="Hab. 310" time="Hace 24 h" tone="amber" />
        </div>
      </app-card>
    </div>
  `,
})
export class DashboardComponent {
  private readonly router = inject(Router);
  protected readonly quickActionItems = quickActions;

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

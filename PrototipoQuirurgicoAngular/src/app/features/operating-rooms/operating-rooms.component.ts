import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { BadgeComponent, ButtonComponent, CardComponent, CrumbComponent, PageHeaderComponent } from '../../shared/ui';
import { rooms } from '../../data/operatingRooms';

@Component({
  selector: 'app-operating-rooms',
  imports: [BadgeComponent, ButtonComponent, CardComponent, CrumbComponent, PageHeaderComponent],
  template: `
    <app-crumb [items]="['Quirófanos']" />
    <app-page-header title="Quirófanos" subtitle="Estado actual y próxima actividad de las salas.">
      <ng-template #actions>
        <app-button variant="secondary" (clicked)="go('/quirofanos/cronograma')">Ver cronograma</app-button>
        <app-button icon="plus" (clicked)="go('/quirofanos/reservar')">Nueva reserva</app-button>
      </ng-template>
    </app-page-header>
    <div class="room-grid">
      @for (r of rooms; track r[0]; let i = $index) {
        <app-card className="room-card">
          <div class="room-top">
            <span class="room-number">Q{{ i + 1 }}</span>
            @if (r[2] === 'Disponible') {
              <app-badge tone="success">{{ r[2] }}</app-badge>
            } @else if (r[2] === 'Limpieza') {
              <app-badge tone="warning">{{ r[2] }}</app-badge>
            } @else {
              <app-badge tone="info">{{ r[2] }}</app-badge>
            }
          </div>
          <div class="section-heading">{{ r[0] }}</div>
          <p>{{ r[1] }}</p>
          <div class="room-details">
            <span>Próxima cirugía</span><strong>{{ r[3] }}</strong>
            <span>Servicio asignado</span><strong>{{ r[4] }}</strong>
          </div>
          <app-button variant="secondary" (clicked)="go('/quirofanos/cronograma')">Ver agenda</app-button>
        </app-card>
      }
    </div>
    <app-card className="emergency-room">
      <span class="room-number disabled">Q5</span>
      <div>
        <div class="section-heading">Quirófano 5 — Reservado para emergencias</div>
        <p>Solo visible como referencia. No admite reservas desde el sistema.</p>
      </div>
      <app-badge tone="danger">Solo emergencias</app-badge>
    </app-card>
  `,
})
export class OperatingRoomsComponent {
  private readonly router = inject(Router);

  protected readonly rooms = rooms;

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

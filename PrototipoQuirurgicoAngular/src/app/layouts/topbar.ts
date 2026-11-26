import { Component, inject, input, output, signal } from '@angular/core';
import { Router } from '@angular/router';
import { BadgeComponent, ButtonComponent, IconComponent, InputComponent, NoticeComponent } from '../shared/ui';

@Component({
  selector: 'app-topbar',
  imports: [BadgeComponent, ButtonComponent, IconComponent, InputComponent, NoticeComponent],
  template: `
    <header class="topbar">
      <app-button variant="ghost" icon="menu" className="mobile-menu" (clicked)="menu.emit()">Menú</app-button>
      <div class="top-search">
        <app-icon name="search" />
        <app-input placeholder="Buscar paciente, DNI, cirugía..." />
        <kbd>⌘ K</kbd>
      </div>
      <div class="top-actions">
        <div class="icon-button" (click)="toggleNotifications()" role="button" tabindex="0">
          <app-icon name="bell" /><span class="notification-dot"></span>
        </div>
        <div class="user-menu" (click)="toggleProfile()" role="button" tabindex="0">
          <span class="avatar">MG</span>
          <div><strong>Dr. Martín García</strong><small>Cirugía General</small></div>
          <app-icon name="chevron" [size]="15" />
        </div>
      </div>
      @if (notifications()) {
        <div class="popover notifications">
          <div class="popover-title">Notificaciones <app-badge tone="info">3 nuevas</app-badge></div>
          <app-notice time="Hace 8 min" text="Estudios validados — María González" />
          <app-notice time="Hace 25 min" text="Cambio de horario — Quirófano 2" />
          <app-notice time="Hoy, 08:15" text="Evolución pendiente — Hab. 302" />
        </div>
      }
      @if (profile()) {
        <div class="popover profile-pop">
          <div class="profile-summary">
            <span class="avatar">MG</span>
            <div><strong>Dr. Martín García</strong><small>martin.garcia@hospital.ar</small></div>
          </div>
          <div class="popover-link">Mi perfil</div>
          <div class="popover-link">Preferencias</div>
          <div class="popover-link" (click)="logout()">Cerrar sesión</div>
        </div>
      }
    </header>
  `,
})
export class TopbarComponent {
  readonly menu = output<void>();
  protected readonly notifications = signal(false);
  protected readonly profile = signal(false);
  private readonly router = inject(Router);

  protected toggleNotifications(): void {
    this.notifications.update((value) => !value);
  }

  protected toggleProfile(): void {
    this.profile.update((value) => !value);
  }

  protected logout(): void {
    void this.router.navigateByUrl('/login');
  }
}

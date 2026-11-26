import { Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { navItems } from '../data/navigation';
import { IconComponent } from '../shared/ui';
import { LogoComponent } from './logo';

@Component({
  selector: 'app-sidebar',
  imports: [IconComponent, LogoComponent],
  template: `
    @if (open()) {
      <div class="sidebar-overlay" (click)="closed.emit()"></div>
    }
    <aside [class]="'sidebar ' + (open() ? 'open' : '')">
      <app-logo />
      <nav class="nav">
        <span class="nav-label">MENÚ PRINCIPAL</span>
        @for (item of items; track item.path) {
          <div
            [class]="'nav-item ' + (isActive(item.path) ? 'active' : '')"
            (click)="go(item.path)"
            role="button"
            tabindex="0"
          >
            <app-icon [name]="item.icon" />
            <span>{{ item.label }}</span>
            @if (item.label === 'Pacientes') {
              <span class="nav-count">24</span>
            }
          </div>
        }
      </nav>
      <div class="sidebar-help">
        <span class="help-icon">?</span>
        <div><strong>¿Necesitás ayuda?</strong><small>Centro de soporte</small></div>
        <app-icon name="arrow" [size]="16" />
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  readonly open = input(false);
  readonly closed = output<void>();
  protected readonly items = navItems;
  private readonly router = inject(Router);
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );
  private readonly activePrefix = computed(() => this.path().split('/').slice(0, 2).join('/'));

  protected isActive(path: string): boolean {
    return this.activePrefix().startsWith(path.split('/').slice(0, 2).join('/'));
  }

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
    this.closed.emit();
  }
}

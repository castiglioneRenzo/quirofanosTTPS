import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent, CardComponent, IconComponent } from '../shared/ui';

@Component({
  selector: 'app-not-found',
  imports: [ButtonComponent, CardComponent, IconComponent],
  template: `
    <app-card className="empty-state">
      <span class="empty-icon"><app-icon name="search" [size]="28" /></span>
      <div class="page-title">No encontramos esta pantalla</div>
      <p>La ruta solicitada no existe en el prototipo.</p>
      <app-button (clicked)="go()">Volver al dashboard</app-button>
    </app-card>
  `,
})
export class NotFoundComponent {
  private readonly router = inject(Router);

  protected go(): void {
    void this.router.navigateByUrl('/dashboard');
  }
}

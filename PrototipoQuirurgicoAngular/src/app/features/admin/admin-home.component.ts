import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { adminOptions } from '../../data/admin';
import { CardComponent, CrumbComponent, IconComponent, PageHeaderComponent } from '../../shared/ui';

@Component({
  selector: 'app-admin-home',
  imports: [CardComponent, CrumbComponent, IconComponent, PageHeaderComponent],
  template: `
    <app-crumb [items]="['Administración']" />
    <app-page-header
      title="Administración"
      subtitle="Configuración de usuarios y entidades básicas del sistema."
    />
    <div class="admin-grid">
      @for (option of options; track option[0]) {
        <app-card className="admin-option">
          <div (click)="go(option[2])" role="button" tabindex="0">
            <span class="quick-icon"><app-icon [name]="option[3]" /></span>
            <div>
              <div class="section-heading">{{ option[0] }}</div>
              <p>{{ option[1] }}</p>
            </div>
            <app-icon name="arrow" />
          </div>
        </app-card>
      }
    </div>
  `,
})
export class AdminHomeComponent {
  protected readonly options = adminOptions;
  private readonly router = inject(Router);

  protected go(path: string): void {
    void this.router.navigateByUrl(path);
  }
}

import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { IconComponent } from '../shared/ui';

@Component({
  selector: 'app-logo',
  imports: [IconComponent],
  template: `
    <div class="logo" (click)="go()" role="button" tabindex="0">
      <span class="logo-mark"><app-icon name="activity" [size]="22" /></span>
      @if (!compact()) {
        <span><strong>Rossi</strong><small>Gestión quirúrgica</small></span>
      }
    </div>
  `,
})
export class LogoComponent {
  readonly compact = input(false);
  private readonly router = inject(Router);

  protected go(): void {
    void this.router.navigateByUrl('/dashboard');
  }
}

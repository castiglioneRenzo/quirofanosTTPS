import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { IconComponent } from './icon';

@Component({
  selector: 'app-crumb',
  imports: [IconComponent],
  template: `
    <div class="breadcrumbs">
      <span (click)="go()">Inicio</span>
      @for (item of items(); track item; let last = $last) {
        <app-icon name="arrow" [size]="13" />
        <span [class.current]="last">{{ item }}</span>
      }
    </div>
  `,
})
export class CrumbComponent {
  readonly items = input.required<string[]>();
  private readonly router = inject(Router);

  protected go(): void {
    void this.router.navigateByUrl('/dashboard');
  }
}

import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent } from '../ui';

@Component({
  selector: 'app-follow',
  imports: [ButtonComponent],
  template: `
    <div class="follow">
      <span [class]="'patient-avatar ' + tone()">{{ initials() }}</span>
      <div><strong>{{ name() }}</strong><small>{{ room() }} · Última evolución {{ time() }}</small></div>
      <app-button variant="soft" (clicked)="go()">Evolución</app-button>
    </div>
  `,
})
export class FollowComponent {
  readonly initials = input.required<string>();
  readonly name = input.required<string>();
  readonly room = input.required<string>();
  readonly time = input.required<string>();
  readonly tone = input.required<string>();
  private readonly router = inject(Router);

  protected go(): void {
    void this.router.navigateByUrl('/cirugias/1/evolucion');
  }
}

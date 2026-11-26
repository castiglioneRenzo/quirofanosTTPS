import { Component, input } from '@angular/core';
import type { Tone } from '../../models';

@Component({
  selector: 'app-badge',
  template: `
    <span [class]="'badge badge-' + tone()">
      <span class="badge-dot"></span><ng-content />
    </span>
  `,
})
export class BadgeComponent {
  readonly tone = input<Tone>('info');
}

import { Component, input } from '@angular/core';
import { CardComponent } from './card';
import { IconComponent } from './icon';

@Component({
  selector: 'app-stat-card',
  imports: [CardComponent, IconComponent],
  template: `
    <app-card className="stat-card">
      <div [class]="'stat-icon ' + tone()"><app-icon [name]="icon()" /></div>
      <div class="stat-body"><span>{{ label() }}</span><strong>{{ value() }}</strong><small>{{ meta() }}</small></div>
    </app-card>
  `,
})
export class StatCardComponent {
  readonly icon = input.required<import('../../models').IconName>();
  readonly value = input.required<string>();
  readonly label = input.required<string>();
  readonly meta = input.required<string>();
  readonly tone = input('blue');
}

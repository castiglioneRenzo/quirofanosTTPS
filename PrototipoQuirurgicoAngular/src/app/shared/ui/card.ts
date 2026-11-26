import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <section [class]="'card ' + className()">
      <ng-content />
    </section>
  `,
})
export class CardComponent {
  readonly className = input('');
}

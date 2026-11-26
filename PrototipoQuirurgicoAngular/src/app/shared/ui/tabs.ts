import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-tabs',
  template: `
    <div class="tabs">
      @for (item of items(); track item) {
        <div
          [class]="'tab ' + (active() === item ? 'active' : '')"
          (click)="changed.emit(item)"
          role="button"
          tabindex="0"
        >
          {{ item }}
        </div>
      }
    </div>
  `,
})
export class TabsComponent {
  readonly items = input.required<string[]>();
  readonly active = input.required<string>();
  readonly changed = output<string>();
}

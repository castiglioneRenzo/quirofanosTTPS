import { Component, input } from '@angular/core';

@Component({
  selector: 'app-select',
  template: `
    <label class="field">
      @if (label()) {
        <span class="field-label">{{ label() }}</span>
      }
      <select class="input select"><ng-content /></select>
    </label>
  `,
})
export class SelectComponent {
  readonly label = input<string | undefined>(undefined);
}

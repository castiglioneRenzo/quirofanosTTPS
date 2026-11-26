import { Component, input } from '@angular/core';

@Component({
  selector: 'app-check',
  template: `
    <label class="check">
      <input type="checkbox" [defaultChecked]="checked()" />
      <span>{{ label() }}</span>
    </label>
  `,
})
export class CheckComponent {
  readonly label = input.required<string>();
  readonly checked = input(false);
}

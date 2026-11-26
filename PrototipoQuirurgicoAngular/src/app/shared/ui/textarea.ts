import { Component, input } from '@angular/core';

@Component({
  selector: 'app-textarea',
  template: `
    <label class="field">
      <span class="field-label">{{ label() }}</span>
      <textarea class="input textarea" [attr.placeholder]="placeholder()"></textarea>
    </label>
  `,
})
export class TextareaComponent {
  readonly label = input.required<string>();
  readonly placeholder = input<string | undefined>(undefined);
}

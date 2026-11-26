import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-input',
  template: `
    <label class="field">
      @if (label()) {
        <span class="field-label">{{ label() }}</span>
      }
      <input
        class="input"
        [attr.placeholder]="placeholder()"
        [attr.type]="type()"
        [value]="value() ?? ''"
        [attr.readonly]="readonly() ? '' : null"
        (input)="onInput($event)"
      />
    </label>
  `,
})
export class InputComponent {
  readonly placeholder = input<string | undefined>(undefined);
  readonly label = input<string | undefined>(undefined);
  readonly type = input('text');
  readonly value = input<string | undefined>(undefined);
  readonly readonly = input(false);
  readonly valueChange = output<string>();

  protected onInput(event: Event): void {
    this.valueChange.emit((event.target as HTMLInputElement).value);
  }
}

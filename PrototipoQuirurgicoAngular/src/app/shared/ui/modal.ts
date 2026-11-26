import { Component, input, output } from '@angular/core';
import { IconComponent } from './icon';

@Component({
  selector: 'app-modal',
  imports: [IconComponent],
  template: `
    <div class="modal-backdrop">
      <div class="modal">
        <div class="modal-header">
          <div class="section-heading">{{ title() }}</div>
          <div class="icon-button" (click)="closed.emit()"><app-icon name="close" /></div>
        </div>
        <ng-content />
      </div>
    </div>
  `,
})
export class ModalComponent {
  readonly title = input.required<string>();
  readonly closed = output<void>();
}

import { Component, contentChild, input, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-section-title',
  imports: [NgTemplateOutlet],
  template: `
    <div class="section-title">
      <div>
        <div class="section-heading">{{ title() }}</div>
        @if (subtitle()) {
          <p>{{ subtitle() }}</p>
        }
      </div>
      @if (action()) {
        <ng-container [ngTemplateOutlet]="action()!" />
      }
    </div>
  `,
})
export class SectionTitleComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string | undefined>(undefined);
  readonly action = contentChild<TemplateRef<unknown>>('action');
}

import { Component, contentChild, input, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-page-header',
  imports: [NgTemplateOutlet],
  template: `
    <div class="page-header">
      <div>
        @if (eyebrow()) {
          <span class="eyebrow">{{ eyebrow() }}</span>
        }
        <div class="page-title">{{ title() }}</div>
        @if (subtitle()) {
          <p>{{ subtitle() }}</p>
        }
      </div>
      @if (actions()) {
        <div class="header-actions">
          <ng-container [ngTemplateOutlet]="actions()!" />
        </div>
      }
    </div>
  `,
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string | undefined>(undefined);
  readonly eyebrow = input<string | undefined>(undefined);
  readonly actions = contentChild<TemplateRef<unknown>>('actions');
}

import { Component, input } from '@angular/core';
import { CardComponent } from './card';
import { SectionTitleComponent } from './section-title';

@Component({
  selector: 'app-form-card',
  imports: [CardComponent, SectionTitleComponent],
  template: `
    <app-card className="form-card">
      <app-section-title [title]="title()" [subtitle]="subtitle()">
        <ng-template #action><span class="section-number">{{ number() }}</span></ng-template>
      </app-section-title>
      <ng-content />
    </app-card>
  `,
})
export class FormCardComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string | undefined>(undefined);
  readonly number = input.required<string>();
}

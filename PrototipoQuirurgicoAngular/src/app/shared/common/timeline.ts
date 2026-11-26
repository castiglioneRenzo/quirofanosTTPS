import { Component, input } from '@angular/core';
import { timelineEntries } from '../../data/followUp';
import { IconComponent } from '../ui';

@Component({
  selector: 'app-timeline',
  imports: [IconComponent],
  template: `
    <div [class]="'timeline ' + (compact() ? 'compact' : '')">
      @for (entry of entries; track entry[0]; let first = $first) {
        <div class="timeline-entry">
          <div class="timeline-marker">
            <span>@if (first) { <app-icon name="activity" [size]="14" /> }</span>
          </div>
          <div class="timeline-content">
            <span class="eyebrow">{{ entry[0] }}</span>
            <div class="section-heading">{{ entry[1] }}</div>
            <small>{{ entry[2] }}</small>
            <p>{{ entry[3] }}</p>
            <div class="treatment"><strong>Tratamiento</strong><span>{{ entry[4] }}</span></div>
          </div>
        </div>
      }
    </div>
  `,
})
export class TimelineComponent {
  readonly compact = input(false);
  protected readonly entries = timelineEntries;
}

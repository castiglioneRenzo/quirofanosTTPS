import { Component, contentChild, input, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-table',
  imports: [NgTemplateOutlet],
  template: `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            @for (header of headers(); track header) {
              <th>{{ header }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @if (body()) {
            <ng-container [ngTemplateOutlet]="body()!" />
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableComponent {
  readonly headers = input.required<string[]>();
  readonly body = contentChild<TemplateRef<unknown>>('body');
}

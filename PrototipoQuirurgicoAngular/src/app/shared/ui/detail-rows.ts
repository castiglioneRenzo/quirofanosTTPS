import { Component, input } from '@angular/core';

@Component({
  selector: 'app-detail-rows',
  template: `
    <div class="detail-rows">
      @for (row of rows(); track row[0]) {
        <div class="detail-row"><span>{{ row[0] }}</span><strong>{{ row[1] }}</strong></div>
      }
    </div>
  `,
})
export class DetailRowsComponent {
  readonly rows = input.required<string[][]>();
}

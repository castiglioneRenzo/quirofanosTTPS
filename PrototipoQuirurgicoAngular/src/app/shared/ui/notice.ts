import { Component, input } from '@angular/core';

@Component({
  selector: 'app-notice',
  template: `
    <div class="notice">
      <span class="notice-mark"></span>
      <div><strong>{{ text() }}</strong><small>{{ time() }}</small></div>
    </div>
  `,
})
export class NoticeComponent {
  readonly time = input.required<string>();
  readonly text = input.required<string>();
}

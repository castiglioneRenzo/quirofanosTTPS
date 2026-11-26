import { Component, input, output } from '@angular/core';
import type { IconName } from '../../models';
import { IconComponent } from './icon';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'soft' | 'danger';

@Component({
  selector: 'app-button',
  imports: [IconComponent],
  template: `
    @if (iconOnly()) {
      <button
        [class]="'btn btn-' + variant() + ' btn-icon ' + className()"
        [attr.type]="type()"
        [attr.title]="title()"
        [attr.aria-label]="title()"
        (click)="clicked.emit()"
      >
        @if (icon()) {
          <app-icon [name]="icon() || 'plus'" />
        }
      </button>
    } @else {
      <button
        [class]="'btn btn-' + variant() + ' ' + className()"
        [attr.type]="type()"
        [attr.title]="title()"
        (click)="clicked.emit()"
      >
        @if (icon()) {
          <app-icon [name]="icon() || 'plus'" />
        }
        <span><ng-content /></span>
      </button>
    }
  `,
})
export class ButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly icon = input<IconName | undefined>(undefined);
  readonly className = input('');
  readonly type = input<'button' | 'submit'>('button');
  readonly iconOnly = input(false);
  readonly title = input<string | undefined>(undefined);
  readonly clicked = output<void>();
}

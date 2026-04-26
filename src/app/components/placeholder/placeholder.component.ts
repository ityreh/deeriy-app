import { Component, input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="ph" [style.aspectRatio]="aspectRatio()" [style]="style()" [ngClass]="extraClass()">
      @if (label()) {
        <span class="ph-label">{{ label() }}</span>
      }
      <ng-content></ng-content>
    </div>
  `,
})
export class PlaceholderComponent {
  readonly label = input('');
  readonly aspectRatio = input('');
  readonly style = input<Record<string, string>>({});
  readonly extraClass = input('');
}

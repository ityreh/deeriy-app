import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="ph" [style.aspectRatio]="aspectRatio" [style]="style" [ngClass]="extraClass">
      @if (label) {
        <span class="ph-label">{{ label }}</span>
      }
      <ng-content></ng-content>
    </div>
  `,
})
export class PlaceholderComponent {
  @Input() label = '';
  @Input() aspectRatio = '';
  @Input() style: Record<string, string> = {};
  @Input() extraClass = '';
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { PlaceholderComponent } from '../placeholder/placeholder.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, PlaceholderComponent],
  template: `
    <div class="product-card" (click)="clicked.emit()">
      <div class="ph" style="aspect-ratio:4/5;position:relative;">
        <span class="ph-label">{{ p.images[0] }}</span>
        @if (tag) {
          <span class="tag terra" style="position:absolute;top:12px;left:12px;">{{ tag }}</span>
        }
      </div>
      <div>
        <h3 class="name">{{ lang === 'de' ? p.name_de : p.name_en }}</h3>
        <div class="meta">
          <span>{{ p.colors.length }} {{ lang === 'de' ? 'Farben' : 'colors' }} · {{ p.sizes.length }} {{ lang === 'de' ? 'Größen' : 'sizes' }}</span>
          <span class="price">€{{ p.price }}</span>
        </div>
      </div>
    </div>
  `,
})
export class ProductCardComponent {
  @Input() p!: Product;
  @Input() lang: 'en' | 'de' = 'en';
  @Output() clicked = new EventEmitter<void>();

  get tag(): string | undefined {
    return this.lang === 'de' ? this.p.tag_de : this.p.tag_en;
  }
}

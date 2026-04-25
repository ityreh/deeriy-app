import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  items = signal<CartItem[]>([]);
  count = computed(() => this.items().reduce((s, i) => s + i.qty, 0));
  subtotal = computed(() => this.items().reduce((s, i) => s + i.price * i.qty, 0));

  add(item: CartItem): void {
    this.items.update(list => {
      const idx = list.findIndex(i => i.id === item.id && i.size === item.size && i.color === item.color);
      if (idx >= 0) {
        return list.map((i, n) => n === idx ? { ...i, qty: i.qty + item.qty } : i);
      }
      return [...list, item];
    });
  }

  updateQty(item: CartItem, delta: number): void {
    this.items.update(list =>
      list
        .map(i => i.id === item.id && i.size === item.size && i.color === item.color
          ? { ...i, qty: Math.max(1, i.qty + delta) }
          : i)
    );
  }

  remove(item: CartItem): void {
    this.items.update(list =>
      list.filter(i => !(i.id === item.id && i.size === item.size && i.color === item.color))
    );
  }

  clear(): void { this.items.set([]); }
}

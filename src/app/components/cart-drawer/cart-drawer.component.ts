import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartDrawerService } from '../../services/cart-drawer.service';
import { LangService } from '../../services/lang.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="drawer-backdrop" [class.open]="drawer.open()" (click)="drawer.hide()"></div>
    <aside class="drawer" [class.open]="drawer.open()">
      <!-- Header -->
      <div style="padding:20px 24px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed var(--line);">
        <div>
          <div class="serif" style="font-size:22px;">{{ de ? 'Warenkorb' : 'Your basket' }}</div>
          <div class="mono" style="color:var(--ink-3);margin-top:2px;">{{ cart.count() }} {{ de ? 'Stück' : 'pieces' }}</div>
        </div>
        <button class="icon-btn" (click)="drawer.hide()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>

      <!-- Body -->
      <div style="flex:1;overflow-y:auto;padding:0 24px;">
        @if (cart.items().length === 0) {
          <div style="text-align:center;padding:80px 20px;color:var(--ink-3);">
            <div style="margin-bottom:12px;">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            </div>
            <p class="serif" style="font-size:18px;color:var(--ink-2);">{{ de ? 'Noch leer' : 'Nothing here yet' }}</p>
            <p style="font-size:13px;">{{ de ? 'Stöbere durch die frischen Stücke.' : "Browse what's fresh from the bench." }}</p>
          </div>
        } @else {
          @for (item of cart.items(); track item.id + item.size + item.color) {
            <div class="cart-item">
              <div class="ph" style="aspect-ratio:1;border-radius:8px;">
                <span class="ph-label" style="font-size:8px;">{{ de ? item.name_de : item.name_en }}</span>
              </div>
              <div>
                <div class="serif" style="font-size:15px;">{{ de ? item.name_de : item.name_en }}</div>
                <div class="mono" style="color:var(--ink-3);margin-top:4px;">{{ item.size }} · {{ item.color }}</div>
                <div style="margin-top:8px;display:flex;gap:12px;align-items:center;">
                  <div class="qty-stepper">
                    <button (click)="cart.updateQty(item, -1)">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14"/></svg>
                    </button>
                    <span>{{ item.qty }}</span>
                    <button (click)="cart.updateQty(item, 1)">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                  </div>
                  <button (click)="cart.remove(item)" style="font-size:12px;color:var(--ink-3);text-decoration:underline;">
                    {{ de ? 'Entfernen' : 'Remove' }}
                  </button>
                </div>
              </div>
              <div style="font-family:var(--font-display);font-size:16px;">€{{ item.price * item.qty }}</div>
            </div>
          }
        }
      </div>

      <!-- Footer -->
      @if (cart.items().length > 0) {
        <div style="padding:24px;border-top:1px dashed var(--line);background:var(--paper-2);">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:13px;color:var(--ink-2);">
            <span>{{ de ? 'Zwischensumme' : 'Subtotal' }}</span>
            <span>€{{ cart.subtotal() }}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:16px;font-size:13px;color:var(--ink-2);">
            <span>{{ de ? 'Versand' : 'Shipping' }}</span>
            <span>{{ de ? 'wird berechnet' : 'calculated next' }}</span>
          </div>
          <hr class="stitch" style="margin-bottom:16px;" />
          <button class="btn btn-primary" style="width:100%;justify-content:center;padding:14px;" (click)="goCheckout()">
            {{ de ? 'Zur Kasse' : 'Checkout' }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </button>
          <p class="mono" style="text-align:center;color:var(--ink-3);margin-top:12px;font-size:11px;">
            {{ de ? 'Versand in 3–5 Tagen · CO₂-neutral' : 'Ships in 3–5 days · carbon-neutral' }}
          </p>
        </div>
      }
    </aside>
  `,
})
export class CartDrawerComponent {
  cart = inject(CartService);
  drawer = inject(CartDrawerService);
  lang = inject(LangService);
  private router = inject(Router);

  get de() { return this.lang.current() === 'de'; }

  goCheckout(): void {
    this.drawer.hide();
    this.router.navigate(['/checkout']);
  }
}

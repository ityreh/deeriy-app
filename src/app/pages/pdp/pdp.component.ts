import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';
import { CartService } from '../../services/cart.service';
import { CartDrawerService } from '../../services/cart-drawer.service';
import { PRODUCTS } from '../../models/data';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-pdp',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <div class="page container">
      @if (product()) {
        <div class="mono" style="color:var(--ink-3);padding:32px 0 0;">
          <a (click)="router.navigate(['/'])">{{ de ? 'Start' : 'Home' }}</a> /
          <a (click)="router.navigate(['/shop'])"> {{ de ? 'Shop' : 'Shop' }}</a> /
          {{ de ? product()!.name_de : product()!.name_en }}
        </div>

        <div class="pdp-grid">
          <!-- Gallery -->
          <div class="gallery">
            <div class="thumbs">
              @for (img of product()!.images; track $index) {
                <div class="thumb ph" [class.active]="imgIdx() === $index" (click)="imgIdx.set($index)">
                  <span class="ph-label" style="font-size:8px;margin:4px;">{{ $index + 1 }}</span>
                </div>
              }
            </div>
            <div class="main-image ph"
              (mousemove)="handleMove($event)"
              (mouseleave)="zoom.set({x:50,y:50,on:false})"
              #imgEl>
              <span class="ph-label">{{ product()!.images[imgIdx()] }}</span>
              <div style="position:absolute;top:16px;right:16px;background:rgba(250,246,240,0.9);padding:6px 10px;border-radius:999px;font-size:11px;display:flex;align-items:center;gap:6px;color:var(--ink-2);">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg>
                {{ 'zoom_hint' | translate }}
              </div>
              @if (zoom().on) {
                <div [style.left.%]="zoom().x" [style.top.%]="zoom().y"
                  style="position:absolute;width:140px;height:140px;margin-left:-70px;margin-top:-70px;border:2px solid var(--paper);border-radius:8px;pointer-events:none;background:repeating-linear-gradient(135deg,var(--paper-2) 0 7px,var(--paper-3) 7px 14px);box-shadow:0 4px 16px rgba(0,0,0,0.15);"></div>
              }
            </div>
          </div>

          <!-- Details -->
          <div>
            <div style="display:flex;gap:8px;margin-bottom:12px;">
              @if (product()!.tag_en) {
                <span class="tag terra">{{ de ? product()!.tag_de : product()!.tag_en }}</span>
              }
              <span class="tag moss">{{ 'in_stock' | translate }}</span>
            </div>
            <h1 class="serif" style="font-size:42px;font-weight:400;margin:0 0 8px;letter-spacing:-0.01em;line-height:1.1;">
              {{ de ? product()!.name_de : product()!.name_en }}
            </h1>
            <p class="mono" style="color:var(--ink-3);margin-bottom:24px;">
              {{ de ? product()!.fabric_de : product()!.fabric_en }} · #{{ product()!.id.toUpperCase() }}
            </p>
            <div style="font-size:28px;font-family:var(--font-display);margin-bottom:32px;">€{{ product()!.price }}</div>

            <!-- Color -->
            <div style="margin-bottom:24px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
                <span class="label">{{ de ? 'Farbe' : 'Color' }}: <strong style="color:var(--ink);font-weight:500;">{{ selectedColor() }}</strong></span>
              </div>
              <div class="variant-row">
                @for (c of product()!.colors; track c.name) {
                  <button class="swatch color" [class.active]="selectedColor() === c.name"
                    [style.--c]="c.hex" [title]="c.name"
                    (click)="selectedColor.set(c.name)"></button>
                }
              </div>
            </div>

            <!-- Size -->
            <div style="margin-bottom:24px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
                <span class="label">{{ de ? 'Größe' : 'Size' }}</span>
                <a style="font-size:12px;color:var(--ink-3);text-decoration:underline;">{{ 'sizeGuide' | translate }}</a>
              </div>
              <div class="variant-row">
                @for (s of product()!.sizes; track s) {
                  <button class="swatch" [class.active]="selectedSize() === s" (click)="selectedSize.set(s)">{{ s }}</button>
                }
              </div>
            </div>

            <!-- Qty + Add to cart -->
            <div style="display:flex;gap:12px;margin-bottom:16px;">
              <div class="qty-stepper" style="padding:4px;">
                <button (click)="qty.set(Math.max(1, qty() - 1))">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14"/></svg>
                </button>
                <span style="min-width:32px;">{{ qty() }}</span>
                <button (click)="qty.set(qty() + 1)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>
                </button>
              </div>
              <button class="btn btn-primary" style="flex:1;justify-content:center;padding:14px 20px;" (click)="addToCart()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
                {{ 'add' | translate }} · €{{ product()!.price * qty() }}
              </button>
              <button class="icon-btn" style="border:1px solid var(--line);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>
              </button>
            </div>

            <!-- Shipping/cert row -->
            <div style="display:flex;gap:16px;font-size:13px;color:var(--ink-2);padding:16px 0;border-top:1px dashed var(--line);border-bottom:1px dashed var(--line);margin-bottom:24px;">
              <span style="display:flex;gap:8px;align-items:center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
                {{ 'shipping' | translate }}
              </span>
              <span style="display:flex;gap:8px;align-items:center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 4c0 9-7 16-16 16 0-9 7-16 16-16z"/><path d="M4 20 20 4"/></svg>
                {{ 'gots' | translate }}
              </span>
            </div>

            <!-- Tabs -->
            <div>
              <div style="display:flex;gap:24px;border-bottom:1px solid var(--line-soft);margin-bottom:16px;">
                @for (t of tabs; track t.id) {
                  <button (click)="activeTab.set(t.id)"
                    [style.border-bottom]="activeTab() === t.id ? '1.5px solid var(--ink)' : '1.5px solid transparent'"
                    [style.color]="activeTab() === t.id ? 'var(--ink)' : 'var(--ink-3)'"
                    [style.font-weight]="activeTab() === t.id ? 500 : 400"
                    style="padding:10px 0;font-size:13px;">{{ t.label }}</button>
                }
              </div>
              <div style="font-size:14px;color:var(--ink-2);line-height:1.7;">
                @switch (activeTab()) {
                  @case ('details') {
                    <p>{{ de ? 'Schmal geschnittener Strampler aus weichem Bio-Leinen, mit Holzknöpfen aus heimischer Birke.' : 'Slim-cut romper in soft organic linen, with native birch wood buttons.' }}</p>
                  }
                  @case ('fabric') {
                    <p>{{ de ? 'Bei 30 °C im Wollwaschgang waschen, liegend trocknen.' : 'Wash at 30 °C on the wool cycle, dry flat.' }}</p>
                  }
                  @case ('maker') {
                    <p>{{ de ? 'Mira hat dieses Stück am 19. April genäht.' : 'Mira sewed this piece on April 19th.' }}</p>
                  }
                }
              </div>
            </div>
          </div>
        </div>
      }

      <!-- Toast -->
      <div class="toast" [class.show]="showToast()">
        <span style="color:var(--moss-soft);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m5 12 5 5L20 7"/></svg>
        </span>
        {{ de ? 'In den Warenkorb gelegt' : 'Added to basket' }}
      </div>
    </div>
  `,
})
export class PdpComponent implements OnInit {
  router = inject(Router);
  private route = inject(ActivatedRoute);
  lang = inject(LangService);
  private cart = inject(CartService);
  private cartDrawer = inject(CartDrawerService);

  product = signal<Product | null>(null);
  imgIdx = signal(0);
  selectedColor = signal('');
  selectedSize = signal('');
  qty = signal(1);
  activeTab = signal('details');
  zoom = signal({ x: 50, y: 50, on: false });
  showToast = signal(false);

  Math = Math;

  get de() { return this.lang.current() === 'de'; }

  get tabs() {
    return [
      { id: 'details', label: this.de ? 'Details' : 'Details' },
      { id: 'fabric',  label: this.de ? 'Pflege & Stoff' : 'Care & fabric' },
      { id: 'maker',   label: this.de ? 'Wer hat\'s gemacht' : 'Who made it' },
    ];
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const p = PRODUCTS.find(x => x.slug === params['slug']) ?? PRODUCTS[0];
      this.product.set(p);
      this.selectedColor.set(p.colors[0].name);
      this.selectedSize.set(p.sizes[0]);
    });
  }

  handleMove(e: MouseEvent): void {
    const el = (e.currentTarget as HTMLElement);
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    this.zoom.set({ x, y, on: true });
  }

  addToCart(): void {
    const p = this.product()!;
    this.cart.add({
      id: p.id, slug: p.slug,
      name_en: p.name_en, name_de: p.name_de,
      price: p.price, size: this.selectedSize(), color: this.selectedColor(), qty: this.qty(),
    });
    this.qty.set(1);
    this.cartDrawer.show();
    this.showToast.set(true);
    setTimeout(() => this.showToast.set(false), 2200);
  }
}

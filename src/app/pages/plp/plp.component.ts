import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LangService } from '../../services/lang.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PRODUCTS } from '../../models/data';

@Component({
  selector: 'app-plp',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  template: `
    <div class="page container">
      <div style="padding-top:48px;">
        <div class="mono" style="color:var(--ink-3);margin-bottom:8px;">
          <a (click)="router.navigate(['/'])">{{ de ? 'Start' : 'Home' }}</a> / {{ de ? 'Shop' : 'Shop' }}
        </div>
        <h1 class="serif" style="font-size:56px;font-weight:400;margin:0 0 8px;letter-spacing:-0.02em;">
          {{ currentCatName }}
        </h1>
        <p style="color:var(--ink-2);max-width:540px;">
          {{ de ? 'Jedes Stück ein Einzelstück. Was du siehst, wurde diese Saison genäht.' : 'Every piece a one-off. What you see was sewn this season.' }}
        </p>
      </div>

      <div class="plp-layout">
        <!-- Filters -->
        <aside>
          <div class="filter-group">
            <h4>{{ de ? 'Kategorie' : 'Category' }}</h4>
            @for (c of catOptions; track c.id) {
              <label class="filter-row">
                <input type="radio" name="cat" [checked]="cat() === c.id" (change)="cat.set(c.id)" />
                {{ c.name }}
              </label>
            }
          </div>
          <div class="filter-group">
            <h4>{{ de ? 'Größe' : 'Size' }}</h4>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              @for (s of allSizes; track s) {
                <button class="swatch" [class.active]="sizeFilter().has(s)"
                  style="padding:6px 10px;font-size:12px;"
                  (click)="toggleSize(s)">{{ s }}</button>
              }
            </div>
          </div>
          <div class="filter-group">
            <h4>{{ de ? 'Farbe' : 'Color' }}</h4>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              @for (c of allColors; track c.name) {
                <button class="swatch color" [class.active]="colorFilter().has(c.name)"
                  [title]="c.name"
                  [style.--c]="c.hex"
                  (click)="toggleColor(c.name)"></button>
              }
            </div>
          </div>
          <div class="filter-group" style="border-bottom:none;">
            <h4>{{ de ? 'Stoff' : 'Fabric' }}</h4>
            @for (s of fabricOptions; track s) {
              <label class="filter-row">
                <input type="checkbox" /> {{ s }}
              </label>
            }
          </div>
        </aside>

        <div>
          <!-- Top bar -->
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;padding-bottom:16px;border-bottom:1px dashed var(--line);">
            <span class="mono" style="color:var(--ink-3);">{{ filtered().length }} {{ de ? 'Stück' : 'pieces' }}</span>
            <div style="display:flex;gap:12px;align-items:center;">
              <select class="select" style="width:auto;padding:8px 12px;" [(ngModel)]="sortVal" (ngModelChange)="sort.set($event)">
                <option value="new">{{ de ? 'Neueste' : 'Newest' }}</option>
                <option value="price-asc">{{ de ? 'Preis: aufsteigend' : 'Price: low to high' }}</option>
                <option value="price-desc">{{ de ? 'Preis: absteigend' : 'Price: high to low' }}</option>
              </select>
              <div style="display:flex;border:1px solid var(--line);border-radius:8px;padding:2px;">
                <button class="icon-btn" style="width:32px;height:32px;" [style.background]="view() === 'grid' ? 'var(--paper-2)' : 'transparent'" (click)="view.set('grid')">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                </button>
                <button class="icon-btn" style="width:32px;height:32px;" [style.background]="view() === 'list' ? 'var(--paper-2)' : 'transparent'" (click)="view.set('list')">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="0.8" fill="currentColor"/><circle cx="3.5" cy="12" r="0.8" fill="currentColor"/><circle cx="3.5" cy="18" r="0.8" fill="currentColor"/></svg>
                </button>
              </div>
            </div>
          </div>

          @if (view() === 'grid') {
            <div class="grid-3">
              @for (p of filtered(); track p.id) {
                <app-product-card [p]="p" [lang]="lang.current()" (clicked)="router.navigate(['/shop', p.slug])"></app-product-card>
              }
            </div>
          } @else {
            <div style="display:grid;gap:16px;">
              @for (p of filtered(); track p.id) {
                <div (click)="router.navigate(['/shop', p.slug])"
                  style="display:grid;grid-template-columns:160px 1fr auto;gap:24px;padding:16px;border:1px solid var(--line-soft);border-radius:12px;cursor:pointer;background:var(--paper);">
                  <div class="ph" style="aspect-ratio:1;border-radius:8px;">
                    <span class="ph-label">{{ p.images[0] }}</span>
                  </div>
                  <div>
                    <h3 class="serif" style="font-size:20px;margin:0 0 6px;">{{ de ? p.name_de : p.name_en }}</h3>
                    <div class="mono" style="color:var(--ink-3);font-size:11px;">{{ p.colors.length }} {{ de ? 'Farben' : 'colors' }} · {{ p.sizes.join(', ') }}</div>
                    <p style="color:var(--ink-2);font-size:13px;margin-top:12px;max-width:400px;">
                      {{ de ? p.fabric_de : p.fabric_en }} · {{ de ? 'handgenäht in Forst' : 'hand-sewn in Forst' }}
                    </p>
                  </div>
                  <div style="font-family:var(--font-display);font-size:22px;">€{{ p.price }}</div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class PlpComponent implements OnInit {
  router = inject(Router);
  private route = inject(ActivatedRoute);
  lang = inject(LangService);

  cat = signal('all');
  sort = signal('new');
  view = signal<'grid' | 'list'>('grid');
  sizeFilter = signal(new Set<string>());
  colorFilter = signal(new Set<string>());
  sortVal = 'new';

  allSizes = [...new Set(PRODUCTS.flatMap(p => p.sizes))];
  allColors = [...new Map(PRODUCTS.flatMap(p => p.colors).map(c => [c.name, c])).values()];

  filtered = computed(() => {
    let list = PRODUCTS;
    if (this.cat() !== 'all') list = list.filter(p => p.cat === this.cat());
    const sf = this.sizeFilter();
    const cf = this.colorFilter();
    if (sf.size > 0) list = list.filter(p => p.sizes.some(s => sf.has(s)));
    if (cf.size > 0) list = list.filter(p => p.colors.some(c => cf.has(c.name)));
    if (this.sort() === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (this.sort() === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  });

  get de() { return this.lang.current() === 'de'; }

  get currentCatName(): string {
    const found = this.catOptions.find(c => c.id === this.cat());
    return found?.name ?? (this.de ? 'Alle' : 'All');
  }

  get catOptions() {
    return [
      { id: 'all',    name: this.de ? 'Alle'       : 'All' },
      { id: 'baby',   name: this.de ? 'Baby'        : 'Baby' },
      { id: 'kids',   name: this.de ? 'Kinder'      : 'Kids' },
      { id: 'adults', name: this.de ? 'Erwachsene'  : 'Adults' },
    ];
  }

  get fabricOptions() {
    return this.de
      ? ['Bio-Leinen', 'Recycelte Baumwolle', 'Wolle']
      : ['Organic linen', 'Reclaimed cotton', 'Wool'];
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['cat']) this.cat.set(params['cat']);
    });
  }

  toggleSize(s: string): void {
    this.sizeFilter.update(set => { const n = new Set(set); n.has(s) ? n.delete(s) : n.add(s); return n; });
  }

  toggleColor(c: string): void {
    this.colorFilter.update(set => { const n = new Set(set); n.has(c) ? n.delete(c) : n.add(c); return n; });
  }
}

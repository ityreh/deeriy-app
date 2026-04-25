import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LangService } from '../../services/lang.service';
import { CartService } from '../../services/cart.service';
import { CartDrawerService } from '../../services/cart-drawer.service';
import { FABRICS, PATTERNS } from '../../models/builder-data';
import { Pattern, Fabric } from '../../models/product.model';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`.pattern-card { cursor:pointer; padding:20px; background:var(--paper); border:1px solid var(--line-soft); border-radius:16px; transition:transform 0.2s,border-color 0.2s; } .pattern-card:hover { transform:translateY(-3px); border-color:var(--ink); }`],
  template: `
    <div class="page">
      <!-- Pattern Picker -->
      @if (!pattern()) {
        <div class="container" style="padding-top:48px;">
          <div style="display:grid;grid-template-columns:1fr auto;gap:32px;align-items:end;margin-bottom:40px;">
            <div style="max-width:640px;">
              <div class="mono" style="color:var(--terracotta);margin-bottom:12px;letter-spacing:0.1em;text-transform:uppercase;font-size:11px;">
                {{ de ? 'Maßanfertigung · Schritt 1 von 4' : 'Made-to-measure · step 1 of 4' }}
              </div>
              <h1 class="serif" style="font-size:56px;font-weight:400;line-height:1.05;margin:0 0 16px;letter-spacing:-0.02em;">
                {{ de ? 'Wähle ein Schnittmuster.' : 'Pick a pattern.' }}
              </h1>
              <p style="font-size:16px;color:var(--ink-2);line-height:1.65;">
                {{ de ? 'Jedes Schnittmuster gibt\'s in mehreren Größen.' : 'Every pattern comes in several sizes.' }}
              </p>
            </div>
            <button class="btn btn-ghost" (click)="router.navigate(['/custom/request'])">
              {{ de ? 'Etwas ganz anderes? Schreib mir.' : 'Something else entirely? Write me.' }}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
            </button>
          </div>

          <div class="grid-3">
            @for (p of patterns; track p.id) {
              <div (click)="choosePattern(p)" class="pattern-card">
                <div style="aspect-ratio:1;background:var(--paper-2);border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:16px;position:relative;overflow:hidden;">
                  <svg viewBox="0 0 200 220" [attr.width]="'80%'">
                    <g [innerHTML]="patternPreviewSvg(p)"></g>
                  </svg>
                  <span class="tag" style="position:absolute;top:12px;left:12px;background:var(--paper);">
                    {{ p.zones.length }} {{ p.zones.length === 1 ? (de ? 'Stoff-Bereich' : 'fabric zone') : (de ? 'Stoff-Bereiche' : 'fabric zones') }}
                  </span>
                </div>
                <h3 class="serif" style="font-size:22px;font-weight:500;margin:0 0 6px;">{{ de ? p.name_de : p.name_en }}</h3>
                <p style="color:var(--ink-2);font-size:13px;line-height:1.55;margin-bottom:12px;">{{ de ? p.blurb_de : p.blurb_en }}</p>
                <div style="display:flex;justify-content:space-between;align-items:baseline;">
                  <span class="mono" style="color:var(--ink-3);font-size:11px;">{{ p.sizes.length }} {{ de ? 'Größen' : 'sizes' }} · {{ p.sizes[0] }}–{{ p.sizes[p.sizes.length-1] }}</span>
                  <span style="font-family:var(--font-display);font-size:18px;">{{ de ? 'ab' : 'from' }} €{{ p.basePrice }}</span>
                </div>
              </div>
            }
          </div>
        </div>
      } @else if (submitted()) {
        <div class="container" style="padding-top:80px;text-align:center;max-width:600px;margin:0 auto;">
          <div style="width:80px;height:80px;border-radius:999px;background:var(--moss-soft);color:var(--moss);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m5 12 5 5L20 7"/></svg>
          </div>
          <h2 class="serif" style="font-size:40px;font-weight:400;margin:0 0 12px;">{{ de ? 'In den Warenkorb gelegt.' : 'Added to your basket.' }}</h2>
          <p style="font-size:16px;color:var(--ink-2);line-height:1.6;margin-bottom:24px;">
            {{ de ? 'Sobald du bezahlst, beginne ich mit dem Zuschnitt. Versand in 3–4 Wochen.' : 'Once you pay, I\'ll start cutting. Delivery in 3–4 weeks.' }}
          </p>
          <div style="display:flex;gap:12px;justify-content:center;">
            <button class="btn btn-primary" (click)="router.navigate(['/checkout'])">
              {{ de ? 'Zur Kasse' : 'Checkout' }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
            </button>
            <button class="btn btn-ghost" (click)="resetBuilder()">{{ de ? 'Noch ein Stück bauen' : 'Build another' }}</button>
          </div>
        </div>
      } @else {
        <div class="container" style="padding-top:32px;">
          <div class="mono" style="color:var(--ink-3);margin-bottom:8px;">
            <a (click)="router.navigate(['/'])">{{ de ? 'Start' : 'Home' }}</a> /
            <a (click)="pattern.set(null)"> {{ de ? 'Maßanfertigung' : 'Custom' }}</a> /
            {{ de ? pattern()!.name_de : pattern()!.name_en }}
          </div>

          <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:56px;align-items:start;padding-top:24px;padding-bottom:64px;">
            <!-- Live preview (sticky) -->
            <div style="position:sticky;top:96px;">
              <div style="background:var(--paper-2);border-radius:20px;padding:32px;aspect-ratio:4/5;display:flex;align-items:center;justify-content:center;border:1px dashed var(--line);position:relative;">
                <svg viewBox="0 0 200 220" width="70%">
                  <g [innerHTML]="currentIllu()"></g>
                  @for (z of pattern()!.zones; track z.id; let i = $index) {
                    <g style="cursor:pointer;" (click)="activeZone.set(z.id)">
                      <circle [attr.cx]="20 + i * 35" [attr.cy]="20"
                        [attr.r]="activeZone() === z.id ? 10 : 8"
                        [attr.fill]="zoneColor(z.id)"
                        stroke="#2B2A26"
                        [attr.stroke-width]="activeZone() === z.id ? 2 : 1" />
                      <text [attr.x]="20 + i * 35" [attr.y]="24" text-anchor="middle" font-size="9" font-family="JetBrains Mono" fill="#2B2A26" font-weight="500">{{ i + 1 }}</text>
                    </g>
                  }
                </svg>
                <div class="script" style="position:absolute;bottom:16px;right:24px;font-size:22px;color:var(--moss);transform:rotate(-3deg);">
                  {{ de ? 'deine Version' : 'your version' }}
                </div>
              </div>
              <!-- Zone chips -->
              <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;">
                @for (z of pattern()!.zones; track z.id; let i = $index) {
                  <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;background:var(--paper);border:1px solid var(--line-soft);border-radius:999px;font-size:12px;">
                    <span [style.background]="zoneColor(z.id)" style="width:14px;height:14px;border-radius:999px;border:1px solid var(--line);display:inline-block;"></span>
                    <span class="mono" style="color:var(--ink-3);">{{ i + 1 }}</span>
                    <span>{{ de ? z.name_de : z.name_en }}:</span>
                    <strong>{{ fabricName(zoneFabrics()[z.id]) }}</strong>
                  </div>
                }
              </div>
            </div>

            <!-- Configurator right -->
            <div>
              <h1 class="serif" style="font-size:40px;font-weight:400;line-height:1.1;margin:0 0 8px;letter-spacing:-0.01em;">
                {{ de ? pattern()!.name_de : pattern()!.name_en }}
              </h1>
              <p style="color:var(--ink-2);margin-bottom:32px;">{{ de ? pattern()!.blurb_de : pattern()!.blurb_en }}</p>

              <!-- Size -->
              <div style="margin-bottom:28px;">
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;">
                  <span class="serif" style="font-size:18px;color:var(--ink);">{{ de ? 'Größe' : 'Size' }}</span>
                  <a style="font-size:12px;color:var(--ink-3);text-decoration:underline;cursor:pointer;">{{ de ? 'Größentabelle' : 'Size guide' }}</a>
                </div>
                <div class="variant-row">
                  @for (s of pattern()!.sizes; track s) {
                    <button class="swatch" [class.active]="selectedSize() === s" (click)="selectedSize.set(s)">{{ s }}</button>
                  }
                  <button class="swatch" style="border-style:dashed;">+ {{ de ? 'Maßanfertigung' : 'Made-to-measure' }}</button>
                </div>
              </div>

              <hr class="stitch" style="margin:24px 0;" />

              <!-- Fabrics -->
              <div style="margin-bottom:24px;">
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px;">
                  <span class="serif" style="font-size:18px;color:var(--ink);">
                    {{ pattern()!.zones.length === 1 ? (de ? 'Stoff' : 'Fabric') : (de ? 'Stoffe (' + pattern()!.zones.length + ' Bereiche)' : 'Fabrics (' + pattern()!.zones.length + ' zones)') }}
                  </span>
                  @if (pattern()!.zones.length > 1) {
                    <span class="mono" style="color:var(--ink-3);font-size:11px;">{{ de ? 'Bereich wählen, dann Stoff' : 'pick a zone, then a fabric' }}</span>
                  }
                </div>

                <!-- Zone tabs (multi-zone) -->
                @if (pattern()!.zones.length > 1) {
                  <div style="display:flex;gap:6px;margin-bottom:16px;flex-wrap:wrap;">
                    @for (z of pattern()!.zones; track z.id; let i = $index) {
                      <button (click)="activeZone.set(z.id)"
                        [style.border]="activeZone() === z.id ? '1.5px solid var(--ink)' : '1px solid var(--line)'"
                        [style.background]="activeZone() === z.id ? 'var(--paper-2)' : 'var(--paper)'"
                        style="display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:12px;font-size:13px;">
                        <span class="mono" style="color:var(--ink-3);font-size:10px;">{{ i + 1 }}</span>
                        <span [style.background]="zoneColor(z.id)" style="width:14px;height:14px;border-radius:999px;border:1px solid var(--line);display:inline-block;"></span>
                        <span>{{ de ? z.name_de : z.name_en }}</span>
                      </button>
                    }
                  </div>
                }

                <!-- Fabric grid -->
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  @for (f of fabrics; track f.id) {
                    <button (click)="selectFabric(f.id)"
                      [style.border]="zoneFabrics()[activeZone()] === f.id ? '1.5px solid var(--ink)' : '1px solid var(--line)'"
                      [style.background]="zoneFabrics()[activeZone()] === f.id ? 'var(--paper-2)' : 'var(--paper)'"
                      style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;text-align:left;">
                      <span [style.background]="f.hex" [style.background-image]="swatchPattern(f)" style="width:36px;height:36px;border-radius:8px;flex-shrink:0;border:1px solid var(--line);display:inline-block;"></span>
                      <div style="flex:1;min-width:0;">
                        <div style="font-size:13px;font-weight:500;">{{ de ? f.name_de : f.name_en }}</div>
                        <div class="mono" style="color:var(--ink-3);font-size:10px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ de ? f.blurb_de : f.blurb_en }}</div>
                      </div>
                      <span [style.color]="f.price === 0 ? 'var(--ink-3)' : 'var(--ink)'" style="font-size:12px;font-family:var(--font-display);">
                        {{ f.price > 0 ? '+€' + f.price : f.price < 0 ? '−€' + (-f.price) : (de ? 'inkl.' : 'incl.') }}
                      </span>
                    </button>
                  }
                </div>
              </div>

              <hr class="stitch" style="margin:24px 0;" />

              <!-- Notes -->
              <div style="margin-bottom:32px;">
                <label class="serif" style="display:block;font-size:18px;color:var(--ink);margin-bottom:8px;">{{ de ? 'Noch was wichtiges?' : 'Anything important to note?' }}</label>
                <textarea class="textarea" rows="3"
                  [placeholder]="de ? 'z.B. Holzknöpfe statt Druckknöpfe…' : 'e.g. wooden buttons instead of snaps…'"
                  [value]="notes" (input)="notes = $any($event.target).value"></textarea>
              </div>

              <!-- Summary bar -->
              <div style="background:var(--ink);color:var(--paper);border-radius:16px;padding:20px;display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;">
                <div>
                  <div class="mono" style="font-size:10px;opacity:0.6;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:4px;">{{ de ? 'Dein Stück' : 'Your piece' }}</div>
                  <div style="font-family:var(--font-display);font-size:22px;">
                    €{{ total() }}
                    <span style="font-size:13px;opacity:0.6;margin-left:8px;">· {{ de ? 'Lieferung in 3–4 Wochen' : 'delivery in 3–4 weeks' }}</span>
                  </div>
                  <div style="font-size:12px;opacity:0.6;margin-top:2px;">
                    {{ de ? 'Basis' : 'Base' }} €{{ pattern()!.basePrice }}
                    @if (fabricCost() !== 0) {
                      · {{ de ? 'Stoff' : 'Fabric' }} {{ fabricCost() > 0 ? '+' : '−' }}€{{ Math.abs(fabricCost()) }}
                    }
                  </div>
                </div>
                <button class="btn" style="background:var(--paper);color:var(--ink);padding:14px 22px;" (click)="addToCart()">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
                  {{ de ? 'In den Warenkorb' : 'Add to basket' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class BuilderComponent {
  router = inject(Router);
  private sanitizer = inject(DomSanitizer);
  lang = inject(LangService);
  private cart = inject(CartService);
  private cartDrawer = inject(CartDrawerService);

  patterns = PATTERNS;
  fabrics = FABRICS;
  Math = Math;

  pattern = signal<Pattern | null>(null);
  selectedSize = signal('');
  zoneFabrics = signal<Record<string, string>>({});
  activeZone = signal('');
  submitted = signal(false);
  notes = '';

  fabricCost = computed(() => {
    const p = this.pattern();
    if (!p) return 0;
    return p.zones.reduce((sum, z) => {
      const f = this.fabrics.find(f => f.id === this.zoneFabrics()[z.id]);
      return sum + (f?.price ?? 0);
    }, 0);
  });

  total = computed(() => {
    const p = this.pattern();
    return p ? p.basePrice + this.fabricCost() : 0;
  });

  currentIllu = computed((): SafeHtml => {
    const p = this.pattern();
    if (!p) return '';
    const colors = Object.fromEntries(p.zones.map(z => [z.id, this.zoneColor(z.id)]));
    return this.sanitizer.bypassSecurityTrustHtml(p.illu(colors));
  });

  get de() { return this.lang.current() === 'de'; }

  patternPreviewSvg(p: Pattern): SafeHtml {
    const colors = Object.fromEntries(p.zones.map((z, i) => [z.id, ['#D8CDB6','#A3B598','#C89A82','#ECE4D4'][i % 4]]));
    return this.sanitizer.bypassSecurityTrustHtml(p.illu(colors));
  }

  zoneColor(zoneId: string): string {
    const f = this.fabrics.find(f => f.id === this.zoneFabrics()[zoneId]);
    return f?.hex ?? '#E0E0E0';
  }

  fabricName(fabricId: string): string {
    const f = this.fabrics.find(f => f.id === fabricId);
    if (!f) return '';
    return this.de ? f.name_de : f.name_en;
  }

  swatchPattern(f: Fabric): string {
    if (f.swatch === 'stripe') return `repeating-linear-gradient(45deg, rgba(0,0,0,0.08) 0 3px, transparent 3px 6px)`;
    if (f.swatch === 'dot')    return `radial-gradient(rgba(0,0,0,0.12) 1px, transparent 1px)`;
    if (f.swatch === 'weave')  return `repeating-linear-gradient(0deg,rgba(0,0,0,0.06) 0 2px,transparent 2px 4px),repeating-linear-gradient(90deg,rgba(0,0,0,0.06) 0 2px,transparent 2px 4px)`;
    return `repeating-linear-gradient(135deg, rgba(0,0,0,0.05) 0 4px, transparent 4px 8px)`;
  }

  choosePattern(p: Pattern): void {
    this.pattern.set(p);
    this.selectedSize.set(p.sizes[0]);
    const initial: Record<string, string> = {};
    p.zones.forEach((z, i) => { initial[z.id] = FABRICS[i % FABRICS.length].id; });
    this.zoneFabrics.set(initial);
    this.activeZone.set(p.zones[0].id);
  }

  selectFabric(fabricId: string): void {
    const zone = this.activeZone();
    this.zoneFabrics.update(map => ({ ...map, [zone]: fabricId }));
  }

  addToCart(): void {
    const p = this.pattern()!;
    const fabricNames = p.zones.map(z => this.fabricName(this.zoneFabrics()[z.id])).join(' + ');
    this.cart.add({
      id: `custom-${p.id}-${Date.now()}`,
      name_en: `Custom · ${p.name_en}`,
      name_de: `Maßanfertigung · ${p.name_de}`,
      price: this.total(),
      size: this.selectedSize(),
      color: fabricNames,
      qty: 1,
    });
    this.cartDrawer.show();
    this.submitted.set(true);
  }

  resetBuilder(): void {
    this.pattern.set(null);
    this.submitted.set(false);
  }
}

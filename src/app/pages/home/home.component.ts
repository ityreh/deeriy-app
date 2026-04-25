import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PRODUCTS } from '../../models/data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TranslateModule, ProductCardComponent],
  template: `
    <div class="page">
      <!-- Hero -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="mono" style="color:var(--moss);margin-bottom:24px;letter-spacing:0.1em;text-transform:uppercase;font-size:11px;">
              {{ 'hero.eyebrow' | translate }}
            </div>
            <h1>
              {{ 'hero.title_a' | translate }}
              <em style="font-style:italic;color:var(--moss);font-feature-settings:'ss01' on;">{{ 'hero.title_em' | translate }}</em>{{ 'hero.title_b' | translate }}
            </h1>
            <p class="lede">{{ 'hero.lede' | translate }}</p>
            <div style="display:flex;gap:12px;">
              <button class="btn btn-primary" (click)="router.navigate(['/shop'])">
                {{ 'hero.cta_a' | translate }}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
              </button>
              <button class="btn btn-ghost" (click)="router.navigate(['/custom'])">
                {{ 'hero.cta_b' | translate }}
              </button>
            </div>
            <hr class="stitch" style="margin:40px 0 24px;max-width:360px;" />
            <div style="display:flex;gap:32px;font-size:13px;color:var(--ink-2);">
              <span style="display:flex;gap:8px;align-items:center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 4c0 9-7 16-16 16 0-9 7-16 16-16z"/><path d="M4 20 20 4"/></svg>
                {{ 'trust.organic' | translate }}
              </span>
              <span style="display:flex;gap:8px;align-items:center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="m8 8 12 8M8 16l12-8"/></svg>
                {{ 'trust.handmade' | translate }}
              </span>
              <span style="display:flex;gap:8px;align-items:center;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
                {{ 'trust.shipping' | translate }}
              </span>
            </div>
          </div>
          <div style="position:relative;">
            <div class="ph" style="aspect-ratio:4/5;border-radius:var(--radius-lg);">
              <span class="ph-label">hero · linen romper, sage, on linen</span>
            </div>
            <div style="position:absolute;bottom:-16px;right:-16px;background:var(--paper);border:1px dashed var(--line);padding:12px 16px;border-radius:12px;max-width:220px;transform:rotate(2deg);">
              <div class="script" style="font-size:22px;color:var(--moss);line-height:1;">{{ 'fresh_bench' | translate }}</div>
              <div class="mono" style="color:var(--ink-3);margin-top:4px;font-size:10px;">{{ 'last_thursday' | translate }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured products -->
      <section class="container" style="padding-top:32px;">
        <div class="section-h">
          <div>
            <div class="eyebrow">{{ 'sections.featured.eyebrow' | translate }}</div>
            <h2>{{ 'sections.featured.title' | translate }}</h2>
          </div>
          <a class="btn btn-ghost" (click)="router.navigate(['/shop'])">
            {{ 'see_all' | translate }}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </a>
        </div>
        <div class="grid-4">
          @for (p of featured; track p.id) {
            <app-product-card [p]="p" [lang]="lang.current()" (clicked)="router.navigate(['/shop', p.slug])"></app-product-card>
          }
        </div>
      </section>

      <!-- Categories -->
      <section class="container" style="padding-top:96px;">
        <div class="section-h">
          <div>
            <div class="eyebrow">{{ 'sections.cats.eyebrow' | translate }}</div>
            <h2>{{ 'sections.cats.title' | translate }}</h2>
          </div>
        </div>
        <div class="grid-4">
          @for (c of cats; track c.id) {
            <a (click)="c.id === 'custom' ? router.navigate(['/custom']) : router.navigate(['/shop'], {queryParams:{cat:c.id}})" style="cursor:pointer;display:block;">
              <div class="ph" style="aspect-ratio:3/4;margin-bottom:12px;">
                <span class="ph-label">{{ c.id }} · category</span>
              </div>
              <div class="serif" style="font-size:18px;">{{ c.name }}</div>
              @if (c.count != null) {
                <div class="mono" style="color:var(--ink-3);margin-top:2px;">{{ c.count }} {{ 'pieces' | translate }}</div>
              } @else {
                <div class="mono" style="color:var(--terracotta);margin-top:2px;">{{ de ? 'auf Anfrage' : 'by request' }}</div>
              }
            </a>
          }
        </div>
      </section>

      <!-- Story strip -->
      <section class="container" style="padding-top:96px;">
        <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:64px;align-items:center;padding:48px 0;">
          <div class="ph" style="aspect-ratio:4/3;border-radius:var(--radius-lg);">
            <span class="ph-label">mira at the sewing table · daylight</span>
          </div>
          <div>
            <div class="mono" style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:var(--moss);margin-bottom:8px;">
              {{ 'sections.story.eyebrow' | translate }}
            </div>
            <h2 class="serif" style="font-size:40px;font-weight:400;line-height:1.1;margin:0 0 20px;letter-spacing:-0.01em;">
              {{ 'sections.story.title' | translate }}
            </h2>
            <p style="font-size:16px;color:var(--ink-2);line-height:1.65;margin-bottom:24px;">
              {{ 'story_body' | translate }}
            </p>
            <a class="btn btn-ghost" (click)="router.navigate(['/about'])">
              {{ 'more_from_studio' | translate }}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
            </a>
          </div>
        </div>
      </section>

      <!-- Custom CTA -->
      <section class="container" style="padding-top:64px;">
        <div style="background:var(--paper-2);border-radius:var(--radius-lg);padding:56px 48px;display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center;border:1.5px dashed var(--line);">
          <div>
            <div class="mono" style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:var(--terracotta);margin-bottom:8px;">
              {{ 'sections.custom.eyebrow' | translate }}
            </div>
            <h2 class="serif" style="font-size:36px;font-weight:400;margin:0 0 12px;">
              {{ 'sections.custom.title' | translate }}
            </h2>
            <p style="font-size:15px;color:var(--ink-2);max-width:520px;line-height:1.6;">
              {{ 'custom_body' | translate }}
            </p>
          </div>
          <button class="btn btn-primary" (click)="router.navigate(['/custom'])">
            {{ 'start_request' | translate }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </button>
        </div>
      </section>
    </div>
  `,
})
export class HomeComponent {
  router = inject(Router);
  lang = inject(LangService);
  private translate = inject(TranslateService);

  featured = PRODUCTS.slice(0, 4);

  get de() { return this.lang.current() === 'de'; }

  get cats() {
    const key = 'cats';
    const data = this.translate.instant(key);
    return Array.isArray(data) ? data : [
      { id: 'baby',   name: this.de ? 'Baby & erstes Jahr' : 'Baby & first year',  count: 14 },
      { id: 'kids',   name: this.de ? 'Kleine (1–8)'       : 'Little ones (1–8)',  count: 22 },
      { id: 'adults', name: this.de ? 'Erwachsene'          : 'Grown-ups',          count: 11 },
      { id: 'custom', name: this.de ? 'Maßanfertigung'      : 'Made-to-measure',    count: null },
    ];
  }
}

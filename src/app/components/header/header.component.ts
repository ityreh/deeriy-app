import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CartService } from '../../services/cart.service';
import { CartDrawerService } from '../../services/cart-drawer.service';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslateModule],
  template: `
    <header class="app-header">
      <div class="container header-inner">
        <a routerLink="/" class="brand">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" style="color:var(--moss)">
            <path d="M12 16v4"/>
            <path d="M9 8c-1.5-1-3-2.5-3-5"/>
            <path d="M15 8c1.5-1 3-2.5 3-5"/>
            <path d="M7 5c0-1 .5-2 1-2"/>
            <path d="M17 5c0-1-.5-2-1-2"/>
            <ellipse cx="12" cy="12" rx="4" ry="4.5"/>
          </svg>
          <span>DeerIY</span>
        </a>

        <nav class="nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">{{ 'nav.home' | translate }}</a>
          <a routerLink="/shop" routerLinkActive="active">{{ 'nav.shop' | translate }}</a>
          <a routerLink="/custom" routerLinkActive="active">{{ 'nav.custom' | translate }}</a>
          <a routerLink="/about" routerLinkActive="active">{{ 'nav.about' | translate }}</a>
        </nav>

        <div class="header-actions">
          <div class="lang-toggle">
            <button [class.active]="lang.current() === 'en'" (click)="lang.use('en')">EN</button>
            <button [class.active]="lang.current() === 'de'" (click)="lang.use('de')">DE</button>
          </div>
          <button class="icon-btn" title="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </button>
          <a routerLink="/account" class="icon-btn" title="Account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>
          </a>
          <button class="icon-btn" title="Cart" (click)="cartDrawer.show()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            @if (cart.count() > 0) {
              <span class="cart-badge">{{ cart.count() }}</span>
            }
          </button>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  cart = inject(CartService);
  cartDrawer = inject(CartDrawerService);
  lang = inject(LangService);
}

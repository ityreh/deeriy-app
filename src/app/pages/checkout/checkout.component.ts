import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LangService } from '../../services/lang.service';
import { CartService } from '../../services/cart.service';

interface CheckoutData {
  email: string; firstName: string; lastName: string;
  street: string; city: string; postal: string; country: string;
  shipping: string; payment: string;
}

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page container" style="padding-top:32px;">
      <h1 class="serif" style="font-size:40px;font-weight:400;margin:0 0 8px;">{{ de ? 'Zur Kasse' : 'Checkout' }}</h1>

      <!-- Steps -->
      <div class="steps">
        @for (label of stepLabels; track $index) {
          <div class="step" [class.active]="step() === $index" [class.done]="step() > $index">
            <span class="dot">
              @if (step() > $index) {
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m5 12 5 5L20 7"/></svg>
              } @else {
                {{ $index + 1 }}
              }
            </span>
            <span>{{ label }}</span>
          </div>
          @if ($index < stepLabels.length - 1) {
            <div class="step-line"></div>
          }
        }
      </div>

      <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:48px;align-items:start;">
        <div>
          <!-- Step 0: Address -->
          @if (step() === 0) {
            <div>
              <h3 class="serif" style="font-size:22px;margin:0 0 20px;">{{ de ? 'Wohin soll\'s gehen?' : 'Where should it go?' }}</h3>
              <div style="display:grid;gap:16px;">
                <div>
                  <label class="label">{{ de ? 'E-Mail' : 'Email' }}</label>
                  <input class="input" type="email" [(ngModel)]="data.email" placeholder="you@example.com" />
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                  <div><label class="label">{{ de ? 'Vorname' : 'First name' }}</label><input class="input" [(ngModel)]="data.firstName" /></div>
                  <div><label class="label">{{ de ? 'Nachname' : 'Last name' }}</label><input class="input" [(ngModel)]="data.lastName" /></div>
                </div>
                <div><label class="label">{{ de ? 'Straße & Nr.' : 'Street & no.' }}</label><input class="input" [(ngModel)]="data.street" /></div>
                <div style="display:grid;grid-template-columns:1fr 2fr;gap:12px;">
                  <div><label class="label">PLZ</label><input class="input" [(ngModel)]="data.postal" /></div>
                  <div><label class="label">{{ de ? 'Stadt' : 'City' }}</label><input class="input" [(ngModel)]="data.city" /></div>
                </div>
                <div>
                  <label class="label">{{ de ? 'Land' : 'Country' }}</label>
                  <select class="select" [(ngModel)]="data.country">
                    <option>Deutschland</option><option>Österreich</option><option>Schweiz</option><option>Niederlande</option><option>Frankreich</option>
                  </select>
                </div>
              </div>
            </div>
          }

          <!-- Step 1: Shipping -->
          @if (step() === 1) {
            <div>
              <h3 class="serif" style="font-size:22px;margin:0 0 20px;">{{ de ? 'Wie schnell?' : 'How fast?' }}</h3>
              <div style="display:grid;gap:12px;">
                @for (opt of shippingOptions; track opt.id) {
                  <label [style.border]="data.shipping === opt.id ? '1.5px solid var(--ink)' : '1px solid var(--line)'"
                    [style.background]="data.shipping === opt.id ? 'var(--paper-2)' : 'var(--paper)'"
                    style="display:flex;justify-content:space-between;align-items:center;padding:16px;border-radius:12px;cursor:pointer;">
                    <div style="display:flex;gap:12px;align-items:center;">
                      <input type="radio" [checked]="data.shipping === opt.id" (change)="data.shipping = opt.id" style="accent-color:var(--ink);" />
                      <div>
                        <div style="font-weight:500;">{{ opt.title }}</div>
                        <div class="mono" style="color:var(--ink-3);font-size:11px;">{{ opt.sub }}</div>
                      </div>
                    </div>
                    <strong>{{ opt.price }}</strong>
                  </label>
                }
              </div>
            </div>
          }

          <!-- Step 2: Payment -->
          @if (step() === 2) {
            <div>
              <h3 class="serif" style="font-size:22px;margin:0 0 20px;">{{ de ? 'Wie zahlen?' : 'How to pay?' }}</h3>
              <div style="display:grid;gap:12px;">
                @for (opt of paymentOptions; track opt.id) {
                  <label [style.border]="data.payment === opt.id ? '1.5px solid var(--ink)' : '1px solid var(--line)'"
                    [style.background]="data.payment === opt.id ? 'var(--paper-2)' : 'var(--paper)'"
                    style="display:flex;align-items:center;padding:16px;border-radius:12px;cursor:pointer;gap:12px;">
                    <input type="radio" [checked]="data.payment === opt.id" (change)="data.payment = opt.id" style="accent-color:var(--ink);" />
                    <div>
                      <div style="font-weight:500;">{{ opt.title }}</div>
                      <div class="mono" style="color:var(--ink-3);font-size:11px;">{{ opt.sub }}</div>
                    </div>
                  </label>
                }
              </div>
              @if (data.payment === 'card') {
                <div style="margin-top:20px;display:grid;gap:12px;">
                  <div><label class="label">{{ de ? 'Kartennummer' : 'Card number' }}</label><input class="input" placeholder="•••• •••• •••• ••••" /></div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                    <div><label class="label">MM/JJ</label><input class="input" placeholder="04/29" /></div>
                    <div><label class="label">CVC</label><input class="input" placeholder="123" /></div>
                  </div>
                </div>
              }
            </div>
          }

          <!-- Step 3: Confirmation -->
          @if (step() === 3) {
            <div style="text-align:center;padding:40px 20px;">
              <div style="width:80px;height:80px;border-radius:999px;background:var(--moss-soft);color:var(--moss);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m5 12 5 5L20 7"/></svg>
              </div>
              <h2 class="serif" style="font-size:36px;font-weight:400;margin:0 0 8px;">{{ de ? 'Danke.' : 'Thank you.' }}</h2>
              <p class="script" style="font-size:26px;color:var(--moss);margin-bottom:16px;">{{ de ? 'ich nähe los — Mira' : 'off to the bench — Mira' }}</p>
              <p style="color:var(--ink-2);max-width:420px;margin:0 auto 24px;">
                {{ de ? 'Bestellnummer #DR-2042. Bestätigung kommt gleich per Mail.' : 'Order #DR-2042. A confirmation is on its way.' }}
              </p>
              <button class="btn btn-ghost" (click)="finish()">{{ de ? 'Zurück zur Startseite' : 'Back to home' }}</button>
            </div>
          }

          <!-- Navigation -->
          @if (step() < 3) {
            <div style="margin-top:32px;display:flex;justify-content:space-between;">
              <button class="btn btn-ghost" (click)="step() > 0 ? step.set(step() - 1) : router.navigate(['/'])">{{ de ? 'Zurück' : 'Back' }}</button>
              <button class="btn btn-primary" (click)="step.set(step() + 1)">
                {{ step() === 2 ? (de ? 'Bezahlen' : 'Place order') : (de ? 'Weiter' : 'Continue') }}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
              </button>
            </div>
          }
        </div>

        <!-- Order summary -->
        <aside style="background:var(--paper-2);padding:24px;border-radius:16px;border:1px dashed var(--line);position:sticky;top:96px;">
          <h4 class="serif" style="font-size:18px;margin:0 0 16px;">{{ de ? 'Deine Bestellung' : 'Your order' }}</h4>
          @for (item of cart.items(); track item.id + item.size + item.color) {
            <div style="display:grid;grid-template-columns:48px 1fr auto;gap:10px;margin-bottom:12px;font-size:13px;">
              <div class="ph" style="aspect-ratio:1;border-radius:6px;"></div>
              <div>
                <div>{{ de ? item.name_de : item.name_en }}</div>
                <div class="mono" style="color:var(--ink-3);font-size:10px;">{{ item.size }} · {{ item.color }} · {{ item.qty }}×</div>
              </div>
              <div>€{{ item.price * item.qty }}</div>
            </div>
          }
          <hr class="stitch" style="margin:16px 0;" />
          <div style="display:grid;gap:6px;font-size:13px;">
            <div style="display:flex;justify-content:space-between;"><span>{{ de ? 'Zwischensumme' : 'Subtotal' }}</span><span>€{{ cart.subtotal().toFixed(2) }}</span></div>
            <div style="display:flex;justify-content:space-between;"><span>{{ de ? 'Versand' : 'Shipping' }}</span><span>€{{ shippingCost.toFixed(2) }}</span></div>
            <div style="display:flex;justify-content:space-between;font-family:var(--font-display);font-size:18px;margin-top:8px;"><span>{{ de ? 'Gesamt' : 'Total' }}</span><span>€{{ (cart.subtotal() + shippingCost).toFixed(2) }}</span></div>
          </div>
        </aside>
      </div>
    </div>
  `,
})
export class CheckoutComponent {
  router = inject(Router);
  lang = inject(LangService);
  cart = inject(CartService);

  step = signal(0);
  data: CheckoutData = {
    email: '', firstName: '', lastName: '',
    street: '', city: '', postal: '', country: 'Deutschland',
    shipping: 'standard', payment: 'card',
  };

  get de() { return this.lang.current() === 'de'; }
  get shippingCost() { return this.data.shipping === 'express' ? 9 : 4.5; }

  get stepLabels() {
    return this.de ? ['Adresse', 'Versand', 'Zahlung', 'Bestätigt'] : ['Address', 'Shipping', 'Payment', 'Confirmed'];
  }

  get shippingOptions() {
    return [
      { id: 'standard', title: this.de ? 'Standard · 3–5 Tage' : 'Standard · 3–5 days', price: '€4,50', sub: 'DHL GoGreen' },
      { id: 'express',  title: this.de ? 'Express · 1–2 Tage'  : 'Express · 1–2 days',  price: '€9,00', sub: 'DHL Express' },
      { id: 'pickup',   title: this.de ? 'Abholung in Forst'    : 'Pickup in Forst',     price: this.de ? 'kostenlos' : 'free', sub: this.de ? 'Werkstatt-Termin' : 'by appointment' },
    ];
  }

  get paymentOptions() {
    return [
      { id: 'card',   title: this.de ? 'Karte'  : 'Card',   sub: 'Visa · Mastercard · Amex' },
      { id: 'klarna', title: 'Klarna',                        sub: this.de ? 'Rechnung in 14 Tagen' : 'Pay in 14 days' },
      { id: 'paypal', title: 'PayPal',                        sub: this.de ? 'schnelle Abwicklung'  : 'express checkout' },
      { id: 'sepa',   title: 'SEPA',                          sub: this.de ? 'Lastschrift'           : 'Direct debit' },
    ];
  }

  finish(): void {
    this.cart.clear();
    this.router.navigate(['/']);
  }
}

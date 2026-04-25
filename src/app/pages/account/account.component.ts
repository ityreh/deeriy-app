import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page container">
      <div style="padding-top:48px;">
        <h1 class="serif" style="font-size:48px;font-weight:400;margin:0 0 8px;">{{ de ? 'Hallo, Lena' : 'Hello, Lena' }}</h1>
        <p style="color:var(--ink-2);">{{ de ? 'Schön, dass du wieder da bist.' : 'Good to see you again.' }}</p>
      </div>
      <div class="account-layout">
        <nav class="side-nav">
          @for (n of navItems; track n.id) {
            <a [class.active]="tab() === n.id" (click)="tab.set(n.id)">{{ n.label }}</a>
          }
        </nav>
        <div>
          @if (tab() === 'orders') {
            <div>
              <h3 class="serif" style="font-size:22px;margin:0 0 20px;">{{ de ? 'Deine Bestellungen' : 'Your orders' }}</h3>
              @for (o of orders; track o.id) {
                <div class="order-row">
                  <div class="ph" style="aspect-ratio:1;border-radius:8px;">
                    <span class="ph-label" style="font-size:8px;">{{ o.items[0].img }}</span>
                  </div>
                  <div>
                    <div style="font-weight:500;">#{{ o.id }}</div>
                    <div class="mono" style="color:var(--ink-3);font-size:11px;margin-top:2px;">{{ o.date }} · {{ o.items.length }} {{ de ? 'Stück' : 'pieces' }}</div>
                    <div style="margin-top:6px;font-size:13px;color:var(--ink-2);">{{ orderItemNames(o) }}</div>
                  </div>
                  <span [class]="'tag ' + (o.status_en === 'in progress' ? 'terra' : 'moss')">{{ de ? o.status_de : o.status_en }}</span>
                  <div style="text-align:right;">
                    <div style="font-family:var(--font-display);font-size:18px;">€{{ o.total }}</div>
                    <a style="font-size:12px;color:var(--ink-3);text-decoration:underline;cursor:pointer;">{{ de ? 'Details' : 'View' }}</a>
                  </div>
                </div>
              }
            </div>
          } @else {
            <div style="padding:60px;text-align:center;color:var(--ink-3);border:1px dashed var(--line);border-radius:16px;">
              <p class="serif" style="font-size:22px;color:var(--ink-2);">{{ de ? 'Bald hier' : 'Coming soon' }}</p>
              <p class="mono" style="font-size:11px;">section · {{ tab() }}</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class AccountComponent {
  lang = inject(LangService);
  tab = signal('orders');
  get de() { return this.lang.current() === 'de'; }

  get navItems() {
    return [
      { id: 'orders',    label: this.de ? 'Bestellungen'    : 'Orders' },
      { id: 'addresses', label: this.de ? 'Adressen'        : 'Addresses' },
      { id: 'wishlist',  label: this.de ? 'Merkliste'       : 'Wishlist' },
      { id: 'custom',    label: this.de ? 'Maßanfertigungen': 'Custom orders' },
      { id: 'settings',  label: this.de ? 'Einstellungen'   : 'Settings' },
      { id: 'logout',    label: this.de ? 'Abmelden'        : 'Sign out' },
    ];
  }

  orderItemNames(o: typeof this.orders[0]): string {
    return o.items.map(i => this.de ? i.name_de : i.name_en).join(', ');
  }

  orders = [
    { id: 'DR-2041', date: '12.04.2026', status_en: 'delivered', status_de: 'geliefert', total: 220,
      items: [{ name_en: 'Linen romper, sage', name_de: 'Leinen-Strampler, Salbei', img: 'linen romper' }, { name_en: 'Linen bonnet', name_de: 'Leinen-Häubchen', img: 'bonnet' }] },
    { id: 'DR-2018', date: '02.03.2026', status_en: 'delivered', status_de: 'geliefert', total: 156,
      items: [{ name_en: 'Field overalls', name_de: 'Latzhose', img: 'overalls' }] },
    { id: 'DR-1989', date: '14.01.2026', status_en: 'in progress', status_de: 'in Arbeit', total: 168,
      items: [{ name_en: 'Custom · christening gown', name_de: 'Maßanfertigung · Taufkleid', img: 'christening gown' }] },
  ];
}

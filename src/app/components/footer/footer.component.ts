import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, TranslateModule],
  template: `
    <footer class="app-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style="margin-bottom:12px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" style="color:var(--moss)">
                <path d="M12 16v4"/><path d="M9 8c-1.5-1-3-2.5-3-5"/><path d="M15 8c1.5-1 3-2.5 3-5"/>
                <path d="M7 5c0-1 .5-2 1-2"/><path d="M17 5c0-1-.5-2-1-2"/>
                <ellipse cx="12" cy="12" rx="4" ry="4.5"/>
              </svg>
              <span>DeerIY</span>
            </div>
            <p style="font-size:13px;color:var(--ink-2);max-width:320px;line-height:1.6;margin:0 0 12px;">
              {{ de ? 'Langsam genähte Kleidung aus Brandenburg. Eine Person. Eine Maschine. Ein Stück nach dem anderen.' : 'Slow-stitched clothing made in Brandenburg. One person. One machine. One piece at a time.' }}
            </p>
            <p class="script" style="font-size:22px;color:var(--moss);margin:0;">— Mira</p>
          </div>
          <div>
            <h4>{{ de ? 'Stöbern' : 'Shop' }}</h4>
            <ul>
              <li><a routerLink="/shop" [queryParams]="{cat:'baby'}">Baby</a></li>
              <li><a routerLink="/shop" [queryParams]="{cat:'kids'}">{{ de ? 'Kinder' : 'Kids' }}</a></li>
              <li><a routerLink="/shop" [queryParams]="{cat:'adults'}">{{ de ? 'Erwachsene' : 'Adults' }}</a></li>
              <li><a routerLink="/custom">{{ de ? 'Maßanfertigung' : 'Custom' }}</a></li>
            </ul>
          </div>
          <div>
            <h4>{{ de ? 'Werkstatt' : 'Studio' }}</h4>
            <ul>
              <li><a routerLink="/about">{{ de ? 'Geschichte' : 'Our story' }}</a></li>
              <li><a>{{ de ? 'Stoffe' : 'Materials' }}</a></li>
              <li><a>{{ de ? 'Pflege' : 'Care guide' }}</a></li>
              <li><a>{{ de ? 'Größentabelle' : 'Size guide' }}</a></li>
            </ul>
          </div>
          <div>
            <h4>{{ de ? 'Hilfe' : 'Help' }}</h4>
            <ul>
              <li><a>{{ de ? 'Versand' : 'Shipping' }}</a></li>
              <li><a>{{ de ? 'Rückgabe' : 'Returns' }}</a></li>
              <li><a>{{ de ? 'Kontakt' : 'Contact' }}</a></li>
              <li><a>{{ de ? 'Impressum' : 'Imprint' }}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 DeerIY · Forst, DE</span>
          <span class="mono">{{ de ? 'Mit Sorgfalt genäht.' : 'Sewn with care.' }}</span>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  lang = inject(LangService);
  get de() { return this.lang.current() === 'de'; }
}

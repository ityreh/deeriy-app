import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-custom-request',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page container" style="padding-top:48px;">
      @if (submitted()) {
        <div style="padding-top:80px;text-align:center;max-width:600px;margin:0 auto;">
          <div style="width:80px;height:80px;border-radius:999px;background:var(--terracotta-soft);color:var(--terracotta);display:flex;align-items:center;justify-content:center;margin:0 auto 24px;">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="m8 8 12 8M8 16l12-8"/></svg>
          </div>
          <h2 class="serif" style="font-size:40px;font-weight:400;margin:0 0 12px;">{{ de ? 'Vielen Dank.' : 'Thank you.' }}</h2>
          <p style="font-size:16px;color:var(--ink-2);line-height:1.6;margin-bottom:24px;">
            {{ de ? 'Ich melde mich in den nächsten 2–3 Tagen mit Stoffmustern.' : 'I\'ll reply within 2–3 days with fabric samples and a quote.' }}
          </p>
          <p class="script" style="font-size:28px;color:var(--moss);">— Mira</p>
          <button class="btn btn-ghost" (click)="router.navigate(['/'])" style="margin-top:24px;">
            {{ de ? 'Zurück zur Startseite' : 'Back to home' }}
          </button>
        </div>
      } @else {
        <div style="display:grid;grid-template-columns:1fr 1.2fr;gap:64px;align-items:start;">
          <div style="position:sticky;top:96px;">
            <div class="mono" style="color:var(--terracotta);margin-bottom:16px;letter-spacing:0.1em;text-transform:uppercase;font-size:11px;">
              {{ de ? 'Maßanfertigung' : 'Made-to-measure' }}
            </div>
            <h1 class="serif" style="font-size:52px;font-weight:400;line-height:1.05;margin:0 0 24px;letter-spacing:-0.02em;">
              {{ de ? 'Erzähl mir vom Stück, das du dir vorstellst.' : 'Tell me about the piece you\'re imagining.' }}
            </h1>
            <p style="font-size:16px;color:var(--ink-2);line-height:1.7;margin-bottom:24px;">
              {{ de ? 'Taufkleid, Schul-Anzug, das Brautjungfern-Kleid für die kleine Schwester. Schreib so frei wie du willst.' : 'A christening gown, a school suit, the bridesmaid dress. Write as freely as you like.' }}
            </p>
            <div class="ph" style="aspect-ratio:4/5;border-radius:var(--radius-lg);">
              <span class="ph-label">custom · taufkleid · bone linen</span>
            </div>
          </div>

          <div>
            <div style="display:grid;gap:20px;padding:32px;background:var(--paper);border-radius:16px;border:1px dashed var(--line);">
              <div>
                <label class="label">{{ de ? 'Was soll\'s sein?' : 'What kind of piece?' }}</label>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  @for (k of kindOptions; track k) {
                    <button class="swatch" [class.active]="data.kind === k" (click)="data.kind = k">{{ k }}</button>
                  }
                </div>
              </div>
              <div>
                <label class="label">{{ de ? 'Wann brauchst du\'s?' : 'When do you need it?' }}</label>
                <input class="input" type="text" [placeholder]="de ? 'z.B. Anfang Juni' : 'e.g. early June'" [(ngModel)]="data.deadline" />
              </div>
              <div>
                <label class="label">{{ de ? 'Stoff-Wunsch (falls vorhanden)' : 'Fabric preference (if any)' }}</label>
                <input class="input" [placeholder]="de ? 'z.B. weißes Bio-Leinen' : 'e.g. white organic linen'" [(ngModel)]="data.fabric" />
              </div>
              <div>
                <label class="label">{{ de ? 'Erzähl mir mehr' : 'Tell me more' }}</label>
                <textarea class="textarea" rows="6" [placeholder]="de ? 'Schnitt, Anlass, Maße…' : 'Cut, occasion, measurements…'" [(ngModel)]="data.notes"></textarea>
              </div>
              <div>
                <label class="label">{{ de ? 'Inspiration (Link oder Beschreibung)' : 'Inspiration (link or description)' }}</label>
                <input class="input" [placeholder]="de ? 'Pinterest, alte Familienfotos…' : 'Pinterest, old family photos…'" [(ngModel)]="data.inspiration" />
              </div>
              <hr class="stitch" />
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <p class="mono" style="color:var(--ink-3);font-size:11px;margin:0;">{{ de ? 'Antwort in 2–3 Tagen · unverbindlich' : 'Reply in 2–3 days · no obligation' }}</p>
                <button class="btn btn-primary" (click)="submitted.set(true)">
                  {{ de ? 'Anfrage senden' : 'Send request' }}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class CustomRequestComponent {
  router = inject(Router);
  lang = inject(LangService);
  submitted = signal(false);

  data = { kind: '', deadline: '', fabric: '', notes: '', inspiration: '' };

  get de() { return this.lang.current() === 'de'; }

  get kindOptions() {
    return this.de
      ? ['Taufkleid', 'Anzug für Kinder', 'Brautjungfern-Kleid', 'Mantel', 'Trageshirt', 'Andere']
      : ['Christening gown', 'Kid\'s suit', 'Bridesmaid dress', 'Coat', 'Babywearing shirt', 'Other'];
  }
}

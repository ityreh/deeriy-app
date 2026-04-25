import { Component, inject } from '@angular/core';
import { LangService } from '../../services/lang.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="page container" style="padding-top:48px;">
      <div style="max-width:720px;margin-bottom:56px;">
        <div class="mono" style="color:var(--moss);margin-bottom:16px;letter-spacing:0.1em;text-transform:uppercase;font-size:11px;">
          {{ de ? 'Aus der Werkstatt' : 'From the studio' }}
        </div>
        <h1 class="serif" style="font-size:64px;font-weight:400;line-height:1.05;margin:0 0 24px;letter-spacing:-0.02em;">
          {{ de ? 'Eine alte Maschine, ein Apfelbaum, und viel Zeit.' : 'An old machine, an apple tree, and a lot of time.' }}
        </h1>
        <p style="font-size:18px;color:var(--ink-2);line-height:1.7;">
          {{ de
            ? 'DeerIY ist klein. Eine Person — Mira — näht jedes Stück selbst, in einer ehemaligen Lehrerinnenwohnung in Forst, Brandenburg.'
            : 'DeerIY is small. One person — Mira — sews every piece herself, in a former schoolhouse in Forst, Brandenburg.' }}
        </p>
      </div>

      <div class="bento">
        <div class="ph a" style="grid-row:span 2;"><span class="ph-label">the studio · north window · daylight</span></div>
        <div class="ph"><span class="ph-label">hands at the machine</span></div>
        <div class="ph"><span class="ph-label">bolts of linen, stacked</span></div>
        <div class="ph d" style="grid-column:span 2;"><span class="ph-label">the apple tree, in march</span></div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:32px;margin-top:80px;padding:48px 0;border-top:1px dashed var(--line);border-bottom:1px dashed var(--line);">
        @for (card of values; track card.eyebrow) {
          <div>
            <div class="mono" style="color:var(--terracotta);margin-bottom:8px;letter-spacing:0.1em;text-transform:uppercase;font-size:11px;">{{ card.eyebrow }}</div>
            <h3 class="serif" style="font-size:22px;font-weight:500;margin:0 0 12px;">{{ card.title }}</h3>
            <p style="color:var(--ink-2);font-size:14px;line-height:1.65;">{{ card.body }}</p>
          </div>
        }
      </div>

      <div style="text-align:center;padding:80px 0 40px;">
        <p class="script" style="font-size:36px;color:var(--moss);margin-bottom:8px;">{{ de ? 'bis bald in Forst,' : 'see you in Forst,' }}</p>
        <p class="script" style="font-size:36px;color:var(--moss);margin:0;">Mira</p>
      </div>
    </div>
  `,
})
export class AboutComponent {
  lang = inject(LangService);
  get de() { return this.lang.current() === 'de'; }

  get values() {
    return [
      {
        eyebrow: this.de ? 'Stoff' : 'Fabric',
        title: this.de ? 'GOTS, oder gerettet' : 'GOTS, or reclaimed',
        body: this.de ? 'Bio-Leinen vom Lieferanten in Łódź. Baumwoll-Reste vom Berliner Bühnenbauer. Wolle vom Schäfer 40 km weiter.' : 'Organic linen from a mill in Łódź. Cotton offcuts from a Berlin set-builder. Wool from a shepherd 40 km away.',
      },
      {
        eyebrow: this.de ? 'Tempo' : 'Pace',
        title: this.de ? '10–15 Stück / Woche' : '10–15 pieces / week',
        body: this.de ? 'Mehr geht nicht. Weniger manchmal auch. Das ist die Größe, in der ich genau weiß, was meine Hände tun.' : 'No more. Sometimes less. This is the scale at which I know exactly what my hands are doing.',
      },
      {
        eyebrow: this.de ? 'Versprechen' : 'Promise',
        title: this.de ? 'Lebenslang reparierbar' : 'Repairable for life',
        body: this.de ? 'Reißt eine Naht? Schick es zurück. Solange ich nähe, nähe ich es nach.' : 'Seam pulled? Send it back. As long as I\'m sewing, I\'ll mend it.',
      },
    ];
  }
}

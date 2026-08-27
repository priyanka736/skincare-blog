import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ad-slot',
  standalone: true,
  template: `
    <div class="ad-slot" [class.ad-slot--inline]="position === 'inline'">
      <span class="ad-slot__tag">Sponsored</span>
      <div class="ad-slot__body">
        <!--
          ADSENSE INTEGRATION POINT
          Replace this block with your AdSense <ins> tag, e.g.:
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-XXXXXXXXXXXXXXX"
               data-ad-slot="XXXXXXXXXX"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          Then call (adsbygoogle = window.adsbygoogle || []).push({}); after render.
        -->
        <span class="ad-slot__placeholder">Ad space — {{ label }}</span>
      </div>
    </div>
  `,
  styles: [`
    .ad-slot {
      border: 1px dashed var(--line);
      background: var(--label-bg);
      border-radius: 2px;
      padding: 0.9rem 1rem;
      margin: 2rem 0;
      position: relative;
    }
    .ad-slot--inline { margin: 1.75rem 0; }
    .ad-slot__tag {
      position: absolute;
      top: -0.65rem;
      left: 0.9rem;
      background: var(--bg);
      padding: 0 0.4rem;
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--ink-soft);
    }
    .ad-slot__body {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 64px;
    }
    .ad-slot__placeholder {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--ink-soft);
      letter-spacing: 0.04em;
    }
  `],
})
export class AdSlotComponent {
  @Input() label = 'banner';
  @Input() position: 'block' | 'inline' = 'block';
}

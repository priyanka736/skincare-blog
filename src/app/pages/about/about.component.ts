import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="about">
      <p class="about__eyebrow">About</p>
      <h1>Dispensary Notes</h1>
      <p>
        Dispensary Notes reviews budget skincare for Indian weather and Indian
        skin. Every recommendation is based on ingredient lists and real-use
        testing, not sponsorship — paid placements on this site are labelled
        "Sponsored" and never mixed into the editorial recommendations above them.
      </p>
      <p>
        Have a product you want reviewed, or a routine question? Reach out at
        <a href="mailto:hello&#64;dispensarynotes.example">hello&#64;dispensarynotes.example</a>.
      </p>
    </div>
  `,
  styles: [`
    .about {
      max-width: 560px;
      margin: 3rem auto;
      line-height: 1.7;
    }
    .about__eyebrow {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent-berry);
      margin: 0 0 0.6rem;
    }
    .about h1 {
      font-family: var(--font-display);
      font-size: 2rem;
      margin: 0 0 1rem;
      color: var(--ink);
    }
    .about p { color: var(--ink-soft); margin: 0 0 1rem; }
    .about a { color: var(--accent-berry); }
  `],
})
export class AboutComponent {}

import { Article } from '../models/article.model';

export const ARTICLES: Article[] = [
  {
    slug: 'budget-sunscreens-oily-skin',
    title: '10 Best Budget Sunscreens for Oily Skin',
    dek: 'Matte finish, no white cast, all under ₹500 — tested against Indian humidity.',
    skinType: 'Oily Skin',
    budgetTag: 'Under ₹500',
    readMinutes: 6,
    published: 'Aug 2026',
    heroNote: 'SPF 30–50 · Gel & fluid textures only',
    intro: [
      'If you have oily skin, sunscreen is usually the product you skip first — because most formulas leave a greasy film by noon. That is a formulation problem, not a "your skin is difficult" problem.',
      'This list only includes gel, fluid, or matte-finish sunscreens that sit well under makeup and hold up in humid weather. Nothing on this list left a white cast in testing.',
    ],
    sections: [
      {
        heading: 'What to look for on the label',
        paragraphs: [
          'For oily and acne-prone skin, prioritise sunscreens marked "non-comedogenic" and "matte" or "gel-based." Avoid heavy cream sunscreens with mineral oil high on the ingredient list — they are usually made for dry skin.',
          'SPF 30 is the practical minimum for daily indoor-outdoor life; SPF 50 is worth it if you commute on a bike or spend long hours outdoors.',
        ],
      },
      {
        heading: 'How to apply so it actually works',
        paragraphs: [
          'Most people under-apply sunscreen by half. A fingertip-length line for the face is the standard measure — anything less reduces the effective SPF significantly.',
          'Reapplication matters more than the SPF number. A compact SPF powder or a sunscreen stick makes reapplying over makeup realistic during the day.',
        ],
      },
    ],
    takeaway: 'Pick a gel or fluid formula, apply generously, and keep a compact reapplication product in your bag — that combination matters more than chasing a higher SPF number.',
  },
  {
    slug: 'morning-skincare-routine-beginners',
    title: 'Morning Skincare Routine for Beginners',
    dek: 'Four steps, ten minutes, no guesswork — a routine you can actually stick to.',
    skinType: 'All Skin Types',
    budgetTag: 'Starter Routine',
    readMinutes: 5,
    published: 'Aug 2026',
    heroNote: 'Cleanse → Treat → Moisturise → Protect',
    intro: [
      'A beginner routine fails for one of two reasons: too many steps, or the wrong order. This routine has exactly four steps, and the order is fixed for a reason — each product needs the last one to have finished absorbing.',
    ],
    sections: [
      {
        heading: 'Step 1–2: Cleanse and treat',
        paragraphs: [
          'A gentle, low-foam cleanser in the morning is enough — you are removing overnight oil, not a full face of makeup. Skip anything that leaves your skin feeling tight afterwards.',
          'If you use a vitamin C serum or a niacinamide serum, mornings are the right time. Apply to slightly damp skin and let it sit for a minute before the next step.',
        ],
      },
      {
        heading: 'Step 3–4: Moisturise and protect',
        paragraphs: [
          'Even oily skin needs a moisturiser — skipping it often triggers more oil production, not less. A lightweight gel moisturiser works for most Indian climates.',
          'Sunscreen is the step people skip and the one that matters most long-term. Make it the last step, every single day, regardless of weather.',
        ],
      },
    ],
    takeaway: 'Consistency beats complexity. Four steps done daily will outperform a ten-step routine done twice a week.',
  },
  {
    slug: 'choosing-a-moisturizer',
    title: 'How to Choose a Moisturizer for Your Skin Type',
    dek: 'Gel, lotion, or cream — the texture matters more than the brand.',
    skinType: 'All Skin Types',
    budgetTag: 'Buying Guide',
    readMinutes: 5,
    published: 'Aug 2026',
    heroNote: 'Match texture to skin type, not marketing claims',
    intro: [
      'Moisturiser shopping gets confusing because brands market by skin "goals" (glow, hydration, anti-ageing) instead of the one thing that actually predicts fit: texture and base ingredients.',
    ],
    sections: [
      {
        heading: 'Match the base to your skin',
        paragraphs: [
          'Gel-based moisturisers suit oily and combination skin — they hydrate without adding surface oil. Lotion-based ones suit normal skin. Cream-based, richer formulas suit dry or mature skin, especially in winter.',
        ],
      },
      {
        heading: 'Ingredients worth checking for',
        paragraphs: [
          'Humectants like glycerin and hyaluronic acid draw water into skin — useful for most skin types. Occlusives like petrolatum or shea butter seal moisture in — more useful for dry skin or nighttime use.',
          'If a moisturiser lists fragrance high on the ingredient list and your skin is sensitive or acne-prone, patch test on your jaw for three days before applying to your whole face.',
        ],
      },
    ],
    takeaway: 'Buy by texture and base ingredients, not by the promise on the front of the bottle.',
  },
  {
    slug: 'skincare-mistakes-beginners-make',
    title: '7 Skincare Mistakes Beginners Make',
    dek: 'The most common ones, and the one-line fix for each.',
    skinType: 'All Skin Types',
    budgetTag: 'Common Mistakes',
    readMinutes: 4,
    published: 'Aug 2026',
    heroNote: 'A quick audit for your current routine',
    intro: [
      'Most beginner skincare problems are not about buying the wrong product — they are about small habits around how products are used.',
    ],
    sections: [
      {
        heading: 'The habit-level mistakes',
        paragraphs: [
          'Layering too many active ingredients at once (vitamin C, retinol, and exfoliating acids together) irritates skin faster than any single product would.',
          'Switching products every two weeks does not give your skin enough time to show a real result — most actives need four to six weeks to show a visible change.',
          'Skipping patch tests before trying a new active ingredient is the single most avoidable cause of sudden breakouts or irritation.',
        ],
      },
      {
        heading: 'The application-level mistakes',
        paragraphs: [
          'Applying sunscreen only when stepping outside — UV exposure through windows and screens adds up over a day indoors too.',
          'Using hot water to cleanse, which strips natural oils and can worsen both dryness and oiliness over time.',
        ],
      },
    ],
    takeaway: 'Fix the habits before you fix the product list — most "my skincare isn\'t working" complaints trace back to one of these seven.',
  },
];

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  dek: string; // one-line editorial summary
  skinType: string; // e.g. "Oily Skin"
  budgetTag: string; // e.g. "Under ₹500"
  readMinutes: number;
  published: string; // display date
  heroNote: string; // small apothecary-label style note
  intro: string[];
  sections: ArticleSection[];
  takeaway: string;
}

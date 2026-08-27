import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ARTICLES } from '../../data/articles.data';
import { Article } from '../../models/article.model';
import { AdSlotComponent } from '../../components/ad-slot/ad-slot.component';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, RouterLink, AdSlotComponent],
  templateUrl: './article.component.html',
  styleUrl: './article.component.css',
})
export class ArticleComponent {
  article?: Article;
  related: Article[] = [];

  constructor(private route: ActivatedRoute) {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.article = ARTICLES.find((a) => a.slug === slug);
      this.related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 2);
    });
  }
}

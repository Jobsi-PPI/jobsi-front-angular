import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-rating-stars',
  imports: [],
  templateUrl: './rating-stars.html',
  styleUrl: './rating-stars.css',
})
export class RatingStars {
  @Input() rating = 4.5;
  @Input() totalReviews: number | null = null;

  protected readonly stars = [1, 2, 3, 4, 5];

  protected starType(position: number): 'full' | 'half' | 'empty' {
    if (this.rating >= position) return 'full';
    if (this.rating >= position - 0.5) return 'half';
    return 'empty';
  }
}

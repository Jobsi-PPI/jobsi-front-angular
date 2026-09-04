import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { RatingStars } from '../../shared/rating-stars/rating-stars';

@Component({
  selector: 'app-profile',
  imports: [Header, Footer, RatingStars],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  protected readonly user = {
    nombre: 'Andrés Correa',
    correo: 'andres.correa@universidad.edu.co',
    genero: 'Masculino',
  };

  protected readonly rating = 4.5;
  protected readonly totalReviews = 18;
}

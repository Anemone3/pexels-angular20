import { Component, input, Input } from '@angular/core';
import { FavoriteButton } from '@shared/components/favorite-button/favorite-button';
import { PhotoPexel } from '@shared/models/photos-pexel';

@Component({
  selector: 'card-photo',
  templateUrl: './card-photo.html',
  imports: [FavoriteButton],
})
export class CardPhoto {
  //@Input({ required: true }) photo!: PhotoPexel;
  photoSignal = input.required<PhotoPexel>({ alias: 'photo' });
  // public handleFavorite(photoId: number): void {
  //   console.log(`desde el padre with id ${photoId}`);
  //   this.photo.liked = !this.photo.liked;
  // }
}

import { Component, input } from '@angular/core';
import { CardPhoto } from '../card-photo/card-photo';
import { PhotoPexel } from '@shared/models/photos-pexel';

@Component({
  selector: 'list-photos',
  templateUrl: './list-photos.html',
  imports: [CardPhoto],
})
export class ListPhotos {
  photos = input.required<PhotoPexel[]>();
}

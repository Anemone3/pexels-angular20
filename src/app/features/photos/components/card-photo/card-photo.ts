import { Component, Input } from '@angular/core';
import { PhotoPexel } from '@shared/models/photos-pexel';

@Component({
  selector: 'card-photo',
  templateUrl: './card-photo.html',
})
export class CardPhoto {
  @Input({ required: true }) photo!: PhotoPexel;
}

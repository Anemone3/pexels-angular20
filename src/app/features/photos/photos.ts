import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PhotosPexelsServiceImpl } from '@core/services/photos/photos-pexels-impl.services';
import { PhotoPexel } from '@shared/models/photos-pexel';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-photos',
  // imports: [AsyncPipe],
  templateUrl: './photos.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Photos {
  photosService = inject(PhotosPexelsServiceImpl);
  /* Mediante constructor para la suscribcion y en un objeto */
  // photos!: PhotoPexel[];
  // ngOnInit() {
  //   this.photosService.getCuratedPhotos(1).subscribe((data) => {
  //     this.photos = data.photos;
  //   });
  // }
  /* Usando Async Pipe */
  // photos$: Observable<PhotoPexel[]> = this.photosService
  //   .getCuratedPhotos(1)
  //   .pipe(map((data) => data.photos));

  /* Usando signals */
  photoSignal = signal<PhotoPexel[]>([]);

  constructor() {
    this.photosService.getCuratedPhotos(1).subscribe((data) => {
      this.photoSignal.set(data.photos);
    });
  }
}

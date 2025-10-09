import { Component, inject, signal } from '@angular/core';
import { PhotosPexelsServiceImpl } from '@core/services/photos/photos-pexels-impl.services';
import { PhotoPexel } from '@shared/models/photos-pexel';
import { ListPhotos } from './components/list-photos/list-photos';
import { MockPhotosServiceImpl } from '@core/services/photos/photos-mock-impl.service';
import { PHOTOS_SERVICE_TOKEN } from '@core/services/photos/photos.service';
import { SearchEventBusService } from '@core/services/search-inputs/search.service';

@Component({
  selector: 'app-photos',
  // imports: [AsyncPipe],
  templateUrl: './photos.html',
  imports: [ListPhotos],
  providers: [{ provide: PHOTOS_SERVICE_TOKEN, useClass: PhotosPexelsServiceImpl }],
})
export class Photos {
  photosService = inject(PHOTOS_SERVICE_TOKEN);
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
  searchInput = inject(SearchEventBusService);
  constructor() {
    this.photosService
      .getCuratedPhotos(1)
      // .pipe(delay(5000))
      .subscribe((data) => {
        this.photoSignal.set(data.photos);
      });

    this.searchInput.searchInput$.subscribe(({ query, router }) => {
      if (router == 'photos') {
        this.photosService.searchPhotos(query, 1).subscribe((data) => {
          this.photoSignal.set(data.photos);
        });
      }
    });
  }
}

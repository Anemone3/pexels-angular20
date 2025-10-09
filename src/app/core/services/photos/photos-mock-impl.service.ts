import { Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { PhotoPexel, PhotosResponse, SearchPhotosResponse } from '@shared/models/photos-pexel';
import { PhotosService } from './photos.service';
import { PHOTOS_RESPONSE } from '@shared/utils/mock-data';

@Injectable({
  providedIn: 'root',
})
export class MockPhotosServiceImpl implements PhotosService {
  getCuratedPhotos(page: number): Observable<PhotosResponse> {
    console.log(`photos_page:${page}`);
    return of(PHOTOS_RESPONSE);
  }
  getPhoto(id: number): Observable<PhotoPexel> {
    return of(PHOTOS_RESPONSE).pipe(
      map(({ photos }) => {
        const photoFind = photos.find((photo) => photo.id == id);
        if (!photoFind) throw new Error('photo not found');
        return photoFind;
      })
    );
  }
  searchPhotos(query: string, page: number): Observable<SearchPhotosResponse> {
    console.log(`query: ${query}, page: ${page}`);
    return of(PHOTOS_RESPONSE);
  }
}

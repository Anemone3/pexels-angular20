import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PhotoPexel, PhotosResponse, SearchPhotosResponse } from '@shared/models/photos-pexel';
import { PhotosService } from './photos.service';

@Injectable({
  providedIn: 'root',
})
export class MockPhotosServiceImpl implements PhotosService {
  getCuratedPhotos(page: number): Observable<PhotosResponse> {
    return of();
  }
  getPhoto(id: number): Observable<PhotoPexel> {
    return of();
  }
  searchPhotos(query: string, page: number): Observable<SearchPhotosResponse> {
    return of();
  }
}

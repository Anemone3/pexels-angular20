import { Observable } from 'rxjs';
import { PhotoPexel, PhotosResponse, SearchPhotosResponse } from '@shared/models/photos-pexel';
import { InjectionToken } from '@angular/core';

export interface PhotosService {
  getCuratedPhotos(page: number): Observable<PhotosResponse>;
  getPhoto(id: number): Observable<PhotoPexel>;
  searchPhotos(query: string, page: number): Observable<SearchPhotosResponse>;
}

export const PHOTOS_SERVICE_TOKEN = new InjectionToken<PhotosService>('API_SERVICE_PHOTOS');

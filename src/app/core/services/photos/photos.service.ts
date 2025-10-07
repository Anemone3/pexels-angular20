import { Observable } from 'rxjs';
import { PhotoPexel, PhotosResponse, SearchPhotosResponse } from '@shared/models/photos-pexel';

export interface PhotosService {
  getCuratedPhotos(page: number): Observable<PhotosResponse>;
  getPhoto(id: number): Observable<PhotoPexel>;
  searchPhotos(query: string, page: number): Observable<SearchPhotosResponse>;
}

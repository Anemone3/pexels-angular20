import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PhotosService } from './photos.service';
import { PhotoPexel, PhotosResponse, SearchPhotosResponse } from '@shared/models/photos-pexel';
import { Observable } from 'rxjs';
import { Apikey } from '@shared/utils/constants';

@Injectable({
  providedIn: 'root',
})
export class PhotosPexelsServiceImpl implements PhotosService {
  private http = inject(HttpClient);
  private api = 'https://api.pexels.com/v1';

  getCuratedPhotos(page: number): Observable<PhotosResponse> {
    return this.http.get<PhotosResponse>(`${this.api}/curated?page=${page}`, {
      // headers: {
      //   Authorization: Apikey,
      // },
    });
  }
  getPhoto(id: number): Observable<PhotoPexel> {
    return this.http.get<PhotoPexel>(`${this.api}/photos/${id}`);
  }
  searchPhotos(query: string, page: number): Observable<SearchPhotosResponse> {
    return this.http.get<SearchPhotosResponse>(`${this.api}/search?query=${query}&page=${page}`);
  }
}

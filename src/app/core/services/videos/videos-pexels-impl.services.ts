import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { VideosService } from './videos.service';
import { VideoPexels, VideoResponse } from '@shared/models/videos-pexel';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VideosPexelsServicesImpl implements VideosService {
  private http = inject(HttpClient);

  getPopularVideos(page: number): Observable<VideoResponse> {
    return of();
  }
  getVideo(id: number): Observable<VideoPexels> {
    return of();
  }
  searchVideos(
    query: string,
    size: 'large' | 'medium' | 'small',
    page: number
  ): Observable<VideoResponse> {
    return of();
  }
}

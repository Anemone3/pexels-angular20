import { Injectable } from '@angular/core';
import { VideosService } from './videos.service';
import { Observable, of } from 'rxjs';
import { VideoPexels, VideoResponse } from '@shared/models/videos-pexel';

@Injectable({
  providedIn: 'root',
})
export class MockVideosServiceImpl implements VideosService {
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

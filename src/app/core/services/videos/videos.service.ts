import { VideoPexels, VideoResponse } from '@shared/models/videos-pexel';
import { Observable } from 'rxjs';

export interface VideosService {
  getPopularVideos(page: number): Observable<VideoResponse>;
  getVideo(id: number): Observable<VideoPexels>;
  searchVideos(
    query: string,
    size: 'large' | 'medium' | 'small',
    page: number
  ): Observable<VideoResponse>;
}

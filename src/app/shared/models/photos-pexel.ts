export interface SearchPhotosResponse extends PhotosResponse {
  total_results: number;
}

export interface PhotosResponse {
  page: number;
  per_page: number;
  photos: PhotoPexel[];
  next_page: string;
}

export interface PhotoPexel {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  photographer_id: number;
  avg_color: string;
  src: {
    original: string;
    large2x: string;
    large: string;
    medium: string;
    small: string;
    portrait: string;
    landscape: string;
    tiny: string;
  };
  liked: boolean;
  alt: string;
}

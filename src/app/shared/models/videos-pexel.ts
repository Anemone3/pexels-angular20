export interface VideoResponse {
  page: number;
  per_page: number;
  total_results: number;
  url: string;
  videos: VideoPexels[];
}

export interface VideoPexels {
  id: number;
  width: number;
  height: number;
  url: string;
  image: string;
  duration: number;
  user: VideoUser;
  video_files: VideoFiles[];
  video_pictures: VideoPictures[];
}

interface VideoUser {
  id: number;
  name: string;
  url: string;
}

interface VideoFiles {
  id: number;
  quality: string;
  file_type: string;
  width: number;
  height: number;
  link: string;
}

interface VideoPictures {
  id: number;
  picture: string;
  nr: number;
}

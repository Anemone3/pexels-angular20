import { Routes } from '@angular/router';
import { Photos } from '@features/photos/photos';
import { Videos } from '@features/videos/videos';

export const routes: Routes = [
  { path: '', component: Photos },
  { path: 'videos', component: Videos },
  { path: '**', redirectTo: '' },
];

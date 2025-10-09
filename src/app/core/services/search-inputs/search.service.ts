import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

type SearchEvent = { router: 'photos' | 'videos'; query: string };

@Injectable({
  providedIn: 'root',
})
export class SearchEventBusService {
  private searchSubject = new Subject<SearchEvent>();
  searchInput$ = this.searchSubject.asObservable();

  emitEvent(event: SearchEvent) {
    console.log('event emit:', event);
    this.searchSubject.next(event);
  }
}

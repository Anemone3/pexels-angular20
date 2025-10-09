import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SearchEventBusService } from '@core/services/search-inputs/search.service';

import { Subject } from 'rxjs';

@Component({
  selector: 'search-input',
  imports: [ReactiveFormsModule],
  host: { class: 'hidden md:flex flex-1 max-w-full justify-center px-6' },
  template: `
    <input
      id="search"
      (keydown.enter)="onSearch()"
      type="text"
      [formControl]="searchInput"
      placeholder="Search for photos and videos"
      class="w-full rounded-full border border-[#4d4d4e] px-4 py-2 text-white/90 text-sm placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent"
    />
  `,
})
export class SearchInput {
  //searchInput = signal<string>('');
  searchInput = new FormControl('');
  private searchSubjectService = inject(SearchEventBusService);
  private router = inject(Router);

  protected onSearch() {
    const value = this.searchInput.value;

    if (value && value.length > 2) {
      const currentRouter = this.router.url.includes('videos');
      currentRouter
        ? this.searchSubjectService.emitEvent({ router: 'videos', query: value })
        : this.searchSubjectService.emitEvent({ router: 'photos', query: value });
    }
  }
}

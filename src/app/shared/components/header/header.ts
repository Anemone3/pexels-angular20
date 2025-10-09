import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SearchInput } from '../search-input/search-input';

@Component({
  selector: 'app-header',
  templateUrl: 'header.html',
  imports: [RouterLink, RouterLinkActive, SearchInput],
})
export class Header {}

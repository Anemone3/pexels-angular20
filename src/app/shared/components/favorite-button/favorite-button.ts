import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FavoriteToggleDirective } from '@shared/directives/favorite-toggle.directive';

@Component({
  selector: 'favorite-button',
  template: `<button (click)="handleFavorite()" class="cursor-pointer" [isFavorite]="isFavorite">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.0"
      width="50"
      height="50"
      viewBox="0 0 532.000000 469.000000"
      preserveAspectRatio="xMidYMid meet"
    >
      <g
        transform="translate(0.000000,469.000000) scale(0.100000,-0.100000)"
        fill="transparent"
        stroke="white"
        stroke-width="150"
      >
        <path
          d="M4110 4285c-98-18-268-77-350-122-169-93-311-229-402-384-31-52-129-221-219-377l-164-282-59 67c-103 118-487 495-599 588-148 122-320 238-463 312-151 77-231 108-374 146-104 27-131 30-275 31-134 1-177-3-265-22-260-58-446-162-565-316-146-189-189-422-130-712 61-303 198-603 422-928 367-531 798-950 1508-1466 175-127 397-302 520-409 82-72 155-111 205-111 62 0 148 53 327 204 95 79 298 245 450 367 307 247 548 455 664 576 427 440 661 866 774 1408 36 169 46 450 21 590-34 200-115 406-210 540-109 151-269 260-443 299-88 20-267 20-373 1zc23 9 43 15 45 12z"
        />
      </g>
    </svg>
  </button>`,
  imports: [FavoriteToggleDirective],
})
export class FavoriteButton {
  @Input('isActiveFavorite') isFavorite!: boolean;
  @Input() photoId!: number;
  // @Output() onHandleFavorite = new EventEmitter<number>();

  // public handleFavorite(): void {
  //   this.onHandleFavorite.emit(this.photoId);
  //   console.log(`favorite clicked with ${this.photoId}`);
  // }
  public handleFavorite(): void {}
}

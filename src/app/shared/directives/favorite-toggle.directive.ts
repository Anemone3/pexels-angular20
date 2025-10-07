import { Directive, ElementRef, inject, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[isFavorite]',
})
export class FavoriteToggleDirective {
  private el = inject(ElementRef);
  private render = inject(Renderer2);
  @Input({ required: true }) set isFavorite(value: boolean) {
    const svg = this.el.nativeElement.querySelector('svg g');
    if (svg) {
      this.render.setAttribute(svg, 'fill', value ? 'rgba(255, 92, 92, 0.8)' : 'transparent');
      this.render.setAttribute(svg, 'stroke', value ? 'black' : 'white');
    }
  }
}

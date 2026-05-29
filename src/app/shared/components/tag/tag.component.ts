import { Component, input, InputSignal } from '@angular/core';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Tag } from '@app/shared/types/models/tag/tag.model';

@Component({
  selector: 'proffeo-tag',
  templateUrl: './tag.component.html',
  imports: [MatTooltipModule]
})
export class TagComponent {
  public readonly tag: InputSignal<Tag> = input.required<Tag>();

protected get getTagBackgroundColor(): string {
  return this.getMutedAccentColor(this.tag().hexColor);
}

private getMutedAccentColor(hex: string): string {
  hex = hex.replace('#', '');

  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // Mix with white to make it lighter and softer
  const mix = 0.88;

  const lightR = Math.round(r + (255 - r) * mix);
  const lightG = Math.round(g + (255 - g) * mix);
  const lightB = Math.round(b + (255 - b) * mix);

  return `rgb(${lightR}, ${lightG}, ${lightB})`;
}
}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'highlight', standalone: false })
export class HighlightPipe implements PipeTransform {
  transform(value: string | null | undefined, term: string | null | undefined): string {
    if (!value) {
      return '';
    }

    const normalizedTerm = term?.trim();
    if (!normalizedTerm) {
      return value;
    }

    const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
    const regex = new RegExp(escaped, 'giu');
    return value.replace(regex, (match) => `<mark>${match}</mark>`);
  }
}

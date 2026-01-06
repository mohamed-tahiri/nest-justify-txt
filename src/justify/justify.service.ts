import { Injectable } from '@nestjs/common';

@Injectable()
export class JustifyService {
  private readonly MAX_LINE_LENGTH = 80;

  justifyText(text: string): string {
    if (!text || text.trim().length === 0) return '';

    const paragraphs = text.split('\n');
    const justifiedParagraphs = paragraphs.map((p) => this.justifyParagraph(p));

    return justifiedParagraphs.join('\n');
  }

  private justifyParagraph(paragraph: string): string {
    const words = paragraph.trim().split(/\s+/);
    if (words[0] === '') return '';

    const lines: string[] = [];
    let currentLine: string[] = [];
    let currentLength = 0;

    for (const word of words) {
      if (
        currentLength + word.length + currentLine.length >
        this.MAX_LINE_LENGTH
      ) {
        lines.push(this.buildLine(currentLine, currentLength));
        currentLine = [];
        currentLength = 0;
      }
      currentLine.push(word);
      currentLength += word.length;
    }

    lines.push(currentLine.join(' '));
    return lines.join('\n');
  }

  private buildLine(words: string[], length: number): string {
    if (words.length === 1) return words[0];

    const totalSpacesNeeded = this.MAX_LINE_LENGTH - length;
    const gaps = words.length - 1;
    const spacesPerGap = Math.floor(totalSpacesNeeded / gaps);
    const extraSpacesCount = totalSpacesNeeded % gaps;

    let line = '';
    for (let i = 0; i < words.length; i++) {
      line += words[i];
      if (i < gaps) {
        const spacesToApply = spacesPerGap + (i < extraSpacesCount ? 1 : 0);
        line += ' '.repeat(spacesToApply);
      }
    }
    return line;
  }
}

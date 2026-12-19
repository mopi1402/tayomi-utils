import { describe, it, expect } from 'vitest';
import { sgr, RESET, BOLD, DIM, ANSI_RE } from './sgr.js';

describe('sgr', () => {
  it('builds the escape a terminal expects', () => {
    expect(sgr('1;38;5;208')).toBe('\u001b[1;38;5;208m');
  });

  it('names the three universal attributes', () => {
    expect(RESET).toBe('\u001b[0m');
    expect(BOLD).toBe('\u001b[1m');
    expect(DIM).toBe('\u001b[2m');
  });
});

describe('ANSI_RE', () => {
  /** Any accent tells the story: bold orange. */
  const ACCENT = sgr('1;38;5;208');

  it('strips every sequence sgr builds, leaving the text a terminal shows', () => {
    expect(`${ACCENT}warn${RESET} ${DIM}ok${RESET}`.replace(ANSI_RE, '')).toBe('warn ok');
  });

  it('leaves an escape that is not an SGR sequence in place', () => {
    // A cursor move ends in a letter other than m: stripping it would hide a line that is broken.
    const cursorUp = `${String.fromCharCode(27)}[2A`;
    expect(`a${cursorUp}b`.replace(ANSI_RE, '')).toBe(`a${cursorUp}b`);
  });
});

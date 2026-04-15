(function () {
  const app = (window.LruApp = window.LruApp || {});

  const UI_TEXT = {
    emptyPageSequence: 'Please enter a page sequence before running the system.',
    invalidPageSequence:
      'Page sequence must use letters or numbers separated by spaces and/or commas. Avoid empty items such as double commas.',
    invalidFrameCount: 'Frame Count must be an integer between 1 and 10.',
    outputPlaceholder: 'Run the system to show the LRU page replacement steps.',
    summaryPlaceholder: 'No results yet.',
    memoryPageLabel: 'Memory Page',
    pageHitsLabel: 'Page Hits',
    pageFaultsLabel: 'Page Faults'
  };

  app.config = {
    PAGE_SEQUENCE_PATTERN: /^(?:[A-Za-z]+|\d+)(?:(?:\s*,\s*|\s+)(?:[A-Za-z]+|\d+))*$/,
    HIT_MARKER: '*',
    UI_TEXT,
    PLACEHOLDER_HTML: {
      output: `
        <tr>
          <td class="placeholder">${UI_TEXT.outputPlaceholder}</td>
        </tr>
      `,
      summary: `<div class="placeholder-card">${UI_TEXT.summaryPlaceholder}</div>`
    },
    SAMPLE_PROFILES: {
      'classic-3': {
        frameCount: '3',
        sequence: '7 0 1 2 0 3 0 4 2 3 0 3 2',
        note: 'Classic LRU example with 3 frames. Expected result: 4 hits and 9 faults.'
      },
      'numbers-demo': {
        frameCount: '3',
        sequence: '1 2 1 3 1 2 4 1 2',
        note: 'Numbers demo with repeated references to show page hits clearly.'
      },
      'mostly-faults': {
        frameCount: '3',
        sequence: '1 2 3 4 5 6',
        note: 'Mostly faults example: every reference misses after the frames fill up.'
      }
    }
  };
})();

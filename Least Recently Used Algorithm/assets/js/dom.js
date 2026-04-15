(function () {
  const app = (window.LruApp = window.LruApp || {});

  app.dom = {
    frameCountInput: document.getElementById('frameCount'),
    pageSequenceInput: document.getElementById('pageSequence'),
    stepsBody: document.getElementById('stepsBody'),
    summaryCards: document.getElementById('summaryCards'),
    alertEl: document.getElementById('alert'),
    sampleNoteEl: document.getElementById('sampleNote'),
    sampleSelect: document.getElementById('sampleSelect'),
    runBtn: document.getElementById('runBtn'),
    resetBtn: document.getElementById('resetBtn')
  };
})();

(function () {
  const app = (window.LruApp = window.LruApp || {});
  const { SAMPLE_PROFILES } = app.config;
  const {
    frameCountInput,
    pageSequenceInput,
    sampleSelect,
    runBtn,
    resetBtn
  } = app.dom;
  const {
    clearValidationState,
    clearAlert,
    showSampleNote,
    setRunEnabled,
    clearOutputs
  } = app.ui;
  const { validateInputs } = app.validation;
  const { simulateLruPageReplacement } = app.lru;
  const { buildOutputRows, renderOutputTable, renderSummary } = app.render;

  function runSimulation() {
    const validation = validateInputs();
    if (!validation.ok) {
      return;
    }

    const result = simulateLruPageReplacement(validation.frameCount, validation.pages);
    const outputRows = buildOutputRows(result.steps, validation.frameCount);

    renderOutputTable(outputRows);
    renderSummary(result.summary);
  }

  function populateSample(profile) {
    frameCountInput.value = profile.frameCount;
    pageSequenceInput.value = profile.sequence;
    showSampleNote(profile.note);
  }

  function loadSample() {
    const selectedSample = SAMPLE_PROFILES[sampleSelect.value];
    if (!selectedSample) {
      return;
    }

    populateSample(selectedSample);
    runSimulation();
  }

  function resetApp() {
    frameCountInput.value = '';
    pageSequenceInput.value = '';
    sampleSelect.selectedIndex = 0;

    clearValidationState();
    clearAlert();
    showSampleNote('');
    setRunEnabled(false);
    clearOutputs();
  }

  function handleLiveValidation() {
    validateInputs({ quiet: true });
  }

  function init() {
    runBtn.addEventListener('click', runSimulation);
    resetBtn.addEventListener('click', resetApp);
    sampleSelect.addEventListener('change', loadSample);
    frameCountInput.addEventListener('input', handleLiveValidation);
    pageSequenceInput.addEventListener('input', handleLiveValidation);
    clearOutputs();
  }

  app.runSimulation = runSimulation;
  app.resetApp = resetApp;
  app.init = init;

  init();
})();

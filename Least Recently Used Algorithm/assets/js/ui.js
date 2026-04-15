(function () {
  const app = (window.LruApp = window.LruApp || {});
  const { PLACEHOLDER_HTML } = app.config;
  const {
    frameCountInput,
    pageSequenceInput,
    stepsBody,
    summaryCards,
    alertEl,
    sampleNoteEl,
    runBtn
  } = app.dom;

  function setBannerState(element, message) {
    element.textContent = message;
    element.classList.toggle('hidden', !message);
  }

  function showAlert(message) {
    setBannerState(alertEl, message);
  }

  function clearAlert() {
    setBannerState(alertEl, '');
  }

  function showSampleNote(message) {
    setBannerState(sampleNoteEl, message);
  }

  function setRunEnabled(enabled) {
    runBtn.disabled = !enabled;
  }

  function clearValidationState() {
    frameCountInput.classList.remove('invalid');
    pageSequenceInput.classList.remove('invalid');
  }

  function clearOutputs() {
    stepsBody.innerHTML = PLACEHOLDER_HTML.output;
    summaryCards.innerHTML = PLACEHOLDER_HTML.summary;
  }

  app.ui = {
    setBannerState,
    showAlert,
    clearAlert,
    showSampleNote,
    setRunEnabled,
    clearValidationState,
    clearOutputs
  };
})();

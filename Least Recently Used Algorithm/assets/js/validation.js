(function () {
  const app = (window.LruApp = window.LruApp || {});
  const { PAGE_SEQUENCE_PATTERN, UI_TEXT } = app.config;
  const { frameCountInput, pageSequenceInput } = app.dom;
  const { clearValidationState, showAlert, clearAlert, setRunEnabled } = app.ui;

  function normalizeToken(token) {
    return /^[A-Za-z]+$/.test(token) ? token.toUpperCase() : token;
  }

  function parsePageSequence(rawValue) {
    const rawSequence = rawValue.trim();

    if (rawSequence === '') {
      return {
        ok: false,
        message: UI_TEXT.emptyPageSequence
      };
    }

    if (!PAGE_SEQUENCE_PATTERN.test(rawSequence)) {
      return {
        ok: false,
        message: UI_TEXT.invalidPageSequence
      };
    }

    const pages = rawSequence
      .split(/[\s,]+/)
      .filter(Boolean)
      .map(normalizeToken);

    return { ok: true, pages };
  }

  function validateInputs(options = {}) {
    const { quiet = false } = options;
    const frameCountValue = frameCountInput.value.trim();
    const frameCount = Number(frameCountValue);

    clearValidationState();

    if (frameCountValue === '' || !Number.isInteger(frameCount) || frameCount < 1 || frameCount > 10) {
      if (!quiet) {
        showAlert(UI_TEXT.invalidFrameCount);
      }

      frameCountInput.classList.add('invalid');
      setRunEnabled(false);
      return { ok: false };
    }

    const parsedPageSequence = parsePageSequence(pageSequenceInput.value);
    if (!parsedPageSequence.ok) {
      if (!quiet) {
        showAlert(parsedPageSequence.message);
      }

      pageSequenceInput.classList.add('invalid');
      setRunEnabled(false);
      return { ok: false };
    }

    clearAlert();
    setRunEnabled(true);

    return {
      ok: true,
      frameCount,
      pages: parsedPageSequence.pages
    };
  }

  app.validation = {
    normalizeToken,
    parsePageSequence,
    validateInputs
  };
})();

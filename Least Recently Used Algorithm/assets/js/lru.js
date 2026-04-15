(function () {
  const app = (window.LruApp = window.LruApp || {});
  const { HIT_MARKER } = app.config;

  function findLeastRecentlyUsedFrame(lastUsedSteps) {
    let leastRecentIndex = 0;

    for (let index = 1; index < lastUsedSteps.length; index += 1) {
      if (lastUsedSteps[index] < lastUsedSteps[leastRecentIndex]) {
        leastRecentIndex = index;
      }
    }

    return leastRecentIndex;
  }

  function simulateLruPageReplacement(frameCount, pages) {
    const frames = Array(frameCount).fill(null);
    const lastUsedSteps = Array(frameCount).fill(-1);
    const steps = [];
    let hits = 0;
    let faults = 0;

    pages.forEach((page, stepIndex) => {
      const existingFrameIndex = frames.findIndex((frame) => frame === page);
      let hit = false;
      let affectedFrameIndex = -1;

      if (existingFrameIndex !== -1) {
        hit = true;
        hits += 1;
        affectedFrameIndex = existingFrameIndex;
        lastUsedSteps[existingFrameIndex] = stepIndex;
      } else {
        faults += 1;

        const emptyFrameIndex = frames.findIndex((frame) => frame === null);
        if (emptyFrameIndex !== -1) {
          affectedFrameIndex = emptyFrameIndex;
        } else {
          affectedFrameIndex = findLeastRecentlyUsedFrame(lastUsedSteps);
        }

        frames[affectedFrameIndex] = page;
        lastUsedSteps[affectedFrameIndex] = stepIndex;
      }

      steps.push({
        page,
        hit,
        affectedFrameIndex,
        cellValue: hit ? HIT_MARKER : page
      });
    });

    return {
      steps,
      summary: {
        hits,
        faults
      }
    };
  }

  app.lru = {
    findLeastRecentlyUsedFrame,
    simulateLruPageReplacement
  };
})();

(function () {
  const app = (window.LruApp = window.LruApp || {});
  const { UI_TEXT } = app.config;
  const { stepsBody, summaryCards } = app.dom;

  function buildOutputRows(steps, frameCount) {
    const rows = [
      {
        label: UI_TEXT.memoryPageLabel,
        cells: steps.map((step) => ({
          content: step.page,
          className: 'reference-cell'
        }))
      }
    ];

    for (let frameNumber = 0; frameNumber < frameCount; frameNumber += 1) {
      rows.push({
        label: String(frameNumber + 1),
        cells: steps.map((step) => {
          if (step.affectedFrameIndex !== frameNumber) {
            return {
              content: '',
              className: 'frame-cell empty-cell'
            };
          }

          return {
            content: step.cellValue,
            className: step.hit ? 'frame-cell hit-cell' : 'frame-cell fault-cell'
          };
        })
      });
    }

    return rows;
  }

  function renderOutputTable(rows) {
    stepsBody.innerHTML = '';

    rows.forEach((rowData) => {
      const row = document.createElement('tr');
      const cellsHtml = rowData.cells
        .map((cell) => `<td class="${cell.className}">${cell.content}</td>`)
        .join('');

      row.innerHTML = `<th scope="row" class="row-label">${rowData.label}</th>${cellsHtml}`;
      stepsBody.appendChild(row);
    });
  }

  function renderSummary(summary) {
    const cards = [
      { label: UI_TEXT.pageHitsLabel, value: summary.hits },
      { label: UI_TEXT.pageFaultsLabel, value: summary.faults }
    ];

    summaryCards.innerHTML = cards
      .map(
        (card) => `
          <div class="summary-card">
            <span class="summary-label">${card.label}</span>
            <strong class="summary-value">${card.value}</strong>
          </div>
        `
      )
      .join('');
  }

  app.render = {
    buildOutputRows,
    renderOutputTable,
    renderSummary
  };
})();

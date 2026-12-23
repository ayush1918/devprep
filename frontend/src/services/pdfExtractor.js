import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

export async function extractTextFromPdf(fileOrBlob, maxPages = 60) {
  const buffer = await fileOrBlob.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: buffer });
  const pdf = await loadingTask.promise;

  const pageCount = pdf.numPages || 0;
  const pagesToRead = Math.min(pageCount, maxPages);
  const pageTexts = [];

  for (let pageNum = 1; pageNum <= pagesToRead; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    let lastY = null;
    const lines = [];
    let currentLine = [];

    for (const item of content.items || []) {
      const str = typeof item.str === 'string' ? item.str : '';
      if (!str) continue;

      const y = Array.isArray(item.transform) ? item.transform[5] : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
        if (currentLine.length > 0) {
          lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
          currentLine = [];
        }
      }
      currentLine.push(str);
      if (y !== null) lastY = y;
    }

    if (currentLine.length > 0) {
      lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
    }

    const joined = lines.filter(Boolean).join('\n').trim();
    if (joined) {
      pageTexts.push(joined);
    }
  }

  return {
    text: pageTexts.join('\n\n'),
    pageCount,
    extractedPages: pagesToRead
  };
}

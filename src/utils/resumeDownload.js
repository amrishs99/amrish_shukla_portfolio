import { PORTFOLIO_CONFIG } from '../data/portfolioData';

/**
 * Attempts to download the configured resume PDF.
 * Checks if the file exists in public/resume/ before triggering download
 * so missing files are handled gracefully with user feedback.
 */
export async function handleResumeDownload(onMissing) {
  const { resumePath, resumeFileName } = PORTFOLIO_CONFIG;
  try {
    const response = await fetch(resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';
    if (response.ok && !contentType.includes('text/html')) {
      const link = document.createElement('a');
      link.href = resumePath;
      link.download = resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
  } catch {
    // Fall through to missing handler
  }
  if (typeof onMissing === 'function') {
    onMissing(resumePath);
  }
}

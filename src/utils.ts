import { contact } from './content';
import type { CategoryId, Project } from './content';

/** Per-category gradient pair for graphic project covers (no thumbnails). */
export const categoryGradients: Record<CategoryId, [string, string]> = {
  'weddings-events': ['#1747e8', '#7c3aed'],
  'corporate-ngo': ['#0ea5e9', '#1747e8'],
  church: ['#f59e0b', '#dc2626'],
  'adverts-reels': ['#ec4899', '#f97316'],
  documentaries: ['#14b8a6', '#065f46'],
  'lifestyle-vlogs': ['#06b6d4', '#6366f1'],
};

/** Gradient for a project, from its first category. */
export function projectGradient(project: Project): [string, string] {
  return categoryGradients[project.categories[0]] ?? ['#1747e8', '#38bdf8'];
}

/** Build a wa.me link. With no message, uses the generic prefill from content.ts. */
export function whatsappUrl(message?: string): string {
  const text =
    message ??
    // "Hi Lynx, I'm {name} and I'd love to book…" → "Hi Lynx, I'd love to book…"
    contact.whatsappPrefill.replace("I'm {name} and I'd love", "I'd love");
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export interface QuoteDetails {
  name: string;
  eventType: string;
  date: string;
  message: string;
}

/** Build the WhatsApp message for the quote form (no server involved). */
export function quoteWhatsAppUrl(details: QuoteDetails): string {
  const lines = [
    contact.whatsappPrefill.replace('{name}', details.name.trim() || 'there'),
    details.eventType.trim() ? `Event type: ${details.eventType.trim()}` : '',
    details.date ? `Date: ${details.date}` : '',
    details.message.trim() ? `Message: ${details.message.trim()}` : '',
  ].filter(Boolean);
  return whatsappUrl(lines.join('\n'));
}

/**
 * Convert a YouTube / Vimeo / Google Drive share URL to an embed URL.
 * Returns null for anything unrecognised.
 */
export function embedUrl(videoUrl: string): string | null {
  const drive = videoUrl.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;

  const youtube =
    videoUrl.match(/youtube\.com\/watch\?[^#]*v=([\w-]{6,})/) ??
    videoUrl.match(/youtu\.be\/([\w-]{6,})/) ??
    videoUrl.match(/youtube\.com\/embed\/([\w-]{6,})/);
  if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;

  const vimeo = videoUrl.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;

  return null;
}

/**
 * Direct-download URL for a Google Drive file (for a native <video> element).
 * Returns null for non-Drive URLs. Note: Drive's embed (embedUrl) remains the
 * fallback for devices that cannot decode the source codec (e.g. HEVC).
 */
export function directVideoUrl(videoUrl: string): string | null {
  const drive = videoUrl.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (!drive) return null;
  return `https://drive.usercontent.google.com/download?id=${drive[1]}&export=download&confirm=t`;
}

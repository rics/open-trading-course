import { createHash } from 'node:crypto';

/**
 * Fingerprint of a source lesson. Each translation stores it as `sourceHash`;
 * when the source changes, the two stop matching and the translation is outdated.
 */
export const sourceHash = (text) =>
	createHash('sha256').update(text.replace(/\r\n/g, '\n').trim()).digest('hex').slice(0, 12);

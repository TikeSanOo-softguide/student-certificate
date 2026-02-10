import api from '../../api/axios/axios';

/**
 * Generate PDF
 * POST /api/pdf/generate-pdf
 */
export function pdfGenerate(data) {
  return api.post('/pdf/generate-pdf', data, { responseType: 'arraybuffer' });
}

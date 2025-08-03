import { generateCertificatePDF } from './services/pdfGenerator.js';
import { writeFileSync, readFileSync } from 'fs';

(async () => {
  try {
    const pdf = await generateCertificatePDF({
      userName: "Jane Doe",
      courseTitle: "Advanced Programming"
    });
    
    writeFileSync('test-certificate.pdf', pdf);
    
    // Verify PDF
    const pdfData = readFileSync('test-certificate.pdf');
    if (pdfData.subarray(0, 4).toString() === '%PDF') {
      console.log('✅ PDF generated successfully');
      console.log('File size:', pdfData.length, 'bytes');
    } else {
      console.log('❌ Invalid PDF generated');
    }
  } catch (error) {
    console.error('Generation failed:', error);
  }
})();
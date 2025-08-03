import PDFDocument from 'pdfkit';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generateCertificatePDF = async (certificateData) => {
  const doc = new PDFDocument({
    layout: 'landscape',
    size: 'A4',
    margins: { top: 0, left: 0, right: 0, bottom: 0 }
  });

  // Load the background certificate template
  const templatePath = path.join(__dirname, '../assets/certificate-template.png');
  doc.image(templatePath, 0, 0, { width: 842, height: 595 });

  const primaryColor = '#000000';

  // 1. Recipient Name
  doc.fontSize(32)
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .text(certificateData.userName.toUpperCase(), 0, 230, {
      width: 842,
      align: 'center'
    });

  // 2. Course Title
  doc.fontSize(24)
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .text(certificateData.courseTitle, 0, 320, {
      width: 842,
      align: 'center'
    });

  
  doc.fontSize(14)
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .text(formatDate(certificateData.date), 580, 460, {
      align: 'center',
      width: 100 
    });


  // Removed underline below the date

  return new Promise((resolve) => {
    const buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => resolve(Buffer.concat(buffers)));
    doc.end();
  });
};


function formatDate(dateInput) {
  const date = dateInput ? new Date(dateInput) : new Date();
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

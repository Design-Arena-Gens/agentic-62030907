import type { NextRequest } from 'next/server';
import PDFDocument from 'pdfkit';

export const runtime = 'nodejs';

function buildPdf(): Promise<Buffer> {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    const chunks: Buffer[] = [];

    doc.on('data', (chunk) => chunks.push(chunk as Buffer));
    doc.on('end', () => resolve(Buffer.concat(chunks)));

    const title = 'Class 10 CBSE Mathematics Project';
    const topic = 'Difference in Temperature between Ladakh and Karnataka';

    doc.font('Helvetica-Bold').fontSize(18).text(title, { align: 'center' });
    doc.moveDown(0.5);
    doc.font('Helvetica').fontSize(14).text(topic, { align: 'center' });

    doc.moveDown(1.2);
    doc.font('Helvetica').fontSize(12).text('Introduction', { underline: true });
    doc.moveDown(0.3);
    doc
      .font('Helvetica')
      .fontSize(11)
      .text(
        'This project compares representative temperatures of two Indian regions ? Karnataka and Ladakh ? and explores their difference. A data table is provided along with two linear equations in variables x and y that, when solved using the elimination method, yield the temperatures for Karnataka (x) and Ladakh (y). Space is left for plotting a graph.'
      );

    doc.moveDown(1);
    doc.font('Helvetica').fontSize(12).text('Temperature Table (sample representative values)', {
      underline: true,
    });

    const tableTop = doc.y + 10;
    const left = 50;
    const colWidths = [120, 120, 120, 120];
    const rowHeight = 24;

    const rows = [
      { month: 'Jan', k: 21, l: -2 },
      { month: 'Mar', k: 26, l: 5 },
      { month: 'May', k: 28, l: 13 },
      { month: 'Jul', k: 23, l: 15 },
      { month: 'Sep', k: 23, l: 12 },
      { month: 'Nov', k: 22, l: 3 },
    ];

    const headers = ['Month', 'Karnataka (?C)', 'Ladakh (?C)', 'Difference (?C)'];

    // Header
    let x = left;
    doc.font('Helvetica-Bold').fontSize(11);
    headers.forEach((h, i) => {
      doc.rect(x, tableTop, colWidths[i], rowHeight).stroke();
      doc.text(h, x + 6, tableTop + 7, { width: colWidths[i] - 12, align: 'left' });
      x += colWidths[i];
    });

    // Rows
    doc.font('Helvetica').fontSize(11);
    let y = tableTop + rowHeight;
    rows.forEach((r) => {
      let cx = left;
      const diff = Number((r.k - r.l).toFixed(1));
      const values = [r.month, `${r.k}`, `${r.l}`, `${diff}`];
      values.forEach((val, i) => {
        doc.rect(cx, y, colWidths[i], rowHeight).stroke();
        doc.text(val, cx + 6, y + 7, { width: colWidths[i] - 12, align: 'left' });
        cx += colWidths[i];
      });
      y += rowHeight;
    });

    doc.moveDown(2);
    doc.font('Helvetica').fontSize(12).text('Linear Equations (Elimination Method)', { underline: true });
    doc.moveDown(0.4);

    // Choose May for equations: x = Karnataka (28 ?C), y = Ladakh (13 ?C)
    // x - y = 15,  2x + y = 69  =>  (x, y) = (28, 13)
    const eqLeft = 50;
    const eqStartY = doc.y;
    doc.font('Helvetica').fontSize(11);
    doc.text('Let x be the temperature of Karnataka (?C) and y be the temperature of Ladakh (?C) for May.', eqLeft, eqStartY);
    doc.moveDown(0.6);
    doc.text('Form the pair of linear equations:', eqLeft);
    doc.text('1)  x  ?  y  =  15', eqLeft + 18);
    doc.text('2)  2x +  y  =  69', eqLeft + 18);
    doc.moveDown(0.6);
    doc.text('Solve using the elimination method to obtain x and y.', eqLeft);

    // Solution box (blank area for student)
    const solTop = doc.y + 8;
    const solHeight = 90;
    doc.rect(eqLeft, solTop, 500, solHeight).stroke();
    doc.fontSize(10).fillColor('#555').text('Solution (Student to complete):', eqLeft + 6, solTop + 6);
    doc.fillColor('#000');

    doc.moveDown(6);
    doc.font('Helvetica').fontSize(12).text('Graph Area', { underline: true });
    const graphTop = doc.y + 8;
    const graphHeight = 180;
    doc.rect(50, graphTop, 500, graphHeight).stroke();
    doc.fontSize(10).fillColor('#555').text('Draw your graph here (e.g., Month vs Temperature)', 56, graphTop + 6);
    doc.fillColor('#000');

    // Footer
    doc.moveDown(1);
    doc.fontSize(9).fillColor('#666').text('Note: Values are representative for educational use.', { align: 'center' });

    doc.end();
  });
}

export async function GET(_req: NextRequest) {
  const pdfBuffer = await buildPdf();
  return new Response(pdfBuffer, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'inline; filename="cbse-maths-project.pdf"',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}

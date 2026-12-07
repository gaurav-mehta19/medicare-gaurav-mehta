import type { Response } from 'express';
import PDFDocument from 'pdfkit';

const BRAND = '#0F766E';
const INK = '#0F172A';
const MUTED = '#64748B';
const LINE = '#E2E8F0';
const MARGIN = 48;

type Doc = InstanceType<typeof PDFDocument>;

export type PdfColumn = { label: string; width: number };

export const openPdf = (res: Response, filename: string, title: string, reference: string) => {
  const doc = new PDFDocument({ size: 'A4', margin: MARGIN, info: { Title: `${title} ${reference}`, Author: 'MediCare' } });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  doc.pipe(res);

  doc.rect(0, 0, doc.page.width, 88).fill(BRAND);
  doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(22).text('MediCare', MARGIN, 26);
  doc.font('Helvetica').fontSize(10).text('Smart Hospital & Pharmacy', MARGIN, 54);
  doc.font('Helvetica-Bold').fontSize(14).text(title, MARGIN, 28, { align: 'right' });
  doc.font('Helvetica').fontSize(10).text(reference, MARGIN, 50, { align: 'right' });
  doc.y = 112;
  doc.fillColor(INK);
  return doc;
};

export const pdfFacts = (doc: Doc, heading: string, facts: [string, string][], x: number, y: number, width: number) => {
  doc.font('Helvetica-Bold').fontSize(9).fillColor(BRAND).text(heading.toUpperCase(), x, y, { width, characterSpacing: 0.6 });
  let cursor = y + 16;
  for (const [label, value] of facts) {
    doc.font('Helvetica').fontSize(9).fillColor(MUTED).text(label, x, cursor, { width: 70 });
    doc.font('Helvetica').fontSize(10).fillColor(INK).text(value || '-', x + 74, cursor - 1, { width: width - 74 });
    cursor = Math.max(cursor + 16, doc.y + 4);
  }
  return cursor;
};

export const pdfSection = (doc: Doc, heading: string, body: string) => {
  doc.moveDown(1);
  doc.font('Helvetica-Bold').fontSize(9).fillColor(BRAND).text(heading.toUpperCase(), MARGIN, doc.y, { characterSpacing: 0.6 });
  doc.moveDown(0.4);
  doc.font('Helvetica').fontSize(10.5).fillColor(INK).text(body || '-', MARGIN, doc.y, { lineGap: 3 });
};

export const pdfTable = (doc: Doc, columns: PdfColumn[], rows: string[][]) => {
  const tableWidth = columns.reduce((sum, column) => sum + column.width, 0);
  let y = doc.y + 14;

  doc.rect(MARGIN, y, tableWidth, 22).fill('#F1F5F9');
  let x = MARGIN;
  doc.font('Helvetica-Bold').fontSize(9).fillColor(MUTED);
  for (const column of columns) {
    doc.text(column.label, x + 8, y + 7, { width: column.width - 12 });
    x += column.width;
  }
  y += 22;

  doc.font('Helvetica').fontSize(10).fillColor(INK);
  for (const row of rows) {
    const height = Math.max(...row.map((cell, index) => doc.heightOfString(cell, { width: columns[index]!.width - 12 }))) + 14;
    if (y + height > doc.page.height - 96) {
      doc.addPage();
      y = MARGIN;
    }
    x = MARGIN;
    row.forEach((cell, index) => {
      doc.fillColor(INK).text(cell, x + 8, y + 7, { width: columns[index]!.width - 12 });
      x += columns[index]!.width;
    });
    y += height;
    doc.moveTo(MARGIN, y).lineTo(MARGIN + tableWidth, y).lineWidth(0.5).strokeColor(LINE).stroke();
  }
  doc.y = y;
  doc.x = MARGIN;
};

export const closePdf = (doc: Doc, footnote: string) => {
  const y = doc.page.height - 72;
  doc.moveTo(MARGIN, y).lineTo(doc.page.width - MARGIN, y).lineWidth(0.5).strokeColor(LINE).stroke();
  doc.font('Helvetica').fontSize(8).fillColor(MUTED).text(footnote, MARGIN, y + 8, {
    width: doc.page.width - MARGIN * 2,
    align: 'center',
    lineBreak: false,
  });
  doc.end();
};

export const PDF_MARGIN = MARGIN;

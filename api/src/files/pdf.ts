// api/src/files/pdf.ts
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function addWatermark(input: Buffer, text: string): Promise<Buffer> {
  const pdf = await PDFDocument.load(input);
  const pages = pdf.getPages();
  const font = await pdf.embedFont(StandardFonts.Helvetica);

  for (const page of pages) {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: 36,
      y: height - 36,
      size: 10,
      font,
      color: rgb(1, 0, 0),
      opacity: 0.5,
    });
  }

  const out = await pdf.save();
  return Buffer.from(out);
}

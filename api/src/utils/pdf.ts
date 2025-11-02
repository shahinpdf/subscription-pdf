export async function watermarkPdf(input: Buffer, _watermarkText: string): Promise<Buffer> {
  // فعلاً passthrough — بعداً می‌توانید با pdf-lib یا pdfkit پیاده‌سازی کنید
  return input;
}

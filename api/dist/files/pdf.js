"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addWatermark = addWatermark;
const pdf_lib_1 = require("pdf-lib");
async function addWatermark(input, text) {
    const pdf = await pdf_lib_1.PDFDocument.load(input);
    const pages = pdf.getPages();
    const font = await pdf.embedFont(pdf_lib_1.StandardFonts.Helvetica);
    for (const page of pages) {
        const { width, height } = page.getSize();
        page.drawText(text, {
            x: 36,
            y: height - 36,
            size: 10,
            font,
            color: (0, pdf_lib_1.rgb)(1, 0, 0),
            opacity: 0.5,
        });
    }
    const out = await pdf.save();
    return Buffer.from(out);
}
//# sourceMappingURL=pdf.js.map
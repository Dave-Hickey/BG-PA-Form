// Fills the form fields of a PDF (bytes) using get(fieldName) -> string | boolean | undefined.
// Requires the global PDFLib (pdf-lib.min.js). Returns the filled PDF as a Uint8Array.
function winAnsi(s) {
  return String(s)
    .replace(/Ω/g, "ohm").replace(/°/g, " deg").replace(/[−–—]/g, "-")
    .replace(/[’‘]/g, "'").replace(/[“”]/g, '"')
    .replace(/[^\x20-\x7E\xA0-\xFF\n]/g, "?");
}
async function fillPdfBytes(bytes, get) {
  const pdf = await PDFLib.PDFDocument.load(bytes);
  const form = pdf.getForm();
  const font = await pdf.embedFont(PDFLib.StandardFonts.Helvetica);
  form.getFields().forEach(function (f) {
    var v = get(f.getName());
    if (v === undefined || v === null || v === "" || v === false) return;
    try {
      if (f instanceof PDFLib.PDFCheckBox) { if (v === true) f.check(); }
      else if (f instanceof PDFLib.PDFTextField) { f.setText(winAnsi(v)); }
    } catch (e) { console.warn("field", f.getName(), e); }
  });
  form.updateFieldAppearances(font);
  return await pdf.save();
}
if (typeof module !== "undefined") module.exports = { fillPdfBytes, winAnsi };

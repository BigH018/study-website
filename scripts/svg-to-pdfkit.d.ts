// Minimal typing for svg-to-pdfkit (no published types). Used by generate-pdfs.ts for notes diagrams.
declare module 'svg-to-pdfkit' {
  interface SVGtoPDFOptions {
    width?: number; height?: number; preserveAspectRatio?: string; assumePt?: boolean;
    fontCallback?: (family: string, bold: boolean, italic: boolean, options: { fauxBold: boolean; fauxItalic: boolean }) => string;
    warningCallback?: (message: string) => void;
  }
  export default function SVGtoPDF(doc: PDFKit.PDFDocument, svg: string, x?: number, y?: number, options?: SVGtoPDFOptions): void;
}

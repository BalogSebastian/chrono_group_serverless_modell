declare module "pdf-parse" {
    interface PDFData {
      text: string;
      numpages: number;
      numrender: number;
      info: Record<string, any>;
      metadata: any;
      version: string;
    }
  
    /** CommonJS-style export: pdf(Buffer) → Promise<PDFData> */
    function pdf(dataBuffer: Buffer): Promise<PDFData>;
  
    export = pdf;
  }
  
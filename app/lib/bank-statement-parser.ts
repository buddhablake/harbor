import * as pdfParse from "pdf-parse";
import { parse as csvParse } from "csv-parse/sync";

export async function parseFileContent(file: File): Promise<string> {
  const fileType = file.type;
  const buffer = await file.arrayBuffer();

  switch (fileType) {
    case "application/pdf":
      return await parsePDF(buffer);
    
    case "text/csv":
      return await parseCSV(buffer);
    
    case "text/plain":
      return await parseTXT(buffer);
    
    default:
      throw new Error(`Unsupported file type: ${fileType}`);
  }
}

async function parsePDF(buffer: ArrayBuffer): Promise<string> {
  try {
    const pdfBuffer = Buffer.from(buffer);
    const data = await pdfParse(pdfBuffer);
    return data.text;
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw new Error("Failed to parse PDF file");
  }
}

async function parseCSV(buffer: ArrayBuffer): Promise<string> {
  try {
    const csvContent = Buffer.from(buffer).toString("utf-8");
    
    // Try to parse as CSV to validate format
    const records = csvParse(csvContent, {
      skip_empty_lines: true,
      trim: true,
    });

    // Convert back to a readable format for Claude
    let formattedContent = "CSV Bank Statement Data:\n\n";
    
    if (records.length > 0) {
      // Check if first row might be headers
      const firstRow = records[0];
      const hasHeaders = firstRow.some((cell: string) => 
        /^(date|amount|description|balance|debit|credit|transaction)/i.test(cell)
      );

      if (hasHeaders) {
        formattedContent += "Headers: " + firstRow.join(" | ") + "\n\n";
        records.slice(1).forEach((row: string[], index: number) => {
          formattedContent += `Row ${index + 1}: ${row.join(" | ")}\n`;
        });
      } else {
        records.forEach((row: string[], index: number) => {
          formattedContent += `Row ${index + 1}: ${row.join(" | ")}\n`;
        });
      }
    }

    return formattedContent;
  } catch (error) {
    console.error("CSV parsing error:", error);
    throw new Error("Failed to parse CSV file");
  }
}

async function parseTXT(buffer: ArrayBuffer): Promise<string> {
  try {
    const textContent = Buffer.from(buffer).toString("utf-8");
    return textContent;
  } catch (error) {
    console.error("TXT parsing error:", error);
    throw new Error("Failed to parse text file");
  }
}
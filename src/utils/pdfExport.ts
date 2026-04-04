import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { ResumeData } from "../types/resume";

export const exportToPDF = async (resumeData: ResumeData) => {
  const element = document.getElementById("resume-preview");

  if (!element) {
    throw new Error("Resume preview not found");
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
  });

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidthMm = 210;
  const pageHeightMm = 297;

  // Scale canvas width to A4 width
  const imgWidthMm = pageWidthMm;
  const imgHeightMm = (canvas.height * pageWidthMm) / canvas.width;

  const pageHeightPx = (pageHeightMm / imgHeightMm) * canvas.height;
  let remainingHeight = canvas.height;
  let offsetY = 0;
  let isFirstPage = true;

  while (remainingHeight > 0) {
    const sliceHeight = Math.min(pageHeightPx, remainingHeight);

    // Create a slice of the canvas for this page
    const sliceCanvas = document.createElement("canvas");
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = sliceHeight;
    const ctx = sliceCanvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(
        canvas,
        0, offsetY, canvas.width, sliceHeight,
        0, 0, canvas.width, sliceHeight,
      );
    }

    const sliceHeightMm = (sliceHeight / canvas.height) * imgHeightMm;
    const imgData = sliceCanvas.toDataURL("image/png");

    if (!isFirstPage) {
      pdf.addPage();
    }

    pdf.addImage(imgData, "PNG", 0, 0, imgWidthMm, sliceHeightMm);

    offsetY += sliceHeight;
    remainingHeight -= sliceHeight;
    isFirstPage = false;
  }

  const fileName = `${resumeData.personalInfo.fullName || "Resume"}.pdf`;
  pdf.save(fileName);
};

/**
 * Parse a date string (YYYY-MM or "Mon YYYY" / "Month YYYY") into a local Date.
 * Using local-time construction avoids UTC-offset issues that shift dates by one month.
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return "";
  const trimmed = dateString.trim();

  // "YYYY-MM" format
  if (/^\d{4}-\d{2}$/.test(trimmed)) {
    const [year, month] = trimmed.split("-").map(Number);
    const date = new Date(year, month - 1, 1);
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  // "Month YYYY" or "Mon YYYY" format
  const textMatch = trimmed.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (textMatch) {
    const parsed = new Date(`${textMatch[1]} 1, ${textMatch[2]}`);
    if (!isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    }
  }

  // If it already looks like a formatted string (e.g. "Jun 2020"), return as-is
  return trimmed;
};

export const downloadJSON = (resumeData: ResumeData) => {
  const dataStr = JSON.stringify(resumeData, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${resumeData.personalInfo.fullName || "resume"}-data.json`;
  link.click();
  URL.revokeObjectURL(url);
};

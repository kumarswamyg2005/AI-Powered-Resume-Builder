import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { ResumeData, ResumeType } from "../types/resume";

export const exportToPDF = async (
  resumeData: ResumeData,
  template: ResumeType,
) => {
  const element = document.getElementById("resume-preview");

  if (!element) {
    throw new Error("Resume preview not found");
  }

  // Create canvas from HTML
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: "#ffffff",
  });

  // Calculate dimensions
  const imgWidth = 210; // A4 width in mm
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  // Create PDF
  const pdf = new jsPDF({
    orientation: imgHeight > imgWidth ? "portrait" : "portrait",
    unit: "mm",
    format: "a4",
  });

  const imgData = canvas.toDataURL("image/png");
  pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

  // Download
  const fileName = `${resumeData.personalInfo.fullName || "Resume"}_${template}.pdf`;
  pdf.save(fileName);
};

export const formatDate = (dateString: string): string => {
  if (!dateString) return "";

  const date = new Date(dateString + "-01");
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export const downloadJSON = (resumeData: ResumeData) => {
  const dataStr = JSON.stringify(resumeData, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "resume-data.json";
  link.click();
  URL.revokeObjectURL(url);
};

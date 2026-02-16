import ChronologicalTemplate from "./templates/ChronologicalTemplate";
import FunctionalTemplate from "./templates/FunctionalTemplate";
import CombinationTemplate from "./templates/CombinationTemplate";
import TargetedTemplate from "./templates/TargetedTemplate";
import LatexTemplate from "./templates/LatexTemplate";
import { ResumeData, ResumeType } from "../../types/resume";
import { useResumeStore } from "../../store/resumeStore";

interface ResumePreviewProps {
  data?: ResumeData;
  templateId?: ResumeType;
}

const ResumePreview = ({ data, templateId }: ResumePreviewProps) => {
  const { resumeData: storeData, selectedTemplate } = useResumeStore();
  const effectiveData: ResumeData = data || storeData;
  const effectiveTemplate: ResumeType = templateId || selectedTemplate;

  const renderTemplate = () => {
    switch (effectiveTemplate) {
      case "chronological":
        return <ChronologicalTemplate data={effectiveData} />;
      case "functional":
        return <FunctionalTemplate data={effectiveData} />;
      case "combination":
        return <CombinationTemplate data={effectiveData} />;
      case "targeted":
        return <TargetedTemplate data={effectiveData} />;
      case "latex":
        return <LatexTemplate data={effectiveData} />;
      default:
        return <ChronologicalTemplate data={effectiveData} />;
    }
  };

  return (
    <div
      id="resume-preview"
      className="bg-white shadow-2xl rounded-lg overflow-hidden"
    >
      {renderTemplate()}
    </div>
  );
};

export default ResumePreview;

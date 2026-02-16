import React from "react";
import { ResumeData } from "../../types/resume";

interface DummyTemplatePreviewProps {
  data: ResumeData;
  templateId: string;
}

const DummyTemplatePreview: React.FC<DummyTemplatePreviewProps> = ({
  data,
  templateId,
}) => {
  // Simple visual preview showing key information
  const getTemplateColor = () => {
    switch (templateId) {
      case "chronological":
        return "from-blue-600 to-blue-800";
      case "functional":
        return "from-purple-600 to-purple-800";
      case "combination":
        return "from-green-600 to-green-800";
      case "targeted":
        return "from-red-600 to-red-800";
      case "latex":
        return "from-gray-700 to-gray-900";
      default:
        return "from-blue-600 to-blue-800";
    }
  };

  return (
    <div className="bg-white w-full h-full p-6 text-[8px] leading-tight overflow-hidden">
      {/* Header */}
      <div
        className={`bg-gradient-to-r ${getTemplateColor()} text-white p-3 mb-3 rounded`}
      >
        <h1 className="font-bold text-[14px] mb-1">
          {data.personalInfo.fullName}
        </h1>
        <div className="text-[7px] opacity-90 space-y-0.5">
          <p>{data.personalInfo.email}</p>
          <p>{data.personalInfo.phone}</p>
          {data.personalInfo.location && <p>{data.personalInfo.location}</p>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-3">
          <h2 className="font-bold text-[10px] border-b border-gray-300 mb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-[7px] text-gray-700 leading-snug line-clamp-2">
            {data.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-3">
          <h2 className="font-bold text-[10px] border-b border-gray-300 mb-1">
            EXPERIENCE
          </h2>
          {data.experience.slice(0, 2).map((exp: any, idx: number) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-[8px]">{exp.position}</h3>
                <span className="text-[6px] text-gray-600">
                  {exp.startDate} - {exp.endDate || "Present"}
                </span>
              </div>
              <p className="text-[7px] text-gray-600 mb-1">{exp.company}</p>
              <ul className="list-disc list-inside text-[6px] text-gray-700 space-y-0.5">
                {exp.description
                  ?.slice(0, 2)
                  .map((resp: string, ridx: number) => (
                    <li key={ridx} className="line-clamp-1">
                      {resp}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-3">
          <h2 className="font-bold text-[10px] border-b border-gray-300 mb-1">
            EDUCATION
          </h2>
          {data.education.slice(0, 2).map((edu: any, idx: number) => (
            <div key={idx} className="mb-1">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-[8px]">{edu.degree}</h3>
                <span className="text-[6px] text-gray-600">
                  {edu.graduationDate}
                </span>
              </div>
              <p className="text-[7px] text-gray-600">{edu.school}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div>
          <h2 className="font-bold text-[10px] border-b border-gray-300 mb-1">
            SKILLS
          </h2>
          <div className="flex flex-wrap gap-1">
            {data.skills
              .slice(0, 4)
              .flatMap(
                (skillCategory: any) => skillCategory.skills?.slice(0, 3) || [],
              )
              .slice(0, 12)
              .map((skill: string, idx: number) => (
                <span
                  key={idx}
                  className={`px-1.5 py-0.5 bg-gradient-to-r ${getTemplateColor()} text-white rounded text-[6px]`}
                >
                  {skill}
                </span>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DummyTemplatePreview;

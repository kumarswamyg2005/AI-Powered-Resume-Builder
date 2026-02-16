import { formatDate } from "../../../utils/pdfExport";
import { Mail, Phone, MapPin } from "lucide-react";
import { ResumeData } from "../../../types/resume";

interface FunctionalTemplateProps {
  data: ResumeData;
}

const FunctionalTemplate = ({ data }: FunctionalTemplateProps) => {
  const { personalInfo, summary, skills, experience, education, projects } =
    data;

  return (
    <div className="p-8 text-gray-900 bg-white min-h-[1056px]">
      {/* Header */}
      <header className="text-center border-b-2 border-purple-600 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-600">
          {personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
        <div className="flex flex-wrap justify-center gap-3 text-sm text-purple-600 mt-2">
          {personalInfo.linkedin && (
            <span>{personalInfo.linkedin.replace("https://", "")}</span>
          )}
          {personalInfo.portfolio && (
            <span>{personalInfo.portfolio.replace("https://", "")}</span>
          )}
          {personalInfo.github && (
            <span>{personalInfo.github.replace("https://", "")}</span>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-purple-600 mb-2 uppercase">
            Professional Profile
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Core Competencies (Skills First!) */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-purple-600 mb-3 uppercase">
            Core Competencies
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div key={skill.id} className="bg-purple-50 p-3 rounded">
                <h3 className="font-bold text-purple-700 mb-1">
                  {skill.category}
                </h3>
                <p className="text-sm text-gray-700">
                  {skill.skills.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects/Achievements */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-purple-600 mb-3 uppercase">
            Key Projects & Achievements
          </h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-3">
              <h3 className="font-bold text-lg">{project.name}</h3>
              <p className="text-gray-700 mb-1">{project.description}</p>
              <p className="text-sm text-gray-600 italic">
                Technologies: {project.technologies.join(", ")}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Professional Experience (Brief) */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-purple-600 mb-3 uppercase">
            Employment History
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold">
                  {exp.position} - {exp.company}
                </span>
                <span className="text-sm text-gray-600">
                  {formatDate(exp.startDate)} -{" "}
                  {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-purple-600 mb-3 uppercase">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-2">
              <p className="font-semibold">
                {edu.degree} in {edu.field}
              </p>
              <p className="text-gray-700">
                {edu.school} | {formatDate(edu.graduationDate)}
              </p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default FunctionalTemplate;

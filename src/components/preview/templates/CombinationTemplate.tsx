import { formatDate } from "../../../utils/pdfExport";
import { ResumeData } from "../../../types/resume";

// Note: Mail, Phone, MapPin icons removed as using text-based contact info

interface CombinationTemplateProps {
  data: ResumeData;
}

const CombinationTemplate = ({ data }: CombinationTemplateProps) => {
  const { personalInfo, summary, skills, experience, education, projects } =
    data;

  return (
    <div className="p-8 text-gray-900 bg-white min-h-[1056px]">
      {/* Header */}
      <header className="bg-green-600 text-white p-4 -m-8 mb-6">
        <h1 className="text-4xl font-bold mb-2">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        {(personalInfo.linkedin ||
          personalInfo.portfolio ||
          personalInfo.github) && (
          <div className="flex flex-wrap gap-4 text-sm mt-2 opacity-90">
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
        )}
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-green-600 mb-2 uppercase border-b-2 border-green-600 pb-1">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </section>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Skills */}
        <div className="col-span-1">
          {/* Technical Skills */}
          {skills.length > 0 && (
            <section className="mb-6">
              <h2 className="text-lg font-bold text-green-600 mb-3 uppercase border-b border-green-600 pb-1">
                Skills
              </h2>
              {skills.map((skill) => (
                <div key={skill.id} className="mb-4">
                  <h3 className="font-bold text-sm mb-1">{skill.category}</h3>
                  <div className="flex flex-wrap gap-1">
                    {skill.skills.map((s, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section className="mb-6">
              <h2 className="text-lg font-bold text-green-600 mb-3 uppercase border-b border-green-600 pb-1">
                Education
              </h2>
              {education.map((edu) => (
                <div key={edu.id} className="mb-3 text-sm">
                  <p className="font-bold">{edu.degree}</p>
                  <p className="text-gray-700">{edu.field}</p>
                  <p className="text-gray-600">{edu.school}</p>
                  <p className="text-gray-500 text-xs">
                    {formatDate(edu.graduationDate)}
                  </p>
                  {edu.gpa && (
                    <p className="text-xs text-gray-600">GPA: {edu.gpa}</p>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right Column - Experience & Projects */}
        <div className="col-span-2">
          {/* Professional Experience */}
          {experience.length > 0 && (
            <section className="mb-6">
              <h2 className="text-lg font-bold text-green-600 mb-3 uppercase border-b border-green-600 pb-1">
                Professional Experience
              </h2>
              {experience.map((exp) => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-base">{exp.position}</h3>
                      <p className="text-sm text-gray-700">
                        {exp.company} | {exp.location}
                      </p>
                    </div>
                    <div className="text-xs text-gray-600 whitespace-nowrap ml-4">
                      {formatDate(exp.startDate)} -{" "}
                      {exp.current ? "Present" : formatDate(exp.endDate)}
                    </div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-sm text-gray-700 space-y-1">
                    {exp.description.map(
                      (bullet, idx) => bullet && <li key={idx}>{bullet}</li>,
                    )}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section className="mb-6">
              <h2 className="text-lg font-bold text-green-600 mb-3 uppercase border-b border-green-600 pb-1">
                Key Projects
              </h2>
              {projects.map((project) => (
                <div key={project.id} className="mb-3">
                  <h3 className="font-bold text-sm">{project.name}</h3>
                  <p className="text-sm text-gray-700 mb-1">
                    {project.description}
                  </p>
                  <p className="text-xs text-gray-600">
                    <span className="font-semibold">Tech:</span>{" "}
                    {project.technologies.join(", ")}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default CombinationTemplate;

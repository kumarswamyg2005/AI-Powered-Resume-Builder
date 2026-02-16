import { formatDate } from "../../../utils/pdfExport";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";
import { ResumeData } from "../../../types/resume";

interface ChronologicalTemplateProps {
  data: ResumeData;
}

const ChronologicalTemplate = ({ data }: ChronologicalTemplateProps) => {
  const { personalInfo, summary, experience, education, skills, projects } =
    data;

  return (
    <div className="p-8 text-gray-900 bg-white min-h-[1056px]">
      {/* Header */}
      <header className="border-b-2 border-blue-600 pb-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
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
        <div className="flex flex-wrap gap-4 text-sm text-blue-600 mt-2">
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="w-4 h-4" />
              <span className="truncate">
                {personalInfo.linkedin.replace("https://", "")}
              </span>
            </div>
          )}
          {personalInfo.portfolio && (
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              <span className="truncate">
                {personalInfo.portfolio.replace("https://", "")}
              </span>
            </div>
          )}
          {personalInfo.github && (
            <div className="flex items-center gap-1">
              <Github className="w-4 h-4" />
              <span className="truncate">
                {personalInfo.github.replace("https://", "")}
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-2 uppercase">
            Professional Summary
          </h2>
          <p className="text-gray-700 leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase">
            Professional Experience
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <p className="text-gray-700">
                    {exp.company} | {exp.location}
                  </p>
                </div>
                <div className="text-right text-gray-600 text-sm whitespace-nowrap ml-4">
                  {formatDate(exp.startDate)} -{" "}
                  {exp.current ? "Present" : formatDate(exp.endDate)}
                </div>
              </div>
              <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                {exp.description.map(
                  (bullet, idx) => bullet && <li key={idx}>{bullet}</li>,
                )}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase">
            Education
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-gray-700">
                    {edu.school} | {edu.location}
                  </p>
                  {edu.gpa && (
                    <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>
                  )}
                  {edu.honors && edu.honors.length > 0 && (
                    <p className="text-gray-600 text-sm italic">
                      {edu.honors.join(", ")}
                    </p>
                  )}
                </div>
                <div className="text-right text-gray-600 text-sm whitespace-nowrap ml-4">
                  {formatDate(edu.graduationDate)}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase">
            Skills
          </h2>
          {skills.map((skill) => (
            <div key={skill.id} className="mb-2">
              <span className="font-semibold">{skill.category}:</span>{" "}
              <span className="text-gray-700">{skill.skills.join(", ")}</span>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-3 uppercase">
            Projects
          </h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-3">
              <h3 className="font-bold">{project.name}</h3>
              <p className="text-gray-700 mb-1">{project.description}</p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Technologies:</span>{" "}
                {project.technologies.join(", ")}
              </p>
              {project.link && (
                <p className="text-sm text-blue-600">{project.link}</p>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default ChronologicalTemplate;

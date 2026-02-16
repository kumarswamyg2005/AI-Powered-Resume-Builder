import { formatDate } from "../../../utils/pdfExport";
import { Mail, Phone, MapPin } from "lucide-react";
import { ResumeData } from "../../../types/resume";

interface TargetedTemplateProps {
  data: ResumeData;
}

const TargetedTemplate = ({ data }: TargetedTemplateProps) => {
  const { personalInfo, summary, experience, skills, education, projects } =
    data;

  return (
    <div className="p-8 text-gray-900 bg-white min-h-[1056px]">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-5xl font-bold text-gray-900 mb-3">
          {personalInfo.fullName || "Your Name"}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600 border-l-4 border-orange-500 pl-4">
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
        {(personalInfo.linkedin ||
          personalInfo.portfolio ||
          personalInfo.github) && (
          <div className="flex flex-wrap gap-4 text-sm text-orange-600 mt-2 pl-4">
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

      {/* Objective/Summary - Targeted to specific role */}
      {summary && (
        <section className="mb-6 bg-orange-50 p-4 border-l-4 border-orange-500">
          <h2 className="text-xl font-bold text-orange-600 mb-2">
            Career Objective
          </h2>
          <p className="text-gray-700 leading-relaxed font-medium">{summary}</p>
        </section>
      )}

      {/* Relevant Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-orange-600 mb-3 border-b-2 border-orange-500 pb-1">
            Relevant Skills & Qualifications
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skills.map((skill) => (
              <div key={skill.id}>
                <h3 className="font-bold text-orange-700 mb-2">
                  {skill.category}
                </h3>
                <ul className="list-disc list-inside text-gray-700 text-sm space-y-1">
                  {skill.skills.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Relevant Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-orange-600 mb-3 border-b-2 border-orange-500 pb-1">
            Relevant Experience
          </h2>
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="mb-4 pl-4 border-l-2 border-orange-300"
            >
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <p className="text-gray-700 font-medium">
                    {exp.company} | {exp.location}
                  </p>
                </div>
                <div className="text-sm text-gray-600 whitespace-nowrap ml-4">
                  {formatDate(exp.startDate)} -{" "}
                  {exp.current ? "Present" : formatDate(exp.endDate)}
                </div>
              </div>
              <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                {exp.description.map(
                  (bullet, idx) =>
                    bullet && (
                      <li key={idx} className="font-medium">
                        {bullet}
                      </li>
                    ),
                )}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Relevant Projects */}
      {projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-orange-600 mb-3 border-b-2 border-orange-500 pb-1">
            Relevant Projects
          </h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-3 bg-orange-50 p-3 rounded">
              <h3 className="font-bold text-lg">{project.name}</h3>
              <p className="text-gray-700 mb-1">{project.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded"
                  >
                    {tech}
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
          <h2 className="text-xl font-bold text-orange-600 mb-3 border-b-2 border-orange-500 pb-1">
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
                    <p className="text-gray-600 text-sm font-medium">
                      GPA: {edu.gpa}
                    </p>
                  )}
                  {edu.honors && edu.honors.length > 0 && (
                    <p className="text-gray-600 text-sm italic">
                      {edu.honors.join(", ")}
                    </p>
                  )}
                </div>
                <div className="text-sm text-gray-600 whitespace-nowrap ml-4">
                  {formatDate(edu.graduationDate)}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default TargetedTemplate;

import { formatDate } from "../../../utils/pdfExport";
import { ResumeData } from "../../../types/resume";

interface LatexTemplateProps {
  data: ResumeData;
}

const LatexTemplate = ({ data }: LatexTemplateProps) => {
  const { personalInfo, summary, experience, education, skills, projects } =
    data;

  return (
    <div className="p-8 text-gray-900 bg-white min-h-[1056px] font-serif">
      {/* Header - LaTeX Style */}
      <header className="text-center mb-6 pb-4 border-b border-gray-400">
        <h1 className="text-3xl font-bold mb-2 tracking-wide">
          {personalInfo.fullName?.toUpperCase() || "YOUR NAME"}
        </h1>
        <div className="text-sm text-gray-700 space-x-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        {(personalInfo.linkedin ||
          personalInfo.portfolio ||
          personalInfo.github) && (
          <div className="text-sm text-indigo-700 mt-1 space-x-3">
            {personalInfo.linkedin && (
              <span className="underline">
                {personalInfo.linkedin.replace("https://", "")}
              </span>
            )}
            {personalInfo.portfolio && <span>•</span>}
            {personalInfo.portfolio && (
              <span className="underline">
                {personalInfo.portfolio.replace("https://", "")}
              </span>
            )}
            {personalInfo.github && <span>•</span>}
            {personalInfo.github && (
              <span className="underline">
                {personalInfo.github.replace("https://", "")}
              </span>
            )}
          </div>
        )}
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-5">
          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">
            SUMMARY
          </h2>
          <p className="text-sm text-gray-800 leading-relaxed text-justify">
            {summary}
          </p>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">
            EDUCATION
          </h2>
          {education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold">{edu.school}</span>
                  <span className="text-gray-700"> — {edu.location}</span>
                </div>
                <span className="text-sm text-gray-600">
                  {formatDate(edu.graduationDate)}
                </span>
              </div>
              <div className="text-sm">
                <span className="italic">
                  {edu.degree} in {edu.field}
                </span>
                {edu.gpa && (
                  <span className="text-gray-700"> • GPA: {edu.gpa}</span>
                )}
              </div>
              {edu.honors && edu.honors.length > 0 && (
                <div className="text-sm text-gray-700">
                  Honors: {edu.honors.join(", ")}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">
            EXPERIENCE
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline mb-1">
                <div>
                  <span className="font-bold">{exp.position}</span>
                  <span className="text-gray-700">
                    {" "}
                    — {exp.company}, {exp.location}
                  </span>
                </div>
                <span className="text-sm text-gray-600">
                  {formatDate(exp.startDate)} –{" "}
                  {exp.current ? "Present" : formatDate(exp.endDate)}
                </span>
              </div>
              <ul className="list-disc list-outside ml-5 text-sm text-gray-800 space-y-0.5">
                {exp.description.map(
                  (bullet, idx) =>
                    bullet && (
                      <li key={idx} className="text-justify">
                        {bullet}
                      </li>
                    ),
                )}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">
            PROJECTS
          </h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-3">
              <div className="mb-1">
                <span className="font-bold">{project.name}</span>
                {project.link && (
                  <span className="text-sm text-indigo-700 underline ml-2">
                    {project.link.replace("https://", "")}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-800 text-justify mb-1">
                {project.description}
              </p>
              <p className="text-sm text-gray-700">
                <span className="italic">Technologies:</span>{" "}
                {project.technologies.join(", ")}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-lg font-bold mb-2 border-b border-gray-400 pb-1">
            SKILLS
          </h2>
          {skills.map((skill) => (
            <div key={skill.id} className="mb-1 text-sm">
              <span className="font-bold">{skill.category}:</span>{" "}
              <span className="text-gray-800">{skill.skills.join(", ")}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default LatexTemplate;

import { useState } from "react";
import { useResumeStore } from "../../store/resumeStore";
import { Plus, Trash2 } from "lucide-react";
import { Project } from "../../types/resume";

const ProjectsForm = () => {
  const { resumeData, addProject, updateProject, removeProject } =
    useResumeStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: "",
      description: "",
      technologies: [],
      link: "",
    };
    addProject(newProject);
    setExpandedId(newProject.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateProject(id, { [field]: value });
  };

  const handleTechnologiesChange = (id: string, value: string) => {
    const techArray = value
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t);
    updateProject(id, { technologies: techArray });
  };

  return (
    <div className="space-y-6">
      <div className="glass-effect rounded-lg p-4 bg-blue-500/10 border border-blue-500/20 mb-6">
        <h4 className="font-semibold mb-2">💡 Project Tips:</h4>
        <ul className="space-y-1 text-sm text-white/70">
          <li>
            • Include personal projects, open-source contributions, or
            coursework
          </li>
          <li>• Describe the problem you solved and the impact</li>
          <li>• List the technologies and tools you used</li>
          <li>• Add links to GitHub repos or live demos if available</li>
        </ul>
      </div>

      {resumeData.projects.length === 0 ? (
        <div className="text-center py-12 glass-effect rounded-lg">
          <p className="text-white/70 mb-4">No projects added yet</p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus className="w-5 h-5 inline mr-2" />
            Add Your First Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.projects.map((project, index) => (
            <div key={project.id} className="glass-effect rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <button
                  onClick={() =>
                    setExpandedId(expandedId === project.id ? null : project.id)
                  }
                  className="text-lg font-semibold text-left"
                >
                  {project.name || `Project ${index + 1}`}
                </button>
                <button
                  onClick={() => removeProject(project.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {expandedId === project.id && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Project Name
                    </label>
                    <input
                      type="text"
                      value={project.name}
                      onChange={(e) =>
                        handleUpdate(project.id, "name", e.target.value)
                      }
                      placeholder="E-commerce Platform"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Description
                    </label>
                    <textarea
                      value={project.description}
                      onChange={(e) =>
                        handleUpdate(project.id, "description", e.target.value)
                      }
                      placeholder="Built a full-stack e-commerce platform with user authentication, payment processing, and real-time inventory management..."
                      rows={4}
                      className="input-field resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Technologies Used
                    </label>
                    <input
                      type="text"
                      value={project.technologies.join(", ")}
                      onChange={(e) =>
                        handleTechnologiesChange(project.id, e.target.value)
                      }
                      placeholder="React, Node.js, MongoDB, Stripe"
                      className="input-field"
                    />
                    <p className="text-sm text-white/50 mt-1">
                      Separate technologies with commas
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Project Link (Optional)
                    </label>
                    <input
                      type="url"
                      value={project.link || ""}
                      onChange={(e) =>
                        handleUpdate(project.id, "link", e.target.value)
                      }
                      placeholder="https://github.com/username/project"
                      className="input-field"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <button onClick={handleAdd} className="btn-secondary w-full">
        <Plus className="w-5 h-5 inline mr-2" />
        Add Project
      </button>
    </div>
  );
};

export default ProjectsForm;

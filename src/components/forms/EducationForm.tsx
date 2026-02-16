import { useState } from "react";
import { useResumeStore } from "../../store/resumeStore";
import { Plus, Trash2 } from "lucide-react";
import { Education } from "../../types/resume";

const EducationForm = () => {
  const { resumeData, addEducation, updateEducation, removeEducation } =
    useResumeStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleAdd = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      school: "",
      degree: "",
      field: "",
      location: "",
      graduationDate: "",
      gpa: "",
      honors: [],
    };
    addEducation(newEducation);
    setExpandedId(newEducation.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateEducation(id, { [field]: value });
  };

  return (
    <div className="space-y-6">
      {resumeData.education.length === 0 ? (
        <div className="text-center py-12 glass-effect rounded-lg">
          <p className="text-white/70 mb-4">No education added yet</p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus className="w-5 h-5 inline mr-2" />
            Add Your Education
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="glass-effect rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <button
                  onClick={() =>
                    setExpandedId(expandedId === edu.id ? null : edu.id)
                  }
                  className="text-lg font-semibold text-left"
                >
                  {edu.degree || `Education ${index + 1}`}{" "}
                  {edu.school && `at ${edu.school}`}
                </button>
                <button
                  onClick={() => removeEducation(edu.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {expandedId === edu.id && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        School/University
                      </label>
                      <input
                        type="text"
                        value={edu.school}
                        onChange={(e) =>
                          handleUpdate(edu.id, "school", e.target.value)
                        }
                        placeholder="Stanford University"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Degree
                      </label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) =>
                          handleUpdate(edu.id, "degree", e.target.value)
                        }
                        placeholder="Bachelor of Science"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Field of Study
                    </label>
                    <input
                      type="text"
                      value={edu.field}
                      onChange={(e) =>
                        handleUpdate(edu.id, "field", e.target.value)
                      }
                      placeholder="Computer Science"
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        value={edu.location}
                        onChange={(e) =>
                          handleUpdate(edu.id, "location", e.target.value)
                        }
                        placeholder="Palo Alto, CA"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Graduation Date
                        <span className="text-xs text-white/50 ml-2">
                          (or Expected)
                        </span>
                      </label>
                      <input
                        type="text"
                        value={edu.graduationDate}
                        onChange={(e) =>
                          handleUpdate(edu.id, "graduationDate", e.target.value)
                        }
                        placeholder="2024-05 or May 2024"
                        className="input-field"
                      />
                      <p className="text-xs text-white/50 mt-1">
                        Format: YYYY-MM or Month Year (e.g., "2024-05" or "May
                        2024")
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      GPA (Optional)
                    </label>
                    <input
                      type="text"
                      value={edu.gpa || ""}
                      onChange={(e) =>
                        handleUpdate(edu.id, "gpa", e.target.value)
                      }
                      placeholder="3.8/4.0"
                      className="input-field"
                    />
                    <p className="text-sm text-white/50 mt-1">
                      Only include if 3.5 or higher
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Honors & Awards (Optional)
                    </label>
                    <input
                      type="text"
                      value={edu.honors?.join(", ") || ""}
                      onChange={(e) =>
                        handleUpdate(
                          edu.id,
                          "honors",
                          e.target.value.split(",").map((h) => h.trim()),
                        )
                      }
                      placeholder="Cum Laude, Dean's List"
                      className="input-field"
                    />
                    <p className="text-sm text-white/50 mt-1">
                      Separate multiple honors with commas
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <button onClick={handleAdd} className="btn-secondary w-full">
        <Plus className="w-5 h-5 inline mr-2" />
        Add Education
      </button>
    </div>
  );
};

export default EducationForm;

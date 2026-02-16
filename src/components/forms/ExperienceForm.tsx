import { useState } from "react";
import { useResumeStore } from "../../store/resumeStore";
import { Plus, Trash2, Sparkles } from "lucide-react";
import { Experience } from "../../types/resume";
import { generateAIBullets } from "../../utils/aiHelper";
import toast from "react-hot-toast";

const ExperienceForm = () => {
  const { resumeData, addExperience, updateExperience, removeExperience } =
    useResumeStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const handleAdd = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      description: [""],
    };
    addExperience(newExperience);
    setExpandedId(newExperience.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateExperience(id, { [field]: value });
  };

  const handleDescriptionChange = (
    id: string,
    index: number,
    value: string,
  ) => {
    const exp = resumeData.experience.find((e) => e.id === id);
    if (exp) {
      const newDescription = [...exp.description];
      newDescription[index] = value;
      updateExperience(id, { description: newDescription });
    }
  };

  const addBullet = (id: string) => {
    const exp = resumeData.experience.find((e) => e.id === id);
    if (exp) {
      updateExperience(id, { description: [...exp.description, ""] });
    }
  };

  const removeBullet = (id: string, index: number) => {
    const exp = resumeData.experience.find((e) => e.id === id);
    if (exp && exp.description.length > 1) {
      const newDescription = exp.description.filter((_, i) => i !== index);
      updateExperience(id, { description: newDescription });
    }
  };

  const handleAIGenerate = async (id: string) => {
    const exp = resumeData.experience.find((e) => e.id === id);
    if (!exp?.position || !exp?.company) {
      toast.error("Please fill in position and company first");
      return;
    }

    setGeneratingId(id);
    toast.loading("Generating AI-powered bullet points...");

    try {
      const bullets = await generateAIBullets(
        exp.position,
        exp.company,
        resumeData,
      );
      updateExperience(id, { description: bullets });
      toast.dismiss();
      toast.success(
        "AI bullets generated based on your skills and experience!",
      );
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to generate bullets");
    } finally {
      setGeneratingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-effect rounded-lg p-4 bg-purple-500/10 border border-purple-500/20">
        <h4 className="font-semibold mb-2 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          AI-Powered Bullet Points
        </h4>
        <ul className="space-y-1 text-sm text-white/70">
          <li>
            • AI generates role-specific achievements based on your position
          </li>
          <li>
            • Uses your skills to create relevant, personalized bullet points
          </li>
          <li>• Includes quantifiable metrics and action verbs</li>
          <li>• Industry-standard language that passes ATS systems</li>
        </ul>
      </div>

      {resumeData.experience.length === 0 ? (
        <div className="text-center py-12 glass-effect rounded-lg">
          <p className="text-white/70 mb-4">No work experience added yet</p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus className="w-5 h-5 inline mr-2" />
            Add Your First Experience
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="glass-effect rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <button
                  onClick={() =>
                    setExpandedId(expandedId === exp.id ? null : exp.id)
                  }
                  className="text-lg font-semibold text-left"
                >
                  {exp.position || `Experience ${index + 1}`}{" "}
                  {exp.company && `at ${exp.company}`}
                </button>
                <button
                  onClick={() => removeExperience(exp.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {expandedId === exp.id && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Position
                      </label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) =>
                          handleUpdate(exp.id, "position", e.target.value)
                        }
                        placeholder="Software Engineer"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) =>
                          handleUpdate(exp.id, "company", e.target.value)
                        }
                        placeholder="Tech Corp"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={exp.location}
                      onChange={(e) =>
                        handleUpdate(exp.id, "location", e.target.value)
                      }
                      placeholder="San Francisco, CA"
                      className="input-field"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Start Date
                      </label>
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) =>
                          handleUpdate(exp.id, "startDate", e.target.value)
                        }
                        placeholder="2020-06 or Jun 2020"
                        className="input-field"
                      />
                      <p className="text-xs text-white/50 mt-1">
                        Format: YYYY-MM or Month Year
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                        End Date
                        {exp.current && (
                          <span className="text-xs text-green-400">
                            (Current Position)
                          </span>
                        )}
                      </label>
                      <input
                        type="text"
                        value={exp.endDate}
                        onChange={(e) =>
                          handleUpdate(exp.id, "endDate", e.target.value)
                        }
                        placeholder="2023-08 or Aug 2023"
                        disabled={exp.current}
                        className="input-field disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`current-${exp.id}`}
                      checked={exp.current}
                      onChange={(e) =>
                        handleUpdate(exp.id, "current", e.target.checked)
                      }
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-600 focus:ring-purple-500 focus:ring-offset-0"
                    />
                    <label
                      htmlFor={`current-${exp.id}`}
                      className="text-sm cursor-pointer"
                    >
                      I currently work here
                    </label>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-sm font-medium">
                        Responsibilities & Achievements
                      </label>
                      <button
                        onClick={() => handleAIGenerate(exp.id)}
                        disabled={generatingId === exp.id}
                        className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 disabled:opacity-50"
                      >
                        {generatingId === exp.id ? (
                          <>
                            <div className="w-4 h-4 border-2 border-purple-400/30 border-t-purple-400 rounded-full animate-spin" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            AI Generate
                          </>
                        )}
                      </button>
                    </div>

                    {exp.description.map((bullet, bulletIndex) => (
                      <div key={bulletIndex} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={bullet}
                          onChange={(e) =>
                            handleDescriptionChange(
                              exp.id,
                              bulletIndex,
                              e.target.value,
                            )
                          }
                          placeholder="Led team of 5 developers..."
                          className="input-field flex-1"
                        />
                        {exp.description.length > 1 && (
                          <button
                            onClick={() => removeBullet(exp.id, bulletIndex)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}

                    <button
                      onClick={() => addBullet(exp.id)}
                      className="text-sm text-blue-400 hover:text-blue-300 mt-2"
                    >
                      + Add bullet point
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <button onClick={handleAdd} className="btn-secondary w-full">
        <Plus className="w-5 h-5 inline mr-2" />
        Add Experience
      </button>
    </div>
  );
};

export default ExperienceForm;

import { useEffect, useState } from "react";
import { useResumeStore } from "../../store/resumeStore";
import { Plus, Trash2 } from "lucide-react";
import { Skill } from "../../types/resume";

const SkillsForm = () => {
  const { resumeData, addSkill, updateSkill, removeSkill } = useResumeStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  // local textarea values to avoid caret jumping while typing
  const [skillText, setSkillText] = useState<Record<string, string>>({});

  useEffect(() => {
    // initialize local text from store
    const map: Record<string, string> = {};
    resumeData.skills.forEach((s) => (map[s.id] = s.skills.join(", ")));
    setSkillText(map);
  }, [resumeData.skills]);

  const handleAdd = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      category: "",
      skills: [""],
    };
    addSkill(newSkill);
    setExpandedId(newSkill.id);
  };

  const handleUpdate = (id: string, field: string, value: any) => {
    updateSkill(id, { [field]: value });
  };

  const handleSkillsChange = (id: string, value: string) => {
    // update local text while typing
    setSkillText((prev) => ({ ...prev, [id]: value }));
  };

  const commitSkills = (id: string) => {
    const value = skillText[id] ?? "";
    const skillsArray = Array.from(
      new Set(
        value
          .split(/[,;\n]/)
          .map((s) => s.trim())
          .filter((s) => s.length > 0),
      ),
    );
    updateSkill(id, { skills: skillsArray });
  };

  return (
    <div className="space-y-6">
      <div className="glass-effect rounded-lg p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 mb-6">
        <h4 className="font-semibold mb-2 flex items-center gap-2">
          <span>✨</span> AI Auto-Organizes Your Skills!
        </h4>
        <p className="text-sm text-white/70 mb-2">
          Just list all your skills in any way - the AI will automatically
          organize them into proper categories when you click "Generate Best
          Resume"!
        </p>
        <div className="text-xs text-white/50 space-y-1">
          <p>
            📝 <strong>Example:</strong> Type everything: "Python, React,
            Leadership, AWS, Photoshop, Marketing, Git, Teamwork"
          </p>
          <p>
            🤖 <strong>AI will organize into:</strong> Programming Languages,
            Tools, Soft Skills, etc.
          </p>
        </div>
      </div>

      {resumeData.skills.length === 0 ? (
        <div className="text-center py-12 glass-effect rounded-lg">
          <p className="text-white/70 mb-4">No skills added yet</p>
          <button onClick={handleAdd} className="btn-primary">
            <Plus className="w-5 h-5 inline mr-2" />
            Add Your First Skill Category
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {resumeData.skills.map((skill, index) => (
            <div key={skill.id} className="glass-effect rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <button
                  onClick={() =>
                    setExpandedId(expandedId === skill.id ? null : skill.id)
                  }
                  className="text-lg font-semibold text-left"
                >
                  {skill.category || `Skill Category ${index + 1}`}
                </button>
                <button
                  onClick={() => removeSkill(skill.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              {expandedId === skill.id && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Category Name
                    </label>
                    <input
                      type="text"
                      value={skill.category}
                      onChange={(e) =>
                        handleUpdate(skill.id, "category", e.target.value)
                      }
                      placeholder="Programming Languages"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Skills
                    </label>
                    <textarea
                      value={skillText[skill.id] ?? skill.skills.join(", ")}
                      onChange={(e) =>
                        handleSkillsChange(skill.id, e.target.value)
                      }
                      onBlur={() => commitSkills(skill.id)}
                      placeholder="Python, JavaScript, React, Node.js, AWS, Docker, Git, Leadership, Communication..."
                      rows={3}
                      className="input-field resize-none"
                    />
                    <p className="text-sm text-white/50 mt-1">
                      List all skills - AI will organize them automatically!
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
        Add Skill Category
      </button>
    </div>
  );
};

export default SkillsForm;

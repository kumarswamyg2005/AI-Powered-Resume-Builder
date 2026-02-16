import { useResumeStore } from "../../store/resumeStore";
import { Mail, Phone, MapPin, Linkedin, Globe, Github } from "lucide-react";

const PersonalInfoForm = () => {
  const { resumeData, updatePersonalInfo } = useResumeStore();
  const { personalInfo } = resumeData;

  const handleChange = (field: string, value: string) => {
    updatePersonalInfo({ [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={personalInfo.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          placeholder="John Doe"
          className="input-field"
        />
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Email <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            value={personalInfo.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="john@example.com"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Phone <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            value={personalInfo.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+1 (555) 123-4567"
            className="input-field"
          />
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-sm font-medium mb-2 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Location <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={personalInfo.location}
          onChange={(e) => handleChange("location", e.target.value)}
          placeholder="New York, NY"
          className="input-field"
        />
      </div>

      {/* Optional Links */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white/80">
          Professional Links (Optional)
        </h3>

        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <Linkedin className="w-4 h-4" />
            LinkedIn
          </label>
          <input
            type="url"
            value={personalInfo.linkedin || ""}
            onChange={(e) => handleChange("linkedin", e.target.value)}
            placeholder="https://linkedin.com/in/johndoe"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Portfolio
          </label>
          <input
            type="url"
            value={personalInfo.portfolio || ""}
            onChange={(e) => handleChange("portfolio", e.target.value)}
            placeholder="https://johndoe.com"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2 flex items-center gap-2">
            <Github className="w-4 h-4" />
            GitHub
          </label>
          <input
            type="url"
            value={personalInfo.github || ""}
            onChange={(e) => handleChange("github", e.target.value)}
            placeholder="https://github.com/johndoe"
            className="input-field"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;

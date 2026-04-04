import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!role) return;
    setIsGenerating(true);
    // Store role in sessionStorage so TemplatesPage can hint the user
    if (role) sessionStorage.setItem("target-role", role);
    if (experience) sessionStorage.setItem("raw-experience", experience);
    setTimeout(() => {
      setIsGenerating(false);
      navigate("/templates");
    }, 1200);
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 px-8 py-6 pointer-events-none">
        <div className="flex justify-between items-center pointer-events-auto max-w-[1600px] mx-auto">
          <div
            className="flex items-center space-x-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            onClick={() => navigate("/")}
          >
            <Sparkles className="w-5 h-5 text-accent" />
            <span className="font-sans text-sm font-bold tracking-[0.1em] uppercase text-text">
              AI Resume Studio
            </span>
          </div>
          <button
            onClick={() => navigate("/templates")}
            className="editorial-link text-xs uppercase tracking-widest font-bold"
          >
            View Library
          </button>
        </div>
      </nav>

      <main className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] min-h-screen p-8 lg:p-16 gap-10 relative z-10 items-center max-w-[1600px] mx-auto">
        {/* Left Column: Editor & Typography */}
        <section className="pt-20 lg:pt-0 flex flex-col relative z-10 stagger-in">
          <div className="w-10 h-0.5 bg-accent mb-10"></div>
          <span className="eyebrow">Data Extraction</span>
          <h1 className="text-[clamp(3rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.02em] font-serif mb-6 text-text">
            Craft your narrative
            <br />
            <i className="text-text-muted italic">with intention.</i>
          </h1>
          <p className="text-lg text-text-muted mb-16 max-w-[85%] font-light">
            Enter the foundational details of your tenure. Our intelligence
            engine refines, translates, and formats it for modern applicant
            tracking systems.
          </p>

          <div className="bg-surface p-10 rounded-[24px_2px_24px_24px] border border-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] mb-6 relative overflow-hidden">
            {/* Dot grid decor inside card */}
            <div
              className="absolute top-0 right-0 bottom-0 w-2/5 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(var(--color-text-muted) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
                WebkitMaskImage: "linear-gradient(to left, black, transparent)",
                maskImage: "linear-gradient(to left, black, transparent)",
              }}
            ></div>

            <div className="mb-6 relative z-10">
              <label
                htmlFor="role"
                className="block text-xs uppercase tracking-[0.08em] text-text-muted mb-2 font-sans font-bold"
              >
                Target Role
              </label>
              <input
                type="text"
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Product Designer"
                className="w-full bg-[#0D1B2A]/50 border border-[#8A9BB0]/20 text-text p-4 rounded-sm transition-all duration-300 outline-none focus:border-accent focus:bg-[#0D1B2A]/80 focus:shadow-[0_0_0_4px_rgba(0,201,167,0.1)]"
              />
            </div>

            <div className="mb-8 relative z-10">
              <label
                htmlFor="experience"
                className="block text-xs uppercase tracking-[0.08em] text-text-muted mb-2 font-sans font-bold"
              >
                Raw Experience
              </label>
              <textarea
                id="experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                rows={3}
                placeholder="Briefly describe what you did..."
                className="w-full bg-[#0D1B2A]/50 border border-[#8A9BB0]/20 text-text p-4 rounded-sm transition-all duration-300 outline-none focus:border-accent focus:bg-[#0D1B2A]/80 focus:shadow-[0_0_0_4px_rgba(0,201,167,0.1)] resize-none"
              ></textarea>
            </div>

            <button
              onClick={handleGenerate}
              className={`btn-primary relative z-10 w-auto inline-flex ${isGenerating ? "opacity-70 pointer-events-none" : ""}`}
            >
              <Sparkles className="w-4 h-4" />
              {isGenerating ? "Refining data..." : "Synthesize Content"}
            </button>
          </div>

          <div>
            <button
              onClick={() => navigate("/templates")}
              className="editorial-link mt-4"
            >
              Explore Templates Library
              <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </section>

        {/* Right Preview Canvas */}
        <section
          className="relative translate-y-[0] lg:translate-y-16 stagger-in hidden md:block"
          style={{ animationDelay: "0.4s" }}
        >
          <div
            className="bg-text text-bg min-h-[80vh] rounded-md p-16 shadow-[-20px_40px_80px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.1)] rotate-1 hover:rotate-0 hover:-translate-y-2 transition-all duration-500 relative after:content-[''] after:absolute after:top-0 after:right-0 after:w-10 after:h-10 after:bg-gradient-to-bl after:from-bg after:via-[rgba(0,0,0,0.1)] after:to-[rgba(0,0,0,0.05)] after:rounded-bl-md after:shadow-[-2px_2px_5px_rgba(0,0,0,0.1)] overflow-hidden"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 0 100%)",
            }}
          >
            <div className="border-b-2 border-surface/20 pb-4 mb-10">
              <div className="font-serif text-[2.5rem] text-bg mb-1 leading-none">
                Jane Doe
              </div>
              <div className="font-sans text-surface tracking-[0.05em] uppercase text-[0.85rem] font-bold mt-2">
                {role || "Product Designer"}
              </div>
            </div>

            <div className="mb-10 w-full">
              <div className="h-3 bg-[#1B2D45]/10 rounded mb-2 w-full"></div>
              <div className="h-3 bg-[#1B2D45]/10 rounded mb-2 w-[85%]"></div>
              <div className="h-3 bg-[#1B2D45]/10 rounded w-[60%]"></div>
            </div>

            <div className="mb-10 w-full">
              <div className="text-surface font-sans uppercase tracking-wider text-xs font-bold mb-4">
                Experience
              </div>
              <div className="h-3 bg-[#1B2D45]/10 rounded mb-2 w-[85%]"></div>
              <div className="h-3 bg-[#1B2D45]/10 rounded mb-4 w-[95%]"></div>
              <div
                className={`text-[0.875rem] text-[#333] font-sans mt-3 transition-opacity duration-500 ${isGenerating ? "opacity-0" : role ? "opacity-100" : "opacity-0"}`}
              >
                Orchestrated end-to-end user experiences, utilizing data-driven
                insights to elevate retention metrics by 25% while maintaining
                strict WCAG 2.1 AA accessibility standards.
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default HomePage;

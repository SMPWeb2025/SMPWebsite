import { useTranslation } from "react-i18next";

// Add a language by adding one entry here (e.g. { code: "mr", label: "मरा", name: "मराठी" }).
// The sliding thumb and grid adapt automatically to the number of entries.
const LANGS = [
  { code: "en", label: "EN", name: "English" },
  { code: "hi", label: "हिं", name: "हिन्दी" },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  // resolvedLanguage can be "en"/"hi"; language can be "en-US" before resolving.
  const current = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const activeIndex = Math.max(
    0,
    LANGS.findIndex((l) => l.code === current)
  );

  return (
    <div
      role="group"
      aria-label="Language"
      className="relative grid rounded-full bg-white/10 p-1 ring-1 ring-white/25"
      style={{ gridTemplateColumns: `repeat(${LANGS.length}, 1fr)` }}
    >
      {/* sliding thumb */}
      <span
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 rounded-full bg-amber-400 shadow-md transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          width: `calc((100% - 0.5rem) / ${LANGS.length})`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />
      {LANGS.map(({ code, label, name }) => {
        const active = code === current;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-label={name}
            aria-pressed={active}
            onClick={() => i18n.changeLanguage(code)}
            className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-sm font-semibold transition-colors duration-300 motion-reduce:transition-none ${
              active ? "text-[#1a2a4e]" : "text-white/80 hover:text-white"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
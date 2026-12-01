(() => {
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("theme-toggle");
  if (!meta || !toggleBtn) return;

  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const getSystemScheme = () => (darkQuery.matches ? "dark" : "light");

  const getCurrentOverride = () =>
    meta.content === "light" || meta.content === "dark" ? meta.content : null;

  const applyScheme = (scheme) => {
    meta.content = scheme ?? "light dark";
  };

  toggleBtn.addEventListener("click", () => {
    const systemScheme = getSystemScheme();
    const currentScheme = getCurrentOverride() ?? systemScheme;
    const targetScheme = currentScheme === "dark" ? "light" : "dark";
    const nextOverride = targetScheme === systemScheme ? null : targetScheme;

    try {
      if (nextOverride) {
        localStorage.setItem(STORAGE_KEY, nextOverride);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Still apply the chosen scheme even when storage is blocked
    }

    applyScheme(nextOverride);
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    const next = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
    applyScheme(next);
  });
})();

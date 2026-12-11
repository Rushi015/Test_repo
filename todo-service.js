export async function prioritiesEnabled() {
  const key = process.env.FLAGSMITH_ENVIRONMENT_KEY;
  if (!key) return false;

  try {
    const response = await fetch("https://edge.api.flagsmith.com/api/v1/flags/", {
      headers: { "X-Environment-Key": key },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      return false;
    }

    const flags = await response.json();
    if (!Array.isArray(flags)) {
      return false;
    }

    return flags.some(
      (flag) =>
        flag &&
        flag.feature &&
        flag.feature.name === "task_priorities" &&
        flag.enabled === true
    );
  } catch (error) {
    return false;
  }
}

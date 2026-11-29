export async function prioritiesEnabled() {
  const key = process.env.FLAGSMITH_ENVIRONMENT_KEY;
  if (!key) return false;

  const response = await fetch("https://edge.api.flagsmith.com/api/v1/flags/", {
    headers: { "X-Environment-Key": key },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    throw new Error(`Flagsmith returned HTTP ${response.status}`);
  }

  const flags = await response.json();
  return flags.some(
    (flag) => flag.feature.name === "task_priorities" && flag.enabled === true
  );
}

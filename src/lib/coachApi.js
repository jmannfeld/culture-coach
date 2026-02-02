function mockCoachResponse(req) {
  const hasStarter = !!req?.context?.lastStarter;
  const hasYogurt = !!req?.context?.lastYogurt;

  return {
    summary: hasStarter
      ? "Based on your last starter entry: try a slightly higher feed ratio and a touch of rye for strength."
      : "Tell me what your starter is doing and I’ll suggest the next step.",
    next_steps: [
      {
        title: "Feed",
        detail:
          "Try 1:3:3. If it has been sluggish, use 20% rye in the flour portion.",
      },
      { title: "Temp", detail: "Aim for 75–80°F for faster peaks." },
      {
        title: "Watch",
        detail:
          "Log time-to-peak and rise factor so we can tune the next feed.",
      },
    ],
    estimates: {
      peak_window_hours: [6, 10],
      overflow_risk: "low",
    },
    followups: [
      "Did it double last time, or rise less than 2x?",
      "Any acetone smell before peak?",
      hasYogurt
        ? "Want a yogurt incubation plan for your next batch too?"
        : null,
    ].filter(Boolean),
  };
}

export async function coach(req) {
  // If you later add a backend, this will start working with no UI changes.
  // For now, it falls back to a mock plan.
  try {
    const res = await fetch("/api/coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return mockCoachResponse(req);
  }
}

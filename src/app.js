export const SPEC_STEPS = [
  {
    name: "Constitution",
    purpose: "Define non-negotiable project principles."
  },
  {
    name: "Specify",
    purpose: "Capture user stories and acceptance criteria."
  },
  {
    name: "Plan",
    purpose: "Choose implementation approach and architecture."
  },
  {
    name: "Tasks",
    purpose: "Break work into independent, testable slices."
  },
  {
    name: "Implement",
    purpose: "Build code that traces directly to spec requirements."
  }
];

export function calculateReadiness(steps, completed) {
  if (!Array.isArray(steps) || steps.length === 0) return 0;
  const percentage = Math.round((completed / steps.length) * 100);
  return Math.max(0, Math.min(100, percentage));
}

export function renderSteps(steps) {
  return steps
    .map(
      (step) =>
        `<li><strong>${step.name}</strong>: ${step.purpose}</li>`
    )
    .join("");
}

function mount() {
  const stepsEl = document.querySelector("#spec-steps");
  const readinessEl = document.querySelector("#readiness");
  if (!stepsEl || !readinessEl) return;

  stepsEl.innerHTML = renderSteps(SPEC_STEPS);
  const readiness = calculateReadiness(SPEC_STEPS, 3);
  readinessEl.textContent = `${readiness}% spec-ready`;
}

if (typeof document !== "undefined") {
  mount();
}

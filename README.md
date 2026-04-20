# Spec-Driven Demo Website

This project is a small, testable website built using a spec-driven workflow from `github/spec-kit`.

## Run

```bash
npm test
npm start
# open http://localhost:4173/src/
```

## Why spec-driven development is useful

Spec-driven development reduces rework by forcing scope, acceptance criteria, and priorities to be explicit before coding.  
In this demo, `spec.md -> plan.md -> tasks.md -> code/tests` keeps every change traceable to a requirement.

## Why developers adopt it

Teams adopt spec-driven development when they want predictable delivery and less back-and-forth on requirements. It improves:

1. **Alignment**: product, engineering, and QA agree on outcomes before implementation.
2. **Traceability**: every code change maps to a requirement and success criterion.
3. **Quality**: tests and acceptance scenarios are defined early, reducing regressions.
4. **Onboarding**: new developers can understand intent quickly from artifacts.

## When to adopt it

Spec-driven development is most useful when:

1. The feature has multiple stakeholders or approval gates.
2. Scope is likely to change unless constrained up front.
3. You need auditable decisions (regulated or enterprise environments).
4. You want parallel work across design, implementation, and QA.

For tiny throwaway scripts, full SDD can be overkill. A lightweight spec is still useful.

## If you already use orchestration with `/plan`

`/plan` alone is helpful, but it is only one phase.  
You still benefit from SDD because it adds:

1. **`spec.md`** for clear problem/outcome definition.
2. **`tasks.md`** for execution slices and dependencies.
3. **Success criteria** that define "done" before coding.

So, you do not replace `/plan`; you **wrap it inside** the broader SDD loop:
`constitution -> specify -> plan -> tasks -> implement`.

## Do we need extra skills?

You do **not** need extra skills to use Spec Kit basics.  
Optional skills/extensions are useful when you want automation, for example:

1. **`spec-kit-status`** to inspect workflow progress.
2. **`spec-kit-review`** to run post-implementation review.
3. **`spec-kit-qa`** to validate acceptance criteria systematically.

You can discover/install community skills with:

```bash
npx skills find spec-kit
npx skills add <owner/repo@skill> -g -y
```

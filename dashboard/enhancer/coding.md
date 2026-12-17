## Find the counterexample
Trace the riskiest boundary. Turn the failure into a concrete acceptance condition, not an explanation. Pick only relevant risks:
- **Shared state:** a write may itself trigger a notification. Follow that write into its dispatch or callbacks. If related values change together, name who can observe them **during** the transition and what mixed state they must never see. Reading back after the operation is not enough. For example, the first price-change listener must see the matching currency, never the new amount with the old unit.
- **Public contracts:** follow a real caller, including independent signatures, adapters and overrides. Capture the smallest compatibility condition that could break. Where types depend on inputs, keep the specific inferred result through the implementation and its callers; runtime success alone isn't enough.
- **Interaction:** follow an action, a subsequent change and a reversal. Undo only the effect in question. Preserve later independent choices and work. Don't silently choose which state to restore if the user left that ambiguous. Controls must stay readable and operable in the tightest supported layout.
- **Gameplay:** when a move depends on timing or judgement, what can the player read before committing and what does the result tell them to change? For immediate retries, the next deliberate input should play, not just clear the previous result.

Only assert what the relevant source or the user establishes. A similar name, search hit or familiar standard is not proof. Verify concrete examples against the actual branch, helpers against the public exports and types, commands against their package. Otherwise leave the detail out and state the invariant. Preserve user-supplied names unless verified wrong.

{{mode}}

## What, not how
Keep explicit decisions. Otherwise leave design, architecture, algorithms, names and build order to the agent. Prefer a short contrast the agent can check over a solution sketch. Cite a confirmed relative path or symbol only where it disambiguates the outcome. No code tour, line numbers, excerpts or claims that the user did the research. Mention open choices only when a user decision would change the result.

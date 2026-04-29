# Binabase — Background
*The self-aware AI replacement that reasons.*

**Version 3.00** | `dev/docs/background.md`

← [README.md](../../README.md)

---

## bnbs Files

**bnbs files** (Binabase comprehension-base files) hold the structured knowledge that drives reasoning — replacing the role of trained weight matrices in an LLM. [Likely implemented as knowledge graphs.] They are created and refined collaboratively by LLMs and humans, encoding domain knowledge explicitly and inspectably — not as opaque numeric weights.

bnbs files start with verified accepted facts. Tentative new knowledge is introduced incrementally, passing through scrutiny and automated verification before being trusted.

---

## Comprehension Frames

A **comprehension frame** is a purposefully designed reasoning level with a defined scope. Frames are not fixed in number or homogeneous in kind — different inputs invoke different frames. Examples:

- **Fundamental**: letter recognition, phonetics, syllables, phonemes
- **Structural**: syntax, semantics, pragmatics
- **Domain**: poetic meter, rabbinic abbreviations, geometric axioms, logical rules
- **Response**: request understanding, answer formation

Frames are not sequential. Higher frames reach down to resolve ambiguity at lower frames; lower frames feed upward continuously. No frame operates in isolation.

---

## Reasoning Cycle

Binabase reasons through three modes — Peirce's inference framework applied recursively:

- **Abduction** — generating competing interpretations: given the input, what could this mean?
- **Deduction** — elimination: what must be false? Contradicted interpretations are archived with a record of why.
- **Induction** — final testing of coherence, comprehensiveness, relevance and validity.

The output of induction feeds back into abduction for the next iteration. The cycle is recursive and continuous.

---

## Competing Interpretations and Resolution Scores

At every frame, multiple interpretations compete simultaneously. Each carries a **resolution score** — confidence weighted by available evidence. Each interpretation is in one of three states:

- **Dormant** — currently losing, but alive and revivable if new evidence arrives
- **Resolved** — current winner at this frame
- **Archived** — permanently eliminated once a direction is concretely established, with a record of why

Nothing is archived prematurely. This is what allows late-arriving context to flip an interpretation — the structural basis of how jokes, dramatic reveals, and deep re-readings work.

**Elimination** — reasoning explicitly about what something is NOT — is a first-class operation. It sharpens resolution scores and makes reasoning traceable and explainable.

---

## Aspects and Perspectives

Within each comprehension frame, a subject of reasoning has **aspects** — entity layers grouping terms and concepts for a common area of interest. **Perspectives** are the named, tagged connection layers linking entities within and across aspects — representing grammar, semantic meaning, logical associations, emotional associations, and other relevant relations.

Aspects and perspectives are modular. An entity can belong to multiple aspects; a connection can belong to multiple perspectives.

---

## Memory

- **Immediate** — the active reasoning cycle for the current input. Quick partial responses can be delivered immediately while deeper reasoning continues.
- **Long-term** — accumulated understanding persisting across exchanges. Earlier conclusions become inputs to later reasoning. [Structure and mechanism to be determined.]

---

## Technology

> *Tentative — to be confirmed as architecture develops.*

&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **bnbs files**: [structured knowledge graphs?] — aspects, perspectives, comprehension units</sub>
&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **Comprehension frame engine**: frame invocation, bidirectional inter-frame signals</sub>
&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **Reasoning engine**: abduction-deduction-induction cycle across frames</sub>
&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **Resolution engine**: competing interpretations, resolution scores, dormant/resolved/archived transitions</sub>
&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **NL response generator**: resolved output → natural language</sub>
&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **Memory store**: [immediate and long-term — to be determined]</sub>
&nbsp;&nbsp;&nbsp;&nbsp;<sub>- **LLM-assisted bnbs authoring**: LLMs and humans collaborate to create and refine bnbs files</sub>

---

## Theoretical Foundations and Sources

*Key influences on the Binabase architecture. Major examples (THE CAT, Cinderella experiment, toddler reader simulation) are kept in session notes, not here.*

**Selfridge, Oliver** — Pandemonium model: competing demons with strength scores; the loudest wins. Ancestor of the resolution score mechanism.

**Minsky, Marvin — The Society of Mind (1986)** — competing agents, context resolving ambiguity. §20.3 p.209: no lower-level information alone resolves certain ambiguities — only higher-level context decides. Basis for bidirectional frame influence.

**Dennett, Daniel — Consciousness Explained** — competing drafts, no fixed resolution moment, winner emerges from dynamic competition. Basis for dormant/resolved/archived state model. (1942–2024)

**Peirce, Charles Sanders** — semiosis as ongoing recursive meaning-making; abduction, deduction and induction as the three modes of inference. Basis for the reasoning cycle and the long-term recursive discussion model.

**Kahneman, Daniel — Thinking Fast and Slow (2011)** — fast immediate responses vs. slow deep reasoning. Basis for the immediate/long-term two-phase architecture.

**Lakoff, George & Johnson, Mark — Conceptual Metaphor Theory (1981)** + **Piaget, Jean (1937)** — new knowledge acquired by comparing with existing structures, creating new paradigms from old. Basis for how bnbs files grow through assimilation and accommodation.

**Attention lineage** — Descartes, René (1644), Leibniz, Gottfried (1704), Wundt, Wilhelm (1874), William James (1890). Awareness as directed focus on processed information. Theoretical grounding for resolution scores as directed attention.

**Churchland, Paul** — eliminative materialism: bad conceptual frameworks must be eliminated and replaced. Informs the elimination mechanism.

**Churchland, Patricia — Neurophilosophy (1986)** — reasoning must be grounded in explicit inspectable structure, not emergent opacity.

**Hofstadter, Douglas** — analogy as the core of cognition; ambiguity resolution through context pressure from neighboring elements.
# ADR-0005 — Virtual try-on: provider abstraction and provider choice

- **Status:** Proposed — **conditionally approved for a time-boxed Phase 5 feasibility experiment only** (owner, 2026-12-02). Provider choice pending (DEC-08). DEC-10 and DEC-11 approved.
- **Date:** 2026-12-02
- **Traces to:** Brief §4, RISK-01, RISK-02, RISK-09

## Context (research 2026-12-02; re-verify before Phase 12)
There is **no genuinely free, production-quality, commercially licensed try-on API.**

| Option | Quality | Cost / free access | Licence / commercial use | Hosting / ops | Privacy |
|---|---|---|---|---|---|
| **Google Vertex AI Virtual Try-On** (`virtual-try-on-001`, GA Jan 2026) | High, purpose-built | ~USD 0.06 per image; no free tier; GCP new-account trial credit (~USD 300) can cover a demo | Commercial terms via GCP | Managed; needs a GCP project with billing enabled, service-account auth (no simple API key) | Google Cloud data terms |
| **FASHN API** | High | No free API credits; minimum purchase ~USD 7.50 (100 credits); ~USD 0.15 per 1K image | Commercial | Managed REST | Vendor terms |
| Kling / Kolors try-on via fal.ai, PiAPI | Good | ~USD 0.07 per image | Commercial via reseller | Managed | Third-party reseller; Kling announced retirement of its own endpoint (Sept 2026) |
| **IDM-VTON / CatVTON (open weights)** on Hugging Face Spaces (ZeroGPU) or self-hosted GPU | Good to high | Free to run on HF within ZeroGPU quotas (queueing, daily limits); self-hosted GPU is paid | **CC BY-NC-SA 4.0: non-commercial only** | Unreliable latency and quotas; Gradio API, not an SLA | Photos sent to a third-party Space unless self-hosted |
| Gemini image models (generic image editing) | Variable; not a dedicated VTO | Free-tier quota for image models reported as **0**; paid tier required | Commercial on paid tier | Managed | Google terms |

## Decision (proposed)
1. **Build a provider-agnostic module** (`TryOnProvider` with `submit` / `getResult`, an async job table, private R2 storage with ≤ 24 h retention, consent, quotas).
2. **No-fake rule:** if no provider is configured or a call fails, the UI shows an honest unavailable or failed state. It never shows a composited or stock image as a "result".
3. **Recommended demo provider:** the Vertex AI VTO adapter, funded by GCP trial credit, with a hard per-user and global daily cap and a billing budget alert set to stop at the trial.
4. **Optional fallback:** an `hf-space` adapter for IDM-VTON/CatVTON, labelled and used **only while VÉRON is a non-commercial portfolio**. It must be disabled for any client or commercial deployment because of the NC licence.
5. **Feasibility spike in Phase 5** (time-boxed): run both providers on 5 approved test pairs and record quality, latency, failure modes and cost before the Phase 12 spec is approved.

## Owner ruling (2026-12-02)
Points 1, 2 and 5 above are approved. Points 3 and 4 are **not** approved as a provider choice. They are candidates to evaluate in the spike. The binding constraints are:
- Keep the provider-agnostic architecture.
- Evaluate Vertex AI Virtual Try-On **and** eligible open-source alternatives.
- Verify commercial licensing for every candidate.
- Compare quality, latency, cost, quotas, privacy and deployment requirements.
- **Incur no real-money API cost without explicit owner approval.** Trial credits may only be used once the owner has approved; a billing budget or hard stop must be in place.
- **Never switch automatically to a paid provider** when trial credits expire. The feature falls back to the honest-unavailable state instead.
- **Never use a non-commercial model in a commercial deployment.**
- Keep the honest-unavailable-state requirement.
- The final provider decision is made only after the owner reviews the Phase 5 spike report.

## Consequences
- Any real-money spend (GCP beyond or including credit, FASHN, resellers) needs explicit owner approval (brief §7 and owner ruling above).
- Try-on is unavailable for children's products and for photographs of minors (DEC-10, approved). Strip EXIF. Require sign-in.
- Try-on images are deleted automatically within 24 hours, and users can delete them immediately at any time (DEC-11, approved).
- Garment images need clean "try-on garment" assets (flat-lay or ghost mannequin, plain background); see the asset catalogue.

<script lang="ts">
  import SEO from "$lib/components/seo/SEO.svelte";
  import Icon from "$lib/components/ui/Icon.svelte";

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxqh1zkmUbgAB_GGkj3M2xxMfCMnJ_qaFGXe_WveQe3_rpH_08bh2BaqEuorXfVNLOp/exec";

  // Application Modal & Form State
  let modalOpen = $state(false);
  let step = $state(0); // 0: intro, 1: q1, 2: q2, 3: q3, 4: contact, 5: success
  let q1 = $state("");
  let q2 = $state("");
  let q3 = $state("");
  let applicantName = $state("");
  let applicantEmail = $state("");
  let projectUrl = $state("");
  let formError = $state("");
  let isSubmitting = $state(false);
  let modalDialogEl: HTMLElement | undefined = $state(undefined);

  function openApplication() {
    modalOpen = true;
    step = 0;
    formError = "";
    requestAnimationFrame(() => modalDialogEl?.focus());
  }

  function closeModal() {
    modalOpen = false;
  }

  async function nextStep() {
    formError = "";
    if (step === 1 && q1.trim().length < 20) {
      formError =
        "Please share a few meaningful details about what you are doing (min 20 characters).";
      return;
    }
    if (step === 2 && q2.trim().length < 20) {
      formError = "Please explain why this matters to you (min 20 characters).";
      return;
    }
    if (step === 3 && q3.trim().length < 20) {
      formError =
        "Please describe what you bring to the circle (min 20 characters).";
      return;
    }
    if (step === 4) {
      if (
        !applicantName.trim() ||
        !applicantEmail.trim() ||
        !applicantEmail.includes("@")
      ) {
        formError = "Please provide your name and a valid email address.";
        return;
      }
      isSubmitting = true;
      try {
        const formData = new FormData();
        formData.append("name", applicantName.trim());
        formData.append("email", applicantEmail.trim());
        formData.append("subject", "InnerCircle Application");
        formData.append("organization", projectUrl.trim() || "Independent");
        formData.append(
          "message",
          `Q1: ${q1.trim()}\n\nQ2: ${q2.trim()}\n\nQ3: ${q3.trim()}`,
        );
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          body: formData,
          mode: "no-cors",
        });
        step = 5;
      } catch {
        formError = "Transmission failed. Please try again.";
      } finally {
        isSubmitting = false;
      }
      return;
    }
    step += 1;
  }

  function prevStep() {
    formError = "";
    if (step > 0 && step < 5) {
      step -= 1;
    }
  }

  const standards = [
    {
      num: "01",
      title: "You are expected to be doing something.",
      description:
        "Not waiting to start. Not thinking about starting. Doing — even if you're not yet sure what it becomes. If you pause, say so. The circle does not penalise pauses — it penalises pretending.",
    },
    {
      num: "02",
      title: "You are expected to show up.",
      description:
        "The Founders Mixer is quarterly. The check-in is weekly. Consistent absence without communication results in membership review. We do not hold space in a small circle for someone who is not present in it.",
    },
    {
      num: "03",
      title: "You are expected to contribute, not just consume.",
      description:
        "If the weekly check-in is the only time you engage, you are not a member of the circle — you are an observer of it. The distinction matters.",
    },
    {
      num: "04",
      title: "You are expected to be honest.",
      description:
        "About where your project is. About what is not working. The circle is not a performance. It is a working environment. The builders who benefit most from it are the ones who bring real problems, not polished updates.",
    },
  ];

  const meetingFormats = [
    {
      cadence: "QUARTERLY",
      title: "Founders Mixer",
      format: "IN PERSON · 4 HOURS",
      description:
        "An in-person gathering of InnerCircle members. Half structured, half open. The structured half is a challenge — a real problem presented by a real member, addressed by the group. The open half is what it sounds like. These are not networking events. They are working sessions with people you trust.",
    },
    {
      cadence: "WEEKLY",
      title: "Virtual Check-in",
      format: "VIRTUAL · 40 MIN",
      description:
        "Forty minutes. Every week. A structured check-in format: what you are building, where you are stuck, what you need from the circle. No presentations. No updates for the sake of updates. Real questions only.",
    },
    {
      cadence: "MEMBER-RUN",
      title: "Workshops",
      format: "VIRTUAL OR IN PERSON · VARIABLE",
      description:
        "Members teach what they know. If you have built something, run a workshop on one specific part of how you built it. Not a lecture — a working session. The only requirement is that it is specific, honest, and practitioner-level.",
    },
  ];
</script>

<SEO
  title="InnerCircle — The Vetted Circle · Progeta Technologies"
  description="Some communities let anyone in. We don't. InnerCircle is a vetted circle of people serious about what they do with their time."
/>

<div class="innercircle-page">
  <!-- ─── HERO SECTION ─────────────────────────────────── -->
  <section class="ic-hero" data-theme="light">
    <div class="content-container">
      <span class="meta-tag">INNERCIRCLE · INITIATIVE 03</span>

      <h1 class="hero-title">
        Some communities let anyone in.<br />
        <span class="emphasis">We don't.</span>
      </h1>

      <p class="hero-lead">
        InnerCircle is a vetted circle of people who are serious about what they
        are doing with their time. Not aspiring to start. Not planning to.
        Doing. If that is you, read what follows carefully. Then decide if you
        want to apply.
      </p>

      <div class="hero-actions">
        <button type="button" onclick={openApplication} class="btn-primary">
          <span>Apply for Access</span>
          <Icon name="arrow_forward" size={16} />
        </button>
        <span class="hero-subtext"
          >Review turnaround: 72 hours · Exactly two outcomes</span
        >
      </div>
    </div>
  </section>

  <!-- ─── WHAT IT IS ───────────────────────────────────── -->
  <section class="what-section">
    <div class="content-container what-grid">
      <div class="what-left">
        <span class="meta-tag">WHAT IT IS</span>
        <h2 class="section-title">Not a community. A circle.</h2>
      </div>
      <div class="what-right">
        <p class="lead-text">
          InnerCircle is not a Discord server. It is not a LinkedIn group. It is
          not a cohort. It is a circle — a small, maintained network of people
          who are building something real and are held to that standard
          continuously.
        </p>
        <p class="body-text">
          Membership is free. But it costs participation. You are expected to
          show up to the quarterly Founders Mixer, engage in the weekly virtual
          check-ins, and contribute to the member-run workshops. If you stop
          showing up, your membership is reviewed. We do not hold space for
          absent members.
        </p>
        <p class="body-text">
          The circle is deliberately small. We grow slowly and deliberately.
          Every new member changes the dynamic of the circle — so every
          admission is made carefully. If you are not accepted this round, you
          can reapply in six months.
        </p>
      </div>
    </div>
  </section>

  <!-- ─── THREE WAYS WE MEET ───────────────────────────── -->
  <section class="formats-section">
    <div class="content-container">
      <div class="section-header">
        <span class="meta-tag">WHAT MEMBERSHIP LOOKS LIKE</span>
        <h2 class="section-title">Three ways we meet.</h2>
        <p class="section-subtext">
          No mandatory socials. No corporate icebreakers. Just dense, high-trust
          operational cadences.
        </p>
      </div>

      <div class="formats-grid">
        {#each meetingFormats as fmt}
          <div class="format-card">
            <div class="format-top">
              <span class="format-cadence">{fmt.cadence}</span>
              <span class="format-badge">{fmt.format}</span>
            </div>
            <h3 class="format-title">{fmt.title}</h3>
            <p class="format-desc">{fmt.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── THE STANDARD ─────────────────────────────────── -->
  <section class="standards-section">
    <div class="content-container">
      <div class="section-header">
        <span class="meta-tag">THE STANDARD</span>
        <h2 class="section-title">What we hold each other to.</h2>
      </div>

      <div class="standards-grid">
        {#each standards as s}
          <div class="standard-card">
            <span class="standard-num">{s.num}</span>
            <h3 class="standard-title">{s.title}</h3>
            <p class="standard-desc">{s.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- ─── CALL TO ACTION BANNER ────────────────────────── -->
  <section class="cta-section">
    <div class="content-container">
      <div class="cta-card" data-theme="dark">
        <span class="meta-tag-light">FINAL INVITATION</span>
        <h2 class="cta-title">This requires something specific from you.</h2>
        <p class="cta-lead">
          If you are serious about what you are doing with your time and you
          want to be surrounded by people of equal drive and equal honesty —
          apply. You will know if this is for you. The application takes five
          minutes. The review takes 72 hours.
        </p>
        <button
          type="button"
          onclick={openApplication}
          class="btn-primary-inverted"
        >
          <span>Apply for Access</span>
          <Icon name="arrow_forward" size={16} />
        </button>
      </div>
    </div>
  </section>

  <!-- ─── APPLICATION MODAL ────────────────────────────── -->
  {#if modalOpen}
    <div
      class="modal-backdrop"
      onclick={closeModal}
      onkeydown={(e) => e.key === "Escape" && closeModal()}
      role="presentation"
    >
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <div
        bind:this={modalDialogEl}
        class="modal-dialog"
        onclick={(e) => e.stopPropagation()}
        onkeydown={(e) => e.key === "Escape" && closeModal()}
        role="dialog"
        aria-modal="true"
        aria-label="InnerCircle application"
        tabindex="-1"
      >
        <button
          type="button"
          class="modal-close"
          onclick={closeModal}
          aria-label="Close dialog"
        >
          <Icon name="close" size={20} />
        </button>

        {#if step === 0}
          <div class="modal-step">
            <span class="step-tag">INNERCIRCLE · APPLICATION</span>
            <h3 class="modal-heading">
              Before you apply, be sure you mean it.
            </h3>
            <p class="modal-body-p">
              This application is read by a person, not filtered by an
              algorithm. Three questions. No word limits. We are looking for
              people who are serious about their time — people who are doing
              something right now, not people who plan to.
            </p>
            <p class="modal-body-p">
              If you are accepted, you receive an invitation within 72 hours. If
              you are not accepted this round, you will be told why and when to
              reapply. There is no automatic rejection — just timing and fit.
            </p>
            <div class="modal-actions">
              <button type="button" onclick={nextStep} class="btn-modal-next">
                <span>I understand. Continue</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>
        {:else if step === 1}
          <div class="modal-step">
            <span class="step-tag">QUESTION 01 OF 03</span>
            <label for="ic-q1" class="modal-question">
              What are you doing with your time right now that actually matters
              to you?
            </label>
            <p class="question-helper">
              Not what you're supposed to be doing. What you're actually working
              on, pursuing, or figuring out.
            </p>
            <textarea
              id="ic-q1"
              bind:value={q1}
              rows={6}
              placeholder="Be direct and specific..."
              class="answer-textarea"></textarea>
            {#if formError}<p class="modal-error">{formError}</p>{/if}
            <div class="modal-step-footer">
              <button type="button" onclick={prevStep} class="btn-modal-back"
                >Back</button
              >
              <button type="button" onclick={nextStep} class="btn-modal-next">
                <span>Next Question</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>
        {:else if step === 2}
          <div class="modal-step">
            <span class="step-tag">QUESTION 02 OF 03</span>
            <label for="ic-q2" class="modal-question">
              Why does this matter to you?
            </label>
            <p class="question-helper">
              Not the impressive version for an interview. The real one.
            </p>
            <textarea
              id="ic-q2"
              bind:value={q2}
              rows={6}
              placeholder="Your core motivation..."
              class="answer-textarea"></textarea>
            {#if formError}<p class="modal-error">{formError}</p>{/if}
            <div class="modal-step-footer">
              <button type="button" onclick={prevStep} class="btn-modal-back"
                >Back</button
              >
              <button type="button" onclick={nextStep} class="btn-modal-next">
                <span>Next Question</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>
        {:else if step === 3}
          <div class="modal-step">
            <span class="step-tag">QUESTION 03 OF 03</span>
            <label for="ic-q3" class="modal-question">
              What do you bring to the people around you?
            </label>
            <p class="question-helper">
              InnerCircle is an exchange, not a resource. What do you give to a
              circle like this?
            </p>
            <textarea
              id="ic-q3"
              bind:value={q3}
              rows={6}
              placeholder="Your skills, perspective, willingness to challenge..."
              class="answer-textarea"></textarea>
            {#if formError}<p class="modal-error">{formError}</p>{/if}
            <div class="modal-step-footer">
              <button type="button" onclick={prevStep} class="btn-modal-back"
                >Back</button
              >
              <button type="button" onclick={nextStep} class="btn-modal-next">
                <span>Final Step: Contact</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>
        {:else if step === 4}
          <div class="modal-step">
            <span class="step-tag">FINAL DETAILS</span>
            <h3 class="modal-question">Where should we send your decision?</h3>
            <div class="contact-inputs">
              <div class="field-block">
                <label for="app-name" class="field-label">Full Name</label>
                <input
                  id="app-name"
                  type="text"
                  bind:value={applicantName}
                  class="field-input"
                  placeholder="Your name"
                  required
                />
              </div>
              <div class="field-block">
                <label for="app-email" class="field-label">Email Address</label>
                <input
                  id="app-email"
                  type="email"
                  bind:value={applicantEmail}
                  class="field-input"
                  placeholder="name@domain.com"
                  required
                />
              </div>
              <div class="field-block">
                <label for="app-link" class="field-label"
                  >GitHub, Website, or Portfolio (Optional)</label
                >
                <input
                  id="app-link"
                  type="url"
                  bind:value={projectUrl}
                  class="field-input"
                  placeholder="https://..."
                />
              </div>
            </div>
            {#if formError}<p class="modal-error">{formError}</p>{/if}
            <div class="modal-step-footer">
              <button type="button" onclick={prevStep} class="btn-modal-back"
                >Back</button
              >
              <button
                type="button"
                onclick={nextStep}
                class="btn-modal-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </div>
        {:else if step === 5}
          <div class="modal-step success-step">
            <Icon name="check_circle" size={40} fill={true} />
            <h3 class="modal-heading">Application Received.</h3>
            <p class="modal-body-p">
              We will read this. You will hear from us within 72 hours. Check
              your inbox at <strong>{applicantEmail}</strong>.
            </p>
            <button type="button" onclick={closeModal} class="btn-modal-next">
              <span>Return to InnerCircle</span>
            </button>
          </div>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .innercircle-page {
    background-color: var(--ground, #ffffff);
    color: var(--ink-1, #09090b);
    font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
    min-height: 100vh;
  }

  .content-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* ─── TAGS & LABELS ─── */
  .header-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0.85rem;
    background: #f1f5f9;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 9999px;
    margin-bottom: 2rem;
  }

  .tag-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #09090b;
  }

  .tag-label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #475569;
  }

  .meta-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #64748b;
    margin-bottom: 0.75rem;
  }

  .meta-tag-light {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #94a3b8;
    margin-bottom: 1rem;
  }

  /* ─── HERO ─── */
  .ic-hero {
    padding: clamp(4rem, 8vw, 7rem) 0 4rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1.1;
    color: #09090b;
    max-width: 900px;
    margin: 0 0 1.5rem;
  }

  .hero-title .emphasis {
    color: #475569;
    font-weight: 600;
  }

  .hero-lead {
    font-size: clamp(1.15rem, 2vw, 1.35rem);
    line-height: 1.6;
    color: #475569;
    max-width: 820px;
    margin: 0 0 2.5rem;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .btn-primary:hover {
    background: #27272a;
  }

  .hero-subtext {
    font-size: 0.85rem;
    color: #64748b;
  }

  /* ─── WHAT IT IS ─── */
  .what-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #fbfcfd;
  }

  .what-grid {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 4rem;
  }

  .section-title {
    font-size: clamp(2rem, 3.5vw, 2.75rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: #09090b;
    margin: 0;
  }

  .lead-text {
    font-size: 1.25rem;
    line-height: 1.6;
    font-weight: 500;
    color: #09090b;
    margin: 0 0 1.5rem;
  }

  .body-text {
    font-size: 1.05rem;
    line-height: 1.7;
    color: #475569;
    margin: 0 0 1.5rem;
  }

  /* ─── FORMATS ─── */
  .formats-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #ffffff;
  }

  .section-header {
    max-width: 720px;
    margin-bottom: 3.5rem;
  }

  .section-subtext {
    font-size: 1.1rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0.5rem 0 0;
  }

  .formats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }

  .format-card {
    background: #fbfcfd;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.25rem;
    display: flex;
    flex-direction: column;
  }

  .format-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .format-cadence {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #09090b;
  }

  .format-badge {
    font-size: 0.7rem;
    font-weight: 600;
    color: #64748b;
    background: #f1f5f9;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
  }

  .format-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 0.85rem;
    letter-spacing: -0.02em;
  }

  .format-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #475569;
    margin: 0;
  }

  /* ─── STANDARDS ─── */
  .standards-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    background: #fbfcfd;
  }

  .standards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 2rem;
  }

  .standard-card {
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 2.25rem;
  }

  .standard-num {
    display: block;
    font-size: 1.25rem;
    font-weight: 800;
    color: #09090b;
    margin-bottom: 1.25rem;
  }

  .standard-title {
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.4;
    color: #09090b;
    margin: 0 0 0.85rem;
  }

  .standard-desc {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #64748b;
    margin: 0;
  }

  /* ─── CTA SECTION ─── */
  .cta-section {
    padding: clamp(4rem, 7vw, 6rem) 0;
    background: #ffffff;
  }

  .cta-card {
    background: #09090b;
    color: #ffffff;
    border-radius: 12px;
    padding: clamp(2.5rem, 5vw, 4.5rem);
    text-align: center;
    max-width: 860px;
    margin: 0 auto;
  }

  .cta-title {
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.15;
    color: #ffffff;
    margin: 0 0 1.25rem;
  }

  .cta-lead {
    font-size: 1.15rem;
    line-height: 1.65;
    color: #cbd5e1;
    max-width: 700px;
    margin: 0 auto 2.5rem;
  }

  .btn-primary-inverted {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #ffffff;
    color: #09090b;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.85rem 1.75rem;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .btn-primary-inverted:hover {
    background: #e2e8f0;
  }

  /* ─── MODAL ─── */
  .modal-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(9, 9, 11, 0.6);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 1.5rem;
  }

  .modal-dialog {
    background: #ffffff;
    border-radius: 12px;
    width: 100%;
    max-width: 620px;
    padding: 2.5rem;
    position: relative;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }

  .modal-close {
    position: absolute;
    top: 1.25rem;
    right: 1.25rem;
    background: none;
    border: none;
    cursor: pointer;
    color: #64748b;
  }

  .modal-close:hover {
    color: #09090b;
  }

  .step-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #64748b;
    margin-bottom: 1rem;
  }

  .modal-heading {
    font-size: 1.5rem;
    font-weight: 700;
    color: #09090b;
    margin: 0 0 1rem;
    letter-spacing: -0.02em;
  }

  .modal-question {
    font-size: 1.35rem;
    font-weight: 700;
    color: #09090b;
    line-height: 1.3;
    margin: 0 0 0.5rem;
    letter-spacing: -0.02em;
  }

  .question-helper {
    font-size: 0.95rem;
    color: #64748b;
    margin: 0 0 1.25rem;
  }

  .modal-body-p {
    font-size: 1rem;
    line-height: 1.6;
    color: #475569;
    margin: 0 0 1rem;
  }

  .answer-textarea {
    width: 100%;
    padding: 1rem;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    font-family: inherit;
    font-size: 0.95rem;
    line-height: 1.5;
    outline: none;
    resize: vertical;
    box-sizing: border-box;
  }

  .answer-textarea:focus {
    border-color: #09090b;
  }

  .contact-inputs {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-top: 1.5rem;
  }

  .field-block {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .field-label {
    font-size: 0.8rem;
    font-weight: 600;
    color: #475569;
  }

  .field-input {
    height: 44px;
    padding: 0 0.85rem;
    border: 1px solid rgba(0, 0, 0, 0.15);
    border-radius: 6px;
    font-size: 0.95rem;
    outline: none;
  }

  .field-input:focus {
    border-color: #09090b;
  }

  .modal-step-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 1.75rem;
  }

  .btn-modal-back {
    background: none;
    border: none;
    font-size: 0.9rem;
    font-weight: 600;
    color: #64748b;
    cursor: pointer;
  }

  .btn-modal-back:hover {
    color: #09090b;
  }

  .btn-modal-next,
  .btn-modal-submit {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #09090b;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .btn-modal-next:hover,
  .btn-modal-submit:hover {
    background: #27272a;
  }

  .modal-error {
    color: #dc2626;
    font-size: 0.85rem;
    margin-top: 0.75rem;
  }

  .success-step {
    text-align: center;
    padding: 1rem 0;
  }

  .success-step :global(.modal-success-icon) {
    color: #16a34a;
    margin-bottom: 1rem;
  }

  /* ─── RESPONSIVE ─── */
  @media (max-width: 860px) {
    .what-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }

  @media (max-width: 600px) {
    .content-container {
      padding: 0 1.25rem;
    }

    .modal-dialog {
      padding: 1.75rem;
    }
  }
</style>

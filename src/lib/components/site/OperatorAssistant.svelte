<script lang="ts">
  import { onMount, onDestroy } from "svelte";
  import gsap from "gsap";
  import { Draggable } from "gsap/dist/Draggable";
  import { beforeNavigate, afterNavigate, goto } from "$app/navigation";
  import { browser } from "$app/environment";

  if (browser) {
    gsap.registerPlugin(Draggable);
  }

  let assistantWrapper: HTMLElement;
  let stickFigure: SVGSVGElement;
  let isHovered = $state(false);
  let showBubble = $state(false);
  let currentMessage = $state("Awaiting directive.");
  
  let state = $state("idle"); 
  let time = 0;
  let clickCount = 0;
  let isNavigating = false;

  const TIPS = [
    "OPERATIONAL DATA: InnerCircle is a vetted collective. Access is earned, not bought.",
    "STRATEGY: LaunchPad initiatives are bridgeheads into technical mastery.",
    "PHILOSOPHY: SelfOS is the internal management layer. Optimize your own system first.",
    "TRANSMISSION: The podcast hub in SelfOS contains high-frequency insights.",
    "SYSTEM NOTE: Every initiative serves a single mission: realization of potential.",
    "HINT: Use keyboard shortcuts [1-4] to override manual navigation.",
    "STATUS: Progeta is not a platform. It is an infrastructure for intention."
  ];

  // ── JOINT DATA MODEL ─────────────────────────────────────
  let rig = $state({
    bodyX: 0, bodyY: 0, bodyTilt: 0, headRot: 0, headY: 0,
    armLUpper: 20, armLLower: 20,
    armRUpper: -20, armRLower: 20,
    legLUpper: 0, legLLower: 0,
    legRUpper: 0, legRLower: 0,
    eyeScale: 1
  });

  // ── PHYSICS & GAIT LOGIC ─────────────────────────────────
  function resetRig(duration = 0.5) {
    gsap.to(rig, {
      bodyX: 0, bodyY: 0, bodyTilt: 0, headRot: 0, headY: 0, eyeScale: 1,
      armLUpper: 20, armLLower: 20,
      armRUpper: -20, armRLower: 20,
      legLUpper: 0, legLLower: 0,
      legRUpper: 0, legRLower: 0,
      duration,
      ease: "power2.out"
    });
  }

  function updateWalking(t: number, speed = 1, intensity = 30, isStrut = false) {
    const swing = Math.sin(t * speed);
    const counterSwing = Math.sin(t * speed + Math.PI);
    rig.legLUpper = swing * intensity;
    rig.legRUpper = counterSwing * intensity;
    rig.legLLower = Math.max(0, swing) * 1.5 * (isStrut ? 1.8 : 1);
    rig.legRLower = Math.max(0, counterSwing) * 1.5 * (isStrut ? 1.8 : 1);
    rig.armLUpper = counterSwing * (intensity * 0.8);
    rig.armRUpper = swing * (intensity * 0.8);
    rig.armLLower = Math.abs(swing) * 20;
    rig.armRLower = Math.abs(counterSwing) * 20;
    rig.bodyTilt = swing * (isStrut ? 8 : 3);
    rig.bodyY = Math.abs(swing) * (isStrut ? 12 : 5);
    rig.headRot = -rig.bodyTilt * 0.5;
  }

  // ── TRANSITION CURTAIN LOGIC (VERTICAL DROP) ───────────────
  let curtainProgress = $state(0);
  const curtainTarget = { val: 0 };
  
  async function performCurtainTransition(isOpening = false) {
    state = "pulling";
    resetRig(0.2);
    const tl = gsap.timeline();
    const travelDistance = window.innerHeight + 100;

    if (!isOpening) {
      // 1. Jump to top (reach position)
      gsap.set(assistantWrapper, { y: -window.innerHeight + 150, x: 0 });
      // Set rig to "hanging" pose
      gsap.to(rig, { armLUpper: -160, armLLower: 0, armRUpper: -160, armRLower: 0, legLUpper: 20, legRUpper: -20, duration: 0.3 });

      await new Promise(r => setTimeout(r, 400));
      
      return new Promise<void>(resolve => {
        tl.to(assistantWrapper, { y: 0, duration: 1.2, ease: "bounce.out" })
          .to(curtainTarget, { 
            val: 1, 
            duration: 1.2, 
            ease: "expo.inOut", 
            onUpdate: () => curtainProgress = curtainTarget.val 
          }, 0)
          .add(() => resolve());
      });
    } else {
      curtainTarget.val = 1; curtainProgress = 1;
      gsap.set(assistantWrapper, { y: 0 });
      // Rig to "pushing up" pose
      gsap.to(rig, { armLUpper: -160, armLLower: 0, armRUpper: -160, armRLower: 0, duration: 0.2 });

      tl.to(assistantWrapper, { y: -travelDistance, duration: 1, ease: "power2.in" })
        .to(curtainTarget, { 
          val: 0, 
          duration: 1, 
          ease: "power2.in", 
          onUpdate: () => curtainProgress = curtainTarget.val 
        }, 0)
        .add(() => {
          gsap.set(assistantWrapper, { y: 0 }); // Snap back to bottom
          idle();
        });
    }
  }

  // ── ABILITIES ──────────────────────────────────────────
  
  function panic() {
    state = "walking";
    currentMessage = "[ERROR: TOO_MANY_INPUTS]";
    showBubble = true;
    const runFast = () => {
      gsap.to(assistantWrapper, { x: Math.random() * 400 - 200, duration: 0.5, ease: "power2.inOut",
        onComplete: () => { if (clickCount > 0) runFast(); else { showBubble = false; idle(); } }
      });
    };
    runFast();
    setTimeout(() => { clickCount = 0; }, 2000);
  }

  function wave() {
    state = "stunt"; resetRig();
    const tl = gsap.timeline({ onComplete: idle });
    tl.to(rig, { armRUpper: -150, armRLower: 40, headRot: -10, duration: 0.4, ease: "back.out" })
      .to(rig, { armRLower: 80, duration: 0.2, repeat: 3, yoyo: true })
      .to(rig, { headRot: 10, duration: 0.2, repeat: 3, yoyo: true }, 0.4);
    currentMessage = "Acknowledged."; showBubble = true;
    setTimeout(() => { showBubble = false; }, 3000);
  }

  function hacking() {
    state = "hacking"; resetRig();
    const tl = gsap.timeline({ repeat: 8, onComplete: idle });
    tl.to(rig, { armLUpper: -40, armLLower: 100, armRUpper: -40, armRLower: 100, headRot: 10, duration: 0.2 })
      .to(".arm-l-lower", { rotation: "+=15", duration: 0.05, repeat: 3, yoyo: true })
      .to(".arm-r-lower", { rotation: "-=15", duration: 0.05, repeat: 3, yoyo: true }, 0);
    currentMessage = "[DECRYPTING...]"; showBubble = true;
    setTimeout(() => { showBubble = false; }, 3000);
  }

  function scaling() {
    state = "scaling"; resetRig();
    gsap.to(assistantWrapper, { y: -window.innerHeight + 300, duration: 2.5, ease: "power2.inOut", onComplete: () => {
      setTimeout(() => { gsap.to(assistantWrapper, { y: 0, duration: 1.5, ease: "bounce.out", onComplete: idle }); }, 2000);
    }});
  }

  function idle() {
    state = "idle"; resetRig();
    gsap.to(rig, { bodyY: -3, duration: 2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    const blink = () => { if (state !== "idle") return; rig.eyeScale = 0.1; setTimeout(() => { rig.eyeScale = 1; }, 150); setTimeout(blink, 2000 + Math.random() * 4000); };
    blink();
  }

  function handleInteraction() {
    clickCount++; if (clickCount > 3) { panic(); return; }
    if (state !== "idle") return;
    const rand = Math.random();
    if (rand < 0.2) wave(); else if (rand < 0.4) hacking(); else showMessage();
  }

  function showMessage() {
    currentMessage = TIPS[Math.floor(Math.random() * TIPS.length)];
    showBubble = true;
    gsap.fromTo(".speech-bubble", { opacity: 0, scale: 0.8, y: 10 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out" });
    setTimeout(() => { showBubble = false; }, 6000);
  }

  let behaviorInterval: any;
  let animFrame: number;

  onMount(() => {
    idle(); loop();
    Draggable.create(assistantWrapper, { type: "x,y", onPress: () => { state = "dragged"; resetRig(0.2); }, onRelease: () => { idle(); } });
    behaviorInterval = setInterval(() => {
      if (isHovered || state !== "idle" || showBubble || isNavigating) return;
      const r = Math.random(); if (r < 0.2) stroll(); else if (r < 0.3) hacking(); else if (r < 0.4) scaling();
    }, 15000);
  });
  
  onDestroy(() => { if (behaviorInterval) clearInterval(behaviorInterval); if (animFrame) cancelAnimationFrame(animFrame); });

  function loop() {
    if (state === "walking" || state === "pulling" || state === "scaling") {
      time += 0.15;
      if (state === "walking") updateWalking(time, 0.8, 25);
      if (state === "scaling") updateWalking(time, 0.5, 15);
    }
    animFrame = requestAnimationFrame(loop);
  }

  if (browser) {
    beforeNavigate(async ({ cancel, to }) => {
      if (isNavigating) return; 
      if (!to) return;
      cancel();
      isNavigating = true;
      await performCurtainTransition(false);
      goto(to.url.pathname + to.url.search + to.url.hash);
    });

    afterNavigate(() => {
      isNavigating = false;
      performCurtainTransition(true);
    });
  }
</script>

<!-- THE VERTICAL CURTAIN -->
<div 
  class="transition-curtain-v" 
  style="transform: translateY({(curtainProgress - 1) * 100}%); opacity: {curtainProgress > 0 ? 1 : 0};"
></div>

<div class="assistant-wrapper" bind:this={assistantWrapper}>
  {#if showBubble}<div class="speech-bubble mono"><div class="bubble-header">[OPERATOR_COMM]</div><div class="bubble-content">> {currentMessage}</div></div>{/if}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="stick-figure-container" onclick={handleInteraction} onmouseenter={() => isHovered = true} onmouseleave={() => isHovered = false}>
    <svg bind:this={stickFigure} viewBox="0 0 100 200" width="80" height="160" style="overflow: visible;">
      <g class="body-group" style="transform: translate({rig.bodyX}px, {rig.bodyY}px) rotate({rig.bodyTilt}deg); transform-origin: 50px 120px;">
        <g class="head" style="transform: translateY({rig.headY}px) rotate({rig.headRot}deg); transform-origin: 50px 45px;">
          <circle cx="50" cy="30" r="15" fill="none" stroke="#FFFFFF" stroke-width="3" />
          <circle class="eye eye-l" cx="43" cy="27" r="2" fill="#FFFFFF" style="transform: scaleY({rig.eyeScale}); transform-origin: 43px 27px;" />
          <circle class="eye eye-r" cx="57" cy="27" r="2" fill="#FFFFFF" style="transform: scaleY({rig.eyeScale}); transform-origin: 57px 27px;" />
        </g>
        <g class="torso"><line class="spine" x1="50" y1="45" x2="50" y2="120" stroke="#FFFFFF" stroke-width="3" /></g>
        <g class="arm upper left" style="transform: rotate({rig.armLUpper}deg); transform-origin: 50px 60px;"><line x1="50" y1="60" x2="35" y2="90" stroke="#FFFFFF" stroke-width="3" /><g class="arm lower" style="transform: rotate({rig.armLLower}deg); transform-origin: 35px 90px;"><line x1="35" y1="90" x2="20" y2="120" stroke="#FFFFFF" stroke-width="3" /></g></g>
        <g class="arm upper right" style="transform: rotate({rig.armRUpper}deg); transform-origin: 50px 60px;"><line x1="50" y1="60" x2="65" y2="90" stroke="#FFFFFF" stroke-width="3" /><g class="arm lower" style="transform: rotate({rig.armRLower}deg); transform-origin: 65px 90px;"><line x1="65" y1="90" x2="80" y2="120" stroke="#FFFFFF" stroke-width="3" /></g></g>
        <g class="leg upper left" style="transform: rotate({rig.legLUpper}deg); transform-origin: 50px 120px;"><line x1="50" y1="120" x2="40" y2="160" stroke="#FFFFFF" stroke-width="3" /><g class="leg lower" style="transform: rotate({rig.legLLower}deg); transform-origin: 40px 160px;"><line x1="40" y1="160" x2="30" y2="195" stroke="#FFFFFF" stroke-width="3" /></g></g>
        <g class="leg upper right" style="transform: rotate({rig.legRUpper}deg); transform-origin: 50px 120px;"><line x1="50" y1="120" x2="60" y2="160" stroke="#FFFFFF" stroke-width="3" /><g class="leg lower" style="transform: rotate({rig.legRLower}deg); transform-origin: 60px 160px;"><line x1="60" y1="160" x2="70" y2="195" stroke="#FFFFFF" stroke-width="3" /></g></g>
      </g>
    </svg>
  </div>
</div>

<style>
  .assistant-wrapper { 
    position: fixed; 
    bottom: var(--sp-12); 
    right: var(--sp-8); 
    z-index: 100000;
    display: flex; 
    flex-direction: column; 
    align-items: flex-end; 
    pointer-events: auto; 
    cursor: grab; 
    will-change: transform; 
  }
  .assistant-wrapper:active { cursor: grabbing; }

  .transition-curtain-v { 
    position: fixed; 
    top: 0; 
    left: 0; 
    width: 100vw; 
    height: 100vh; 
    background: #000; 
    z-index: 99999;
    pointer-events: none; 
    will-change: transform; 
    border-bottom: 1px solid rgba(255, 255, 255, 0.2); 
  }

  .stick-figure-container { filter: drop-shadow(0 0 15px rgba(255, 255, 255, 0.3)); cursor: pointer; }
  .speech-bubble { background: #000; border: 1px solid #FFF; padding: var(--sp-4); margin-bottom: var(--sp-4); width: 260px; position: relative; box-shadow: 0 10px 40px rgba(0,0,0,0.8); pointer-events: none; }
  .speech-bubble::after { content: ''; position: absolute; bottom: -10px; right: 20px; width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 10px solid #FFF; }
  .bubble-header { font-size: 10px; color: #666; margin-bottom: 8px; letter-spacing: 0.1em; }
  .bubble-content { font-size: 13px; line-height: 1.5; color: #FFF; font-family: var(--font-mono); }
</style>

// Register GSAP plugins (GSAP is loaded globally via WordPress)
window.gsap.registerPlugin(ScrollTrigger, SplitText);

window.splitTextRevealOnScroll = function (element, options = {}) {
  if (!element) return;

  const defaults = {
    initDelay: 0.08,         // slight hold before first line
    stagger: 0.1,           // time between line fades (smooth transition)
    duration: 1.3,          // slow and elegant
    ease: "power2.out",      // soft fade curve
    start: "top 92%",        // triggers a bit earlier for smoother flow
    toggleActions: "play none none none",
  };

  const config = { ...defaults, ...options };

  const split = new SplitText(element, {
    type: "lines",
    linesClass: "split-line"
  });

  // start fully hidden
  gsap.set(split.lines, { opacity: 0 });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: config.start,
      toggleActions: config.toggleActions
    }
  });

  // initial pause before first line
  tl.to({}, { duration: config.initDelay });

  // smooth fade between each line
  tl.to(split.lines, {
    opacity: 1,
    duration: config.duration,
    ease: config.ease,
    stagger: config.stagger
  });
};

window.fadeIn = function(element, options = {}) {
  if (!element) return;

  // Default configuration
  const defaults = {
    duration: 0.4,
    scale: 1.05,
    start: "top 100%",
    toggleActions: "play none none none",
  };

  const config = { ...defaults, ...options };

  gsap.set(element, {
    opacity: 0,
    y: config.y,
    scale: config.scale
  });

  // Create a timeline
  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: config.start,
      toggleActions: config.toggleActions,
    },
  });

  // Add animations to the timeline
  tl.to(element, {
    duration: config.duration,
    opacity: 1,
    scale: 1,
    clearProps: "transform"
  });
}

window.simpleFadeIn = function(element, options = {}) {
  if (!element) return;

  // Default configuration
  const defaults = {
    duration: 0.4,
    start: "top 100%",
    toggleActions: "play none none none",
  };

  const config = { ...defaults, ...options };

  gsap.set(element, {
    opacity: 0,
  });

  // Create a timeline
  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: config.start,
      toggleActions: config.toggleActions,
    },
  });

  // Add animations to the timeline
  tl.to(element, {
    duration: config.duration,
    opacity: 1,
  });
}

window.overlapImageParallax = function(element, options = {}) {
  if (!element) return;

  const defaults = {
    duration: 0.6,
    start: "top 110%",
    end: "bottom 10%",
    scrub: true, // ⭐ for smooth scroll-based movement
  };

  const config = { ...defaults, ...options };

  gsap.fromTo(
    element,
    { y: 55 },
    {
      y: -55,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: config.start,
        end: config.end,
        scrub: config.scrub, // ⭐ scrub instead of toggleActions
      },
    }
  );
};

  

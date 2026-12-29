const initLenis = () => {
  const lenis = new Lenis({
    wheelMultiplier: 0.8,
    prevent: (node) => node.closest("nav.mobile"),
  });

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  window.addEventListener("lockLenisScroll", () => {
    lenis.stop();
    document.body.style.overflow = "hidden";
  });

  window.addEventListener("unlockLenisScroll", () => {
    lenis.start();
    document.body.style.overflow = "";
  });
};

function initGravityFormsSlideUpLabels() {
  const forms = document.querySelectorAll(
    "footer.wp-block-template-part .gform_wrapper form"
  );
  if (!forms) return;

  for (const form of forms) {
    const textFields = form.querySelectorAll(".gfield");
    if (!textFields) return;

    for (const textField of textFields) {
      const label = textField.querySelector(".gfield_label");
      const input = textField.querySelector("input");
      if (!label || !input) return;

      input.addEventListener("focus", () => {
        label.classList.add("active");
      });

      input.addEventListener("blur", () => {
        if (!input.value) {
          label.classList.remove("active");        
        }        
      });
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLenis();
  initGravityFormsSlideUpLabels();
});

document.addEventListener('gform/post_render', (event) => {
  initGravityFormsSlideUpLabels();
});


const initAnimationsWhenReady = () => {
  const splitTextElements = document.querySelectorAll(".wp-block-blueprint-heading h1, .wp-block-blueprint-heading h2");
  splitTextElements.forEach((el) => {
    splitTextRevealOnScroll(el);
  });
  
  
  const fadeInElements = document.querySelectorAll(".wp-block-blueprint-section > .container");
  fadeInElements.forEach((item) => {
    fadeIn(item);
  });

/*   const fadeInOverlappedImagesPrimaryImageElements = document.querySelectorAll(".wp-block-blueprint-overlapped-images .primary-image, .wp-block-blueprint-overlapped-images .overlap-image");
  fadeInOverlappedImagesPrimaryImageElements.forEach((item) => {
    fadeIn(item);
  }); */

  
  const overlappedImages = document.querySelectorAll(".wp-block-blueprint-overlapped-images");
  overlappedImages.forEach((item) => {
    const img = item.querySelector(".overlap-image");
    if (img) {
      overlapImageParallax(img);
    }
  });
};

document.fonts.ready.then(() => {
  initAnimationsWhenReady();
});




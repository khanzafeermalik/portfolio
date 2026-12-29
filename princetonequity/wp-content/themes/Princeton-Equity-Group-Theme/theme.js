/**
 * This file functions as an entry point for globally scopped javascript.
 * Page load, transitions, scroll animations, etc. should be included here.
 * This is a vanilla JS file. To include a new vendor asset, enqueue the
 * script in blueprint_enqueue_assets in the theme functions file. Don't
 * forget to add the vendor script handle to the dependencies array in the
 * blueprint_enqueue_assets method.
 * ************************************************************************/

function initBackgroundVideos(onFirstVideoReady) {
  const containers = document.querySelectorAll(".BackgroundVideo");
  if (!containers) return;

  containers.forEach(function (container, index) {
    const player = container.querySelector(".video-player");
    const playbackControls = container.querySelector(
      ".video-playback-controls"
    );

    if (!player || !playbackControls) return;

    const playButton = playbackControls.querySelector(".play-button");
    const videoId = player.dataset.videoId;
    const startTime = player.dataset.videoStartTime ? parseInt(player.dataset.videoStartTime, 10) : null;

    const vimeo = new Vimeo.Player(player, {
      background: true,
      dnt: true,
      id: videoId,
      width: 1920,
      height: 1080,
    });

    vimeo.setVolume(0);

    vimeo.ready().then(function () {
      const iframeElem = document.querySelectorAll('.wp-block-blueprint-section iframe');
      iframeElem.forEach(function(item){
        item.setAttribute('tabindex','-1');
      });
      
      if (startTime) {
        vimeo.setCurrentTime(startTime).then(function() {
          vimeo.play();
        });
      } else {
        vimeo.play();
      }
    });

    vimeo.on("play", function () {
      if (playbackControls) {
        if (!playbackControls.classList.contains("video-is-playing-true")) {
          playbackControls.classList.add("video-is-playing-true");
        }
        // Remove paused state when playing
        playbackControls.classList.remove("video-is-playing-false");
      }

      container.classList.add("video-ready");

      if (index === 0 && typeof onFirstVideoReady === "function") {
        onFirstVideoReady();
      }
    });

    vimeo.on("pause", function () {
      if (playbackControls) {
        if (playbackControls.classList.contains("video-is-playing-true")) {
          playbackControls.classList.remove("video-is-playing-true");
        }
        // Keep controls visible by adding paused state
        playbackControls.classList.add("video-is-playing-false");
      }
    });

    // vimeo.on("timeupdate", function (event) {
      // Update playback indicator on front-end
    // })

    if (playbackControls) {
      const pauseButton = playbackControls.querySelector(".pause-button");
      if (pauseButton) {
        pauseButton.addEventListener("click", function () {
          vimeo.pause();

          // Manually update UI state since Vimeo pause event might not fire
          if (playbackControls.classList.contains("video-is-playing-true")) {
            playbackControls.classList.remove("video-is-playing-true");
          }
          playbackControls.classList.add("video-is-playing-false");
        });
      }

      const playButton = playbackControls.querySelector(".play-button");
      if (playButton) {
        playButton.addEventListener("click", function () {
          vimeo.play();

          // Manually update UI state for consistency
          if (!playbackControls.classList.contains("video-is-playing-true")) {
            playbackControls.classList.add("video-is-playing-true");
          }
          playbackControls.classList.remove("video-is-playing-false");
        });
      }
    }
  });
}

function setImageLoadingStrategy() {
  const images = document.querySelectorAll('img[data-loading-strategy="auto"]');
  if (!images || images.length === 0) return;

  images.forEach(function (img) {
    const rect = img.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    // Check if the top of the image is within the viewport
    if (rect.top < viewportHeight) {
      // Above the fold - set fetchPriority
      img.setAttribute("fetchpriority", "high");
    } else {
      // Below the fold - set loading lazy
      img.setAttribute("loading", "lazy");
    }
    // Remove the data attribute after setting the loading strategy
    img.removeAttribute("data-loading-strategy");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  setImageLoadingStrategy();
  if (document.querySelector(".BackgroundVideo")) {
    initBackgroundVideos();
  }
});

//////////// convert svg image to svg path /////////////////

const convertImages = (query, callback) => {
	const images = document.querySelectorAll(query);
	images.forEach(image => {
		if (!image.src.endsWith('.svg')) {
			return;
		}
		fetch(image.src)
			.then(res => {
				if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
				return res.text();
			})
			.then(data => {
				const parser = new DOMParser();
				const doc = parser.parseFromString(data, 'image/svg+xml');
				const svg = doc.querySelector('svg');
				if (!svg) throw new Error("No <svg> element found in fetched content");
				if (image.id) svg.id = image.id;
				image.classList.forEach(cls => svg.classList.add(cls));
				if (!svg.hasAttribute('viewBox')) {
					const width = svg.getAttribute('width') || 100;
					const height = svg.getAttribute('height') || 100;
					svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
				}
				image.parentNode.replaceChild(svg, image);
			})
			.then(() => callback && callback())
			.catch(error => console.error('Error converting image to SVG:', error));
	});
};

// Example usage
convertImages('img');

///////////////////////header sticky/////////////////////

window.addEventListener("DOMContentLoaded", (event) => {  	
  var prevScrollpos = window.pageYOffset;
  var bodyElement = document.body;
  var headerDiv = document.querySelector("header.wp-block-template-part");    
  var headerBottom = headerDiv.offsetTop + headerDiv.offsetHeight;
  window.onscroll = function() {
    var currentScrollPos = window.pageYOffset;
    var viewportHeight = window.innerHeight; // Get viewport height
    
    if(currentScrollPos >= headerBottom){			
      document.documentElement.classList.add('sticky');			
      bodyElement.classList.add("nav-up");
    }else{
      document.documentElement.classList.remove('fixed');			
      bodyElement.classList.remove("nav-up");
    }

    if (currentScrollPos >= viewportHeight) { // Check if scrolled past 100vh
      document.documentElement.classList.add('fixed');
      if (prevScrollpos <= currentScrollPos) {
        bodyElement.classList.remove("nav-down");
        bodyElement.classList.add("nav-up");
      } else {
        bodyElement.classList.remove("nav-up");
        bodyElement.classList.add("nav-down");
      }
    }
    else{
      bodyElement.classList.remove("nav-down");
    }
    prevScrollpos = currentScrollPos;
  }	
});

///////////////////// accessibility /////////////////////
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('svg').forEach(svg => {
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.removeAttribute('role');
  });
});
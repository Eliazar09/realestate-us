// =============================================
// PEXELS API INTEGRATION
// Fetches real estate photos and videos from Pexels
// =============================================

(function () {
  const PEXELS_API_KEY = 'HX6lpZGO3pQmUX3XKKiI7DYLHvnu0JUSjWlIgIHe6bMiZunPISPD1l4Q';

  const PHOTO_ENDPOINTS = [
    'https://api.pexels.com/v1/search?query=luxury+house&per_page=15&orientation=landscape',
    'https://api.pexels.com/v1/search?query=modern+apartment&per_page=15&orientation=landscape',
  ];

  const VIDEO_ENDPOINT =
    'https://api.pexels.com/videos/search?query=luxury+house+interior&per_page=3';

  // Collect all fetched photos across both queries
  let allPhotos = [];
  let photoIndex = 0;

  /**
   * Fetch photos from a single Pexels endpoint.
   * @param {string} url
   * @returns {Promise<Object[]>} array of Pexels photo objects
   */
  async function fetchPhotos(url) {
    const res = await fetch(url, {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });
    if (!res.ok) throw new Error('Pexels photo fetch failed: ' + res.status);
    const data = await res.json();
    return data.photos || [];
  }

  /**
   * Fetch videos from Pexels video API.
   * @returns {Promise<Object[]>} array of Pexels video objects
   */
  async function fetchVideos() {
    const res = await fetch(VIDEO_ENDPOINT, {
      headers: {
        Authorization: PEXELS_API_KEY,
      },
    });
    if (!res.ok) throw new Error('Pexels video fetch failed: ' + res.status);
    const data = await res.json();
    return data.videos || [];
  }

  /**
   * Replace a single .img-placeholder element with a real <img>.
   * @param {HTMLElement} placeholder
   * @param {Object} photo - Pexels photo object
   */
  function replacePlaceholder(placeholder, photo) {
    const src = photo.src.medium || photo.src.large || photo.src.original;
    const alt = photo.alt || 'Real estate photo';

    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;';

    // Preserve parent element's dimensions/styling by copying computed size hints
    const parent = placeholder.parentElement;
    if (parent) {
      // Transfer role and aria-label from placeholder to img if present
      const role = placeholder.getAttribute('role');
      const ariaLabel = placeholder.getAttribute('aria-label');
      if (role) img.setAttribute('role', role);
      if (ariaLabel) img.setAttribute('alt', ariaLabel);
    }

    placeholder.replaceWith(img);
  }

  /**
   * Add a secondary video source to an existing <video> element if one exists,
   * using a Pexels video file.
   * @param {Object[]} videos
   */
  function addSecondaryVideo(videos) {
    if (!videos.length) return;
    const videoEl = document.querySelector('.hero-video, video');
    if (!videoEl) return;

    const video = videos[0];
    // Prefer HD file, fall back to SD
    const files = video.video_files || [];
    const hdFile = files.find(f => f.quality === 'hd') || files.find(f => f.quality === 'sd') || files[0];
    if (!hdFile) return;

    // Only add if no existing source is currently loaded (i.e. src is missing or fails)
    // We add it as a fallback <source> so the browser can decide
    const existingSource = videoEl.querySelector('source');
    const secondarySource = document.createElement('source');
    secondarySource.src = hdFile.link;
    secondarySource.type = hdFile.file_type || 'video/mp4';

    if (existingSource) {
      // Insert after the first source as a secondary option
      existingSource.insertAdjacentElement('afterend', secondarySource);
    } else {
      videoEl.appendChild(secondarySource);
    }
  }

  /**
   * Main initialisation — runs on DOMContentLoaded.
   */
  async function init() {
    const placeholders = Array.from(document.querySelectorAll('.img-placeholder'));
    if (!placeholders.length) return; // Nothing to do on this page

    try {
      // Fetch photos from both queries in parallel
      const [luxuryPhotos, apartmentPhotos] = await Promise.all(
        PHOTO_ENDPOINTS.map(fetchPhotos)
      );

      // Merge, de-duplicate by id, then shuffle for variety
      const seen = new Set();
      for (const p of [...luxuryPhotos, ...apartmentPhotos]) {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          allPhotos.push(p);
        }
      }

      // Shuffle
      for (let i = allPhotos.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allPhotos[i], allPhotos[j]] = [allPhotos[j], allPhotos[i]];
      }

      // Replace placeholders with real images
      placeholders.forEach(placeholder => {
        if (photoIndex >= allPhotos.length) photoIndex = 0; // wrap around
        replacePlaceholder(placeholder, allPhotos[photoIndex++]);
      });
    } catch (err) {
      // Graceful degradation: keep SVG placeholders as-is
      console.warn('[pexels.js] Photo fetch failed — keeping placeholder SVGs.', err);
    }

    // Fetch and attach secondary video (non-blocking)
    try {
      const videos = await fetchVideos();
      addSecondaryVideo(videos);
    } catch (err) {
      console.warn('[pexels.js] Video fetch failed — skipping secondary video.', err);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();

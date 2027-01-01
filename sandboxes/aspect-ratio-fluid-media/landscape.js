// Inlined as a data URI so the preview needs no network request; drawn at 4:3 with a round sun so cropping and stretching are easy to spot. preserveAspectRatio="none" lets object-fit: fill stretch it, as it would a photo.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" preserveAspectRatio="none">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3b5bdb" />
      <stop offset="1" stop-color="#a5d8ff" />
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#sky)" />
  <circle cx="400" cy="230" r="90" fill="#ffe066" />
  <path d="M0 430 Q150 330 320 400 T800 350 V600 H0Z" fill="#2f9e44" />
  <path d="M0 510 Q200 440 420 480 T800 460 V600 H0Z" fill="#37b24d" />
</svg>`;

export const landscape = `data:image/svg+xml,${encodeURIComponent(svg)}`;

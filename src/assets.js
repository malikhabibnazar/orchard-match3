/**
 * Orchard Match-3 - Base64 Encoded Fruit Assets & Vector Graphics
 * 
 * Design Tokens:
 * --ink-plum:  #1E1233
 * --velvet:    #3C1F5E
 * --nectar:    #FFC93C (Gold)
 * --tangerine: #FF6B35 (Orange)
 * --guava:     #FF4D6D (Pink/Red badge)
 * --lime:      #8AC926 (Green CTA)
 * --cream:     #FFF8ED (Light text)
 */

function svgToBase64(svgString) {
    const utf8Bytes = new TextEncoder().encode(svgString);
    let binary = '';
    for (let i = 0; i < utf8Bytes.byteLength; i++) {
        binary += String.fromCharCode(utf8Bytes[i]);
    }
    return 'data:image/svg+xml;base64,' + btoa(binary);
}

// 1. Red Apple (#ff7a8a -> #e63950)
const appleSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="appleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ff7a8a"/>
      <stop offset="100%" stop-color="#e63950"/>
    </linearGradient>
  </defs>
  <!-- Rounded Glossy Base Container -->
  <rect x="4" y="4" width="92" height="92" rx="18" fill="url(#appleGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
  <!-- Inset Gloss Overlay -->
  <ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/>
  
  <!-- Apple Graphic -->
  <g transform="translate(50, 54)">
    <!-- Stem -->
    <path d="M 0 -18 Q 6 -28 10 -32" stroke="#4A2810" stroke-width="4" stroke-linecap="round" fill="none"/>
    <!-- Leaf -->
    <path d="M 2 -22 Q 16 -32 20 -20 Q 10 -14 2 -22 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/>
    <!-- Apple Body -->
    <path d="M 0 -16 C -18 -16, -30 -4, -30 12 C -30 28, -14 34, 0 28 C 14 34, 30 28, 30 12 C 30 -4, 18 -16, 0 -16 Z" fill="#FF1A40" stroke="#1A0008" stroke-width="3"/>
    <!-- Highlight Reflection -->
    <path d="M -18 -4 C -24 4, -22 16, -18 20" stroke="#FFA3B0" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
  </g>
</svg>`;

// 2. Orange (#ffb648 -> #fb8500)
const orangeSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffb648"/>
      <stop offset="100%" stop-color="#fb8500"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="92" height="92" rx="18" fill="url(#orangeGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
  <ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/>
  
  <!-- Orange Graphic -->
  <g transform="translate(50, 54)">
    <!-- Leaf -->
    <path d="M 0 -22 Q 14 -30 18 -18 Q 8 -12 0 -22 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/>
    <!-- Orange Body -->
    <circle cx="0" cy="4" r="27" fill="#FF9100" stroke="#1A0008" stroke-width="3"/>
    <!-- Pores / Dots -->
    <circle cx="-10" cy="-6" r="1.5" fill="#E65100" opacity="0.6"/>
    <circle cx="12" cy="8" r="1.5" fill="#E65100" opacity="0.6"/>
    <circle cx="-6" cy="16" r="1.5" fill="#E65100" opacity="0.6"/>
    <!-- Highlight Reflection -->
    <path d="M -16 -12 A 20 20 0 0 1 0 -22" stroke="#FFE0B2" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.9"/>
  </g>
</svg>`;

// 3. Grape (#b78bff -> #7b3fe4)
const grapeSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="grapeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#b78bff"/>
      <stop offset="100%" stop-color="#7b3fe4"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="92" height="92" rx="18" fill="url(#grapeGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
  <ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/>
  
  <!-- Grape Cluster Graphic -->
  <g transform="translate(50, 50)">
    <!-- Stem & Vine -->
    <path d="M 0 -22 Q -4 -30 -10 -32 M 0 -22 Q 8 -28 14 -26" stroke="#4A2810" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M 2 -22 Q -12 -28 -14 -16 Q -2 -14 2 -22 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/>
    <!-- Grapes -->
    <!-- Top Row -->
    <circle cx="-12" cy="-10" r="10" fill="#9C27B0" stroke="#1A0008" stroke-width="2.5"/>
    <circle cx="12" cy="-10" r="10" fill="#9C27B0" stroke="#1A0008" stroke-width="2.5"/>
    <circle cx="0" cy="-12" r="10.5" fill="#AB47BC" stroke="#1A0008" stroke-width="2.5"/>
    <!-- Mid Row -->
    <circle cx="-7" cy="4" r="10" fill="#8E24AA" stroke="#1A0008" stroke-width="2.5"/>
    <circle cx="7" cy="4" r="10" fill="#8E24AA" stroke="#1A0008" stroke-width="2.5"/>
    <!-- Bottom Grapes -->
    <circle cx="0" cy="18" r="9.5" fill="#7B1FA2" stroke="#1A0008" stroke-width="2.5"/>
    <!-- Highlights -->
    <circle cx="-3" cy="-15" r="2.5" fill="#E1BEE7"/>
    <circle cx="-15" cy="-13" r="2" fill="#E1BEE7"/>
    <circle cx="9" cy="-13" r="2" fill="#E1BEE7"/>
  </g>
</svg>`;

// 4. Cherry (#ff5f7e -> #c81e4e)
const cherrySVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="cherryGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ff5f7e"/>
      <stop offset="100%" stop-color="#c81e4e"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="92" height="92" rx="18" fill="url(#cherryGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
  <ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/>
  
  <!-- Twin Cherry Graphic -->
  <g transform="translate(50, 52)">
    <!-- Stems -->
    <path d="M -14 12 Q -8 -18 4 -32 Q 12 -18 16 12" stroke="#388E3C" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <!-- Leaf -->
    <path d="M 4 -32 Q 18 -36 22 -24 Q 10 -20 4 -32 Z" fill="#8AC926" stroke="#2D5A00" stroke-width="1.5"/>
    <!-- Left Cherry -->
    <circle cx="-14" cy="14" r="15" fill="#D50000" stroke="#1A0008" stroke-width="3"/>
    <circle cx="-18" cy="9" r="3.5" fill="#FF8A80" opacity="0.9"/>
    <!-- Right Cherry -->
    <circle cx="16" cy="14" r="15" fill="#C51162" stroke="#1A0008" stroke-width="3"/>
    <circle cx="12" cy="9" r="3.5" fill="#FF8A80" opacity="0.9"/>
  </g>
</svg>`;

// 5. Green Apple (#c6ec6e -> #8ac926)
const greenAppleSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <linearGradient id="gAppleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#c6ec6e"/>
      <stop offset="100%" stop-color="#8ac926"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="92" height="92" rx="18" fill="url(#gAppleGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/>
  <ellipse cx="28" cy="22" rx="18" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-15 28 22)"/>
  
  <g transform="translate(50, 54)">
    <path d="M 0 -18 Q 6 -28 10 -32" stroke="#4A2810" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M 2 -22 Q 16 -32 20 -20 Q 10 -14 2 -22 Z" fill="#689F38" stroke="#1B5E20" stroke-width="1.5"/>
    <path d="M 0 -16 C -18 -16, -30 -4, -30 12 C -30 28, -14 34, 0 28 C 14 34, 30 28, 30 12 C 30 -4, 18 -16, 0 -16 Z" fill="#7CB342" stroke="#1A0008" stroke-width="3"/>
    <path d="M -18 -4 C -24 4, -22 16, -18 20" stroke="#DCEDC8" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.8"/>
  </g>
</svg>`;

// 6. Selection Outline Overlay (Cream #FFF8ED outline)
const tileSelectSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect x="2" y="2" width="96" height="96" rx="20" fill="none" stroke="#FFF8ED" stroke-width="6"/>
  <rect x="6" y="6" width="88" height="88" rx="16" fill="rgba(255, 248, 237, 0.15)"/>
</svg>`;

// 7. Tile Container Slot Background (Dark Translucent)
const tileBgSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect x="4" y="4" width="92" height="92" rx="18" fill="rgba(0, 0, 0, 0.25)" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1.5"/>
</svg>`;

// 8. Party Popper Celebration Icon 🎉
const partyPopperSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <g transform="translate(50, 50)">
    <!-- Popper Cone -->
    <path d="M -30 25 L 10 -25 L 30 -10 L -15 35 Z" fill="#FFC93C" stroke="#1E1233" stroke-width="3"/>
    <path d="M -15 7 L 15 -10 L 22 -3 L -8 14 Z" fill="#FF6B35"/>
    <path d="M -30 25 L -20 12 L -5 20 L -15 35 Z" fill="#FF4D6D"/>
    
    <!-- Confetti Streamers & Stars -->
    <path d="M 12 -30 C 20 -40, 35 -35, 28 -20" stroke="#FF4D6D" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M 25 -15 C 38 -25, 42 -10, 32 0" stroke="#8AC926" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M 0 -35 C -5 -45, 10 -48, 15 -38" stroke="#00F2FE" stroke-width="3" fill="none" stroke-linecap="round"/>
    
    <circle cx="35" cy="-35" r="4" fill="#FFC93C"/>
    <circle cx="-5" cy="-42" r="3" fill="#FF4D6D"/>
    <circle cx="42" cy="-18" r="3.5" fill="#8AC926"/>
    <polygon points="18,-45 22,-38 28,-38 23,-33 25,-26 18,-30 11,-26 13,-33 8,-38 14,-38" fill="#FFC93C"/>
  </g>
</svg>`;

// 9. Home Icon SVG
const homeIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <path d="M 50 14 L 14 46 L 25 46 L 25 82 C 25 85 28 88 31 88 L 44 88 L 44 60 L 56 60 L 56 88 L 69 88 C 72 88 75 85 75 82 L 75 46 L 86 46 Z" fill="#FFF8ED" />
</svg>`;

// 10. Particle Nectar Star
const particleSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" width="30" height="30">
  <circle cx="15" cy="15" r="10" fill="#FFC93C" />
  <circle cx="15" cy="15" r="5" fill="#FFF8ED" />
</svg>`;

// 11. Orchard Background with Radial Gradient & Ambient Glowing Blobs
const orchardBgSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="-10%" r="120%">
      <stop offset="0%" stop-color="#3C1F5E"/>
      <stop offset="55%" stop-color="#1E1233"/>
      <stop offset="100%" stop-color="#0f0a1d"/>
    </radialGradient>
    <filter id="blobBlur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="60"/>
    </filter>
  </defs>
  <!-- Background Base -->
  <rect width="800" height="1000" fill="url(#bgGrad)"/>
  
  <!-- Signature Ambient Glowing Blobs -->
  <!-- Top-Left Guava Blob -->
  <circle cx="120" cy="120" r="220" fill="#FF4D6D" opacity="0.25" filter="url(#blobBlur)"/>
  <!-- Bottom-Right Nectar Blob -->
  <circle cx="680" cy="880" r="250" fill="#FFC93C" opacity="0.2" filter="url(#blobBlur)"/>
  <!-- Subtle Title Radial Juice Splash -->
  <ellipse cx="400" cy="220" rx="300" ry="120" fill="#FF6B35" opacity="0.15" filter="url(#blobBlur)"/>
</svg>`;

export const ASSETS = {
    apple: svgToBase64(appleSVG),
    orange: svgToBase64(orangeSVG),
    grape: svgToBase64(grapeSVG),
    cherry: svgToBase64(cherrySVG),
    green_apple: svgToBase64(greenAppleSVG),
    tile_bg: svgToBase64(tileBgSVG),
    tile_select: svgToBase64(tileSelectSVG),
    party_popper: svgToBase64(partyPopperSVG),
    home_icon: svgToBase64(homeIconSVG),
    particle: svgToBase64(particleSVG),
    orchard_bg: svgToBase64(orchardBgSVG)
};

// Fruit types array (0: apple, 1: orange, 2: grape, 3: cherry, 4: green_apple)
export const TILE_TYPES = ['apple', 'orange', 'grape', 'cherry', 'green_apple'];

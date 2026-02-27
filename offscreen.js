/* ========================================
   Offscreen document - Adhan audio player
   ======================================== */

// Working adhan audio sources (fallback chain)
const ADHAN_SOURCES = [
  'https://cdn.aladhan.com/audio/adhans/a1.mp3',
  'https://cdn.aladhan.com/audio/adhans/a9.mp3',
  'https://www.islamcan.com/audio/adhan/azan1.mp3'
];

const audio = document.getElementById('adhan');
let currentSourceIndex = 0;

// When adhan finishes playing, notify background to clear state
audio.addEventListener('ended', () => {
  try {
    chrome.runtime.sendMessage({ action: 'adhanFinished' }).catch(() => {});
  } catch {}
});

// Handle errors by trying next source
audio.addEventListener('error', () => {
  currentSourceIndex++;
  if (currentSourceIndex < ADHAN_SOURCES.length) {
    audio.src = ADHAN_SOURCES[currentSourceIndex];
    audio.play().catch(() => {});
  }
});

// Listen for messages from background service worker
chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === 'playAdhan') {
    currentSourceIndex = 0;
    audio.volume = msg.volume ?? 0.8;
    audio.src = ADHAN_SOURCES[0];
    audio.play().catch(err => {
      console.error('Adhan play error:', err);
      // Try next source on play failure
      currentSourceIndex++;
      if (currentSourceIndex < ADHAN_SOURCES.length) {
        audio.src = ADHAN_SOURCES[currentSourceIndex];
        audio.play().catch(() => {});
      }
    });
  }

  if (msg.action === 'stopAdhan') {
    audio.pause();
    audio.currentTime = 0;
  }
});

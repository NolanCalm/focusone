// FocusOne - Background Service Worker (Manifest V3)
// Minimal background service for chrome.storage sync

// Initialize extension on install
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('FocusOne installed - Version 1.0.0');

    // Set default values
    chrome.storage.local.set({
      currentTask: '',
      brainDump: '',
      timeLeft: 25 * 60, // 25 minutes
      timerRunning: false,
      installDate: Date.now()
    });
  }
});

// Keep service worker alive (Manifest V3 optimization)
chrome.runtime.onStartup.addListener(() => {
  console.log('FocusOne service worker started');
});

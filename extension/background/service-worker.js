/**
 * SQI Intelligence — Background Service Worker
 * Handles messaging between popup and content scripts,
 * manages extension state, and provides context menu integration.
 */

// ── Extension Installation ──
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    // Set default settings
    chrome.storage.sync.set({
      sqiEnabled: true,
      sqiAutoShow: true,
      sqiCompact: false,
    });

    // Open popup on first install
    chrome.action.openPopup();
  }
});

// ── Context Menu: "Analyze with SQI" ──
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'sqi-analyze',
    title: '🔍 Analyze with SQI Intelligence',
    contexts: ['selection', 'page'],
    documentUrlPatterns: ['https://www.google.com/*', 'https://google.com/*'],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'sqi-analyze' && tab.id) {
    const query = info.selectionText || '';
    chrome.tabs.sendMessage(tab.id, {
      type: 'SQI_MANUAL_LOOKUP',
      query: query,
    });
  }
});

// ── Badge Updates ──
// Listen for content script status updates and update the badge
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SQI_BADGE_UPDATE' && sender.tab) {
    const text = message.matched ? 'SQI' : '';
    const color = message.matched ? '#59D98B' : '#767873';

    chrome.action.setBadgeText({ text, tabId: sender.tab.id });
    chrome.action.setBadgeBackgroundColor({ color, tabId: sender.tab.id });
  }

  return false;
});

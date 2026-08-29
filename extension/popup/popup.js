/**
 * SQI Intelligence — Popup Script
 * Manages settings, queries content script status,
 * and provides manual business lookup functionality.
 */

document.addEventListener('DOMContentLoaded', () => {
  const toggleEnabled = document.getElementById('toggle-enabled');
  const toggleAuto = document.getElementById('toggle-auto');
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const statusDetail = document.getElementById('status-detail');
  const matchSection = document.getElementById('match-section');
  const matchName = document.getElementById('match-name');
  const matchMeta = document.getElementById('match-meta');
  const matchSqi = document.getElementById('match-sqi');
  const matchGrade = document.getElementById('match-grade');
  const matchRating = document.getElementById('match-rating');
  const lookupInput = document.getElementById('lookup-input');
  const lookupBtn = document.getElementById('lookup-btn');
  const lookupResult = document.getElementById('lookup-result');

  // ── Load Settings ──
  chrome.storage.sync.get(['sqiEnabled', 'sqiAutoShow', 'sqiCompact'], (result) => {
    toggleEnabled.checked = result.sqiEnabled !== false;
    toggleAuto.checked = result.sqiAutoShow !== false;
  });

  // ── Toggle Handlers ──
  toggleEnabled.addEventListener('change', () => {
    const enabled = toggleEnabled.checked;
    chrome.storage.sync.set({ sqiEnabled: enabled });
    sendToActiveTab({ type: 'SQI_TOGGLE', enabled });
    updateStatusDisplay();
  });

  toggleAuto.addEventListener('change', () => {
    chrome.storage.sync.set({ sqiAutoShow: toggleAuto.checked });
  });

  // ── Query Current Tab Status ──
  updateStatusDisplay();

  function updateStatusDisplay() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || !tabs[0]) {
        setStatus('no-tab', 'No active tab', '');
        return;
      }

      const tab = tabs[0];
      const url = tab.url || '';

      if (!url.includes('google.com')) {
        setStatus('inactive', 'Not on Google', 'Navigate to Google Search or Maps to see SQI overlays.');
        return;
      }

      if (!toggleEnabled.checked) {
        setStatus('inactive', 'Overlay Disabled', 'Enable the toggle above to activate SQI overlays.');
        return;
      }

      // Ask content script for status
      chrome.tabs.sendMessage(tab.id, { type: 'SQI_STATUS' }, (response) => {
        if (chrome.runtime.lastError || !response) {
          setStatus('loading', 'Content script not loaded', 'Refresh the Google page to activate SQI.');
          return;
        }

        if (response.matched) {
          setStatus('active', 'SQI Match Found', `Currently showing: ${response.business}`);
          showMatchInfo(response.business);
        } else {
          setStatus('scanning', 'Scanning page...', 'Looking for restaurant or hotel businesses to analyze.');
          hideMatchInfo();
        }
      });
    });
  }

  function setStatus(state, text, detail) {
    statusDot.className = 'popup-status-dot';
    if (state === 'active') statusDot.classList.add('active');
    else if (state === 'inactive' || state === 'no-tab') statusDot.classList.add('inactive');

    statusText.textContent = text;
    statusDetail.textContent = detail;
  }

  function showMatchInfo(businessName) {
    // We show the section and populate what we know from a quick DB lookup
    matchSection.style.display = 'block';
    matchName.textContent = businessName;

    // Try to get full details from the database
    const allBusinesses = [...(window.SQI_DATABASE?.restaurants || []), ...(window.SQI_DATABASE?.hotels || [])];
    const biz = allBusinesses.find(b => b.name === businessName);
    if (biz) {
      matchMeta.textContent = `${biz.neighborhood} · ${biz.category} · ${biz.price}`;
      matchSqi.textContent = biz.sqi;
      matchGrade.textContent = biz.grade;
      matchRating.textContent = `${biz.rating} ★`;
    }
  }

  function hideMatchInfo() {
    matchSection.style.display = 'none';
  }

  // ── Manual Lookup ──
  lookupBtn.addEventListener('click', () => {
    const query = lookupInput.value.trim();
    if (!query) return;

    lookupResult.className = 'popup-lookup-result';
    lookupResult.textContent = 'Looking up...';

    sendToActiveTab({ type: 'SQI_MANUAL_LOOKUP', query }, (response) => {
      if (response && response.ok) {
        lookupResult.className = 'popup-lookup-result success';
        lookupResult.textContent = `✓ SQI match found: ${response.business}`;
        showMatchInfo(response.business);
      } else {
        lookupResult.className = 'popup-lookup-result error';
        lookupResult.textContent = response?.error || 'No SQI match found. Try searching for a Mumbai restaurant or hotel.';
      }
    });
  });

  lookupInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') lookupBtn.click();
  });

  // ── Helpers ──
  function sendToActiveTab(message, callback) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || !tabs[0]) return;
      chrome.tabs.sendMessage(tabs[0].id, message, callback);
    });
  }
});

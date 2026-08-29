/**
 * SQI Intelligence — Content Script
 * Detects restaurant/hotel business listings on Google Search & Maps,
 * matches against the local SQI database, and injects quality overlays.
 */

(function () {
  'use strict';

  // ── State ──
  let overlayInserted = false;
  let lastMatchedBusiness = null;
  let observerActive = false;

  // ── Configuration ──
  const SQI_CONFIG = {
    enabled: true,
    autoShow: true,
    compactMode: false,
  };

  // Load saved settings
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(['sqiEnabled', 'sqiAutoShow', 'sqiCompact'], (result) => {
      SQI_CONFIG.enabled = result.sqiEnabled !== false;
      SQI_CONFIG.autoShow = result.sqiAutoShow !== false;
      SQI_CONFIG.compactMode = result.sqiCompact === true;
      if (SQI_CONFIG.enabled) {
        initDetection();
      }
    });
  } else {
    if (SQI_CONFIG.enabled) initDetection();
  }

  // ── Detection ──

  function initDetection() {
    // Run initial detection
    detectAndInject();

    // Watch for SPA navigation (Google Maps uses client-side routing)
    if (!observerActive) {
      observerActive = true;
      let lastUrl = location.href;

      const urlObserver = new MutationObserver(() => {
        if (location.href !== lastUrl) {
          lastUrl = location.href;
          overlayInserted = false;
          lastMatchedBusiness = null;
          // Remove old overlay
          const old = document.getElementById('sqi-overlay-root');
          if (old) old.remove();
          setTimeout(detectAndInject, 800);
        }
      });

      urlObserver.observe(document.body, { childList: true, subtree: true });

      // Also re-detect on content changes (new search results load)
      const contentObserver = new MutationObserver(() => {
        if (!overlayInserted) {
          detectAndInject();
        }
      });

      contentObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }
  }

  // ── API Configuration ──
  const API_BASE = 'https://3000-3d45b634-2a1e-4694-9dfd-bc815d8f419c.daytonaproxy01.net'; // Freebuff proxy URL

  async function detectAndInject() {
    if (!SQI_CONFIG.enabled) return;
    if (overlayInserted) return;

    const isGoogleSearch = location.hostname.includes('google.com') && location.pathname === '/search';
    const isGoogleMaps = location.hostname.includes('google.com') && location.pathname.includes('/maps');

    if (!isGoogleSearch && !isGoogleMaps) return;

    const result = extractBusinessInfo(isGoogleSearch, isGoogleMaps);
    if (!result) return;

    // Try live API first, fall back to local database
    let match = null;
    try {
      match = await lookupViaAPI(result.title);
    } catch (e) {
      // API unavailable, fall through to local
    }

    if (!match) {
      match = sqiMatchBusiness(result.title, result.context);
    }

    if (!match) return;

    lastMatchedBusiness = match;
    overlayInserted = true;
    injectOverlay(match, result, isGoogleMaps);

    // Update badge
    if (typeof chrome !== 'undefined' && chrome.runtime) {
      chrome.runtime.sendMessage({ type: 'SQI_BADGE_UPDATE', matched: true });
    }
  }

  async function lookupViaAPI(query) {
    const url = `${API_BASE}/api/extension/lookup?q=${encodeURIComponent(query)}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' },
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data.found || !data.business) return null;
    return { ...data.business, matchType: 'api', confidence: 100 };
  }

  /**
   * Extract business name and context from the current Google page.
   */
  function extractBusinessInfo(isSearch, isMaps) {
    if (isSearch) {
      return extractFromSearchPage();
    }
    if (isMaps) {
      return extractFromMapsPage();
    }
    return null;
  }

  function extractFromSearchPage() {
    // Method 1: Google Knowledge Panel (right sidebar)
    const knowledgePanel = document.querySelector('[data-attrid="title"], .kp-header, [data-local-attribute="kp-header"]');
    if (knowledgePanel) {
      const title = knowledgePanel.textContent.trim();
      const context = getSearchPageContext();
      if (title) return { title, context, source: 'knowledge_panel' };
    }

    // Method 2: Local pack / Maps embed
    const localPack = document.querySelector('.VkpGBb, .rllt__details, [data-ved] .dbg0pd');
    if (localPack) {
      const nameEl = localPack.querySelector('.dbg0pd, .OSrXXb, [role="heading"]');
      if (nameEl) {
        const title = nameEl.textContent.trim();
        const context = getSearchPageContext();
        return { title, context, source: 'local_pack' };
      }
    }

    // Method 3: Featured snippet / top result with restaurant/hotel indicators
    const searchQuery = getGoogleSearchQuery();
    if (searchQuery) {
      // Check if query itself is a business name (not a generic query)
      const hasCategory = sqiDetectCategory(searchQuery);
      if (hasCategory) {
        // Try to find business name in the top results
        const topResult = document.querySelector('.g h3, .LC20lb.MBeuO');
        if (topResult) {
          const title = topResult.textContent.trim();
          return { title, context: searchQuery + ' ' + getSearchPageContext(), source: 'top_result' };
        }
      }

      // The query itself might be the business name
      return { title: searchQuery, context: searchQuery + ' ' + getSearchPageContext(), source: 'query' };
    }

    return null;
  }

  function extractFromMapsPage() {
    // Method 1: Maps place panel
    const placeName = document.querySelector('.DUwDvf, .Io6YTe, [data-restaurant-id] .section-hero-header-title');
    if (placeName) {
      const title = placeName.textContent.trim();
      const context = getMapsPageContext();
      return { title, context, source: 'maps_panel' };
    }

    // Method 2: Maps search result item
    const mapsResult = document.querySelector('.Nv2PK, .qBF1Pd');
    if (mapsResult) {
      const nameEl = mapsResult.querySelector('.qBF1Pd, .fontHeadlineSmall');
      if (nameEl) {
        const title = nameEl.textContent.trim();
        const context = getMapsPageContext();
        return { title, context, source: 'maps_result' };
      }
    }

    // Method 3: URL-based extraction for direct Maps links
    const urlMatch = location.href.match(/place\/([^/@]+)/);
    if (urlMatch) {
      const title = decodeURIComponent(urlMatch[1]).replace(/\+/g, ' ');
      const context = getMapsPageContext();
      return { title, context, source: 'maps_url' };
    }

    return null;
  }

  function getSearchPageContext() {
    const body = document.body.innerText || '';
    const url = location.href;
    const query = getGoogleSearchQuery() || '';
    return body.substring(0, 3000) + ' ' + query + ' ' + url;
  }

  function getMapsPageContext() {
    const body = document.body.innerText || '';
    const url = location.href;
    return body.substring(0, 3000) + ' ' + url;
  }

  function getGoogleSearchQuery() {
    const input = document.querySelector('input[name="q"], textarea[name="q"]');
    if (input) return input.value;

    // Fallback: try URL params
    const params = new URLSearchParams(location.search);
    return params.get('q') || '';
  }

  // ── Overlay Injection ──

  function injectOverlay(match, sourceInfo, isMaps) {
    // Remove any existing overlay
    const existing = document.getElementById('sqi-overlay-root');
    if (existing) existing.remove();

    const root = document.createElement('div');
    root.id = 'sqi-overlay-root';
    if (isMaps) root.classList.add('sqi-maps-mode');

    const card = buildOverlayCard(match, sourceInfo);
    root.appendChild(card);

    // Determine insertion point
    const insertTarget = findInsertionPoint(isMaps);
    if (insertTarget) {
      insertTarget.parentNode.insertBefore(root, insertTarget);
    } else {
      // Fallback: insert at top of main content area
      const main = document.querySelector('#center_col, #main, #rhs, .flex-layout, [role="main"]');
      if (main) {
        main.insertBefore(root, main.firstChild);
      }
    }
  }

  function findInsertionPoint(isMaps) {
    if (isMaps) {
      // Insert above the place details panel
      return document.querySelector('.section-layout, .m6QErb.DxyBCb, .widget-pane');
    }

    // Google Search: insert above the first organic result or knowledge panel
    return document.querySelector('#search .g, #rhs, .kp-header, #rso');
  }

  function buildOverlayCard(match, sourceInfo) {
    const card = document.createElement('div');
    card.className = 'sqi-card';

    const scoreClass = match.sqi >= 85 ? 'score-high' : match.sqi >= 70 ? 'score-mid' : 'score-low';
    const archetypeClass = getArchetypeClass(match.archetype);

    // Build divergence summary
    let divergentHTML = '';
    if (match.divergent && match.divergent.length > 0) {
      const topDivergent = match.divergent[0];
      const direction = topDivergent.delta >= 0 ? 'outperforms' : 'underperforms';
      const diffLabel = topDivergent.delta >= 0 ? `+${topDivergent.delta}` : `${topDivergent.delta}`;
      divergentHTML = `
        <div class="sqi-divergence-callout">
          <div class="sqi-divergence-title">What SQI sees that the rating doesn't</div>
          <div class="sqi-divergence-text">
            <strong>${topDivergent.name}</strong> scores <strong>${topDivergent.score}/100</strong> 
            (${diffLabel} from expected) — ${direction} the raw star rating baseline.
            ${match.summary ? '<br><em style="color:#767873; font-size:11px;">' + truncate(match.summary, 160) + '</em>' : ''}
          </div>
          <div class="sqi-archetype-tag ${archetypeClass}">${formatArchetype(match.archetype)}</div>
        </div>
      `;
    }

    // Build dimension bars
    let dimensionsHTML = '';
    const dimEntries = Object.entries(match.dimensions || {}).slice(0, 6);
    if (dimEntries.length > 0) {
      const dimRows = dimEntries.map(([name, score]) => {
        const barClass = score >= 85 ? 'bar-high' : score >= 70 ? 'bar-mid' : 'bar-low';
        const shortName = name.length > 16 ? name.substring(0, 15) + '…' : name;
        return `
          <div class="sqi-dim-row">
            <span class="sqi-dim-name" title="${name}">${shortName}</span>
            <div class="sqi-dim-bar-track">
              <div class="sqi-dim-bar-fill ${barClass}" style="width: ${score}%"></div>
            </div>
            <span class="sqi-dim-score">${score}</span>
          </div>
        `;
      }).join('');

      dimensionsHTML = `
        <div class="sqi-dimensions">
          <div class="sqi-dimensions-title">Dimension Breakdown</div>
          ${dimRows}
        </div>
      `;
    }

    // Build issues
    let issuesHTML = '';
    if (match.issues && match.issues.length > 0) {
      const issueItems = match.issues.map(issue => `
        <div class="sqi-issue-item">
          <span class="sqi-issue-icon">⚠</span>
          <span>${truncate(issue, 120)}</span>
        </div>
      `).join('');

      issuesHTML = `
        <div class="sqi-issues">
          <div class="sqi-divergence-title" style="color: #E36A50;">Operational Flags</div>
          ${issueItems}
        </div>
      `;
    }

    // Trend icon
    const trendIcon = match.trend === 'Improving' ? '↑' : match.trend === 'Declining' ? '↓' : '→';
    const trendClass = match.trend === 'Improving' ? 'trend-up' : match.trend === 'Declining' ? 'trend-down' : 'trend-stable';

    // App link
    const appBaseUrl = 'https://sqi-freebuff.netlify.app';
    const detailUrl = appBaseUrl + (match.url || '');

    card.innerHTML = `
      <!-- Header -->
      <div class="sqi-header">
        <div class="sqi-header-left">
          <div class="sqi-logo-mark">SQI</div>
          <span class="sqi-header-label">Service Quality Intelligence</span>
        </div>
        <div class="sqi-header-right">
          <span class="sqi-badge sqi-badge-match">SQI Matched</span>
          <button class="sqi-close-btn" id="sqi-close" title="Dismiss">✕</button>
        </div>
      </div>

      <!-- Score Hero -->
      <div class="sqi-score-hero">
        <div class="sqi-score-big">
          <span class="sqi-score-number ${scoreClass}">${match.sqi}</span>
          <span class="sqi-score-label">/100 SQI</span>
          <span class="sqi-score-grade">Grade ${match.grade}</span>
        </div>
        <div class="sqi-score-details">
          <div class="sqi-biz-name">${escapeHtml(match.name)}</div>
          <div class="sqi-biz-meta">
            ${escapeHtml(match.neighborhood)} · ${escapeHtml(match.category)} · ${escapeHtml(match.price)}
          </div>
          <div>
            <span class="sqi-platform-rating">
              Platform: <strong>${match.rating}</strong> <span class="star">★</span>
            </span>
            <span class="sqi-review-count">${match.reviews.toLocaleString()} reviews</span>
          </div>
        </div>
      </div>

      <!-- Divergence Callout -->
      ${divergentHTML}

      <!-- Dimensions -->
      ${dimensionsHTML}

      <!-- Issues -->
      ${issuesHTML}

      <!-- Metrics Row -->
      <div class="sqi-metrics-row">
        <div class="sqi-metric">
          <div class="sqi-metric-label">Confidence</div>
          <div class="sqi-metric-value">${match.confidence}/100</div>
        </div>
        <div class="sqi-metric">
          <div class="sqi-metric-label">Trend</div>
          <div class="sqi-metric-value ${trendClass}">${trendIcon} ${match.trend}</div>
        </div>
        <div class="sqi-metric">
          <div class="sqi-metric-label">Volatility</div>
          <div class="sqi-metric-value">${match.volatility}</div>
        </div>
        <div class="sqi-metric">
          <div class="sqi-metric-label">Coverage</div>
          <div class="sqi-metric-value">${match.coverage}%</div>
        </div>
      </div>

      <!-- Real-time Analysis -->
      <div class="sqi-realtime-section">
        <button class="sqi-realtime-btn" id="sqi-realtime-btn">
          ⚡ Analyze Any Restaurant Live
        </button>
        <div id="sqi-realtime-loading" style="display:none;">
          <div class="sqi-realtime-spinner"></div>
          <span>Scraping reviews & running AI analysis...</span>
        </div>
        <div id="sqi-realtime-result" style="display:none;"></div>
      </div>

      <!-- Footer -->
      <div class="sqi-footer">
        <a class="sqi-footer-link" href="${detailUrl}" target="_blank" rel="noopener">
          View Full SQI Profile →
        </a>
        <span class="sqi-footer-powered">SQI V1.0 · Mumbai Registry</span>
      </div>
    `;

    // Wire up close button + real-time button
    requestAnimationFrame(() => {
      const closeBtn = card.querySelector('#sqi-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const root = document.getElementById('sqi-overlay-root');
          if (root) root.remove();
          overlayInserted = false;
        });
      }

      // Real-time analysis button
      const realtimeBtn = card.querySelector('#sqi-realtime-btn');
      if (realtimeBtn) {
        realtimeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          runRealtimeAnalysis(match.name);
        });
      }
    });

    return card;
  }

  // ── Real-time Analysis ──

  async function runRealtimeAnalysis(businessName) {
    const loadingEl = document.getElementById('sqi-realtime-loading');
    const resultEl = document.getElementById('sqi-realtime-result');
    const btnEl = document.getElementById('sqi-realtime-btn');

    if (!loadingEl || !resultEl || !btnEl) return;

    // Show loading
    btnEl.style.display = 'none';
    loadingEl.style.display = 'flex';
    resultEl.style.display = 'none';
    resultEl.innerHTML = '';

    try {
      const url = `${API_BASE}/api/realtime/analyze?q=${encodeURIComponent(businessName)}`;

      // Route through background service worker to bypass CORS
      let data;
      if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage) {
        data = await new Promise((resolve) => {
          chrome.runtime.sendMessage({ type: 'SQI_REALTIME_REQUEST', url }, (response) => {
            resolve(response || { error: 'No response from background' });
          });
        });
      } else {
        // Fallback for non-extension context
        const response = await fetch(url, { method: 'GET', headers: { 'Accept': 'application/json' } });
        data = await response.json();
      }
      loadingEl.style.display = 'none';

      if (!data.found) {
        resultEl.innerHTML = `
          <div class="sqi-realtime-error">
            <div class="sqi-realtime-error-title">No analysis available</div>
            <div class="sqi-realtime-error-text">${data.message || 'Try adding the city name, e.g. "' + businessName + ' Mumbai"'}</div>
            ${data.suggestion ? '<div class="sqi-realtime-error-hint">' + escapeHtml(data.suggestion) + '</div>' : ''}
          </div>
        `;
        resultEl.style.display = 'block';
        return;
      }

      // Render real-time results
      const sqi = data.sqi || {};
      const dims = data.dimensions || [];
      const sentiment = data.sentiment || {};
      const issues = data.issues || [];

      const scoreClass = sqi.score >= 85 ? 'score-high' : sqi.score >= 70 ? 'score-mid' : 'score-low';
      const cachedLabel = data.cached ? ' <span class="sqi-cache-badge">Cached</span>' : '';

      let dimsHTML = '';
      if (dims.length > 0) {
        dimsHTML = dims.map(d => {
          const barClass = d.score >= 85 ? 'bar-high' : d.score >= 70 ? 'bar-mid' : 'bar-low';
          return `
            <div class="sqi-dim-row">
              <span class="sqi-dim-name" title="${escapeHtml(d.summary || '')}">${escapeHtml(d.name)}</span>
              <div class="sqi-dim-bar-track">
                <div class="sqi-dim-bar-fill ${barClass}" style="width: ${d.score}%"></div>
              </div>
              <span class="sqi-dim-score">${d.score}</span>
            </div>
          `;
        }).join('');
        dimsHTML = `<div class="sqi-dimensions"><div class="sqi-dimensions-title">AI-Detected Dimensions</div>${dimsHTML}</div>`;
      }

      let issuesHTML = '';
      if (issues.length > 0) {
        issuesHTML = issues.slice(0, 5).map(i => `
          <div class="sqi-issue-item">
            <span class="sqi-issue-icon">⚠</span>
            <span>${escapeHtml(typeof i === 'string' ? i : i.text || '')}</span>
          </div>
        `).join('');
        issuesHTML = `<div class="sqi-issues"><div class="sqi-divergence-title" style="color:#E36A50;">Issues Detected</div>${issuesHTML}</div>`;
      }

      resultEl.innerHTML = `
        <div class="sqi-realtime-header">
          <span class="sqi-realtime-badge">⚡ Live AI Analysis</span>
          ${cachedLabel}
        </div>
        <div class="sqi-realtime-score">
          <span class="sqi-score-number ${scoreClass}">${sqi.score}</span>
          <span class="sqi-score-label">/100 SQI</span>
          <span class="sqi-score-grade">Grade ${sqi.grade}</span>
          <span class="sqi-realtime-conf">Confidence: ${sqi.confidence}%</span>
        </div>
        <div class="sqi-realtime-meta">
          <span>Platform: <strong>${data.business?.platformRating || 'N/A'} ★</strong></span>
          <span>·</span>
          <span>${data.business?.reviewCount || 0} reviews analyzed</span>
          <span>·</span>
          <span>${data.analysisTimeMs ? (data.analysisTimeMs / 1000).toFixed(1) + 's' : ''}</span>
        </div>
        ${dimsHTML}
        ${issuesHTML}
        ${data.summary ? '<div class="sqi-realtime-summary">' + escapeHtml(truncate(data.summary, 300)) + '</div>' : ''}
      `;
      resultEl.style.display = 'block';

    } catch (error) {
      loadingEl.style.display = 'none';
      resultEl.innerHTML = `
        <div class="sqi-realtime-error">
          <div class="sqi-realtime-error-title">API Error</div>
          <div class="sqi-realtime-error-text">Could not reach the SQI server. Make sure the backend is running.</div>
        </div>
      `;
      resultEl.style.display = 'block';
    }
  }

  // ── Helpers ──

  function getArchetypeClass(archetype) {
    if (!archetype) return 'archetype-standard';
    if (archetype.includes('HIGH_SQI') || archetype === 'HIGH_RATING_HIGH_SQI') return 'archetype-outperformer';
    if (archetype.includes('LOW_SQI') || archetype === 'HIGH_RATING_LOW_SQI') return 'archetype-divergence';
    if (archetype === 'IMPROVING') return 'archetype-improving';
    if (archetype === 'DECLINING') return 'archetype-declining';
    return 'archetype-standard';
  }

  function formatArchetype(archetype) {
    if (!archetype) return 'Standard';
    return archetype.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  }

  function truncate(str, max) {
    if (!str) return '';
    return str.length > max ? str.substring(0, max - 1) + '…' : str;
  }

  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ── Message handling from popup ──
  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === 'SQI_TOGGLE') {
        SQI_CONFIG.enabled = message.enabled;
        if (!message.enabled) {
          const overlay = document.getElementById('sqi-overlay-root');
          if (overlay) overlay.remove();
          overlayInserted = false;
        } else {
          detectAndInject();
        }
        sendResponse({ ok: true });
      }

      if (message.type === 'SQI_STATUS') {
        sendResponse({
          enabled: SQI_CONFIG.enabled,
          matched: !!lastMatchedBusiness,
          business: lastMatchedBusiness ? lastMatchedBusiness.name : null,
        });
      }

      if (message.type === 'SQI_MANUAL_LOOKUP') {
        // Force lookup for a specific business name
        const result = extractBusinessInfo(
          location.pathname === '/search',
          location.pathname.includes('/maps')
        );
        const context = result ? result.context : message.query || '';
        const match = sqiMatchBusiness(message.query, context);
        if (match) {
          overlayInserted = false;
          lastMatchedBusiness = match;
          overlayInserted = true;
          injectOverlay(match, result || { title: message.query, context, source: 'manual' }, location.pathname.includes('/maps'));
          sendResponse({ ok: true, business: match.name });
        } else {
          sendResponse({ ok: false, error: 'No SQI match found for "' + message.query + '"' });
        }
      }

      return true; // async response
    });
  }

})();

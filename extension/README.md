# SQI Intelligence — Chrome Extension

> Service Quality Intelligence overlay for Google Search & Maps. See the quality behind the rating for restaurants and hotels in Mumbai.

## What It Does

When you search for a restaurant or hotel on Google Search or Google Maps, SQI Intelligence automatically detects the business and injects a quality intelligence overlay showing:

- **SQI Score** (0–100) with letter grade
- **Platform Rating vs SQI Divergence** — what the score reveals that stars miss
- **8 Dimension Breakdown** — Food Quality, Service Consistency, Operational Reliability, etc.
- **Confidence Index** — how reliable the measurement is based on evidence volume
- **Trend Direction** — is the business improving, stable, or declining?
- **Operational Flags** — known issues and recurring problems
- **Score Archetype** — categorizes the business (e.g., "Operational Outperformer", "Sentiment Divergence")

## Architecture

```
extension/
├── manifest.json          # Chrome Extension Manifest V3
├── data/
│   ├── sqi-database.js    # Bundled SQI business database (30 properties)
│   └── scoring.js         # Scoring engine (future: live API)
├── content/
│   ├── content.js         # Content script for Google pages
│   └── content.css        # Overlay styles (SQI dark theme)
├── background/
│   └── service-worker.js  # Background messaging & context menu
├── popup/
│   ├── popup.html         # Extension popup UI
│   ├── popup.css          # Popup styles
│   └── popup.js           # Popup logic & settings
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

## Installation (Developer Mode)

1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode" (top right toggle)
3. Click "Load unpacked"
4. Select the `extension/` directory
5. The SQI icon appears in your toolbar

## How Detection Works

The content script runs on Google Search (`google.com/search*`) and Google Maps (`google.com/maps*`) pages. It:

1. **Extracts business information** from the page using multiple strategies:
   - Google Knowledge Panel titles
   - Local pack / Maps embed results
   - Featured snippet headers
   - Google Maps place panels
   - URL-based extraction for direct Maps links
   - Search query itself as a fallback

2. **Matches against the SQI database** using fuzzy token matching:
   - Exact substring match (100% confidence)
   - Token overlap scoring (60%+ threshold)
   - Category detection from search context

3. **Injects the overlay** at the appropriate position in the page DOM

## Features

- **Auto-detection**: Automatically finds businesses as you browse Google
- **Manual Lookup**: Type any Mumbai restaurant/hotel name in the popup
- **Context Menu**: Right-click selected text → "Analyze with SQI Intelligence"
- **Toggle controls**: Enable/disable overlay, auto-detection
- **Dark theme**: Matches the SQI web application design system
- **Google Maps support**: Works on both Search and Maps
- **SPA-aware**: Detects navigation changes in Google Maps

## Business Database

The extension supports **4 Indian cities** with a combined registry:

| City | Restaurants | Hotels | Total |
|------|------------|--------|-------|
| Mumbai | 25 | 20 | 45 |
| Delhi | 5 | 2 | 7 |
| Bangalore | 5 | 2 | 7 |
| Goa | 5 | 2 | 7 |

**Total: ~66 calibrated properties**

### Live API Mode

The extension now connects to the SQI backend API for live lookups. When the API is available, it returns fresh data. When offline, it falls back to the bundled database.

API endpoints:
- `GET /api/extension/lookup?q=<name>` — Fuzzy business name lookup
- `GET /api/extension/cities` — List supported cities with counts

Each business entry includes:
- SQI score, grade, confidence, coverage
- 8-dimension breakdown
- Divergence analysis
- Trend and volatility data
- Known operational issues

## Settings

Access via the toolbar popup:

| Setting | Default | Description |
|---------|---------|-------------|
| Show SQI overlay | On | Master toggle for overlay injection |
| Auto-detect businesses | On | Automatically scan pages for businesses |

## Future Enhancements

- **Live API Mode**: Connect to the SQI backend for real-time scoring of any business
- **User Submissions**: Let users contribute evidence for businesses not in the registry
- **Rating History**: Show SQI score trends over time in the overlay
- **Comparison Mode**: Compare two businesses side-by-side from search results
- **Export**: Save SQI reports as PDF or shareable links

## Design System

The overlay uses the SQI brand system:

- **Background**: `#090B09` / `#0C0F0C` / `#121512`
- **Border**: `#272A26`
- **Primary Accent**: `#59D98B` (SQI Green)
- **Restaurant Accent**: `#D8893A` / `#E9A45F`
- **Hotel Accent**: `#C8A96B` / `#D8BE89`
- **Warning**: `#E36A50`
- **Text**: `#F2EFE6` (primary) / `#A9AAA3` (secondary)
- **Mono Font**: SF Mono / Fira Code / Cascadia Code

(() => {
  'use strict';

  const XSlicer = (globalThis.XSlicer = globalThis.XSlicer || {});

  const STYLES = `
    :host {
      all: initial;
    }
    * {
      box-sizing: border-box;
    }
    .backdrop {
      --xs-backdrop: rgba(0, 0, 0, 0.4);
      --xs-bg: #ffffff;
      --xs-surface: #f7f9f9;
      --xs-card-bg: #ffffff;
      --xs-hover: rgba(15, 20, 25, 0.08);
      --xs-border: #eff3f4;
      --xs-border-strong: #cfd9de;
      --xs-text: #0f1419;
      --xs-muted: #536471;
      --xs-primary-bg: #0f1419;
      --xs-primary-bg-hover: #272c30;
      --xs-primary-text: #ffffff;
      --xs-accent: #1d9bf0;
      --xs-accent-soft: rgba(29, 155, 240, 0.1);
      --xs-accent-border: rgba(29, 155, 240, 0.4);
      --xs-checker-a: #eef1f4;
      --xs-checker-b: #ffffff;
      --xs-shadow: 0 8px 28px rgba(15, 20, 25, 0.18);
      --xs-err-bg: #fef1f2;
      --xs-err-border: #f9b4bc;
      --xs-err-text: #b42318;
      --xs-warn-bg: #fffaeb;
      --xs-warn-border: #fedf89;
      --xs-warn-text: #b54708;
      --xs-busy-bg: rgba(29, 155, 240, 0.08);
      --xs-busy-border: rgba(29, 155, 240, 0.28);
      --xs-busy-text: #1d9bf0;
      --xs-ok-bg: #ecfdf3;
      --xs-ok-border: #abefc6;
      --xs-ok-text: #067647;

      position: fixed;
      inset: 0;
      z-index: 2147483640;
      background: var(--xs-backdrop);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: var(--xs-text);
    }
    .backdrop[data-theme="dim"] {
      --xs-backdrop: rgba(91, 112, 131, 0.4);
      --xs-bg: #15202b;
      --xs-surface: #1e2732;
      --xs-card-bg: #15202b;
      --xs-hover: rgba(247, 249, 249, 0.1);
      --xs-border: #38444d;
      --xs-border-strong: #536471;
      --xs-text: #f7f9f9;
      --xs-muted: #8b98a5;
      --xs-primary-bg: #eff3f4;
      --xs-primary-bg-hover: #d7dbdc;
      --xs-primary-text: #0f1419;
      --xs-checker-a: #22303c;
      --xs-checker-b: #192734;
      --xs-shadow: 0 0 15px rgba(136, 153, 166, 0.2), 0 0 3px 1px rgba(136, 153, 166, 0.15);
      --xs-err-bg: rgba(244, 33, 46, 0.14);
      --xs-err-border: rgba(244, 33, 46, 0.4);
      --xs-err-text: #ff7a84;
      --xs-warn-bg: rgba(255, 212, 0, 0.12);
      --xs-warn-border: rgba(255, 212, 0, 0.36);
      --xs-warn-text: #ffd400;
      --xs-ok-bg: rgba(0, 186, 124, 0.14);
      --xs-ok-border: rgba(0, 186, 124, 0.38);
      --xs-ok-text: #00ba7c;
    }
    .backdrop[data-theme="lights-out"] {
      --xs-backdrop: rgba(91, 112, 131, 0.4);
      --xs-bg: #000000;
      --xs-surface: #16181c;
      --xs-card-bg: #000000;
      --xs-hover: rgba(231, 233, 234, 0.1);
      --xs-border: #2f3336;
      --xs-border-strong: #536471;
      --xs-text: #e7e9ea;
      --xs-muted: #71767b;
      --xs-primary-bg: #eff3f4;
      --xs-primary-bg-hover: #d7dbdc;
      --xs-primary-text: #0f1419;
      --xs-checker-a: #202327;
      --xs-checker-b: #16181c;
      --xs-shadow: 0 0 15px rgba(255, 255, 255, 0.18), 0 0 3px 1px rgba(255, 255, 255, 0.12);
      --xs-err-bg: rgba(244, 33, 46, 0.15);
      --xs-err-border: rgba(244, 33, 46, 0.42);
      --xs-err-text: #ff7a84;
      --xs-warn-bg: rgba(255, 212, 0, 0.12);
      --xs-warn-border: rgba(255, 212, 0, 0.36);
      --xs-warn-text: #ffd400;
      --xs-ok-bg: rgba(0, 186, 124, 0.14);
      --xs-ok-border: rgba(0, 186, 124, 0.38);
      --xs-ok-text: #00ba7c;
    }
    .dialog {
      width: min(760px, 100%);
      max-height: 90vh;
      background: var(--xs-bg);
      border-radius: 16px;
      box-shadow: var(--xs-shadow);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--xs-border);
      outline: none;
      overscroll-behavior: contain;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 53px;
      padding: 8px 16px;
      border-bottom: 1px solid var(--xs-border);
    }
    .header-left {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .header-right {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .title {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      line-height: 22px;
      color: var(--xs-text);
      white-space: nowrap;
    }
    .close-btn {
      appearance: none;
      border: 0;
      background: transparent;
      color: var(--xs-text);
      width: 34px;
      height: 34px;
      margin-left: -6px;
      border-radius: 9999px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      transition: background-color 0.2s;
    }
    .close-btn:hover:not(:disabled) {
      background: var(--xs-hover);
    }
    .close-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .close-btn:focus-visible,
    .btn:focus-visible,
    .count-input:focus-visible,
    .stepper-btn:focus-visible,
    .preset-btn:focus-visible,
    .fix-crop-btn:focus-visible,
    .preview-strip:focus-visible {
      outline: 2px solid var(--xs-accent);
      outline-offset: 2px;
    }
    .count-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .count-stepper {
      display: inline-flex;
      align-items: center;
      border: 1px solid var(--xs-border-strong);
      border-radius: 9999px;
      background: var(--xs-bg);
      padding: 2px;
    }
    .stepper-btn {
      appearance: none;
      width: 30px;
      height: 30px;
      border-radius: 9999px;
      border: 0;
      background: transparent;
      color: var(--xs-text);
      font-size: 16px;
      font-weight: 700;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.15s;
    }
    .stepper-btn:hover:not(:disabled) {
      background: var(--xs-hover);
    }
    .stepper-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
    .count-input {
      width: 44px;
      height: 30px;
      border: 0;
      border-radius: 6px;
      padding: 0 4px;
      font-size: 14px;
      font-weight: 700;
      text-align: center;
      color: var(--xs-text);
      background: transparent;
    }
    .count-input[aria-invalid="true"] {
      background: var(--xs-err-bg);
      color: var(--xs-err-text);
    }
    .count-input:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .preset-group {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .preset-btn {
      appearance: none;
      height: 34px;
      min-width: 34px;
      padding: 0 10px;
      border-radius: 9999px;
      border: 1px solid var(--xs-border-strong);
      background: transparent;
      color: var(--xs-text);
      font-size: 13px;
      font-weight: 600;
      line-height: 1;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.15s, border-color 0.15s, color 0.15s;
    }
    .preset-btn:hover:not(:disabled) {
      background: var(--xs-hover);
    }
    .preset-btn[aria-pressed="true"] {
      background: var(--xs-accent-soft);
      border-color: var(--xs-accent);
      color: var(--xs-accent);
    }
    .preset-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .slice-badge {
      font-size: 12px;
      font-weight: 700;
      color: var(--xs-muted);
      background: var(--xs-surface);
      border: 1px solid var(--xs-border);
      padding: 4px 10px;
      border-radius: 9999px;
      white-space: nowrap;
    }
    .source-banner {
      font-size: 12px;
      font-weight: 600;
      color: var(--xs-accent);
      background: var(--xs-accent-soft);
      border: 1px solid var(--xs-accent-border);
      padding: 4px 10px;
      border-radius: 9999px;
      white-space: nowrap;
      max-width: 280px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .source-banner[hidden] {
      display: none;
    }
    .body {
      padding: 16px;
      min-height: min(288px, calc(90vh - 120px));
      overflow-y: auto;
      overscroll-behavior: contain;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .status {
      padding: 10px 14px;
      border-radius: 12px;
      font-size: 13px;
      line-height: 1.45;
      border: 1px solid var(--xs-border);
      background: var(--xs-surface);
      color: var(--xs-text);
    }
    .status[hidden] {
      display: none;
    }
    .status[data-tone="error"] {
      background: var(--xs-err-bg);
      border-color: var(--xs-err-border);
      color: var(--xs-err-text);
    }
    .status[data-tone="warning"] {
      background: var(--xs-warn-bg);
      border-color: var(--xs-warn-border);
      color: var(--xs-warn-text);
    }
    .status[data-tone="success"] {
      background: var(--xs-ok-bg);
      border-color: var(--xs-ok-border);
      color: var(--xs-ok-text);
    }
    .status[data-tone="busy"] {
      background: var(--xs-busy-bg);
      border-color: var(--xs-busy-border);
      color: var(--xs-busy-text);
    }
    .file-group {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 256px;
      flex: 1 1 auto;
      padding: 28px 20px;
      border: 1.5px dashed var(--xs-border-strong);
      border-radius: 16px;
      background: var(--xs-surface);
      color: var(--xs-text);
      text-align: center;
      cursor: pointer;
      transition: border-color 0.15s, background-color 0.15s;
    }
    .file-group:hover,
    .file-group.is-dragover {
      border-color: var(--xs-accent);
      background: var(--xs-accent-soft);
    }
    .file-group:has(.file-input:focus-visible) {
      outline: 2px solid var(--xs-accent);
      outline-offset: 2px;
    }
    .file-group[hidden] {
      display: none;
    }
    .file-group.has-file {
      min-height: 0;
      padding: 0 12px;
      height: 34px;
      flex-direction: row;
      gap: 6px;
      border-style: solid;
      border-width: 1px;
      border-radius: 9999px;
      background: transparent;
      flex: 0 0 auto;
    }
    .file-group.has-file:hover {
      border-color: var(--xs-border-strong);
      background: var(--xs-hover);
    }
    .file-group.is-disabled {
      opacity: 0.45;
      cursor: not-allowed;
      pointer-events: none;
    }
    .file-input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
      margin: 0;
    }
    .file-input:disabled {
      cursor: not-allowed;
    }
    .drop-icon {
      width: 36px;
      height: 36px;
      border-radius: 9999px;
      background: var(--xs-accent-soft);
      color: var(--xs-accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }
    .drop-title {
      font-size: 15px;
      font-weight: 700;
      color: var(--xs-text);
      pointer-events: none;
    }
    .drop-sub {
      font-size: 12px;
      color: var(--xs-muted);
      pointer-events: none;
    }
    .change-file-text {
      display: none;
      font-size: 13px;
      font-weight: 600;
      color: var(--xs-text);
      white-space: nowrap;
      pointer-events: none;
    }
    .file-group.has-file .drop-icon,
    .file-group.has-file .drop-title,
    .file-group.has-file .drop-sub {
      display: none;
    }
    .file-group.has-file .change-file-text {
      display: inline;
    }
    .meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
    }
    .meta-row:has(.file-group:not(.has-file):not([hidden])) {
      flex: 1 1 auto;
      align-items: stretch;
    }
    .meta-row:empty {
      display: none;
    }
    .summary {
      font-size: 12px;
      color: var(--xs-muted);
      font-weight: 500;
      line-height: 1.45;
    }
    .summary[hidden] {
      display: none;
    }
    .preview-strip {
      /* Never squeeze the cards: a shrunk strip clips their tops (and the 拆回 lines); let .body scroll instead */
      flex: 0 0 auto;
      display: flex;
      align-items: stretch;
      justify-content: safe center;
      gap: 0;
      overflow-x: auto;
      padding: 16px;
      background: var(--xs-surface);
      border: 1px solid var(--xs-border);
      border-radius: 16px;
      min-height: 120px;
    }
    .preview-strip[hidden] {
      display: none;
    }
    .preview-strip[aria-busy="true"] .slice-card,
    .carousel-crop-summary[aria-busy="true"] {
      opacity: 0.45;
      filter: grayscale(1);
    }
    .slice-divider {
      appearance: none;
      position: relative;
      flex: 0 0 auto;
      align-self: stretch;
      width: 14px;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .slice-divider:hover:not(:disabled),
    .slice-divider:focus-visible {
      z-index: 2;
    }
    .slice-divider::before {
      content: "";
      position: absolute;
      top: 2px;
      bottom: 2px;
      left: 50%;
      border-left: 1px dashed var(--xs-muted);
    }
    .slice-divider:hover:not(:disabled)::before,
    .slice-divider:focus-visible::before {
      border-left: 2px solid #f4212e;
    }
    .slice-divider:disabled {
      cursor: not-allowed;
    }
    .slice-divider:disabled::before {
      border-left-color: var(--xs-border-strong);
    }
    .slice-divider:focus-visible,
    .merged-divider:focus-visible {
      outline: 2px solid var(--xs-accent);
      outline-offset: -2px;
      border-radius: 6px;
    }
    .divider-mark,
    .unmerge-mark {
      position: relative;
      flex: 0 0 auto;
      width: 18px;
      height: 18px;
      border-radius: 9999px;
      background: #f4212e;
      color: #ffffff;
      font-size: 13px;
      font-weight: 700;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      pointer-events: none;
    }
    .slice-divider:hover:not(:disabled) .divider-mark,
    .slice-divider:focus-visible .divider-mark {
      opacity: 1;
    }
    /* 拆回 hit box: left and width are set per line so neighbouring lines never overlap */
    .merged-divider {
      appearance: none;
      position: absolute;
      top: 0;
      bottom: 0;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .merged-divider::before {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      border-left: 1px dashed rgba(255, 255, 255, 0.85);
      filter: drop-shadow(0 0 1px rgba(15, 20, 25, 0.45));
    }
    .merged-divider:hover:not(:disabled),
    .merged-divider:focus-visible {
      z-index: 1;
    }
    .merged-divider:hover:not(:disabled)::before,
    .merged-divider:focus-visible::before {
      border-left: 2px solid var(--xs-accent);
      filter: none;
    }
    .merged-divider:disabled {
      cursor: not-allowed;
    }
    .unmerge-mark {
      background: var(--xs-accent);
    }
    .merged-divider:hover:not(:disabled) .unmerge-mark,
    .merged-divider:focus-visible .unmerge-mark {
      opacity: 1;
    }
    .slice-card {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      background: transparent;
      border: 0;
      border-radius: 0;
      padding: 0;
    }
    /* content-box: the inline width × height is exactly the image box, so 拆回 lines land on the real 分割线 */
    .slice-frame {
      position: relative;
      box-sizing: content-box;
      height: 190px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: repeating-conic-gradient(var(--xs-checker-a) 0% 25%, var(--xs-checker-b) 0% 50%) 50% / 12px 12px;
      border: 1px solid var(--xs-border);
      border-radius: 4px;
    }
    .slice-img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 3px;
    }
    /* 轮播裁边: the part of the slice X's carousel crops away, centred, half on each side */
    .carousel-crop-edge {
      position: absolute;
      top: 0;
      bottom: 0;
      pointer-events: none;
      background: repeating-linear-gradient(135deg, rgba(15, 20, 25, 0.62) 0 4px, rgba(15, 20, 25, 0.38) 4px 8px);
    }
    .carousel-crop-left {
      left: 0;
      border-right: 1px solid #fdb022;
      border-radius: 3px 0 0 3px;
    }
    .carousel-crop-right {
      right: 0;
      border-left: 1px solid #fdb022;
      border-radius: 0 3px 3px 0;
    }
    .carousel-crop-note {
      font-size: 11px;
      font-weight: 600;
      color: var(--xs-warn-text);
      text-align: center;
      line-height: 1.35;
      /* One text node broken over two lines, so screen readers read it as one phrase */
      white-space: pre-line;
    }
    .carousel-crop-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 12px;
      padding: 8px 12px;
      border-radius: 12px;
      background: var(--xs-warn-bg);
      border: 1px solid var(--xs-warn-border);
    }
    .carousel-crop-row[hidden] {
      display: none;
    }
    .carousel-crop-summary {
      flex: 1 1 280px;
      font-size: 13px;
      line-height: 1.45;
      color: var(--xs-warn-text);
    }
    .fix-crop-btn {
      appearance: none;
      height: 28px;
      padding: 0 12px;
      border-radius: 9999px;
      border: 1px solid var(--xs-warn-border);
      background: var(--xs-bg);
      color: var(--xs-warn-text);
      font-size: 12px;
      font-weight: 700;
      line-height: 1;
      white-space: nowrap;
      cursor: pointer;
    }
    .fix-crop-btn:hover:not(:disabled) {
      opacity: 0.85;
    }
    .fix-crop-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .footer {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px 14px;
      padding: 12px 16px;
      border-top: 1px solid var(--xs-border);
      background: var(--xs-bg);
    }
    .footer-left,
    .footer-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .footer-right {
      margin-left: auto;
    }
    .btn {
      appearance: none;
      border-radius: 9999px;
      height: 36px;
      padding: 0 18px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      border: 1px solid transparent;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.15s, opacity 0.15s;
    }
    .btn[hidden] {
      display: none;
    }
    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .btn-secondary {
      background: transparent;
      color: var(--xs-text);
      border-color: var(--xs-border-strong);
    }
    .btn-secondary:hover:not(:disabled) {
      background: var(--xs-hover);
    }
    .btn-primary {
      background: var(--xs-primary-bg);
      color: var(--xs-primary-text);
    }
    .btn-primary:hover:not(:disabled) {
      background: var(--xs-primary-bg-hover);
    }
  `;

  function detectXTheme() {
    try {
      const bg = getComputedStyle(document.body).backgroundColor || '';
      const m = bg.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
      if (m) {
        const r = Number(m[1]);
        const g = Number(m[2]);
        const b = Number(m[3]);
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (lum < 0.06) return 'lights-out';
        if (lum < 0.45) return 'dim';
      }
    } catch {
      // ignore
    }
    return 'light';
  }

  function createSlicerModal({
    binding,
    triggerButton,
    mode = 'local-file',
    inComposerSource = null,
    initialError,
    onClose
  }) {
    const { imageProcessor, composerAdapter, carouselCrop, i18n } = XSlicer;
    const t = (key, vars) => (i18n ? i18n.t(key, vars) : key);
    const {
      MIN_SLICE_COUNT,
      MAX_SLICE_COUNT,
      DEFAULT_SLICE_COUNT,
      parseSliceCountInput,
      formatBytes,
      equalSplitX,
      plannedSliceSizes,
      sliceImageFile
    } = imageProcessor;
    const isReplaceMode = mode === 'replace-existing' && Boolean(inComposerSource?.sourceFile);

    const host = document.createElement('div');
    host.id = 'x-slicer-modal-host';
    const shadow = host.attachShadow({ mode: 'open' });

    const styleEl = document.createElement('style');
    styleEl.textContent = STYLES;

    const backdrop = document.createElement('div');
    backdrop.className = 'backdrop';
    backdrop.setAttribute('data-theme', detectXTheme());

    backdrop.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="xslicer-title" tabindex="-1">
        <div class="header">
          <div class="header-left">
            <button type="button" class="close-btn" data-action="close" aria-label="${t('closeModalAria')}">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M6 6L18 18M18 6L6 18" />
              </svg>
            </button>
            <h2 class="title" id="xslicer-title">${t('modalTitle')}</h2>
          </div>
          <div class="header-right">
            <div class="source-banner" hidden></div>
            <div class="slice-badge" hidden aria-live="off">${t('sliceBadgeEqual', { count: DEFAULT_SLICE_COUNT })}</div>
          </div>
        </div>
        <div class="body">
          <div class="status" role="status" aria-live="polite" data-tone="neutral" hidden></div>
          <div class="carousel-crop-row" hidden>
            <div class="carousel-crop-summary" id="xslicer-carousel-crop-summary"></div>
            <button type="button" class="fix-crop-btn" data-action="fix-carousel-crop" hidden>${t('fixCarouselCrop')}</button>
          </div>
          <div class="preview-strip" aria-label="${t('previewStripAria')}" tabindex="-1" hidden></div>
          <div class="meta-row">
            <div class="file-group" style="flex: 1 1 100%;">
              <input
                id="xslicer-file-input"
                class="file-input"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/bmp,image/gif,image/avif"
                aria-label="${t('fileInputAria')}"
              />
              <span class="drop-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <circle cx="8.5" cy="9.5" r="1.5" />
                  <path d="M21 15l-5-5L5 20" />
                </svg>
              </span>
              <span class="drop-title">${t('dropTitle')}</span>
              <span class="drop-sub">PNG · JPG · WebP · GIF · AVIF</span>
              <span class="change-file-text">${t('changeFile')}</span>
            </div>
            <div class="summary" hidden></div>
          </div>
        </div>
        <div class="footer">
          <div class="footer-left">
            <div class="count-row">
              <div class="count-stepper">
                <button
                  type="button"
                  class="stepper-btn"
                  data-action="decrease-count"
                  aria-label="${t('decreaseCountAria')}"
                >−</button>
                <input
                  id="xslicer-slice-count"
                  class="count-input"
                  type="text"
                  inputmode="numeric"
                  role="spinbutton"
                  aria-label="${t('sliceCountAria')}"
                  aria-valuemin="${MIN_SLICE_COUNT}"
                  aria-valuemax="${MAX_SLICE_COUNT}"
                  aria-valuenow="${DEFAULT_SLICE_COUNT}"
                  aria-invalid="false"
                  value="${DEFAULT_SLICE_COUNT}"
                />
                <button
                  type="button"
                  class="stepper-btn"
                  data-action="increase-count"
                  aria-label="${t('increaseCountAria')}"
                >+</button>
              </div>
              <div class="preset-group" role="group" aria-label="${t('presetGroupAria')}">
                <button
                  type="button"
                  class="preset-btn"
                  data-action="preset-count"
                  data-count="5"
                  aria-pressed="false"
                  aria-label="${t('presetAria', { count: 5 })}"
                >5</button>
                <button
                  type="button"
                  class="preset-btn"
                  data-action="preset-count"
                  data-count="8"
                  aria-pressed="true"
                  aria-label="${t('presetAria', { count: 8 })}"
                >8</button>
                <button
                  type="button"
                  class="preset-btn"
                  data-action="preset-count"
                  data-count="20"
                  aria-pressed="false"
                  aria-label="${t('presetAria', { count: 20 })}"
                >20</button>
              </div>
            </div>
          </div>
          <div class="footer-right">
            <button type="button" class="btn btn-secondary clear-merges-btn" data-action="clear-merges" hidden disabled>${t('clearMerges')}</button>
            <button type="button" class="btn btn-secondary" data-action="download-retained-source" hidden>${t('downloadRetainedSource')}</button>
            <button type="button" class="btn btn-secondary" data-action="cancel">${t('cancel')}</button>
            <button type="button" class="btn btn-primary" data-action="submit" aria-describedby="xslicer-carousel-crop-summary" disabled>${isReplaceMode ? t('submitReplace') : t('submitInsert')}</button>
          </div>
        </div>
      </div>
    `;

    shadow.append(styleEl, backdrop);
    document.body.appendChild(host);

    const dialogEl = shadow.querySelector('.dialog');
    const sourceBannerEl = shadow.querySelector('.source-banner');
    const metaRowEl = shadow.querySelector('.meta-row');
    const footerLeftEl = shadow.querySelector('.footer-left');
    const fileGroupEl = shadow.querySelector('.file-group');
    const closeBtn = shadow.querySelector('[data-action="close"]');
    const cancelBtn = shadow.querySelector('[data-action="cancel"]');
    const downloadRetainedBtn = shadow.querySelector('[data-action="download-retained-source"]');
    const submitBtn = shadow.querySelector('[data-action="submit"]');
    const fileInput = shadow.querySelector('#xslicer-file-input');
    const sliceCountInput = shadow.querySelector('#xslicer-slice-count');
    const decreaseBtn = shadow.querySelector('[data-action="decrease-count"]');
    const increaseBtn = shadow.querySelector('[data-action="increase-count"]');
    const presetBtns = Array.from(shadow.querySelectorAll('[data-action="preset-count"]'));
    const clearMergesBtn = shadow.querySelector('[data-action="clear-merges"]');
    const sliceBadge = shadow.querySelector('.slice-badge');
    const statusEl = shadow.querySelector('.status');
    const summaryEl = shadow.querySelector('.summary');
    const cropRowEl = shadow.querySelector('.carousel-crop-row');
    const cropSummaryEl = shadow.querySelector('.carousel-crop-summary');
    const fixCropBtn = shadow.querySelector('[data-action="fix-carousel-crop"]');
    const previewStrip = shadow.querySelector('.preview-strip');

    let activeTaskToken = 0;
    let activeAbortController = null;
    let activeTaskPromise = null;
    let pendingGeneration = null;
    let currentFile = isReplaceMode ? inComposerSource.sourceFile : null;
    let retainedSourceFile = null;
    let retainedDownloadTimer = null;
    let retainedDownloadUrl = null;
    let currentResult = null;
    let objectUrls = [];
    let isClosed = false;
    let isSubmitting = false;
    let submissionFinished = false;
    let targetInvalidated = false;
    let lastProcessedCountRaw = String(DEFAULT_SLICE_COUNT);
    // Merged 分割线 for the current 原图 and 等分张数 N: 分割线 k sits between 等分 regions k-1 and k
    const mergedDividers = new Set();
    let currentResultPlanKey = null;
    // 分割线 k whose control had focus when it was disabled or rebuilt: focus follows k into the new preview
    let focusedDivider = null;
    let targetWatchObserver = null;
    let targetWatchTimer = null;

    function formatScalePercent(scale) {
      const pct = scale * 100;
      if (pct >= 99.95) {
        const floored2 = Math.floor(pct * 100) / 100;
        return `${Math.min(99.99, floored2).toFixed(2)}%`;
      }
      if (pct < 0.05) {
        return '< 0.1%';
      }
      return `${pct.toFixed(1)}%`;
    }

    // Never 0% or 100%: some of the slice is cut and some still shows
    function describeCrop(crop) {
      const pct = Math.round(crop * 100);
      return pct < 1 ? t('cropLessThan1') : t('cropApproxPct', { pct: Math.min(pct, 99) });
    }

    function abortActiveTask() {
      if (activeAbortController) {
        try {
          activeAbortController.abort();
        } catch {
          // ignore
        }
        activeAbortController = null;
      }
    }

    function revokeObjectUrls() {
      for (const url of objectUrls) {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // ignore
        }
      }
      objectUrls = [];
    }

    // Park focus on the (busy) strip, not the page, while the focused 分割线 control is disabled or rebuilt
    function parkDividerFocus() {
      const active = shadow.activeElement;
      if (active === previewStrip || !previewStrip.contains(active)) return;
      focusedDivider = Number(active.getAttribute('data-divider'));
      previewStrip.focus();
    }

    // focus() stops scrolling once a control is partly in view: bring a keyboard-focused 分割线 control fully past the
    // strip's padding so its ×/＋ and focus ring are never cut by the strip edge (never jump on mouse mousedown)
    function revealFocusedDivider(event) {
      if (event.target === previewStrip) return;
      try {
        if (!event.target.matches(':focus-visible')) return;
      } catch {
        // ignore
      }
      const control = event.target.getBoundingClientRect();
      const strip = previewStrip.getBoundingClientRect();
      const inset = 12;
      if (control.left < strip.left + inset) {
        previewStrip.scrollLeft -= strip.left + inset - control.left;
      } else if (control.right > strip.right - inset) {
        previewStrip.scrollLeft += control.right - (strip.right - inset);
      }
    }

    // The same 分割线 in the rebuilt preview: ＋ after 合并, × after 拆回
    function restoreDividerFocus() {
      if (shadow.activeElement === previewStrip && focusedDivider !== null) {
        previewStrip.querySelector(`[data-divider="${focusedDivider}"]`)?.focus();
      }
      focusedDivider = null;
    }

    function clearPreview() {
      if (
        shadow.activeElement === submitBtn ||
        shadow.activeElement === fixCropBtn ||
        previewStrip.contains(shadow.activeElement)
      ) {
        if (!sliceCountInput.disabled) {
          sliceCountInput.focus();
        } else if (!cancelBtn.disabled) {
          cancelBtn.focus();
        } else {
          dialogEl.focus();
        }
      }
      focusedDivider = null;
      revokeObjectUrls();
      currentResult = null;
      currentResultPlanKey = null;
      previewStrip.innerHTML = '';
      previewStrip.removeAttribute('aria-busy');
      previewStrip.hidden = true;
      summaryEl.textContent = '';
      summaryEl.hidden = true;
      cropSummaryEl.textContent = '';
      cropRowEl.hidden = true;
      submitBtn.disabled = true;
    }

    function syncFileGroupState() {
      const hasFile = Boolean(currentFile);
      fileGroupEl.classList.toggle('has-file', hasFile);
      fileGroupEl.style.flex = hasFile ? '0 0 auto' : '1 1 100%';
      fileGroupEl.classList.toggle('is-disabled', Boolean(fileInput.disabled));
      const shouldHide = isReplaceMode || Boolean(initialError) || targetInvalidated;
      const hadFocus = fileGroupEl.contains(shadow.activeElement);
      if (shouldHide && hadFocus) {
        (cancelBtn.disabled ? dialogEl : cancelBtn).focus();
      }
      fileGroupEl.hidden = shouldHide;
      if (!shouldHide) {
        const targetParent = hasFile ? footerLeftEl : metaRowEl;
        if (fileGroupEl.parentElement !== targetParent) {
          if (hadFocus) {
            dialogEl.focus();
          }
          targetParent.insertBefore(fileGroupEl, targetParent.firstElementChild);
          if (hadFocus && !fileInput.disabled) {
            fileInput.focus();
          }
        }
      }
    }

    function setStatus(tone, text) {
      statusEl.setAttribute('data-tone', tone);
      statusEl.textContent = text;
      statusEl.hidden = !text;
    }

    function stopTargetWatch() {
      if (targetWatchObserver) {
        targetWatchObserver.disconnect();
        targetWatchObserver = null;
      }
      if (targetWatchTimer) {
        clearInterval(targetWatchTimer);
        targetWatchTimer = null;
      }
    }

    function invalidateTargetSession(reasonMessage) {
      if (isClosed || targetInvalidated || submissionFinished) return;
      targetInvalidated = true;
      activeTaskToken++;
      pendingGeneration = null;
      abortActiveTask();
      stopTargetWatch();
      const active = shadow.activeElement;
      if (
        active === fileInput ||
        active === sliceCountInput ||
        active === decreaseBtn ||
        active === increaseBtn ||
        presetBtns.includes(active) ||
        active === submitBtn
      ) {
        if (!cancelBtn.disabled) {
          cancelBtn.focus();
        } else {
          dialogEl.focus();
        }
      }
      clearPreview();
      fileInput.disabled = true;
      sliceCountInput.disabled = true;
      syncFileGroupState();
      updateSliceCountVisuals(parseSliceCountInput(sliceCountInput.value));
      submitBtn.disabled = true;
      submitBtn.textContent = t('submitTargetInvalid');
      cancelBtn.textContent = t('close');
      setStatus('error', t('targetInvalidatedMsg', { reason: reasonMessage }));
      if (!cancelBtn.disabled) {
        cancelBtn.focus();
      } else {
        dialogEl.focus();
      }
    }

    function checkPreviewTargetIntegrity() {
      if (isClosed || initialError || targetInvalidated || isSubmitting || submissionFinished) {
        return true;
      }
      if (isReplaceMode) {
        const replaceCheck = composerAdapter.validateComposerForReplace(binding, inComposerSource);
        if (!replaceCheck.ok) {
          invalidateTargetSession(replaceCheck.message);
          return false;
        }
        return true;
      }
      const structCheck = composerAdapter.validateTargetStructure(binding, { allowReplacedFileInput: false });
      if (!structCheck.ok) {
        invalidateTargetSession(structCheck.message);
        return false;
      }
      return true;
    }

    function startTargetWatch() {
      if (isClosed || initialError || targetInvalidated || isSubmitting || submissionFinished) return;
      stopTargetWatch();
      if (typeof MutationObserver !== 'undefined') {
        targetWatchObserver = new MutationObserver((mutations) => {
          if (mutations.every((m) => m.target === host || host.contains(m.target))) {
            return;
          }
          checkPreviewTargetIntegrity();
        });
        targetWatchObserver.observe(document.documentElement || document.body, {
          childList: true,
          subtree: true,
          attributes: true
        });
      }
      targetWatchTimer = setInterval(checkPreviewTargetIntegrity, 150);
    }

    function formatSliceBadge(count) {
      return mergedDividers.size > 0
        ? t('sliceBadgeMerged', { count, outputCount: count - mergedDividers.size })
        : t('sliceBadgeEqual', { count });
    }

    // What to generate: 等分张数 N plus any merged 分割线. outputCount is 切片张数 M = N − merges.
    function currentPlan() {
      const countCheck = parseSliceCountInput(sliceCountInput.value);
      if (!countCheck.ok) return null;
      const dividers = [...mergedDividers].sort((a, b) => a - b);
      return {
        sliceCount: countCheck.value,
        mergedDividers: dividers,
        outputCount: countCheck.value - dividers.length
      };
    }

    function planKey(plan) {
      return `${plan.sliceCount}|${plan.mergedDividers.join(',')}`;
    }

    function describeGeneration(plan) {
      return plan.mergedDividers.length > 0
        ? t('genMerged', { count: plan.sliceCount, outputCount: plan.outputCount })
        : t('genEqual', { count: plan.sliceCount });
    }

    // Disable a control without stranding keyboard focus on it
    function setDisabledKeepingFocus(el, disabled, fallback) {
      if (disabled && shadow.activeElement === el) {
        (fallback.disabled ? dialogEl : fallback).focus();
      }
      el.disabled = disabled;
    }

    function setDividerDisabled(control, disabled) {
      if (disabled && shadow.activeElement === control) {
        parkDividerFocus();
      }
      control.disabled = disabled;
    }

    // Merge / 拆回 / 清除合并 controls follow the merges and the slice-control lock
    function renderMergeControls() {
      const plan = currentPlan();
      const atMinimum = !plan || plan.outputCount <= MIN_SLICE_COUNT;
      const locked = areSliceControlsLocked();
      for (const btn of previewStrip.querySelectorAll('.slice-divider')) {
        setDividerDisabled(btn, locked || atMinimum || mergedDividers.has(Number(btn.getAttribute('data-divider'))));
        btn.title = atMinimum ? t('mergeDividerMinTitle', { min: MIN_SLICE_COUNT }) : t('mergeDividerTitle');
      }
      // A line already split back while the preview regenerates has nothing left to undo
      for (const line of previewStrip.querySelectorAll('.merged-divider')) {
        setDividerDisabled(line, locked || !mergedDividers.has(Number(line.getAttribute('data-divider'))));
      }
      const noMerges = mergedDividers.size === 0;
      setDisabledKeepingFocus(clearMergesBtn, locked || noMerges, sliceCountInput);
      clearMergesBtn.hidden = noMerges;
      setDisabledKeepingFocus(fixCropBtn, locked || !currentResult, previewStrip);
    }

    // Keep the old cards visible but greyed and unsubmittable until the latest generation lands
    function markPreviewStale() {
      currentResult = null;
      currentResultPlanKey = null;
      if (shadow.activeElement === submitBtn) {
        dialogEl.focus();
      }
      submitBtn.disabled = true;
      if (!previewStrip.hidden) {
        previewStrip.setAttribute('aria-busy', 'true');
        cropSummaryEl.setAttribute('aria-busy', 'true');
      }
      setDisabledKeepingFocus(fixCropBtn, true, previewStrip);
    }

    // Merges changed: relabel (dropping any earlier error marking) and re-slice the whole group from the original
    function applyMergeChange(sliceCount) {
      updateSliceCountVisuals({ ok: true, value: sliceCount });
      regenerateFromOriginal();
    }

    function regenerateFromOriginal() {
      const plan = currentPlan();
      if (!plan) return;
      pendingGeneration = null;
      abortActiveTask();
      const token = ++activeTaskToken;
      markPreviewStale();
      scheduleSliceGeneration(currentFile, plan, token);
    }

    function mergeDivider(divider) {
      if (areSliceControlsLocked() || !currentFile) return;
      const plan = currentPlan();
      if (!plan || !Number.isInteger(divider) || divider < 1 || divider >= plan.sliceCount) return;
      if (mergedDividers.has(divider) || plan.outputCount <= MIN_SLICE_COUNT) return;
      if (!checkPreviewTargetIntegrity()) return;
      mergedDividers.add(divider);
      applyMergeChange(plan.sliceCount);
    }

    // 拆回: restore merged 分割线 k, so its merged slice splits back into two
    function unmergeDivider(divider) {
      if (areSliceControlsLocked() || !mergedDividers.has(divider)) return;
      if (!checkPreviewTargetIntegrity()) return;
      mergedDividers.delete(divider);
      applyMergeChange(currentPlan().sliceCount);
    }

    // 清除合并: back to the pure 等分 of the current N (also the way out of a merge that failed to generate)
    function clearMerges() {
      if (areSliceControlsLocked() || mergedDividers.size === 0) return;
      if (!checkPreviewTargetIntegrity()) return;
      mergedDividers.clear();
      applyMergeChange(currentPlan().sliceCount);
    }

    // 调整为不裁边, only on request: when merged slices exist, keeps every merged slice where it is and merges some
    // single 等分 regions around them; otherwise picks the nearest larger 等分张数 X shows whole.
    function fixCarouselCrop() {
      if (areSliceControlsLocked() || !currentResult || !checkPreviewTargetIntegrity()) return;
      const { sourceWidth, sourceHeight, sliceCount } = currentResult;
      const outputAspects = (count, merges) => {
        try {
          return plannedSliceSizes(sourceWidth, sourceHeight, count, merges).map((s) => s.width / s.height);
        } catch {
          return null; // a zero-size slice cannot be generated
        }
      };
      if (mergedDividers.size > 0) {
        const extra = carouselCrop.uncroppedExtraMerges(sliceCount, [...mergedDividers], (merges) =>
          outputAspects(sliceCount, merges)
        );
        if (!extra) {
          setStatus('warning', t('cropUnfixableMerged'));
          return;
        }
        // The button hides once the new preview shows whole: focus waits on the regenerating preview
        previewStrip.focus();
        for (const k of extra) mergedDividers.add(k);
        applyMergeChange(sliceCount);
        return;
      }
      // The smallest count that shows whole, else the smallest without visible crop
      let nextCount = null;
      for (let count = sliceCount + 1; count <= Math.min(MAX_SLICE_COUNT, sourceWidth); count++) {
        const aspects = outputAspects(count, []);
        if (!aspects || carouselCrop.hasVisibleCrop(aspects)) continue;
        if (carouselCrop.showsWhole(aspects)) {
          nextCount = count;
          break;
        }
        nextCount ??= count;
      }
      if (nextCount) {
        // Focus on the button moves to the count when the preview clears
        sliceCountInput.value = String(nextCount);
        handleSliceCountChange();
        return;
      }
      setStatus('warning', t('cropUnfixableMax', { max: MAX_SLICE_COUNT }));
    }

    function areSliceControlsLocked() {
      return (
        isClosed ||
        Boolean(initialError) ||
        targetInvalidated ||
        isSubmitting ||
        submissionFinished ||
        (isReplaceMode && !currentFile)
      );
    }

    function updateSliceCountVisuals(countCheck) {
      const locked = areSliceControlsLocked();
      let nextDecreaseDisabled = locked;
      let nextIncreaseDisabled = locked;
      if (countCheck.ok) {
        const count = countCheck.value;
        sliceCountInput.setAttribute('aria-invalid', 'false');
        sliceCountInput.setAttribute('aria-valuenow', String(count));
        sliceBadge.textContent = formatSliceBadge(count);
        nextDecreaseDisabled = locked || count <= MIN_SLICE_COUNT;
        nextIncreaseDisabled = locked || count >= MAX_SLICE_COUNT;
      } else {
        sliceCountInput.setAttribute('aria-invalid', 'true');
        sliceCountInput.removeAttribute('aria-valuenow');
        sliceBadge.textContent = t('sliceBadgeInvalid');
      }

      const active = shadow.activeElement;
      if (
        (active === decreaseBtn && nextDecreaseDisabled) ||
        (active === increaseBtn && nextIncreaseDisabled) ||
        (presetBtns.includes(active) && locked)
      ) {
        if (!locked && !sliceCountInput.disabled) {
          sliceCountInput.focus();
        } else if (!cancelBtn.disabled) {
          cancelBtn.focus();
        } else {
          dialogEl.focus();
        }
      }

      decreaseBtn.disabled = nextDecreaseDisabled;
      increaseBtn.disabled = nextIncreaseDisabled;
      for (const btn of presetBtns) {
        btn.disabled = locked;
        const presetVal = Number(btn.getAttribute('data-count'));
        btn.setAttribute('aria-pressed', countCheck.ok && countCheck.value === presetVal ? 'true' : 'false');
      }
      renderMergeControls();
    }

    function renderPreview(result) {
      parkDividerFocus();
      revokeObjectUrls();
      previewStrip.innerHTML = '';
      previewStrip.removeAttribute('aria-busy');

      const widths = result.slices.map((s) => s.width);
      const minW = Math.min(...widths);
      const maxW = Math.max(...widths);
      const outH = result.slices[0]?.height ?? 0;
      const widthLabel = minW === maxW ? String(minW) : t('widthRange', { min: minW, max: maxW });
      const sliceDimLabel = `${widthLabel} × ${outH} px`;
      const formatUpper = result.format === 'jpeg' ? 'JPEG' : 'PNG';
      const scaleDesc = result.scaled
        ? t('scaleScaled', { pct: formatScalePercent(result.scale) })
        : t('scaleUnscaled');
      const encodingDesc = result.lossy
        ? t('encodeJpeg', { quality: result.jpegQuality.toFixed(2) })
        : t('encodePng');

      const layoutDesc =
        result.mergedDividers.length > 0
          ? t('layoutMerged', { count: result.sliceCount, outputCount: result.slices.length })
          : t('layoutEqual', { count: result.sliceCount });
      summaryEl.textContent = t('summaryLine', {
        w: result.sourceWidth,
        h: result.sourceHeight,
        count: result.slices.length,
        format: formatUpper,
        layout: layoutDesc,
        dims: sliceDimLabel,
        scale: scaleDesc,
        encode: encodingDesc
      });
      summaryEl.hidden = false;

      // One frame height for the whole group so merged (wider) slices still line up as a continuous strip
      const ratios = result.slices.map((s) => s.width / s.height);
      const maxRatio = Math.max(...ratios);
      const frameHeight = 190 * maxRatio > 260 ? Math.max(8, Math.round(260 / maxRatio)) : 190;

      // 轮播裁边 hint only: it never blocks merging or filling and never changes the slices
      const cropFractions = carouselCrop.carouselCropFractions(ratios);
      const croppedNumbers = cropFractions.flatMap((crop, i) => (crop > 0 ? [i + 1] : []));
      cropSummaryEl.textContent =
        croppedNumbers.length > 0 ? t('cropSummary', { numbers: croppedNumbers }) : '';
      cropRowEl.hidden = croppedNumbers.length === 0;
      cropSummaryEl.removeAttribute('aria-busy');
      fixCropBtn.hidden = !carouselCrop.hasVisibleCrop(ratios);

      const merged = new Set(result.mergedDividers);
      const keptDividers = [];
      for (let k = 1; k < result.sliceCount; k++) {
        if (!merged.has(k)) keptDividers.push(k);
      }

      result.slices.forEach((slice, i) => {
        const url = URL.createObjectURL(slice.file);
        objectUrls.push(url);

        const card = document.createElement('div');
        card.className = 'slice-card';
        card.setAttribute('data-slice-name', slice.fileName);
        card.title = `${slice.fileName} · ${slice.width}×${slice.height} px · ${formatBytes(slice.bytes)}`;

        const frame = document.createElement('div');
        frame.className = 'slice-frame';

        const frameWidth = Math.max(4, Math.round((frameHeight * slice.width) / slice.height));
        frame.style.width = `${frameWidth}px`;
        frame.style.height = `${frameHeight}px`;

        const img = document.createElement('img');
        img.className = 'slice-img';
        img.src = url;
        img.alt = `${slice.fileName} (${slice.width}×${slice.height})`;
        frame.appendChild(img);

        // Before the 拆回 lines, so they stay on top of the marked edges
        if (cropFractions[i] > 0) {
          for (const side of ['left', 'right']) {
            const edge = document.createElement('div');
            edge.className = `carousel-crop-edge carousel-crop-${side}`;
            edge.style.width = `${cropFractions[i] * 50}%`;
            frame.appendChild(edge);
          }
        }

        // A merged slice spans 等分 regions start..end; mark each original 分割线 inside it for 拆回
        const start = i === 0 ? 0 : keptDividers[i - 1];
        const end = i < keptDividers.length ? keptDividers[i] : result.sliceCount;
        const startX = equalSplitX(result.sourceWidth, result.sliceCount, start);
        const spanW = equalSplitX(result.sourceWidth, result.sliceCount, end) - startX;
        const lines = [];
        for (let k = start + 1; k < end; k++) {
          lines.push({ k, x: (frameWidth * (equalSplitX(result.sourceWidth, result.sliceCount, k) - startX)) / spanW });
        }
        lines.forEach(({ k, x }, j) => {
          // Up to 16 px wide, but never past the frame or halfway to a neighbouring line
          const leftRoom = j === 0 ? x : (x - lines[j - 1].x) / 2;
          const rightRoom = j === lines.length - 1 ? frameWidth - x : (lines[j + 1].x - x) / 2;
          const half = Math.min(8, leftRoom, rightRoom);
          const line = document.createElement('button');
          line.type = 'button';
          line.className = 'merged-divider';
          line.setAttribute('data-divider', String(k));
          line.setAttribute('aria-label', t('unmergeDividerAria', { lineIndex: j + 1, sliceIndex: i + 1 }));
          line.title = t('unmergeDividerTitle');
          line.style.left = `${x - half}px`;
          line.style.width = `${2 * half}px`;
          line.innerHTML = '<span class="unmerge-mark" aria-hidden="true">＋</span>';
          line.addEventListener('click', () => unmergeDivider(k));
          frame.appendChild(line);
        });

        card.append(frame);
        if (cropFractions[i] > 0) {
          const cropNote = document.createElement('div');
          cropNote.className = 'carousel-crop-note';
          cropNote.textContent = t('cropCardNote', { desc: describeCrop(cropFractions[i]) });
          card.appendChild(cropNote);
        }
        previewStrip.appendChild(card);

        if (i < result.slices.length - 1) {
          const divider = document.createElement('button');
          divider.type = 'button';
          divider.className = 'slice-divider';
          divider.setAttribute('data-divider', String(keptDividers[i]));
          divider.setAttribute('aria-label', t('mergeDividerAria', { left: i + 1, right: i + 2 }));
          divider.innerHTML = '<span class="divider-mark" aria-hidden="true">×</span>';
          divider.addEventListener('click', () => mergeDivider(Number(divider.getAttribute('data-divider'))));
          previewStrip.appendChild(divider);
        }
      });

      previewStrip.hidden = false;
      renderMergeControls();
      restoreDividerFocus();
    }

    // Keyboard 合并: Delete / Backspace on a focused ×. Enter / Space keep native activation (× 合并, ＋ 拆回);
    // a held key must not repeat on the control focus lands on after the rebuild and undo itself
    function handleDividerKeyDown(event, target) {
      const control = target.closest('.slice-divider, .merged-divider');
      if (!control || !['Delete', 'Backspace', 'Enter', ' '].includes(event.key)) return;
      const isMergeKey = event.key === 'Delete' || event.key === 'Backspace';
      if (isMergeKey || event.repeat) event.preventDefault();
      if (isMergeKey && !event.repeat && control.classList.contains('slice-divider')) {
        mergeDivider(Number(control.getAttribute('data-divider')));
      }
    }

    async function runSliceGeneration(file, plan, token) {
      if (isClosed || targetInvalidated || isSubmitting || submissionFinished || token !== activeTaskToken) {
        return;
      }
      if (!checkPreviewTargetIntegrity()) return;
      abortActiveTask();
      const controller = new AbortController();
      activeAbortController = controller;
      setStatus('busy', describeGeneration(plan));

      try {
        const result = await sliceImageFile(file, plan.sliceCount, {
          mergedDividers: plan.mergedDividers,
          signal: controller.signal,
          isCancelled: () =>
            controller.signal.aborted || isClosed || targetInvalidated || token !== activeTaskToken,
          onProgress(info) {
            if (
              controller.signal.aborted ||
              isClosed ||
              targetInvalidated ||
              token !== activeTaskToken
            ) {
              return;
            }
            if (info.stage === 'decoding') {
              setStatus('busy', t('progressDecoding'));
            } else if (info.stage === 'analyzing') {
              setStatus('busy', t('progressAnalyzing'));
            } else if (info.stage === 'encoding') {
              const formatLabel =
                info.format === 'jpeg'
                  ? t('progressJpegLabel', { quality: info.quality.toFixed(2) })
                  : 'PNG';
              const scaleLabel =
                info.scale < 1 ? t('progressScaleLabel', { pct: formatScalePercent(info.scale) }) : t('progressScaleOriginal');
              setStatus(
                'busy',
                t('progressEncoding', {
                  total: info.totalSlices,
                  round: info.round,
                  scale: scaleLabel,
                  format: formatLabel,
                  index: info.sliceIndex + 1
                })
              );
            }
          }
        });
        if (
          controller.signal.aborted ||
          isClosed ||
          targetInvalidated ||
          token !== activeTaskToken ||
          !result
        ) {
          return;
        }
        if (!checkPreviewTargetIntegrity()) return;

        const latestPlan = currentPlan();
        if (
          !latestPlan ||
          planKey(latestPlan) !== planKey(plan) ||
          result.sliceCount !== plan.sliceCount ||
          result.slices.length !== plan.outputCount
        ) {
          return;
        }

        currentResult = result;
        currentResultPlanKey = planKey(plan);
        // A success clears any earlier 超出原图宽度 / 缩放后零尺寸 error, e.g. after a merge failed and the mode switched back
        updateSliceCountVisuals({ ok: true, value: plan.sliceCount });
        renderPreview(result);
        syncFileGroupState();
        submitBtn.disabled = false;
        setStatus('success', '');
      } catch (err) {
        if (controller.signal.aborted || isClosed || targetInvalidated || token !== activeTaskToken) {
          return;
        }
        clearPreview();
        if (err?.code === 'width-too-small') {
          sliceCountInput.setAttribute('aria-invalid', 'true');
          sliceBadge.textContent = t('sliceBadgeExceedsWidth');
        } else if (err?.code === 'zero-dimension') {
          sliceCountInput.setAttribute('aria-invalid', 'true');
          sliceBadge.textContent = t('sliceBadgeZeroDim');
        }
        const isRecoverableCountErr =
          err?.code === 'width-too-small' ||
          err?.code === 'budget-exceeded' ||
          err?.code === 'zero-dimension';
        if (!isRecoverableCountErr) {
          currentFile = null;
          fileInput.value = '';
          // Merges belong to the dropped 原图
          mergedDividers.clear();
          syncFileGroupState();
          if (isReplaceMode) {
            sliceCountInput.disabled = true;
            updateSliceCountVisuals(parseSliceCountInput(sliceCountInput.value));
            cancelBtn.textContent = t('close');
            setStatus('error', `${err?.message || t('unknownError')} ${t('replaceErrorSuffix')}`);
            cancelBtn.focus();
            return;
          }
          updateSliceCountVisuals(parseSliceCountInput(sliceCountInput.value));
        }
        if (isReplaceMode && isRecoverableCountErr) {
          setStatus('error', `${err?.message || t('countUnavailableFallback')} ${t('replaceCountErrorSuffix')}`);
          return;
        }
        setStatus('error', err?.message || t('unknownErrorRetry'));
      } finally {
        if (activeAbortController === controller) {
          activeAbortController = null;
        }
      }
    }

    function scheduleSliceGeneration(file, plan, token) {
      pendingGeneration = { file, plan, token };
      setStatus('busy', describeGeneration(plan));
      if (activeTaskPromise) {
        return activeTaskPromise;
      }
      activeTaskPromise = (async () => {
        try {
          while (pendingGeneration) {
            const req = pendingGeneration;
            pendingGeneration = null;
            if (
              isClosed ||
              targetInvalidated ||
              isSubmitting ||
              submissionFinished ||
              req.token !== activeTaskToken
            ) {
              continue;
            }
            await runSliceGeneration(req.file, req.plan, req.token);
          }
        } finally {
          activeTaskPromise = null;
        }
      })();
      return activeTaskPromise;
    }

    async function handleSliceCountChange() {
      if (isClosed || isSubmitting || submissionFinished || initialError || targetInvalidated) return;
      if (!checkPreviewTargetIntegrity()) return;

      const previousCount = parseSliceCountInput(lastProcessedCountRaw);
      lastProcessedCountRaw = sliceCountInput.value;
      pendingGeneration = null;
      abortActiveTask();
      const token = ++activeTaskToken;
      const countCheck = parseSliceCountInput(sliceCountInput.value);
      // Merges belong to one 等分张数 N: a new N drops them, re-applying the same N (e.g. its preset) keeps them
      if (!countCheck.ok || countCheck.value !== previousCount.value) {
        mergedDividers.clear();
      }
      clearPreview();
      updateSliceCountVisuals(countCheck);

      if (!countCheck.ok) {
        setStatus('error', countCheck.message);
        return;
      }

      if (!currentFile) {
        setStatus('neutral', isReplaceMode ? t('replaceUnsupported') : '');
        return;
      }

      await scheduleSliceGeneration(currentFile, currentPlan(), token);
    }

    function stepSliceCount(delta) {
      if (isClosed || isSubmitting || submissionFinished || initialError || targetInvalidated) return;
      if (!checkPreviewTargetIntegrity()) return;
      const parsed = parseSliceCountInput(sliceCountInput.value);
      let next;
      if (parsed.ok) {
        next = Math.max(MIN_SLICE_COUNT, Math.min(MAX_SLICE_COUNT, parsed.value + delta));
      } else {
        const trimmed = sliceCountInput.value.trim();
        const numeric = /^-?\d+$/.test(trimmed) ? Number(trimmed) : NaN;
        if (Number.isFinite(numeric)) {
          next = Math.max(MIN_SLICE_COUNT, Math.min(MAX_SLICE_COUNT, numeric));
        } else {
          next = DEFAULT_SLICE_COUNT;
        }
      }
      if (
        parsed.ok &&
        next === parsed.value &&
        sliceCountInput.value === String(next) &&
        (!currentFile || currentResult?.sliceCount === next)
      ) {
        return;
      }
      sliceCountInput.value = String(next);
      handleSliceCountChange();
    }

    async function handleFileChange() {
      if (isClosed || isSubmitting || submissionFinished || initialError || targetInvalidated) return;
      if (!checkPreviewTargetIntegrity()) return;

      pendingGeneration = null;
      abortActiveTask();
      const token = ++activeTaskToken;
      const files = fileInput.files;
      mergedDividers.clear();
      clearPreview();

      if (!files || files.length === 0) {
        currentFile = null;
        syncFileGroupState();
        const countCheck = parseSliceCountInput(sliceCountInput.value);
        updateSliceCountVisuals(countCheck);
        if (!countCheck.ok) {
          setStatus('error', countCheck.message);
        } else {
          setStatus('neutral', '');
        }
        return;
      }

      if (files.length > 1) {
        currentFile = null;
        syncFileGroupState();
        setStatus('error', t('singleFileOnly'));
        return;
      }

      currentFile = files[0];
      syncFileGroupState();
      const countCheck = parseSliceCountInput(sliceCountInput.value);
      updateSliceCountVisuals(countCheck);

      if (!countCheck.ok) {
        setStatus('error', countCheck.message);
        return;
      }

      await scheduleSliceGeneration(currentFile, currentPlan(), token);
    }

    async function handleSubmit() {
      if (isClosed || isSubmitting || submissionFinished || targetInvalidated || !currentResult) return;
      if (!checkPreviewTargetIntegrity()) return;

      const countCheck = parseSliceCountInput(sliceCountInput.value);
      const plan = currentPlan();
      if (
        !plan ||
        currentResultPlanKey !== planKey(plan)
      ) {
        clearPreview();
        updateSliceCountVisuals(countCheck);
        setStatus('error', countCheck.ok ? t('previewMismatch') : countCheck.message);
        return;
      }

      const submittedResult = currentResult;
      const expectedCount = submittedResult.slices.length;

      stopTargetWatch();
      pendingGeneration = null;
      abortActiveTask();
      isSubmitting = true;
      activeTaskToken++;
      dialogEl.focus();
      fileInput.disabled = true;
      sliceCountInput.disabled = true;
      syncFileGroupState();
      decreaseBtn.disabled = true;
      increaseBtn.disabled = true;
      for (const btn of presetBtns) {
        btn.disabled = true;
      }
      renderMergeControls();
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      cancelBtn.disabled = true;
      closeBtn.disabled = true;

      const preValidation = isReplaceMode
        ? composerAdapter.validateComposerForReplace(binding, inComposerSource)
        : composerAdapter.validateTargetComposer(binding);
      if (!preValidation.ok) {
        isSubmitting = false;
        submitBtn.removeAttribute('aria-busy');
        cancelBtn.disabled = false;
        closeBtn.disabled = false;
        if (
          isReplaceMode ||
          preValidation.reason === 'target-lost' ||
          preValidation.reason === 'target-ambiguous' ||
          preValidation.reason === 'not-new-post'
        ) {
          invalidateTargetSession(preValidation.message);
          return;
        }
        fileInput.disabled = false;
        sliceCountInput.disabled = false;
        syncFileGroupState();
        updateSliceCountVisuals(countCheck);
        submitBtn.disabled = false;
        setStatus('error', preValidation.message);
        submitBtn.focus();
        startTargetWatch();
        return;
      }

      const feedbackToken = composerAdapter.nextSubmissionToken(binding);
      let uploadReadyDispatched = false;

      setStatus(
        'busy',
        isReplaceMode
          ? t('submittingReplace', { count: expectedCount })
          : t('submittingInsert', { count: expectedCount })
      );

      const submitCallbacks = {
        onProgress(stage, readyCount, totalExpected) {
          if (isClosed || uploadReadyDispatched) return;
          if (stage === 'removing') {
            setStatus('busy', t('progressRemoving', { total: totalExpected }));
          } else if (stage === 'uploading') {
            setStatus('busy', t('progressUploading', { ready: readyCount, total: totalExpected }));
          } else if (stage === 'partial') {
            setStatus('busy', t('progressPartial', { ready: readyCount, total: totalExpected }));
          } else if (stage === 'verifying') {
            setStatus('busy', t('progressConfirming', { total: totalExpected }));
          }
        },
        onUploadReady(info) {
          uploadReadyDispatched = true;
          isSubmitting = false;
          submissionFinished = true;
          submitBtn.removeAttribute('aria-busy');
          cancelBtn.disabled = false;
          closeBtn.disabled = false;
          const replaceNote = isReplaceMode ? t('replaceNote') : '';
          const draftNote = info.hasDraft ? t('draftNote') : '';
          composerAdapter.showComposerFeedback(binding, {
            token: feedbackToken,
            tone: 'warning',
            message: t('uploadDoneCheckOrder', { count: info.count, replaceNote, draftNote }),
            watchAttachments: false,
            expectedCount: info.count
          });
          retainedSourceFile = null;
          close();
        }
      };

      const outcome = isReplaceMode
        ? await composerAdapter.replaceAttachmentAndSubmitSlices(
            binding,
            inComposerSource,
            submittedResult.slices,
            submitCallbacks
          )
        : await composerAdapter.submitSlicesToComposer(binding, submittedResult.slices, submitCallbacks);

      if (uploadReadyDispatched) {
        if (
          outcome.reason === 'target-lost-during-upload' ||
          outcome.attachmentsCleared ||
          !binding.root ||
          !binding.root.isConnected
        ) {
          composerAdapter.clearComposerFeedback(binding);
          return;
        }
        if (outcome.orderStatus === 'confirmed') {
          composerAdapter.showComposerFeedback(binding, {
            token: feedbackToken,
            tone: 'success',
            message: outcome.message,
            watchAttachments: true,
            expectedCount: outcome.count
          });
        } else if (outcome.orderStatus === 'unconfirmed') {
          composerAdapter.showComposerFeedback(binding, {
            token: feedbackToken,
            tone: 'warning',
            message: outcome.message,
            watchAttachments: true,
            expectedCount: outcome.count
          });
        } else if (outcome.orderStatus === 'changed') {
          composerAdapter.showComposerFeedback(binding, {
            token: feedbackToken,
            tone: 'warning',
            message: outcome.message,
            watchAttachments: true,
            alreadyInvalidated: true,
            expectedCount: outcome.count
          });
        } else {
          composerAdapter.showComposerFeedback(binding, {
            token: feedbackToken,
            tone: 'error',
            message: outcome.message,
            watchAttachments: true,
            alreadyInvalidated: outcome.orderStatus !== 'mismatch',
            expectedCount: outcome.count || expectedCount
          });
        }
        return;
      }

      isSubmitting = false;
      submitBtn.removeAttribute('aria-busy');
      cancelBtn.disabled = false;
      closeBtn.disabled = false;

      if (outcome.ok) {
        submissionFinished = true;
        submitBtn.disabled = true;
        submitBtn.textContent = isReplaceMode ? t('submitReplaced') : t('submitInserted');
        cancelBtn.textContent = t('close');
        setStatus('success', outcome.message);
        cancelBtn.focus();
      } else {
        // Keep submitBtn locked after dispatch to avoid auto-retrying or double-appending partial results
        if (
          outcome.reason === 'target-lost-during-upload' ||
          outcome.reason === 'target-lost-during-remove' ||
          outcome.reason === 'target-lost-after-remove'
        ) {
          targetInvalidated = true;
        }
        submissionFinished = true;
        submitBtn.disabled = true;
        const isUnconfirmedStatus = outcome.reason === 'upload-status-unconfirmed';
        submitBtn.textContent = isUnconfirmedStatus ? t('submitUnconfirmed') : t('submitFailed');
        cancelBtn.textContent = t('close');

        if (isReplaceMode && (outcome.originalRemoved || outcome.originalRemovalUncertain)) {
          retainedSourceFile = currentFile || inComposerSource?.sourceFile || null;
          const countNow =
            typeof outcome.currentAttachmentCount === 'number'
              ? outcome.currentAttachmentCount
              : composerAdapter.countCurrentAttachments(binding);
          const retainedGuide = retainedSourceFile ? t('retainedGuide') : t('manualCheckGuide');
          const statusPrefix = outcome.originalRemoved
            ? t('postRemoveConfirmed', { count: countNow })
            : t('postRemoveUncertain', { count: countNow });
          const postRemoveMsg = t('postRemoveFull', {
            prefix: statusPrefix,
            message: outcome.message,
            guide: retainedGuide
          });
          if (retainedSourceFile) {
            downloadRetainedBtn.hidden = false;
            downloadRetainedBtn.disabled = false;
          }
          setStatus(isUnconfirmedStatus ? 'warning' : 'error', postRemoveMsg);
        } else {
          setStatus(isUnconfirmedStatus ? 'warning' : 'error', outcome.message);
        }
        cancelBtn.focus();
      }
    }

    function clearRetainedDownload() {
      if (retainedDownloadTimer) {
        clearTimeout(retainedDownloadTimer);
        retainedDownloadTimer = null;
      }
      if (retainedDownloadUrl) {
        try {
          URL.revokeObjectURL(retainedDownloadUrl);
        } catch {
          // ignore
        }
        retainedDownloadUrl = null;
      }
    }

    function handleDownloadRetainedSource() {
      if (isClosed || !retainedSourceFile) return;
      clearRetainedDownload();
      retainedDownloadUrl = URL.createObjectURL(retainedSourceFile);
      const a = document.createElement('a');
      a.href = retainedDownloadUrl;
      a.download = retainedSourceFile.name || inComposerSource?.fileName || 'source-image.png';
      a.style.display = 'none';
      shadow.appendChild(a);
      a.click();
      a.remove();
      retainedDownloadTimer = setTimeout(() => {
        clearRetainedDownload();
      }, 30000);
    }

    function getFocusableElements() {
      return Array.from(
        dialogEl.querySelectorAll('button:not(:disabled), input:not(:disabled), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hidden && !el.closest('[hidden]'));
    }

    // Tab from the strip parked mid-rebuild continues from 分割线 k, as if its control still had focus
    function besideParkedDivider(focusables, backward) {
      const isAfter = (el) =>
        previewStrip.contains(el)
          ? Number(el.getAttribute('data-divider')) > focusedDivider
          : Boolean(previewStrip.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      return backward ? focusables.findLast((el) => !isAfter(el)) : focusables.find(isAfter);
    }

    function handleTab(event) {
      const focusables = getFocusableElements();
      const active = shadow.activeElement;
      // The dialog itself (e.g. after a click on its text) is outside the ring like the page is
      const offRing = active === dialogEl || !dialogEl.contains(active);
      let target = null;
      if (focusables.length === 0) {
        target = dialogEl;
      } else if (active === previewStrip && focusedDivider !== null) {
        target = besideParkedDivider(focusables, event.shiftKey);
      } else if (event.shiftKey) {
        if (offRing || active === focusables[0]) target = focusables.at(-1);
      } else if (offRing || active === focusables.at(-1)) {
        target = focusables[0];
      }
      if (target) {
        event.preventDefault();
        target.focus();
      }
    }

    // Every key event while the window is open, from key-shield.js (which keeps them all away from X)
    function handleKey(event) {
      if (event.type !== 'keydown') return;
      const target = event.composedPath()[0];
      if (event.key === 'Escape') {
        event.preventDefault();
        if (!isSubmitting) {
          close();
        }
      } else if (event.key === 'Tab') {
        handleTab(event);
      } else if (target === sliceCountInput && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        event.preventDefault();
        stepSliceCount(event.key === 'ArrowUp' ? 1 : -1);
      } else if (previewStrip.contains(target)) {
        handleDividerKeyDown(event, target);
      }
    }

    function isElementInAnyComposerControl(el) {
      if (!el || el === document.body || el === document.documentElement) return false;
      const discovered = composerAdapter.discoverComposers(document);
      if (discovered.some((c) => c.root.contains(el))) {
        return true;
      }
      return Boolean(
        el.closest?.(
          '[data-composer-id], [data-testid^="tweetTextarea_"], [role="textbox"][contenteditable="true"], [data-testid="toolBar"], [data-testid="tweetButtonInline"], [data-testid="tweetButton"], [data-x-slicer-entry="true"]'
        )
      );
    }

    function captureFocusStateBeforeClose() {
      const active = document.activeElement;
      const focusWasInModal = Boolean(
        active === host ||
          (active && host.contains(active)) ||
          (shadow && shadow.activeElement)
      );
      const focusWasLost = !active || active === document.body || active === document.documentElement;
      return { activeBefore: active, focusWasInModal, focusWasLost };
    }

    function restoreFocusToTarget(focusState = {}) {
      const { activeBefore = null, focusWasInModal = true, focusWasLost = false } = focusState;
      const targetStillValid =
        !targetInvalidated &&
        composerAdapter.validateTargetStructure(binding, { allowReplacedFileInput: true }).ok;

      const activeAfterRemove = document.activeElement;
      const droppedToDocumentAfterRemove =
        !activeAfterRemove ||
        activeAfterRemove === document.body ||
        activeAfterRemove === document.documentElement;

      const shouldRestore = focusWasInModal || focusWasLost || droppedToDocumentAfterRemove;

      if (targetStillValid) {
        if (!shouldRestore && activeBefore && activeBefore.isConnected) {
          return;
        }
        if (
          triggerButton &&
          triggerButton.isConnected &&
          binding.root.contains(triggerButton) &&
          composerAdapter.isElementVisible(triggerButton)
        ) {
          triggerButton.focus();
          return;
        }
        const entryBtn = binding.root.querySelector('button[data-x-slicer-entry="true"]');
        if (entryBtn && composerAdapter.isElementVisible(entryBtn)) {
          entryBtn.focus();
          return;
        }
        if (binding.textbox && binding.textbox.isConnected && composerAdapter.isElementVisible(binding.textbox)) {
          binding.textbox.focus();
          return;
        }
      }

      const active = document.activeElement;
      if (active && typeof active.blur === 'function' && isElementInAnyComposerControl(active)) {
        active.blur();
      }
    }

    function close() {
      if (isClosed || isSubmitting) return;
      const focusState = captureFocusStateBeforeClose();
      isClosed = true;
      activeTaskToken++;
      pendingGeneration = null;
      abortActiveTask();
      stopTargetWatch();
      if (XSlicer.slicerKeyHandler === handleKey) {
        XSlicer.slicerKeyHandler = null;
      }
      clearRetainedDownload();
      retainedSourceFile = null;
      if (inComposerSource) {
        inComposerSource.sourceFile = null;
        inComposerSource.slotElement = null;
        inComposerSource.imgElement = null;
        inComposerSource.removeButton = null;
      }
      currentFile = null;
      fileInput.value = '';
      clearPreview();
      host.remove();
      restoreFocusToTarget(focusState);
      if (typeof onClose === 'function') {
        onClose();
      }
    }

    fileInput.addEventListener('change', handleFileChange);
    fileGroupEl.addEventListener('dragenter', () => {
      if (!fileInput.disabled) fileGroupEl.classList.add('is-dragover');
    });
    fileGroupEl.addEventListener('dragleave', (event) => {
      if (!fileGroupEl.contains(event.relatedTarget)) {
        fileGroupEl.classList.remove('is-dragover');
      }
    });
    fileGroupEl.addEventListener('drop', () => {
      fileGroupEl.classList.remove('is-dragover');
    });
    sliceCountInput.addEventListener('input', handleSliceCountChange);
    sliceCountInput.addEventListener('change', () => {
      if (sliceCountInput.value !== lastProcessedCountRaw) {
        handleSliceCountChange();
      }
    });
    decreaseBtn.addEventListener('click', () => stepSliceCount(-1));
    increaseBtn.addEventListener('click', () => stepSliceCount(1));
    for (const btn of presetBtns) {
      btn.addEventListener('click', () => {
        if (isClosed || isSubmitting || submissionFinished || initialError || targetInvalidated) return;
        const targetCount = Number(btn.getAttribute('data-count'));
        if (!Number.isInteger(targetCount)) return;
        const parsed = parseSliceCountInput(sliceCountInput.value);
        if (
          parsed.ok &&
          parsed.value === targetCount &&
          sliceCountInput.value === String(targetCount) &&
          (!currentFile || currentResult?.sliceCount === targetCount)
        ) {
          return;
        }
        sliceCountInput.value = String(targetCount);
        handleSliceCountChange();
      });
    }
    previewStrip.addEventListener('focusin', revealFocusedDivider);
    clearMergesBtn.addEventListener('click', clearMerges);
    fixCropBtn.addEventListener('click', fixCarouselCrop);
    downloadRetainedBtn.addEventListener('click', handleDownloadRetainedSource);
    closeBtn.addEventListener('click', close);
    cancelBtn.addEventListener('click', close);
    submitBtn.addEventListener('click', handleSubmit);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop && !isSubmitting) {
        close();
      }
    });
    XSlicer.slicerKeyHandler = handleKey;

    if (initialError) {
      fileInput.disabled = true;
      sliceCountInput.disabled = true;
      syncFileGroupState();
      updateSliceCountVisuals({ ok: true, value: DEFAULT_SLICE_COUNT });
      cancelBtn.textContent = t('close');
      setStatus('error', initialError);
      cancelBtn.focus();
    } else if (isReplaceMode) {
      fileInput.disabled = true;
      syncFileGroupState();
      const sourceName = inComposerSource.fileName || 'composer-image';
      const dimText =
        inComposerSource.naturalWidth > 0 && inComposerSource.naturalHeight > 0
          ? ` · ${inComposerSource.naturalWidth}×${inComposerSource.naturalHeight}`
          : '';
      sourceBannerEl.hidden = false;
      sourceBannerEl.textContent = t('sourceBanner', { name: sourceName, dimText });
      sourceBannerEl.title = sourceBannerEl.textContent;
      updateSliceCountVisuals({ ok: true, value: DEFAULT_SLICE_COUNT });
      sliceCountInput.focus();
      startTargetWatch();
      scheduleSliceGeneration(inComposerSource.sourceFile, currentPlan(), ++activeTaskToken);
    } else {
      syncFileGroupState();
      updateSliceCountVisuals({ ok: true, value: DEFAULT_SLICE_COUNT });
      setStatus('neutral', '');
      fileInput.focus();
      startTargetWatch();
    }

    return {
      close
    };
  }

  XSlicer.modalUi = {
    createSlicerModal
  };
})();

(() => {
  'use strict';

  const XSlicer = (globalThis.XSlicer = globalThis.XSlicer || {});
  const { composerAdapter, modalUi, i18n } = XSlicer;
  const t = (key, vars) => (i18n ? i18n.t(key, vars) : key);

  const ENTRY_ATTR = 'data-x-slicer-entry';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const LIGHT_ICON_COLOR = 'rgb(15, 20, 25)';
  const DARK_ICON_COLOR = 'rgb(239, 243, 244)';
  const LIGHT_BORDER_COLOR = 'rgb(207, 217, 222)';
  const DARK_BORDER_COLOR = 'rgb(83, 100, 113)';
  const LIGHT_HOVER_BG = 'rgba(15, 20, 25, 0.08)';
  const LIGHT_ACTIVE_BG = 'rgba(15, 20, 25, 0.14)';
  const DARK_HOVER_BG = 'rgba(239, 243, 244, 0.1)';
  const DARK_ACTIVE_BG = 'rgba(239, 243, 244, 0.16)';
  const FOCUS_RING_SHADOW = '0 0 0 2px rgba(29, 155, 240, 0.55)';
  const ICON_SIZE_PX = 14;
  const ENTRY_BUTTON_SIZE_PX = 24;

  const composerBindings = new WeakMap();
  const buttonStates = new WeakMap();
  let activeModal = null;
  let isPreparingModal = false;
  let syncScheduled = false;

  function parseRgbaColor(value) {
    if (!value || typeof value !== 'string') return null;
    const match = value.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
    if (!match) return null;
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
      a: match[4] === undefined ? 1 : Number(match[4])
    };
  }

  function isDarkPageTheme() {
    try {
      const candidates = [document.body, document.documentElement];
      for (const el of candidates) {
        if (!el) continue;
        const parsed = parseRgbaColor(getComputedStyle(el).backgroundColor);
        if (parsed && parsed.a > 0.05) {
          const luminance = (0.299 * parsed.r + 0.587 * parsed.g + 0.114 * parsed.b) / 255;
          return luminance < 0.45;
        }
      }
    } catch {
      // ignore
    }
    return false;
  }

  function resolveToolbarTheme() {
    const dark = isDarkPageTheme();
    return {
      dark,
      iconColor: dark ? DARK_ICON_COLOR : LIGHT_ICON_COLOR,
      borderColor: dark ? DARK_BORDER_COLOR : LIGHT_BORDER_COLOR,
      hoverBg: dark ? DARK_HOVER_BG : LIGHT_HOVER_BG,
      activeBg: dark ? DARK_ACTIVE_BG : LIGHT_ACTIVE_BG
    };
  }

  function createScissorsSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.style.cssText = [
      `width: ${ICON_SIZE_PX}px`,
      `height: ${ICON_SIZE_PX}px`,
      'display: block',
      'pointer-events: none',
      'flex-shrink: 0'
    ].join(';');

    const group = document.createElementNS(SVG_NS, 'g');

    const topRing = document.createElementNS(SVG_NS, 'circle');
    topRing.setAttribute('cx', '6.25');
    topRing.setAttribute('cy', '7');
    topRing.setAttribute('r', '2.75');

    const bottomRing = document.createElementNS(SVG_NS, 'circle');
    bottomRing.setAttribute('cx', '6.25');
    bottomRing.setAttribute('cy', '17');
    bottomRing.setAttribute('r', '2.75');

    const lowerBlade = document.createElementNS(SVG_NS, 'path');
    lowerBlade.setAttribute('d', 'M8.4 8.75L19.75 17.85');

    const upperBlade = document.createElementNS(SVG_NS, 'path');
    upperBlade.setAttribute('d', 'M8.4 15.25L19.75 6.15');

    group.append(topRing, bottomRing, lowerBlade, upperBlade);
    svg.appendChild(group);
    return svg;
  }

  function setStyleIfChanged(el, prop, value) {
    if (el && el.style[prop] !== value) {
      el.style[prop] = value;
    }
  }

  function applyButtonVisualState(btn) {
    const state = buttonStates.get(btn);
    if (!state) return;
    const { theme, hovered, pressed, focusVisible } = state;
    const nextBg = pressed
      ? theme.activeBg
      : hovered
        ? theme.hoverBg
        : 'rgba(0, 0, 0, 0)';
    const nextShadow = focusVisible ? FOCUS_RING_SHADOW : 'none';
    setStyleIfChanged(btn, 'color', theme.iconColor);
    setStyleIfChanged(btn, 'borderColor', theme.borderColor);
    setStyleIfChanged(btn, 'backgroundColor', nextBg);
    setStyleIfChanged(btn, 'boxShadow', nextShadow);
  }

  function syncButtonLabels(btn) {
    const nextAria = t('entryAriaLabel');
    const nextTitle = t('entryTitle');
    if (btn.getAttribute('aria-label') !== nextAria) {
      btn.setAttribute('aria-label', nextAria);
    }
    if (btn.title !== nextTitle) {
      btn.title = nextTitle;
    }
  }

  function syncButtonTheme(btn) {
    const state = buttonStates.get(btn);
    if (!state) return;
    state.theme = resolveToolbarTheme();
    applyButtonVisualState(btn);
    syncButtonLabels(btn);
  }

  function createEntryButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute(ENTRY_ATTR, 'true');
    syncButtonLabels(btn);
    btn.style.cssText = [
      'appearance: none',
      `border: 1px solid ${LIGHT_BORDER_COLOR}`,
      'background-color: rgba(0, 0, 0, 0)',
      `color: ${LIGHT_ICON_COLOR}`,
      'border-radius: 9999px',
      `width: ${ENTRY_BUTTON_SIZE_PX}px`,
      `height: ${ENTRY_BUTTON_SIZE_PX}px`,
      `min-width: ${ENTRY_BUTTON_SIZE_PX}px`,
      `min-height: ${ENTRY_BUTTON_SIZE_PX}px`,
      'padding: 0',
      'margin: 0',
      'box-sizing: border-box',
      'cursor: pointer',
      'outline: none',
      'display: inline-flex',
      'align-items: center',
      'justify-content: center',
      'vertical-align: middle',
      'flex: 0 0 auto',
      'user-select: none',
      'transition: background-color 0.2s, box-shadow 0.2s, border-color 0.2s'
    ].join(';');

    btn.appendChild(createScissorsSvg());

    const state = {
      theme: resolveToolbarTheme(),
      hovered: false,
      pressed: false,
      focusVisible: false
    };
    buttonStates.set(btn, state);
    applyButtonVisualState(btn);

    btn.addEventListener('pointerenter', () => {
      state.hovered = true;
      syncButtonTheme(btn);
    });
    btn.addEventListener('pointerleave', () => {
      state.hovered = false;
      state.pressed = false;
      applyButtonVisualState(btn);
    });
    btn.addEventListener('pointerdown', () => {
      state.pressed = true;
      applyButtonVisualState(btn);
    });
    btn.addEventListener('pointerup', () => {
      state.pressed = false;
      applyButtonVisualState(btn);
    });
    btn.addEventListener('focus', () => {
      try {
        state.focusVisible = btn.matches(':focus-visible');
      } catch {
        state.focusVisible = true;
      }
      applyButtonVisualState(btn);
    });
    btn.addEventListener('blur', () => {
      state.focusVisible = false;
      state.pressed = false;
      applyButtonVisualState(btn);
    });

    btn.addEventListener('click', async (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (activeModal || isPreparingModal) {
        return;
      }

      const currentBinding = composerBindings.get(btn);
      if (!currentBinding) return;

      isPreparingModal = true;
      try {
        // Freeze an immutable snapshot for this modal session so DOM sync never alters bound target refs
        const snapshot = composerAdapter.createBindingSnapshot(currentBinding);
        const session = await composerAdapter.prepareComposerModalSession(snapshot);
        if (activeModal) {
          return;
        }
        activeModal = modalUi.createSlicerModal({
          binding: snapshot,
          triggerButton: btn,
          mode: session.ok ? session.mode : 'local-file',
          inComposerSource: session.ok ? session.inComposerSource : null,
          initialError: session.ok ? null : session.message,
          onClose() {
            activeModal = null;
          }
        });
      } finally {
        isPreparingModal = false;
      }
    });

    return btn;
  }

  function findDirectChildContaining(parent, descendant) {
    if (!parent || !descendant || !parent.contains(descendant)) return null;
    let node = descendant;
    while (node && node.parentElement !== parent) {
      node = node.parentElement;
    }
    return node && node.parentElement === parent ? node : null;
  }

  function readMarginTop(el) {
    if (!el) return '0px';
    try {
      return getComputedStyle(el).marginTop || '0px';
    } catch {
      return '0px';
    }
  }

  function placeEntryButton(composer, entryBtn) {
    const toolbar = composer.toolbar && composer.root.contains(composer.toolbar) ? composer.toolbar : null;

    if (toolbar) {
      const postChild = findDirectChildContaining(toolbar, composer.tweetButton);
      if (postChild) {
        const marginTop = readMarginTop(postChild);
        setStyleIfChanged(entryBtn, 'margin', `${marginTop} 10px 0px 4px`);
        if (entryBtn.parentElement !== toolbar || entryBtn.nextElementSibling !== postChild) {
          toolbar.insertBefore(entryBtn, postChild);
        }
        return;
      }
      setStyleIfChanged(entryBtn, 'margin', '0px 8px 0px 4px');
      if (entryBtn.parentElement !== toolbar) {
        toolbar.appendChild(entryBtn);
      }
      return;
    }

    if (composer.tweetButton.parentElement) {
      const marginTop = readMarginTop(composer.tweetButton);
      setStyleIfChanged(entryBtn, 'margin', `${marginTop} 8px 0px 4px`);
      if (entryBtn.parentElement !== composer.tweetButton.parentElement) {
        composer.tweetButton.parentElement.insertBefore(entryBtn, composer.tweetButton);
      }
    } else if (entryBtn.parentElement !== composer.root) {
      setStyleIfChanged(entryBtn, 'margin', '0px 8px 0px 4px');
      composer.root.appendChild(entryBtn);
    }
  }

  function mountEntryForComposer(composer) {
    const existingBtns = Array.from(composer.root.querySelectorAll(`button[${ENTRY_ATTR}="true"]`));
    let validBtn = null;
    for (const btn of existingBtns) {
      const bound = composerBindings.get(btn);
      if (!validBtn && bound && bound.root === composer.root) {
        bound.textbox = composer.textbox;
        bound.fileInput = composer.fileInput;
        bound.tweetButton = composer.tweetButton;
        bound.toolbar = composer.toolbar;
        validBtn = btn;
      } else {
        btn.remove();
      }
    }
    if (validBtn) {
      placeEntryButton(composer, validBtn);
      syncButtonTheme(validBtn);
      return;
    }

    const entryBtn = createEntryButton();
    composerBindings.set(entryBtn, { ...composer });
    placeEntryButton(composer, entryBtn);
    syncButtonTheme(entryBtn);
  }

  function syncComposers() {
    syncScheduled = false;
    composerAdapter.syncCapturedMediaState(document);
    const composers = composerAdapter.discoverComposers(document);
    const validRoots = new Set(composers.map((c) => c.root));
    for (const composer of composers) {
      mountEntryForComposer(composer);
    }
    const allEntryButtons = Array.from(document.querySelectorAll(`button[${ENTRY_ATTR}="true"]`));
    for (const btn of allEntryButtons) {
      const bound = composerBindings.get(btn);
      if (!bound || !validRoots.has(bound.root) || !bound.root.contains(btn)) {
        btn.remove();
      }
    }
  }

  function scheduleSync() {
    if (syncScheduled) return;
    syncScheduled = true;
    queueMicrotask(syncComposers);
  }

  function init() {
    composerAdapter.installInputCaptureListeners(document);
    syncComposers();
    const observer = new MutationObserver(() => {
      scheduleSync();
    });
    observer.observe(document.documentElement || document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-x-composer-kind', 'data-composer-id', 'aria-label', 'hidden']
    });
    const themeObserver = new MutationObserver(() => {
      scheduleSync();
    });
    if (document.documentElement) {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['style', 'class', 'lang']
      });
    }
    if (document.body) {
      themeObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['style', 'class']
      });
    }
    window.addEventListener('resize', scheduleSync, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();

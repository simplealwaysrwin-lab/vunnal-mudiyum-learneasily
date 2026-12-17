/**
 * Dedicated 10th Standard English Grammar Section UI (Samacheer Kalvi)
 * Standalone interactive hub + topic reader + self-test + Teacher Voice Narration
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'vm_eng_grammar_progress_v1';

  const state = {
    activeTopicId: null,
    searchQuery: '',
    revealed: {},     // { qId: true }
    selections: {},   // { topicId: { qId: optIdx } }
    submitted: {},    // { topicId: { score, total, ts, answers: { qId: optIdx } } }
    speaking: false,
    paused: false,
    speakingTag: null // e.g. 'narration:tenses' | 'q:pos_p1'
  };

  function getData() {
    return (global.ENGLISH_GRAMMAR_DATA && Array.isArray(global.ENGLISH_GRAMMAR_DATA.topics))
      ? global.ENGLISH_GRAMMAR_DATA
      : { title: '10th Standard – English Grammar', subtitle: '', topics: [] };
  }

  function loadProgress() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (raw && typeof raw === 'object') {
        if (raw.submitted && typeof raw.submitted === 'object') state.submitted = raw.submitted;
        if (raw.selections && typeof raw.selections === 'object') state.selections = raw.selections;
      }
    } catch (e) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        submitted: state.submitted,
        selections: state.selections
      }));
    } catch (e) {}
  }

  loadProgress();

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function injectStyles() {
    if (document.getElementById('engGrammarStyles')) return;
    const style = document.createElement('style');
    style.id = 'engGrammarStyles';
    style.textContent = `
      .eg-wrap { max-width: 980px; margin: 0 auto; padding: 6px 0 88px; display: flex; flex-direction: column; gap: 16px; }
      .eg-hero {
        background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 55%, #059669 100%);
        color: #fff;
        border-radius: 18px;
        padding: 20px 22px;
        box-shadow: 0 10px 28px rgba(30, 58, 138, 0.22);
      }
      .eg-hero-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
      .eg-kicker {
        display: inline-flex; align-items: center; gap: 6px;
        background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.3);
        padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 800; letter-spacing: 0.4px;
        text-transform: uppercase; margin-bottom: 8px;
      }
      .eg-hero h2 { margin: 0; font-size: clamp(20px, 4vw, 26px); font-weight: 800; line-height: 1.2; color: #fff; }
      .eg-hero p { margin: 6px 0 0; font-size: 13.5px; color: #e0f2fe; line-height: 1.5; max-width: 680px; }
      .eg-hero-actions { display: flex; gap: 8px; flex-wrap: wrap; }
      .eg-ghost-btn {
        background: rgba(255,255,255,0.16); color: #fff; border: 1px solid rgba(255,255,255,0.35);
        border-radius: 10px; padding: 8px 13px; font-size: 12.5px; font-weight: 800; cursor: pointer;
        display: inline-flex; align-items: center; gap: 6px; transition: background 0.15s;
      }
      .eg-ghost-btn:hover { background: rgba(255,255,255,0.28); }
      .eg-stats-row { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
      .eg-stat-pill {
        background: rgba(15, 23, 42, 0.24); border: 1px solid rgba(255,255,255,0.2);
        border-radius: 10px; padding: 7px 12px; font-size: 12.5px; font-weight: 700; color: #f8fafc;
      }
      .eg-search-bar {
        display: flex; align-items: center; gap: 10px;
        background: var(--bg-card, #fff); border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 12px; padding: 8px 14px;
      }
      .eg-search-bar input {
        flex: 1; border: none; outline: none; background: transparent;
        font-size: 14px; color: var(--text-main, #0f172a); font-weight: 600;
      }
      .eg-topic-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 14px; }
      .eg-topic-card {
        background: var(--bg-card, #fff); border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 16px; padding: 18px; cursor: pointer;
        display: flex; flex-direction: column; gap: 10px;
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
        transition: transform 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease;
      }
      .eg-topic-card:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(15, 23, 42, 0.1); border-color: #2563eb; }
      .eg-topic-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
      .eg-topic-icon {
        width: 46px; height: 46px; border-radius: 13px; display: flex; align-items: center; justify-content: center;
        font-size: 24px; color: #fff; flex-shrink: 0;
      }
      .eg-score-badge {
        font-size: 11.5px; font-weight: 800; padding: 4px 10px; border-radius: 999px;
        background: #dcfce7; color: #166534; border: 1px solid #86efac;
      }
      .eg-score-badge.todo { background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe; }
      .eg-topic-title { margin: 0; font-size: 17px; font-weight: 800; color: var(--text-main, #0f172a); line-height: 1.3; }
      .eg-topic-desc { margin: 0; font-size: 13px; color: var(--text-muted, #64748b); line-height: 1.5; flex: 1; }
      .eg-chip-row { display: flex; flex-wrap: wrap; gap: 6px; }
      .eg-chip {
        font-size: 11.5px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
        background: var(--bg-page, #f1f5f9); color: var(--text-main, #334155);
        border: 1px solid var(--border, #e2e8f0);
      }
      .eg-open-cta {
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        margin-top: 2px; padding: 9px 14px; border-radius: 10px; border: none;
        color: #fff; font-size: 13px; font-weight: 800; cursor: pointer;
      }
      .eg-topic-nav { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
      .eg-pill-btn {
        background: var(--bg-card, #fff); color: var(--text-main, #1e293b);
        border: 1.5px solid var(--border, #cbd5e1); border-radius: 999px;
        padding: 7px 14px; font-size: 12.5px; font-weight: 800; cursor: pointer;
        transition: all 0.15s;
      }
      .eg-pill-btn:hover { border-color: #2563eb; color: #2563eb; }
      .eg-pill-btn.active { background: #2563eb; color: #fff; border-color: #2563eb; }
      .eg-jump-bar {
        display: flex; gap: 7px; flex-wrap: wrap;
        background: var(--bg-card, #fff); border: 1px solid var(--border, #e2e8f0);
        border-radius: 12px; padding: 8px 10px;
      }
      .eg-jump-btn {
        background: var(--bg-page, #f8fafc); color: var(--text-main, #334155);
        border: 1px solid var(--border, #e2e8f0); border-radius: 8px;
        padding: 6px 11px; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .eg-jump-btn:hover { background: #dbeafe; color: #1e40af; border-color: #93c5fd; }
      .eg-card {
        background: var(--bg-card, #fff); border: 1.5px solid var(--border, #e2e8f0);
        border-radius: 16px; padding: 18px 20px;
        box-shadow: 0 3px 14px rgba(15, 23, 42, 0.045);
      }
      .eg-card-head {
        display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
        border-bottom: 1.5px solid var(--border, #e2e8f0); padding-bottom: 10px; margin-bottom: 14px;
      }
      .eg-card-head h3 { margin: 0; font-size: 18px; font-weight: 800; color: var(--text-main, #0f172a); }
      .eg-sub-badge {
        font-size: 11.5px; font-weight: 800; padding: 4px 10px; border-radius: 999px;
        background: #dbeafe; color: #1e40af;
      }
      .eg-desc { font-size: 14.5px; color: var(--text-main, #1e293b); line-height: 1.65; margin: 0 0 12px; }
      .eg-points { margin: 8px 0 14px 20px; padding: 0; display: flex; flex-direction: column; gap: 6px; }
      .eg-points li { font-size: 14px; font-weight: 600; color: var(--text-main, #1e293b); line-height: 1.55; }
      .eg-table-wrap { width: 100%; overflow-x: auto; border-radius: 12px; border: 1px solid var(--border, #cbd5e1); }
      .eg-table { width: 100%; border-collapse: collapse; min-width: 480px; font-size: 13.5px; }
      .eg-table th {
        background: #1e3a8a; color: #fff; font-weight: 800; text-align: left;
        padding: 10px 13px; border-bottom: 2px solid #1d4ed8;
      }
      .eg-table td {
        padding: 10px 13px; border-bottom: 1px solid var(--border, #e2e8f0);
        color: var(--text-main, #1e293b); line-height: 1.45;
      }
      .eg-table tbody tr:nth-child(even) { background: rgba(37, 99, 235, 0.04); }
      .eg-table tbody tr:last-child td { border-bottom: none; }
      .eg-table td:first-child { font-weight: 800; color: #1d4ed8; }
      .eg-rules-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; margin-top: 12px; }
      .eg-rule-card {
        background: var(--bg-page, #f8fafc); border: 1px solid var(--border, #cbd5e1);
        border-left: 4px solid #059669; border-radius: 12px; padding: 12px 14px;
        display: flex; flex-direction: column; gap: 6px;
      }
      .eg-rule-title { font-size: 14px; font-weight: 800; color: var(--text-main, #0f172a); display: flex; align-items: center; gap: 6px; }
      .eg-rule-label {
        display: inline-flex; align-items: center; justify-content: center;
        width: 22px; height: 22px; border-radius: 6px; background: #059669; color: #fff; font-size: 12px; font-weight: 800;
        flex-shrink: 0;
      }
      .eg-formula {
        font-size: 12.5px; font-weight: 700; color: #065f46;
        background: #dcfce7; border: 1px solid #86efac; border-radius: 8px; padding: 6px 9px;
      }
      .eg-examples { margin: 2px 0 0 18px; padding: 0; font-size: 13px; color: var(--text-main, #334155); line-height: 1.5; }
      .eg-q-list { display: flex; flex-direction: column; gap: 11px; }
      .eg-q-item {
        background: var(--bg-page, #f8fafc); border: 1px solid var(--border, #e2e8f0);
        border-radius: 12px; padding: 13px 15px;
      }
      .eg-q-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      .eg-q-num {
        display: inline-flex; align-items: center; justify-content: center;
        min-width: 26px; height: 26px; border-radius: 8px; background: #2563eb; color: #fff;
        font-size: 12.5px; font-weight: 800; margin-right: 8px; flex-shrink: 0;
      }
      .eg-q-prompt { font-size: 13px; font-weight: 700; color: var(--text-muted, #64748b); }
      .eg-q-sentence { font-size: 15px; font-weight: 800; color: var(--text-main, #0f172a); margin-top: 3px; line-height: 1.45; }
      .eg-q-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 9px; }
      .eg-mini-btn {
        background: var(--bg-card, #fff); color: var(--text-main, #1e293b);
        border: 1px solid var(--border, #cbd5e1); border-radius: 8px;
        padding: 5px 11px; font-size: 12px; font-weight: 700; cursor: pointer;
        display: inline-flex; align-items: center; gap: 5px;
      }
      .eg-mini-btn:hover { border-color: #2563eb; color: #2563eb; }
      .eg-mini-btn.primary { background: #2563eb; color: #fff; border-color: #2563eb; }
      .eg-mini-btn.primary:hover { background: #1d4ed8; color: #fff; }
      .eg-ans-panel {
        margin-top: 10px; padding: 10px 13px; border-radius: 10px;
        background: #f0fdf4; border-left: 4px solid #16a34a; border: 1px solid #bbf7d0; border-left-width: 4px;
        font-size: 13.5px; line-height: 1.55; color: #14532d;
      }
      .eg-ans-panel .eg-exp { margin-top: 4px; color: #166534; font-size: 13px; }
      .eg-mcq-card {
        background: var(--bg-page, #f8fafc); border: 1px solid var(--border, #e2e8f0);
        border-radius: 12px; padding: 14px 15px; margin-bottom: 11px;
      }
      .eg-mcq-q { font-size: 14.5px; font-weight: 800; color: var(--text-main, #0f172a); margin-bottom: 10px; line-height: 1.45; }
      .eg-mcq-opts { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 8px; }
      .eg-opt-btn {
        display: flex; align-items: center; gap: 8px; text-align: left;
        background: var(--bg-card, #fff); color: var(--text-main, #1e293b);
        border: 1.5px solid var(--border, #cbd5e1); border-radius: 10px;
        padding: 9px 12px; font-size: 13.5px; font-weight: 700; cursor: pointer;
        transition: all 0.14s ease;
      }
      .eg-opt-btn:hover { border-color: #2563eb; background: #eff6ff; color: #1e3a8a; }
      .eg-opt-btn.selected { border-color: #2563eb; background: #dbeafe; color: #1e40af; }
      .eg-opt-btn.correct { border-color: #16a34a; background: #dcfce7; color: #14532d; }
      .eg-opt-btn.wrong { border-color: #dc2626; background: #fee2e2; color: #7f1d1d; }
      .eg-mcq-feedback { margin-top: 9px; font-size: 12.8px; font-weight: 700; padding: 7px 11px; border-radius: 8px; }
      .eg-mcq-feedback.ok { background: #dcfce7; color: #166534; }
      .eg-mcq-feedback.bad { background: #fee2e2; color: #991b1b; }
      .eg-mcq-feedback.warn { background: #fef3c7; color: #92400e; }
      .eg-submit-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-top: 12px; }
      .eg-submit-btn {
        background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #fff; border: none;
        border-radius: 11px; padding: 11px 22px; font-size: 14px; font-weight: 800; cursor: pointer;
        box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
      }
      .eg-submit-btn:hover { opacity: 0.94; }
      .eg-score-banner {
        display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
        background: linear-gradient(135deg, #dcfce7, #d1fae5); border: 1.5px solid #22c55e;
        color: #14532d; border-radius: 12px; padding: 11px 16px; font-size: 14.5px; font-weight: 800;
      }
      .eg-score-banner.mid { background: linear-gradient(135deg, #fef3c7, #fde68a); border-color: #f59e0b; color: #78350f; }
      .eg-voice-card {
        background: linear-gradient(135deg, #eff6ff 0%, #eef2ff 55%, #ecfdf5 100%);
        border: 1.5px solid #93c5fd; border-radius: 16px; padding: 18px 20px;
      }
      .eg-voice-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
      .eg-voice-head h3 { margin: 0; font-size: 17px; font-weight: 800; color: #1e3a8a; }
      .eg-voice-quote {
        background: rgba(255,255,255,0.85); border-left: 4px solid #2563eb;
        border-radius: 10px; padding: 13px 15px; font-size: 14.5px; line-height: 1.7;
        color: #1e293b; font-style: italic; font-weight: 600;
      }
      .eg-voice-btns { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; align-items: center; }
      .eg-voice-btn {
        background: linear-gradient(135deg, #16a34a, #15803d); color: #fff; border: none;
        border-radius: 999px; padding: 9px 18px; font-size: 13px; font-weight: 800; cursor: pointer;
        display: inline-flex; align-items: center; gap: 6px; box-shadow: 0 3px 10px rgba(22,163,74,0.28);
      }
      .eg-voice-btn.stop { background: #dc2626; box-shadow: 0 3px 10px rgba(220,38,38,0.25); }
      .eg-voice-btn.pause { background: #d97706; box-shadow: 0 3px 10px rgba(217,119,6,0.25); }
      .eg-voice-status { font-size: 12.5px; font-weight: 800; color: #1d4ed8; }
      .eg-footer-nav { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      .eg-future-note {
        text-align: center; font-size: 12.5px; font-weight: 700; color: var(--text-muted, #64748b);
        background: var(--bg-card, #fff); border: 1px dashed var(--border, #cbd5e1);
        border-radius: 12px; padding: 12px 16px;
      }

      /* Dark Mode Adjustments */
      body.dark .eg-table th { background: #1e40af; }
      body.dark .eg-table td:first-child { color: #93c5fd; }
      body.dark .eg-table tbody tr:nth-child(even) { background: rgba(148, 163, 184, 0.08); }
      body.dark .eg-sub-badge { background: rgba(59, 130, 246, 0.22); color: #bfdbfe; }
      body.dark .eg-formula { background: rgba(16, 185, 129, 0.16); border-color: rgba(52, 211, 153, 0.45); color: #a7f3d0; }
      body.dark .eg-ans-panel { background: rgba(16, 185, 129, 0.14); border-color: rgba(52, 211, 153, 0.4); border-left-color: #34d399; color: #d1fae5; }
      body.dark .eg-ans-panel .eg-exp { color: #a7f3d0; }
      body.dark .eg-opt-btn:hover { background: rgba(59, 130, 246, 0.2); color: #dbeafe; }
      body.dark .eg-opt-btn.selected { background: rgba(37, 99, 235, 0.28); color: #dbeafe; border-color: #60a5fa; }
      body.dark .eg-opt-btn.correct { background: rgba(22, 163, 74, 0.28); color: #bbf7d0; border-color: #4ade80; }
      body.dark .eg-opt-btn.wrong { background: rgba(220, 38, 38, 0.28); color: #fecaca; border-color: #f87171; }
      body.dark .eg-mcq-feedback.ok { background: rgba(22, 163, 74, 0.22); color: #bbf7d0; }
      body.dark .eg-mcq-feedback.bad { background: rgba(220, 38, 38, 0.22); color: #fecaca; }
      body.dark .eg-mcq-feedback.warn { background: rgba(245, 158, 11, 0.2); color: #fde68a; }
      body.dark .eg-score-badge { background: rgba(16, 185, 129, 0.22); color: #a7f3d0; border-color: #34d399; }
      body.dark .eg-score-badge.todo { background: rgba(59, 130, 246, 0.22); color: #bfdbfe; border-color: #60a5fa; }
      body.dark .eg-voice-card { background: linear-gradient(135deg, rgba(30, 58, 138, 0.45), rgba(6, 78, 59, 0.35)); border-color: #60a5fa; }
      body.dark .eg-voice-head h3 { color: #bfdbfe; }
      body.dark .eg-voice-quote { background: rgba(15, 23, 42, 0.6); color: #f1f5f9; border-left-color: #60a5fa; }
      body.dark .eg-voice-status { color: #93c5fd; }
      body.dark .eg-score-banner { background: rgba(22, 163, 74, 0.25); border-color: #4ade80; color: #dcfce7; }
      body.dark .eg-score-banner.mid { background: rgba(245, 158, 11, 0.25); border-color: #fbbf24; color: #fef3c7; }
      @media (max-width: 560px) {
        .eg-table { min-width: 0; font-size: 12px; }
        .eg-table th, .eg-table td { padding: 7px 8px; }
        .eg-card { padding: 14px 13px; }
        .eg-hero { padding: 16px 15px; }
      }
    `;
    document.head.appendChild(style);
  }

  function formatGrammarForSpeech(text) {
    return String(text || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/_{2,}/g, ' blank ')
      .replace(/\bV1\b/g, 'V one')
      .replace(/\bV2\b/g, 'V two')
      .replace(/\bV3\b/g, 'V three')
      .replace(/\bV-ing\b/gi, 'V I N G')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pickEnglishVoice() {
    if (!('speechSynthesis' in global)) return null;
    const voices = global.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /en[-_]IN/i.test(v.lang)) ||
      voices.find(v => /india|heera|ravi|neerja/i.test(v.name)) ||
      voices.find(v => /en[-_]GB/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang)) ||
      null
    );
  }

  function stopExternalAudio() {
    try {
      if (global.teacherAudioPlayer && typeof global.teacherAudioPlayer.stop === 'function') global.teacherAudioPlayer.stop();
    } catch (e) {}
    try {
      if (global.blackboardPlayer && typeof global.blackboardPlayer.stop === 'function') global.blackboardPlayer.stop();
    } catch (e) {}
    try {
      if (global.storyAudioPlayer && typeof global.storyAudioPlayer.stop === 'function') global.storyAudioPlayer.stop();
    } catch (e) {}
  }

  function stopVoice(rerender) {
    state.speaking = false;
    state.paused = false;
    state.speakingTag = null;
    try {
      if ('speechSynthesis' in global) global.speechSynthesis.cancel();
    } catch (e) {}
    if (rerender) updateVoiceButtonsOnly();
  }

  function speak(text, tag) {
    if (!('speechSynthesis' in global)) {
      if (typeof global.showToast === 'function') global.showToast('Voice narration is not supported in this browser.');
      return;
    }
    stopExternalAudio();
    if (state.speaking && state.speakingTag === tag) {
      if (state.paused) {
        try { global.speechSynthesis.resume(); state.paused = false; updateVoiceButtonsOnly(); } catch (e) {}
      } else {
        try { global.speechSynthesis.pause(); state.paused = true; updateVoiceButtonsOnly(); } catch (e) {}
      }
      return;
    }
    stopVoice(false);
    const clean = formatGrammarForSpeech(text);
    if (!clean) return;

    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'en-IN';
    u.rate = 0.88;
    u.pitch = 1.0;
    const v = pickEnglishVoice();
    if (v) u.voice = v;

    state.speaking = true;
    state.paused = false;
    state.speakingTag = tag;
    updateVoiceButtonsOnly();

    u.onend = () => {
      if (state.speakingTag === tag) {
        state.speaking = false;
        state.paused = false;
        state.speakingTag = null;
        updateVoiceButtonsOnly();
      }
    };
    u.onerror = () => {
      if (state.speakingTag === tag) {
        state.speaking = false;
        state.paused = false;
        state.speakingTag = null;
        updateVoiceButtonsOnly();
      }
    };
    try {
      global.speechSynthesis.speak(u);
    } catch (e) {
      stopVoice(true);
    }
  }

  function updateVoiceButtonsOnly() {
    const narrationBtn = document.getElementById('egNarrationPlayBtn');
    const narrationPauseBtn = document.getElementById('egNarrationPauseBtn');
    const narrationStopBtn = document.getElementById('egNarrationStopBtn');
    const statusEl = document.getElementById('egVoiceStatus');
    const topicId = state.activeTopicId;
    const isNarrActive = Boolean(topicId && state.speaking && state.speakingTag === `narration:${topicId}`);

    if (narrationBtn) {
      narrationBtn.innerHTML = isNarrActive
        ? (state.paused ? '▶ Resume Narration' : '⏸ Pause Narration')
        : '🔊 Listen Teacher Voice';
      narrationBtn.className = `eg-voice-btn${isNarrActive && !state.paused ? ' pause' : ''}`;
    }
    if (narrationPauseBtn) narrationPauseBtn.style.display = 'none';
    if (narrationStopBtn) narrationStopBtn.style.display = isNarrActive ? 'inline-flex' : 'none';
    if (statusEl) {
      statusEl.textContent = isNarrActive
        ? (state.paused ? '⏸ Paused — tap Resume to continue' : '🎙️ Teacher is speaking...')
        : 'Tap to listen to the full teacher explanation';
    }
    document.querySelectorAll('[data-eg-qvoice]').forEach(btn => {
      const qTag = btn.getAttribute('data-eg-qvoice');
      const active = state.speaking && state.speakingTag === qTag;
      btn.textContent = active ? (state.paused ? '▶ Resume' : '⏸ Pause') : '🔊 Listen';
    });
  }

  function syncShellAndBreadcrumb(topic) {
    if (global.DashboardUI) {
      global.DashboardUI.activeNav = 'grammar';
      if (typeof global.DashboardUI.renderSidebar === 'function') global.DashboardUI.renderSidebar();
      if (typeof global.DashboardUI.renderMobileNav === 'function') global.DashboardUI.renderMobileNav();
      if (typeof global.DashboardUI.updateHeaderMeta === 'function') {
        global.DashboardUI.updateHeaderMeta(topic ? `Grammar: ${topic.shortTitle}` : 'English Grammar');
      }
    }
    if (typeof global.updateBreadcrumb === 'function') {
      const trail = [
        { name: 'Home', action: 'goHome()' },
        { name: 'English Grammar', action: 'window.EnglishGrammarUI.open()' }
      ];
      if (topic) {
        trail.push({ name: topic.shortTitle, action: `window.EnglishGrammarUI.open('${topic.id}')` });
      }
      global.updateBreadcrumb(trail);
    }
  }

  function renderHub(container) {
    const data = getData();
    const q = state.searchQuery.trim().toLowerCase();
    const topics = data.topics.filter(t => {
      if (!q) return true;
      const blob = [
        t.title, t.shortTitle, t.summary,
        t.intro && t.intro.description,
        ...(t.intro && t.intro.rules ? t.intro.rules.map(r => r.name + ' ' + r.formula) : []),
        ...(t.practiceQuestions || []).map(p => p.prompt + ' ' + p.sentence + ' ' + p.answer),
        ...(t.examPractice && t.examPractice.questions ? t.examPractice.questions.map(m => m.q) : [])
      ].join(' ').toLowerCase();
      return blob.includes(q);
    });

    const totalPractice = data.topics.reduce((s, t) => s + (t.practiceQuestions ? t.practiceQuestions.length : 0), 0);
    const totalMcqs = data.topics.reduce((s, t) => s + (t.examPractice && t.examPractice.questions ? t.examPractice.questions.length : 0), 0);
    const completedTopics = data.topics.filter(t => state.submitted[t.id]).length;

    container.innerHTML = `
      <div class="eg-wrap eng-grammar-view">
        <div class="eg-hero">
          <div class="eg-hero-top">
            <div>
              <div class="eg-kicker">📝 Dedicated Separate Section • Samacheer 10th</div>
              <h2>${esc(data.title)}</h2>
              <p>${esc(data.subtitle)}</p>
            </div>
            <div class="eg-hero-actions">
              <button type="button" class="eg-ghost-btn" onclick="selectSubject('english')">📘 English Units</button>
              <button type="button" class="eg-ghost-btn" onclick="goHome()">🏠 Home</button>
            </div>
          </div>
          <div class="eg-stats-row">
            <span class="eg-stat-pill">📚 ${data.topics.length} Topics Ready</span>
            <span class="eg-stat-pill">✏️ ${totalPractice} Practice Q&amp;As</span>
            <span class="eg-stat-pill">🎯 ${totalMcqs} Exam MCQs</span>
            <span class="eg-stat-pill">🏆 ${completedTopics}/${data.topics.length} Tests Done</span>
          </div>
        </div>

        <div class="eg-search-bar">
          <span>🔍</span>
          <input type="text" id="egSearchInput" value="${esc(state.searchQuery)}"
            placeholder="Search grammar topics (e.g. Articles, Prepositions, Passive Voice, Speech, Question Tags, Conditionals)..."
            oninput="window.EnglishGrammarUI.onSearch(this.value)">
          ${state.searchQuery ? `<button type="button" class="eg-mini-btn" onclick="window.EnglishGrammarUI.onSearch('')">✕</button>` : ''}
        </div>

        <div class="eg-topic-grid">
          ${topics.length === 0 ? `
            <div class="eg-card" style="grid-column:1/-1; text-align:center; padding:32px;">
              <div style="font-size:34px;">🔍</div>
              <h3 style="margin:6px 0 4px;">No grammar topic matched "${esc(state.searchQuery)}"</h3>
              <button type="button" class="eg-mini-btn primary" style="margin-top:8px;" onclick="window.EnglishGrammarUI.onSearch('')">Show All Topics</button>
            </div>
          ` : topics.map(t => {
            const sub = state.submitted[t.id];
            const pqCount = t.practiceQuestions ? t.practiceQuestions.length : 0;
            const mqCount = (t.examPractice && t.examPractice.questions) ? t.examPractice.questions.length : 0;
            const rulesCount = (t.intro && t.intro.rules) ? t.intro.rules.length : 0;
            return `
              <div class="eg-topic-card" onclick="window.EnglishGrammarUI.open('${esc(t.id)}')">
                <div class="eg-topic-head">
                  <div class="eg-topic-icon" style="background:${esc(t.accent || '#2563eb')};">${t.icon || '📘'}</div>
                  <span class="eg-score-badge ${sub ? '' : 'todo'}">${sub ? `✓ Best: ${sub.score}/${sub.total}` : 'Ready to Learn'}</span>
                </div>
                <h3 class="eg-topic-title">${esc(t.title)}</h3>
                <p class="eg-topic-desc">${esc(t.summary)}</p>
                <div class="eg-chip-row">
                  ${t.intro && t.intro.table ? `<span class="eg-chip">📊 ${t.intro.table.rows.length} Row Table</span>` : ''}
                  ${rulesCount ? `<span class="eg-chip">📐 ${rulesCount} Rules</span>` : ''}
                  <span class="eg-chip">✏️ ${pqCount} Q&amp;As</span>
                  <span class="eg-chip">🎯 ${mqCount} MCQs</span>
                  <span class="eg-chip">🎙️ Teacher Voice</span>
                </div>
                <button type="button" class="eg-open-cta" style="background:${esc(t.accent || '#2563eb')};">
                  Open ${esc(t.shortTitle)} ➔
                </button>
              </div>
            `;
          }).join('')}
        </div>

        <div class="eg-future-note">
          🎉 All 10 core 10th Standard Samacheer English Grammar topics are ready (Explanation • 10 Practice Q&amp;As • 5 Exam MCQs • Teacher Voice Narration).
        </div>
      </div>
    `;
  }

  function renderTopic(container, topic) {
    const data = getData();
    const idx = data.topics.findIndex(t => t.id === topic.id);
    const prevTopic = idx > 0 ? data.topics[idx - 1] : null;
    const nextTopic = idx < data.topics.length - 1 ? data.topics[idx + 1] : null;
    const pqList = topic.practiceQuestions || [];
    const allRevealed = pqList.length > 0 && pqList.every(q => state.revealed[q.id]);
    const ep = topic.examPractice;
    const mcqList = (ep && ep.questions) ? ep.questions : [];
    const sel = state.selections[topic.id] || {};
    const sub = state.submitted[topic.id] || null;
    const hasRules = Boolean(topic.intro && topic.intro.rules && topic.intro.rules.length > 0);
    const isNarrActive = Boolean(state.speaking && state.speakingTag === `narration:${topic.id}`);

    container.innerHTML = `
      <div class="eg-wrap eng-grammar-view">
        <div class="eg-hero" style="background:linear-gradient(135deg, #0f172a 0%, ${esc(topic.accent || '#2563eb')} 100%);">
          <div class="eg-hero-top">
            <div>
              <div class="eg-kicker">${topic.icon || '📘'} 10th Standard – English Grammar</div>
              <h2>${esc(topic.title)}</h2>
              <p>${esc(topic.summary)}</p>
            </div>
            <div class="eg-hero-actions">
              <button type="button" class="eg-ghost-btn" onclick="window.EnglishGrammarUI.open()">⬅ All Topics</button>
              <button type="button" class="eg-ghost-btn" onclick="selectSubject('english')">📘 English</button>
              <button type="button" class="eg-ghost-btn" onclick="goHome()">🏠 Home</button>
            </div>
          </div>
        </div>

        <div class="eg-topic-nav">
          <button type="button" class="eg-pill-btn" onclick="window.EnglishGrammarUI.open()">📚 Grammar Hub</button>
          ${data.topics.map(t => `
            <button type="button" class="eg-pill-btn ${t.id === topic.id ? 'active' : ''}" onclick="window.EnglishGrammarUI.open('${esc(t.id)}')">
              ${t.icon || '📘'} ${t.number}. ${esc(t.shortTitle)}
            </button>
          `).join('')}
        </div>

        <div class="eg-jump-bar">
          <button type="button" class="eg-jump-btn" onclick="window.EnglishGrammarUI.scrollTo('egSecIntro')">📖 Explanation</button>
          ${hasRules ? `<button type="button" class="eg-jump-btn" onclick="window.EnglishGrammarUI.scrollTo('egSecRules')">📐 Rules &amp; Examples</button>` : ''}
          <button type="button" class="eg-jump-btn" onclick="window.EnglishGrammarUI.scrollTo('egSecPractice')">✏️ Practice (${pqList.length})</button>
          ${ep ? `<button type="button" class="eg-jump-btn" onclick="window.EnglishGrammarUI.scrollTo('egSecMcq')">🎯 Exam Practice (${mcqList.length})</button>` : ''}
          ${topic.voiceNarration ? `<button type="button" class="eg-jump-btn" onclick="window.EnglishGrammarUI.scrollTo('egSecVoice')">🎙️ Teacher Voice</button>` : ''}
        </div>

        <!-- Simple Explanation / Concept Section -->
        ${topic.intro ? `
          <section class="eg-card" id="egSecIntro">
            <div class="eg-card-head">
              <h3>📖 ${esc(topic.intro.heading || 'Simple Explanation')}</h3>
              <span class="eg-sub-badge">Easy Concept</span>
            </div>
            ${topic.intro.description ? `<p class="eg-desc">${esc(topic.intro.description)}</p>` : ''}
            ${topic.intro.pointsHeading ? `<div style="font-size:14px; font-weight:800; color:var(--text-main, #0f172a); margin-top:6px;">${esc(topic.intro.pointsHeading)}</div>` : ''}
            ${topic.intro.points && topic.intro.points.length ? `
              <ol class="eg-points">
                ${topic.intro.points.map(pt => `<li>${esc(pt)}</li>`).join('')}
              </ol>
            ` : ''}
            ${topic.intro.table ? `
              ${topic.intro.table.caption ? `<div style="font-size:13.5px; font-weight:800; color:var(--text-muted, #475569); margin:10px 0 8px;">${esc(topic.intro.table.caption)}</div>` : ''}
              <div class="eg-table-wrap">
                <table class="eg-table">
                  <thead>
                    <tr>${topic.intro.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${topic.intro.table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
                  </tbody>
                </table>
              </div>
            ` : ''}
          </section>
        ` : ''}

        <!-- Rules and Examples Section (if present) -->
        ${hasRules ? `
          <section class="eg-card" id="egSecRules">
            <div class="eg-card-head">
              <h3>📐 ${esc(topic.intro.rulesHeading || 'Important Rules and Examples')}</h3>
              <span class="eg-sub-badge">${topic.intro.rules.length} Key Rules</span>
            </div>
            <div class="eg-rules-grid">
              ${topic.intro.rules.map(r => `
                <div class="eg-rule-card">
                  <div class="eg-rule-title"><span class="eg-rule-label">${esc(r.label)}</span><span>${esc(r.name)}</span></div>
                  <div class="eg-formula">Formula: ${esc(r.formula)}</div>
                  <ul class="eg-examples">
                    ${(r.examples || []).map(ex => `<li>${esc(ex)}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Practice Questions with Answers -->
        <section class="eg-card" id="egSecPractice">
          <div class="eg-card-head">
            <h3>✏️ ${esc(topic.practiceSectionTitle || 'Practice Questions with Answers')}</h3>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="eg-mini-btn primary" onclick="window.EnglishGrammarUI.toggleAllAnswers('${esc(topic.id)}')">
                ${allRevealed ? '🙈 Hide All Answers' : '👁️ Show All Answers'}
              </button>
            </div>
          </div>
          <div class="eg-q-list">
            ${pqList.map((pq, i) => {
              const shown = Boolean(state.revealed[pq.id]);
              const qTag = `q:${pq.id}`;
              const qActive = state.speaking && state.speakingTag === qTag;
              return `
                <div class="eg-q-item">
                  <div class="eg-q-top">
                    <div style="display:flex; align-items:flex-start; flex:1; min-width:220px;">
                      <span class="eg-q-num">${i + 1}</span>
                      <div>
                        <div class="eg-q-prompt">${esc(pq.prompt)}</div>
                        <div class="eg-q-sentence">${esc(pq.sentence)}</div>
                      </div>
                    </div>
                  </div>
                  <div class="eg-q-actions">
                    <button type="button" class="eg-mini-btn ${shown ? '' : 'primary'}" onclick="window.EnglishGrammarUI.toggleAnswer('${esc(pq.id)}')">
                      ${shown ? '🙈 Hide Answer' : '👁️ Show Answer'}
                    </button>
                    <button type="button" class="eg-mini-btn" data-eg-qvoice="${esc(qTag)}" onclick="window.EnglishGrammarUI.speakQuestion('${esc(topic.id)}', '${esc(pq.id)}')">
                      ${qActive ? (state.paused ? '▶ Resume' : '⏸ Pause') : '🔊 Listen'}
                    </button>
                  </div>
                  ${shown ? `
                    <div class="eg-ans-panel">
                      <div><b>Answer:</b> ${esc(pq.answer)}</div>
                      <div class="eg-exp"><b>Explanation:</b> ${esc(pq.explanation)}</div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Additional Exam Practice (Interactive MCQs) -->
        ${ep ? `
          <section class="eg-card" id="egSecMcq">
            <div class="eg-card-head">
              <div>
                <h3>🎯 ${esc(ep.title)}</h3>
                ${ep.subtitle ? `<div style="font-size:12.5px; color:var(--text-muted, #64748b); font-weight:700; margin-top:2px;">${esc(ep.subtitle)}</div>` : ''}
              </div>
              <span class="eg-sub-badge">${esc(ep.badge || `${mcqList.length} Marks`)}</span>
            </div>

            ${mcqList.map((mq, i) => {
              const chosen = sel[mq.id];
              const isGraded = Boolean(sub);
              const isRight = isGraded && chosen === mq.ans;
              const isBlank = isGraded && (chosen === undefined || chosen === null);
              return `
                <div class="eg-mcq-card">
                  <div class="eg-mcq-q">${i + 1}. ${esc(mq.q)}</div>
                  <div class="eg-mcq-opts">
                    ${mq.options.map((opt, oi) => {
                      let cls = 'eg-opt-btn';
                      if (isGraded) {
                        if (oi === mq.ans) cls += ' correct';
                        else if (oi === chosen) cls += ' wrong';
                      } else if (oi === chosen) {
                        cls += ' selected';
                      }
                      const letter = String.fromCharCode(65 + oi);
                      return `
                        <button type="button" class="${cls}" onclick="window.EnglishGrammarUI.selectOption('${esc(topic.id)}', '${esc(mq.id)}', ${oi})">
                          <span style="opacity:0.75;">${letter}.</span>
                          <span>${esc(opt)}</span>
                          ${isGraded && oi === mq.ans ? '<span style="margin-left:auto;">✓</span>' : ''}
                          ${isGraded && oi === chosen && oi !== mq.ans ? '<span style="margin-left:auto;">✗</span>' : ''}
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${isGraded ? `
                    <div class="eg-mcq-feedback ${isRight ? 'ok' : (isBlank ? 'warn' : 'bad')}">
                      ${isRight
                        ? `✓ Correct! ${esc(mq.explanation || '')}`
                        : (isBlank
                          ? `⚠️ Not answered. Correct answer: ${esc(mq.options[mq.ans])}. ${esc(mq.explanation || '')}`
                          : `✗ Incorrect. Correct answer: ${esc(mq.options[mq.ans])}. ${esc(mq.explanation || '')}`)}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}

            <div class="eg-submit-row">
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" class="eg-submit-btn" onclick="window.EnglishGrammarUI.checkAnswers('${esc(topic.id)}')">
                  ✅ ${esc(ep.buttonLabel || 'Check My Answers')}
                </button>
                <button type="button" class="eg-mini-btn" style="padding:10px 16px;" onclick="window.EnglishGrammarUI.resetQuiz('${esc(topic.id)}')">
                  🔄 Reset
                </button>
              </div>
              ${sub ? `
                <div class="eg-score-banner ${sub.score / sub.total >= 0.8 ? '' : 'mid'}">
                  🏆 Score: ${sub.score} / ${sub.total} (${Math.round((sub.score / sub.total) * 100)}%)
                  ${sub.score === sub.total ? '— Excellent! 🌟' : (sub.score >= Math.ceil(sub.total * 0.6) ? '— Good job! Keep practicing!' : '— Revise the explanation and try again!')}
                </div>
              ` : `<span style="font-size:12.5px; color:var(--text-muted, #64748b); font-weight:700;">Tap an option for each question, then click "${esc(ep.buttonLabel || 'Check My Answers')}".</span>`}
            </div>
          </section>
        ` : ''}

        <!-- Teacher Voice Narration -->
        ${topic.voiceNarration ? `
          <section class="eg-voice-card" id="egSecVoice">
            <div class="eg-voice-head">
              <h3>🎙️ ${esc(topic.voiceNarration.title || 'Teacher Voice Narration')}</h3>
              <span class="eg-voice-status" id="egVoiceStatus">
                ${isNarrActive ? (state.paused ? '⏸ Paused — tap Resume to continue' : '🎙️ Teacher is speaking...') : 'Tap to listen to the full teacher explanation'}
              </span>
            </div>
            <div class="eg-voice-quote">"${esc(topic.voiceNarration.text)}"</div>
            <div class="eg-voice-btns">
              <button type="button" id="egNarrationPlayBtn" class="eg-voice-btn${isNarrActive && !state.paused ? ' pause' : ''}" onclick="window.EnglishGrammarUI.playNarration('${esc(topic.id)}')">
                ${isNarrActive ? (state.paused ? '▶ Resume Narration' : '⏸ Pause Narration') : '🔊 Listen Teacher Voice'}
              </button>
              <button type="button" id="egNarrationStopBtn" class="eg-voice-btn stop" style="display:${isNarrActive ? 'inline-flex' : 'none'};" onclick="window.EnglishGrammarUI.stopVoice(true)">
                ⏹ Stop
              </button>
            </div>
          </section>
        ` : ''}

        <!-- Topic Footer Navigation -->
        <div class="eg-footer-nav">
          ${prevTopic
            ? `<button type="button" class="eg-pill-btn" onclick="window.EnglishGrammarUI.open('${esc(prevTopic.id)}')">⬅ ${prevTopic.number}. ${esc(prevTopic.shortTitle)}</button>`
            : `<button type="button" class="eg-pill-btn" onclick="window.EnglishGrammarUI.open()">⬅ Back to Grammar Hub</button>`}
          ${nextTopic
            ? `<button type="button" class="eg-pill-btn active" onclick="window.EnglishGrammarUI.open('${esc(nextTopic.id)}')">Next: ${nextTopic.number}. ${esc(nextTopic.shortTitle)} ➔</button>`
            : `<button type="button" class="eg-pill-btn" onclick="window.EnglishGrammarUI.open()">📚 All Grammar Topics</button>`}
        </div>
      </div>
    `;
  }

  function render() {
    injectStyles();
    const container = document.getElementById('appContainer');
    if (!container) return;
    const recBox = document.getElementById('emergencyRecoveryBox');
    if (recBox) recBox.style.display = 'none';

    const data = getData();
    const topic = state.activeTopicId
      ? data.topics.find(t => t.id === state.activeTopicId)
      : null;
    if (state.activeTopicId && !topic) state.activeTopicId = null;

    syncShellAndBreadcrumb(topic);
    if (topic) renderTopic(container, topic);
    else renderHub(container);
  }

  const EnglishGrammarUI = {
    open(topicId, opts) {
      stopExternalAudio();
      stopVoice(false);
      const data = getData();
      const validTopic = topicId ? data.topics.find(t => t.id === topicId) : null;
      state.activeTopicId = validTopic ? validTopic.id : null;

      if (!(opts && opts.skipHash)) {
        const hash = state.activeTopicId ? `#english_grammar/${state.activeTopicId}` : '#english_grammar';
        try {
          if (global.location.hash !== hash) {
            history.pushState(null, '', hash);
          }
        } catch (e) {}
      }
      render();
      global.scrollTo({ top: 0, behavior: 'auto' });
    },

    onSearch(val) {
      state.searchQuery = String(val || '');
      render();
      const inp = document.getElementById('egSearchInput');
      if (inp) {
        inp.focus();
        try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
      }
    },

    scrollTo(elId) {
      const el = document.getElementById(elId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },

    toggleAnswer(qId) {
      state.revealed[qId] = !state.revealed[qId];
      render();
    },

    toggleAllAnswers(topicId) {
      const topic = getData().topics.find(t => t.id === topicId);
      if (!topic || !topic.practiceQuestions) return;
      const allShown = topic.practiceQuestions.every(q => state.revealed[q.id]);
      topic.practiceQuestions.forEach(q => { state.revealed[q.id] = !allShown; });
      render();
    },

    selectOption(topicId, qId, optIdx) {
      if (!state.selections[topicId]) state.selections[topicId] = {};
      state.selections[topicId][qId] = optIdx;
      // Allow changing answer before final check; if already graded, clear grade to re-submit cleanly
      if (state.submitted[topicId]) {
        delete state.submitted[topicId];
      }
      saveProgress();
      render();
    },

    checkAnswers(topicId) {
      const topic = getData().topics.find(t => t.id === topicId);
      if (!topic || !topic.examPractice || !topic.examPractice.questions) return;
      const qs = topic.examPractice.questions;
      const sel = state.selections[topicId] || {};
      let score = 0;
      qs.forEach(q => {
        if (sel[q.id] === q.ans) score++;
      });
      state.submitted[topicId] = {
        score,
        total: qs.length,
        ts: Date.now(),
        answers: { ...sel }
      };
      saveProgress();
      render();
      const mcqEl = document.getElementById('egSecMcq');
      if (mcqEl) {
        const banner = mcqEl.querySelector('.eg-score-banner');
        if (banner) banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },

    resetQuiz(topicId) {
      delete state.selections[topicId];
      delete state.submitted[topicId];
      saveProgress();
      render();
    },

    playNarration(topicId) {
      const topic = getData().topics.find(t => t.id === topicId);
      if (!topic || !topic.voiceNarration) return;
      speak(topic.voiceNarration.text, `narration:${topicId}`);
    },

    speakQuestion(topicId, qId) {
      const topic = getData().topics.find(t => t.id === topicId);
      if (!topic || !topic.practiceQuestions) return;
      const pq = topic.practiceQuestions.find(q => q.id === qId);
      if (!pq) return;
      const text = state.revealed[qId]
        ? `${pq.prompt} ${pq.sentence}. Answer: ${pq.answer}. Explanation: ${pq.explanation}`
        : `${pq.prompt} ${pq.sentence}`;
      speak(text, `q:${qId}`);
    },

    stopVoice(rerender) {
      stopVoice(Boolean(rerender));
    }
  };

  global.EnglishGrammarUI = EnglishGrammarUI;
})(typeof window !== 'undefined' ? window : this);

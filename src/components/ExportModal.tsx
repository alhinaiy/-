import React, { useState } from 'react';
import { X, Download, Copy, Check, FileCode } from 'lucide-react';
import { sounds } from '../audio/soundEffects';

interface ExportModalProps {
  onClose: () => void;
}

export const getStandaloneHtmlCode = (): string => {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>Brigade Wars</title>
  <!-- Pinned React 18.3.1 UMD + Babel Standalone + Three.js r160 ESM + GLTFLoader + CrazyGames SDK v3 + Optional Firebase -->
  <script crossorigin src="https://unpkg.com/react@18.3.1/umd/react.production.min.js" onerror="window.__CDN_ERR__='React 18.3.1'"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js" onerror="window.__CDN_ERR__='ReactDOM 18.3.1'"></script>
  <script src="https://unpkg.com/@babel/standalone@7.24.7/babel.min.js" onerror="window.__CDN_ERR__='Babel 7.24.7'"></script>
  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
      }
    }
  </script>
  <script type="module" onerror="window.__CDN_ERR__='Three.js / GLTFLoader'">
    import * as THREE from 'three';
    import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
    import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
    window.THREE = Object.assign({}, THREE, { GLTFLoader: GLTFLoader, BufferGeometryUtils: BufferGeometryUtils });
    window.GLTFLoader = GLTFLoader;
    window.BufferGeometryUtils = BufferGeometryUtils;
    window.__THREE_READY__ = true;
    window.dispatchEvent(new CustomEvent('three-ready'));
  </script>
  <script src="https://sdk.crazygames.com/crazygames-sdk-v3.js" onerror="window.__CG_ERR__=true"></script>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js" onerror="window.__FB_ERR__=true"></script>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js" onerror="window.__FB_ERR__=true"></script>
  <script defer src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js" onerror="window.__FB_ERR__=true"></script>
  <script>
    (function bootstrapLangDir() {
      var supported = { en: 'ltr', ar: 'rtl', es: 'ltr', pt: 'ltr', tr: 'ltr' };
      var bcp = { en: 'en', ar: 'ar', es: 'es', pt: 'pt-BR', tr: 'tr' };
      var chosen = '';
      try {
        var qs = new URLSearchParams(window.location.search || '');
        var qLang = (qs.get('lang') || '').toLowerCase().split(/[-_]/)[0];
        if (supported[qLang]) chosen = qLang;
        if (!chosen) {
          var saved = localStorage.getItem('brigade_wars_standalone_aaa_v3');
          if (saved) {
            var parsed = JSON.parse(saved);
            if (parsed && supported[parsed.lang]) chosen = parsed.lang;
          }
        }
        if (!chosen) {
          var langPref = localStorage.getItem('brigade_wars_lang_v1');
          if (langPref && supported[langPref]) chosen = langPref;
        }
      } catch (e) {}
      if (!chosen) chosen = 'en';
      window.__INIT_LANG__ = chosen;
      document.documentElement.lang = bcp[chosen] || 'en';
      document.documentElement.dir = supported[chosen] || 'ltr';
    })();
  </script>
  <style>
    :root {
      --color-gold: #f59e0b;
      --color-gold-bright: #fde047;
      --color-blue: #38bdf8;
      --color-red: #ef4444;
      --color-green: #22c55e;
      --color-purple: #a855f7;
      --wood-panel: linear-gradient(180deg, rgba(56, 33, 19, 0.96) 0%, rgba(28, 16, 9, 0.98) 100%);
      --wood-card: linear-gradient(180deg, rgba(72, 43, 25, 0.9) 0%, rgba(42, 24, 13, 0.94) 100%);
      --wood-dark: linear-gradient(180deg, #2a180e 0%, #1a0e07 100%);
      --metal-border: #9a7442;
      --metal-highlight: rgba(254, 240, 138, 0.28);
      --text-main: #fef3c7;
      --text-sub: #e7d7be;
      --font-sans: 'Segoe UI', 'Tahoma', 'Noto Sans Arabic', 'Arial', system-ui, -apple-system, sans-serif;
      --font-display: 'Palatino Linotype', 'Book Antiqua', Georgia, 'Tahoma', serif;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
    html, body, #root {
      width: 100%;
      height: 100dvh;
      min-height: 100dvh;
      background-color: #0b0e14;
      color: var(--text-main);
      font-family: var(--font-sans);
      overflow: hidden;
    }
    button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible {
      outline: 2px solid var(--color-gold-bright);
      outline-offset: 2px;
    }
    .game-shell {
      position: relative;
      width: 100%;
      height: 100dvh;
      background: radial-gradient(circle at 50% 30%, #172336 0%, #0b0e14 82%);
      overflow: hidden;
    }
    .canvas-layer {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      touch-action: none;
      cursor: grab;
    }
    .canvas-layer:active { cursor: grabbing; }
    .canvas-layer canvas { touch-action: none; display: block; width: 100%; height: 100%; }
    .hud-layer {
      position: absolute;
      inset: 0;
      z-index: 10;
      pointer-events: none;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding-block-start: max(10px, env(safe-area-inset-top));
      padding-block-end: max(10px, env(safe-area-inset-bottom));
      padding-inline-start: max(10px, env(safe-area-inset-left));
      padding-inline-end: max(10px, env(safe-area-inset-right));
      gap: 6px;
    }
    .interactive { pointer-events: auto; }
    .wood-panel {
      position: relative;
      background-color: #24140b;
      background-image:
        url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cg fill='none' stroke='%23fbbf24' stroke-opacity='0.06' stroke-width='1'%3E%3Cpolygon points='24,2 46,24 24,46 2,24'/%3E%3Crect x='11' y='11' width='26' height='26'/%3E%3C/g%3E%3C/svg%3E"),
        var(--wood-panel);
      border: 2px solid var(--metal-border);
      border-radius: 14px;
      box-shadow:
        inset 0 1px 0 var(--metal-highlight),
        inset 0 -3px 0 rgba(0, 0, 0, 0.55),
        0 12px 30px rgba(0, 0, 0, 0.72);
    }
    .wood-card {
      background: var(--wood-card);
      border: 1px solid rgba(180, 134, 72, 0.55);
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
      box-shadow: inset 0 1px 0 rgba(254, 240, 138, 0.14);
    }
    .wood-card.active {
      border-color: var(--color-gold);
      box-shadow: inset 0 0 0 1px rgba(251, 191, 36, 0.45), 0 0 18px rgba(245, 158, 11, 0.25);
    }
    .hud-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 6px;
      flex-wrap: wrap;
    }
    .hud-cluster {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
      align-items: center;
      max-width: 100%;
    }
    .resource-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-height: 48px;
      padding-block: 4px;
      padding-inline: 10px;
      border-radius: 11px;
      background: var(--wood-dark);
      border: 1.5px solid #8a6a3f;
      font-size: 12px;
      font-weight: 800;
      color: var(--text-main);
      box-shadow: inset 0 1px 0 rgba(254, 240, 138, 0.16), 0 4px 10px rgba(0, 0, 0, 0.5);
      white-space: nowrap;
    }
    .resource-pill.blue { border-color: rgba(56, 189, 248, 0.65); }
    .resource-pill.gold { border-color: rgba(245, 158, 11, 0.72); }
    .resource-pill.purple { border-color: rgba(168, 85, 247, 0.68); }
    .sync-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-height: 48px;
      padding-block: 4px;
      padding-inline: 10px;
      border-radius: 11px;
      background: var(--wood-dark);
      border: 1.5px solid rgba(148, 163, 184, 0.45);
      font-size: 12px;
      font-weight: 800;
      color: var(--text-sub);
    }
    .sync-badge.ok { border-color: rgba(34, 197, 94, 0.65); color: #86efac; }
    .sync-badge.busy { border-color: rgba(56, 189, 248, 0.7); color: #7dd3fc; }
    .sync-badge.err { border-color: rgba(239, 68, 68, 0.75); color: #fca5a5; cursor: pointer; }
    .btn-base {
      min-height: 48px;
      min-width: 48px;
      font-family: inherit;
      font-weight: 800;
      font-size: 13px;
      border-radius: 12px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding-block: 8px;
      padding-inline: 14px;
      text-align: center;
      line-height: 1.2;
      text-shadow: 0 1px 1px rgba(0, 0, 0, 0.35);
      transition: transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), filter 0.14s ease, box-shadow 0.14s ease;
      max-width: 100%;
    }
    .btn-base:active:not(:disabled) {
      transform: translateY(2px);
      box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.55), 0 1px 3px rgba(0, 0, 0, 0.45);
    }
    .btn-base:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-primary {
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 45%, #d97706 82%, #92400e 100%);
      color: #1c0f06;
      text-shadow: 0 1px 0 rgba(254, 240, 138, 0.55);
      border: 1.5px solid #fef08a;
      box-shadow:
        inset 0 2px 1px rgba(255, 255, 255, 0.58),
        inset 0 -3px 0 rgba(120, 53, 15, 0.65),
        0 4px 14px rgba(245, 158, 11, 0.38);
    }
    .btn-primary:hover:not(:disabled) { filter: brightness(1.08); transform: translateY(-1px) scale(1.02); }
    .btn-secondary {
      background: linear-gradient(180deg, #4b3525 0%, #322116 55%, #1e130c 100%);
      color: var(--text-main);
      border: 1.5px solid #9a7442;
      box-shadow:
        inset 0 1.5px 0 rgba(254, 240, 138, 0.24),
        inset 0 -3px 0 rgba(0, 0, 0, 0.62),
        0 4px 10px rgba(0, 0, 0, 0.48);
    }
    .btn-secondary:hover:not(:disabled) {
      border-color: var(--color-gold);
      background: linear-gradient(180deg, #593e2b 0%, #3c2719 55%, #24160d 100%);
      transform: translateY(-1px) scale(1.02);
    }
    .btn-danger {
      background: linear-gradient(180deg, #ef4444 0%, #b91c1c 60%, #7f1d1d 100%);
      color: #fef2f2;
      border: 1.5px solid #fca5a5;
      box-shadow:
        inset 0 1.5px 0 rgba(255, 255, 255, 0.32),
        inset 0 -3px 0 rgba(69, 10, 10, 0.72),
        0 4px 12px rgba(239, 68, 68, 0.34);
    }
    .btn-danger:hover:not(:disabled) { filter: brightness(1.08); }
    .btn-green {
      background: linear-gradient(180deg, #4ade80 0%, #22c55e 48%, #15803d 100%);
      color: #052e16;
      text-shadow: 0 1px 0 rgba(187, 247, 208, 0.5);
      border: 1.5px solid #bbf7d0;
      box-shadow:
        inset 0 2px 0 rgba(255, 255, 255, 0.45),
        inset 0 -3px 0 rgba(5, 46, 22, 0.55),
        0 4px 12px rgba(34, 197, 94, 0.3);
    }
    .btn-purple {
      background: linear-gradient(180deg, #c084fc 0%, #9333ea 55%, #581c87 100%);
      color: #faf5ff;
      border: 1.5px solid #e9d5ff;
      box-shadow:
        inset 0 1.5px 0 rgba(255, 255, 255, 0.35),
        inset 0 -3px 0 rgba(59, 7, 100, 0.7),
        0 4px 12px rgba(168, 85, 247, 0.34);
    }
    .cta-pulse { animation: ctaPulse 2.2s ease-in-out infinite; }
    @keyframes ctaPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.45); }
      50% { box-shadow: 0 0 0 6px rgba(245, 158, 11, 0); }
    }
    .shake-anim { animation: rejectShake 0.34s ease; }
    @keyframes rejectShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    .btn-stack { display: flex; flex-direction: column; align-items: stretch; gap: 3px; min-width: 0; }
    .btn-reason { font-size: 11px; color: #fca5a5; font-weight: 700; text-align: center; overflow-wrap: anywhere; }
    .dock-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 6px;
      max-width: 900px;
      width: 100%;
      margin-inline: auto;
    }
    .dock-btn {
      position: relative;
      flex: 1 1 78px;
      min-width: 68px;
      min-height: 54px;
      background: linear-gradient(180deg, #472b1a 0%, #2d1a0f 55%, #190e08 100%);
      border: 1.5px solid #9a7442;
      border-radius: 12px;
      color: var(--text-main);
      font-family: inherit;
      font-size: 11px;
      font-weight: 800;
      text-shadow: 0 1px 1px rgba(0, 0, 0, 0.45);
      box-shadow:
        inset 0 1.5px 0 rgba(254, 240, 138, 0.22),
        inset 0 -3px 0 rgba(0, 0, 0, 0.65),
        0 4px 10px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      padding-block: 6px;
      padding-inline: 6px;
      cursor: pointer;
      transition: transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.15s ease, filter 0.14s ease;
    }
    .dock-btn:hover { border-color: var(--color-gold); filter: brightness(1.07); }
    .dock-btn:active {
      transform: translateY(2px);
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.65), 0 1px 4px rgba(0, 0, 0, 0.5);
    }
    .dock-badge {
      position: absolute;
      inset-block-start: -6px;
      inset-inline-end: -4px;
      min-width: 20px;
      height: 20px;
      padding-inline: 5px;
      border-radius: 999px;
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 100%);
      color: #1c0f06;
      font-size: 10px;
      font-weight: 900;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid #fef08a;
      box-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);
    }
    .battle-card {
      position: relative;
      width: 66px;
      height: 66px;
      min-width: 66px;
      min-height: 66px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 28%, #5e3922 0%, #341d10 60%, #190d07 100%);
      border: 2px solid #9a7442;
      box-shadow:
        inset 0 2px 2px rgba(254, 240, 138, 0.25),
        inset 0 -3px 5px rgba(0, 0, 0, 0.7),
        0 4px 12px rgba(0, 0, 0, 0.55);
      color: var(--text-main);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      cursor: pointer;
      transition: transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.15s ease, filter 0.14s ease;
      padding: 4px;
    }
    .battle-card:hover:not(.empty) { filter: brightness(1.08); }
    .battle-card:active { transform: translateY(2px); }
    .battle-card.active { border-color: var(--color-gold-bright); box-shadow: 0 0 14px rgba(251, 191, 36, 0.5); }
    .battle-card.empty { opacity: 0.45; }
    .battle-card-count {
      position: absolute;
      inset-block-end: -4px;
      inset-inline-end: -2px;
      background: #0f172a;
      border: 1.5px solid var(--color-gold);
      color: var(--color-gold-bright);
      border-radius: 999px;
      font-size: 11px;
      font-weight: 900;
      padding-inline: 6px;
      min-width: 22px;
      height: 20px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .ring-svg {
      position: absolute;
      inset: -3px;
      width: calc(100% + 6px);
      height: calc(100% + 6px);
      pointer-events: none;
      transform: rotate(-90deg);
    }
    .bottom-sheet {
      width: 100%;
      max-width: 540px;
      margin-inline: auto;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      animation: slideSheetIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes slideSheetIn {
      from { opacity: 0; transform: translateY(16px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .sheet-handle {
      width: 44px;
      height: 5px;
      border-radius: 999px;
      background: rgba(254, 240, 138, 0.38);
      margin-inline: auto;
      cursor: pointer;
    }
    .modal-backdrop {
      position: absolute;
      inset: 0;
      z-index: 50;
      background: radial-gradient(circle at center, rgba(10, 14, 24, 0.8) 0%, rgba(4, 6, 12, 0.9) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      animation: fadeInModal 0.16s ease-out;
    }
    .modal-card {
      width: 100%;
      max-width: 680px;
      max-height: 90dvh;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: start;
      animation: popInModal 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes fadeInModal { from { opacity: 0; } to { opacity: 1; } }
    @keyframes popInModal { from { opacity: 0; transform: scale(0.96) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
    .tabs-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 8px; }
    .proj-overlay { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 15; }
    .float-dmg {
      position: absolute;
      z-index: 25;
      pointer-events: none;
      font-weight: 900;
      font-size: 15px;
      text-shadow: 0 2px 6px rgba(0, 0, 0, 0.95);
      animation: floatUpFade 0.95s ease-out forwards;
    }
    @keyframes floatUpFade {
      0% { opacity: 1; transform: translate(-50%, 0) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -40px) scale(1.18); }
    }
    .build-timer-tag {
      position: absolute;
      z-index: 15;
      pointer-events: none;
      transform: translate(-50%, -100%);
      background: rgba(24, 15, 9, 0.95);
      border: 1.5px solid var(--color-blue);
      color: #e0f2fe;
      padding-block: 3px;
      padding-inline: 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 800;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
    }
    .title-screen {
      position: absolute;
      inset: 0;
      z-index: 40;
      background: radial-gradient(circle at center, rgba(20, 30, 48, 0.58) 0%, rgba(11, 14, 20, 0.94) 80%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 16px;
    }
    .title-logo {
      font-family: var(--font-display);
      font-size: clamp(28px, 6vw, 46px);
      font-weight: 900;
      background: linear-gradient(180deg, #fef08a 0%, #f59e0b 55%, #b45309 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 6px 20px rgba(245, 158, 11, 0.45));
    }
    .battle-log {
      max-height: 92px;
      overflow-y: auto;
      font-size: 11px;
      display: flex;
      flex-direction: column;
      gap: 3px;
      text-align: start;
    }
    .input-dark, .select-dark {
      width: 100%;
      min-height: 48px;
      padding-block: 8px;
      padding-inline: 12px;
      border-radius: 10px;
      background: #140d08;
      border: 1.5px solid #8a6a3f;
      color: var(--text-main);
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
    }
    .input-mono { font-family: monospace; font-size: 12px; direction: ltr; text-align: start; }
    .setting-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 12px;
      border-radius: 11px;
      background: rgba(34, 20, 12, 0.85);
      border: 1px solid rgba(154, 116, 66, 0.48);
    }
    .progress-track {
      width: 100%;
      height: 10px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.85);
      border: 1px solid #8a6a3f;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #f59e0b 0%, #fde047 100%);
      transition: width 0.25s ease;
    }
    .loading-screen {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100dvh;
      gap: 14px;
      background: radial-gradient(circle at center, #172336 0%, #0b0e14 80%);
      color: var(--text-main);
      text-align: center;
      padding: 24px;
    }
    .spinner {
      width: 44px;
      height: 44px;
      border: 4px solid rgba(251, 191, 36, 0.24);
      border-top-color: #fbbf24;
      border-radius: 50%;
      animation: spinLoader 0.85s linear infinite;
    }
    @keyframes spinLoader { to { transform: rotate(360deg); } }
    .ico { width: 18px; height: 18px; display: inline-block; vertical-align: middle; flex-shrink: 0; }
    .w-3\.5, .ico-xs { width: 14px; height: 14px; }
    .w-4, .ico-sm { width: 18px; height: 18px; }
    .w-5, .ico-md { width: 22px; height: 22px; }
    .w-6, .ico-lg { width: 28px; height: 28px; }
    .w-8, .ico-xl { width: 38px; height: 38px; }
    .w-10, .ico-2xl { width: 48px; height: 48px; }
    .h-3\.5 { height: 14px; }
    .h-4 { height: 18px; }
    .h-5 { height: 22px; }
    .h-6 { height: 28px; }
    .h-8 { height: 38px; }
    .h-10 { height: 48px; }
    .scout-map { width: 100%; max-width: 340px; aspect-ratio: 1 / 1; margin-inline: auto; border-radius: 12px; border: 2px solid var(--metal-border); background: radial-gradient(circle at center, #1f4d2c 0%, #122a1b 100%); display: block; }
    .conquest-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 8px; max-height: 46dvh; overflow-y: auto; padding-inline-end: 2px; }
    .biome-pill { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; font-size: 10px; font-weight: 800; background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.45); color: #e2e8f0; }
    .emblem-canvas-wrap { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .emblem-canvas { width: 160px; height: 160px; border-radius: 14px; border: 2px solid var(--metal-border); background: radial-gradient(circle at center, #26160c 0%, #120905 100%); touch-action: none; cursor: crosshair; box-shadow: inset 0 2px 8px rgba(0,0,0,0.75); }
    .emblem-thumb { width: 22px; height: 22px; border-radius: 5px; border: 1px solid var(--color-gold); object-fit: contain; background: rgba(0,0,0,0.4); }
    .swatch-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
    .swatch-btn { width: 26px; height: 26px; min-width: 26px; min-height: 26px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.35); cursor: pointer; transition: transform 0.12s ease; }
    .swatch-btn.active { border-color: #fde047; transform: scale(1.16); box-shadow: 0 0 8px rgba(253,224,71,0.65); }
    .battle-hud-mid { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-inline: auto; width: 100%; max-width: 680px; }
    .battle-cards-dock { display: flex; flex-wrap: nowrap; overflow-x: auto; align-items: center; justify-content: safe center; gap: 8px; padding: 8px 10px; max-width: 900px; width: 100%; margin-inline: auto; }
    .res-deficit { color: #fca5a5; font-weight: 900; }
    html[data-quality="low"] * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
    @media (max-width: 480px) {
      .resource-pill, .sync-badge { font-size: 11px; padding-inline: 8px; min-height: 40px; }
      .btn-base { font-size: 12px; padding-inline: 10px; }
      .battle-card { width: 58px; height: 58px; min-width: 58px; min-height: 58px; }
      .modal-card { padding: 12px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
    }
  </style>
</head>
<body>
  <!-- Unified Inline SVG Icon Sprite (Zero Emoji UI) -->
  <svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">
    <symbol id="ico-gold" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/><circle cx="12" cy="12" r="5" fill="none" stroke="#92400e" stroke-width="1.6"/><path d="M12 8v8M9.5 10.5h5" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="ico-elixir" viewBox="0 0 24 24"><path d="M9 3h6v4l4 8.5A3.5 3.5 0 0 1 15.8 20H8.2A3.5 3.5 0 0 1 5 15.5L9 7V3z" fill="#a855f7" stroke="#e9d5ff" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 3h8" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/><path d="M7.5 14h9" stroke="#f3e8ff" stroke-width="1.4" opacity="0.7"/></symbol>
    <symbol id="ico-iron" viewBox="0 0 24 24"><path d="M4 17l3-9 5-3 5 3 3 9H4z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 10l3 7 3-7" fill="none" stroke="#1e293b" stroke-width="1.5"/></symbol>
    <symbol id="ico-wood" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="8" rx="3" fill="#92400e" stroke="#fbbf24" stroke-width="1.6"/><circle cx="18" cy="12" r="3" fill="#d97706" stroke="#fef08a" stroke-width="1.2"/><path d="M6 10.5h7M7 13.5h6" stroke="#451a03" stroke-width="1.5" stroke-linecap="round"/></symbol>
    <symbol id="ico-gems" viewBox="0 0 24 24"><polygon points="7,4 17,4 21,10 12,21 3,10" fill="#10b981" stroke="#a7f3d0" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 10h18M7 4l5 17 5-17" fill="none" stroke="#ecfdf5" stroke-width="1.2" opacity="0.8"/></symbol>
    <symbol id="ico-builder" viewBox="0 0 24 24"><path d="M4 13a8 8 0 0 1 16 0H4z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.7"/><path d="M2 13h20M12 5v8" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/><path d="M7 16c0 2.8 2.2 5 5 5s5-2.2 5-5" fill="none" stroke="#e2e8f0" stroke-width="1.8"/></symbol>
    <symbol id="ico-hammer" viewBox="0 0 24 24"><path d="M14 4l6 6-3 3-6-6 3-3z" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 11l-7 7 2 2 7-7" fill="#b45309" stroke="#fde68a" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="ico-sword" viewBox="0 0 24 24"><path d="M19 3l2 2-9.5 9.5-2-2L19 3z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M8 12l4 4M6 16l2 2-3 3-2-2 3-3z" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-shield" viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3z" fill="#334155" stroke="#fbbf24" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7v11" stroke="#fbbf24" stroke-width="1.5"/></symbol>
    <symbol id="ico-bow" viewBox="0 0 24 24"><path d="M7 4c6 2 8 14 0 16" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/><line x1="7" y1="4" x2="7" y2="20" stroke="#e2e8f0" stroke-width="1.2"/><path d="M4 12h15m-3-3l3 3-3 3" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-dragon" viewBox="0 0 24 24"><path d="M4 14l4-7 4 3 4-5 4 7-4 2 2 5-6-3-5 3 1-5-4-0z" fill="#ef4444" stroke="#fde047" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="ico-giant" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="3" fill="#64748b" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="10" cy="9" r="1.2" fill="#fde047"/><circle cx="14" cy="9" r="1.2" fill="#fde047"/><path d="M9 14h6" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-catapult" viewBox="0 0 24 24"><rect x="4" y="14" width="16" height="4" rx="1" fill="#92400e" stroke="#fbbf24" stroke-width="1.5"/><circle cx="7" cy="19" r="2.2" fill="#475569" stroke="#e2e8f0" stroke-width="1.4"/><circle cx="17" cy="19" r="2.2" fill="#475569" stroke="#e2e8f0" stroke-width="1.4"/><path d="M12 14L6 6" stroke="#d97706" stroke-width="2.2" stroke-linecap="round"/><circle cx="6" cy="5.5" r="2.5" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.2"/></symbol>
    <symbol id="ico-warrior" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" fill="#f59e0b" stroke="#fef08a" stroke-width="1.6"/><path d="M5 20c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5" fill="#475569" stroke="#e2e8f0" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="ico-hero" viewBox="0 0 24 24"><path d="M12 3l3 5 5-2-2 9H6L4 6l5 2 3-5z" fill="#a855f7" stroke="#fef08a" stroke-width="1.7" stroke-linejoin="round"/><rect x="6" y="17" width="12" height="3" rx="1" fill="#f59e0b"/></symbol>
    <symbol id="ico-crown" viewBox="0 0 24 24"><path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 10H5L3 8z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.7" stroke-linejoin="round"/></symbol>
    <symbol id="ico-spell-rage" viewBox="0 0 24 24"><path d="M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-3 1.5-5.2 3-7 0 2 1.2 3 2.2 3C10.5 7.5 11.2 5 12 3z" fill="#d946ef" stroke="#f5d0fe" stroke-width="1.7" stroke-linejoin="round"/></symbol>
    <symbol id="ico-spell-heal" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#15803d" stroke="#86efac" stroke-width="1.8"/><path d="M12 7v10M7 12h10" stroke="#f0fdf4" stroke-width="2.5" stroke-linecap="round"/></symbol>
    <symbol id="ico-spell-freeze" viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.5" fill="#e0f2fe"/></symbol>
    <symbol id="ico-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#38bdf8" stroke-width="2"/><path d="M12 7v5l3.5 2" fill="none" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-upgrade" viewBox="0 0 24 24"><path d="M12 4l-7 7h4v9h6v-9h4l-7-7z" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="ico-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="ico-settings" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M2 12h3m14 0h3M4.9 19.1L7 17m10-10l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 12h18M4.5 7.5h15M4.5 16.5h15" stroke="currentColor" stroke-width="1.4"/></symbol>
    <symbol id="ico-sound-on" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4V9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-sound-off" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4V9z" fill="currentColor" opacity="0.7"/><path d="M16 9l5 6M21 9l-5 6" stroke="#f87171" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="ico-fullscreen" viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-exit-fullscreen" viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M4 15h5v5M20 15h-5v5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-cloud" viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 6.8 9.2 4 4 0 0 0 7 18z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></symbol>
    <symbol id="ico-google" viewBox="0 0 24 24"><path d="M21 12.2c0-.7-.1-1.3-.2-1.9H12v3.8h5.1a4.4 4.4 0 0 1-1.9 2.9v2.4h3.1c1.8-1.7 2.7-4.1 2.7-7.2z" fill="#60a5fa"/><path d="M12 21.5c2.6 0 4.8-.9 6.4-2.3l-3.1-2.4c-.9.6-2 .9-3.3.9-2.5 0-4.7-1.7-5.5-4H3.3v2.5A9.5 9.5 0 0 0 12 21.5z" fill="#34d399"/><path d="M6.5 13.7A5.6 5.6 0 0 1 6.2 12c0-.6.1-1.2.3-1.7V7.8H3.3A9.5 9.5 0 0 0 2.5 12c0 1.5.4 3 .8 4.2l3.2-2.5z" fill="#fbbf24"/><path d="M12 6.3c1.4 0 2.7.5 3.7 1.4l2.7-2.7C16.8 3.4 14.6 2.5 12 2.5a9.5 9.5 0 0 0-8.7 5.3l3.2 2.5c.8-2.3 3-4 5.5-4z" fill="#f87171"/></symbol>
    <symbol id="ico-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
    <symbol id="ico-check" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" fill="none" stroke="#22c55e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-warning" viewBox="0 0 24 24"><path d="M12 3L2 20h20L12 3z" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linejoin="round"/><path d="M12 9v5M12 17.2v.3" stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="ico-star-full" viewBox="0 0 24 24"><polygon points="12,2 15,8.6 22,9.3 16.8,14 18.4,21 12,17.3 5.6,21 7.2,14 2,9.3 9,8.6" fill="#fbbf24" stroke="#fef08a" stroke-width="1.4" stroke-linejoin="round"/></symbol>
    <symbol id="ico-star-empty" viewBox="0 0 24 24"><polygon points="12,2 15,8.6 22,9.3 16.8,14 18.4,21 12,17.3 5.6,21 7.2,14 2,9.3 9,8.6" fill="rgba(15,23,42,0.7)" stroke="#94a3b8" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="ico-trophy" viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.6"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="ico-ad" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="#fbbf24" stroke-width="2"/><polygon points="10,9 16,12 10,15" fill="#fbbf24"/></symbol>
    <symbol id="ico-wall" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" fill="#64748b" stroke="#cbd5e1" stroke-width="1.8"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4" stroke="#1e293b" stroke-width="1.6"/></symbol>
    <symbol id="ico-flag" viewBox="0 0 24 24"><path d="M5 3v18M5 4h13l-2.5 4.5L18 13H5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-zap" viewBox="0 0 24 24"><polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="#fbbf24" stroke="#fef08a" stroke-width="1.4" stroke-linejoin="round"/></symbol>
    <symbol id="ico-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.7-9-9.2A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 9 4c-1.5 4.5-9 9.2-9 9.2z" fill="#ef4444" stroke="#fecaca" stroke-width="1.5"/></symbol>
    <symbol id="ico-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" fill="#fbbf24"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="#fde047" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-moon" viewBox="0 0 24 24"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" fill="#93c5fd" stroke="#dbeafe" stroke-width="1.6"/></symbol>
    <symbol id="ico-dawn" viewBox="0 0 24 24"><path d="M4 17h16M7 17a5 5 0 0 1 10 0M12 6v3M6.5 9.5l2 2M17.5 9.5l-2 2" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-download" viewBox="0 0 24 24"><path d="M12 4v11m-4-4l4 4 4-4M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-upload" viewBox="0 0 24 24"><path d="M12 15V4m-4 4l4-4 4 4M4 19h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-book" viewBox="0 0 24 24"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4V5zm16 0h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6V5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></symbol>
    <symbol id="ico-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-speed" viewBox="0 0 24 24"><polygon points="5,6 12,12 5,18" fill="currentColor"/><polygon points="13,6 20,12 13,18" fill="currentColor"/></symbol>
    <symbol id="ico-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="#38bdf8" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="#38bdf8"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="ico-eye" viewBox="0 0 24 24"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6-10-6-10-6z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/></symbol>
    <symbol id="ico-trash" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="ico-minus" viewBox="0 0 24 24"><path d="M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></symbol>
    <symbol id="ico-signout" viewBox="0 0 24 24"><path d="M10 4H5v16h5M15 8l4 4-4 4M9 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-chevron-up" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-chevron-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="ico-map" viewBox="0 0 24 24"><polygon points="3,6 9,4 15,6 21,4 21,18 15,20 9,18 3,20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><line x1="9" y1="4" x2="9" y2="18" stroke="currentColor" stroke-width="1.5"/><line x1="15" y1="6" x2="15" y2="20" stroke="currentColor" stroke-width="1.5"/></symbol>
    <symbol id="ico-camp" viewBox="0 0 24 24"><path d="M4 20h16V10l-3-2V5h-3v2h-4V5H7v3L4 10v10z" fill="#334155" stroke="#fbbf24" stroke-width="1.7" stroke-linejoin="round"/><rect x="10" y="14" width="4" height="6" fill="#f59e0b"/></symbol>
    <symbol id="ico-nation" viewBox="0 0 24 24"><path d="M12 2l7 3.5V12c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.5L12 2z" fill="#1e3a8a" stroke="#fde047" stroke-width="1.8" stroke-linejoin="round"/><polygon points="12,7 13.6,10.3 17.2,10.8 14.6,13.3 15.2,17 12,15.2 8.8,17 9.4,13.3 6.8,10.8 10.4,10.3" fill="#fbbf24"/></symbol>
    <symbol id="ico-brush" viewBox="0 0 24 24"><path d="M18 3l3 3-9.5 9.5-3-3L18 3z" fill="#fbbf24" stroke="#fef08a" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.5 12.5c-2.2.3-3.5 1.8-3.8 3.6-.3 1.4-1.2 2.4-2 2.9 2.4.7 5.2-.1 6.5-1.8.8-1 .7-2.6-.7-4.7z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.4"/></symbol>
    <symbol id="ico-undo" viewBox="0 0 24 24"><path d="M9 14L4 9l5-5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></symbol>
    <symbol id="ico-desert" viewBox="0 0 24 24"><circle cx="17" cy="6" r="2.8" fill="#fbbf24"/><path d="M2 18c3-4 6-5 10-2 3.5-3.2 6.5-3 10 2H2z" fill="#d97706" stroke="#fde68a" stroke-width="1.5" stroke-linejoin="round"/></symbol>
    <symbol id="ico-snow" viewBox="0 0 24 24"><path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="#e0f2fe"/></symbol>
    <symbol id="ico-volcano" viewBox="0 0 24 24"><path d="M3 20l6-11h6l6 11H3z" fill="#475569" stroke="#94a3b8" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 9c0-2 1-3 2-4 1 1 2 2 2 4l-1 4-1-2-1 2-1-4z" fill="#f97316" stroke="#fde047" stroke-width="1.2"/></symbol>
    <symbol id="ico-oasis" viewBox="0 0 24 24"><ellipse cx="12" cy="18" rx="8" ry="3" fill="#0ea5e9" stroke="#7dd3fc" stroke-width="1.4"/><path d="M11 16c0-5 1-8 2-11" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/><path d="M13 5c-3 0-5 1.5-6 3m6-3c3 0 5 1.5 6 3m-6-3c-2-2-4-2-5-1m5 1c2-2 4-2 5-1" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="ico-swamp" viewBox="0 0 24 24"><ellipse cx="12" cy="17" rx="8.5" ry="3.2" fill="#166534" stroke="#4ade80" stroke-width="1.4"/><path d="M8 15V6M12 15V4M16 15V7" stroke="#86efac" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="ico-mist" viewBox="0 0 24 24"><path d="M4 9h14M6 13h14M3 17h15" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/><path d="M7 9a4 4 0 0 1 7.8-1A3.2 3.2 0 0 1 18 11" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/></symbol>
    <symbol id="ico-meadow" viewBox="0 0 24 24"><path d="M5 19c2-7 7-12 14-14-1 7-6 12-14 14z" fill="#22c55e" stroke="#bbf7d0" stroke-width="1.6" stroke-linejoin="round"/><path d="M5 19l8-8" stroke="#dcfce7" stroke-width="1.5" stroke-linecap="round"/></symbol>
  </svg>

  <div id="root">
    <div class="loading-screen">
      <div class="spinner"></div>
      <div style="font-size:18px;font-weight:900;color:#fbbf24;">BRIGADE WARS</div>
      <div id="boot-loading-text" style="font-size:13px;color:#cbd5e1;">Loading 3D Battlefield...</div>
    </div>
  </div>

  <script>
    (function localizeBoot() {
      var map = {
        en: 'Loading 3D Battlefield...',
        ar: 'جاري تحميل ساحة المعركة ثلاثية الأبعاد...',
        es: 'Cargando el campo de batalla 3D...',
        pt: 'Carregando o campo de batalha 3D...',
        tr: '3B Savaş Alanı Yükleniyor...'
      };
      var el = document.getElementById('boot-loading-text');
      if (el) el.textContent = map[window.__INIT_LANG__] || map.en;
    })();
    window.addEventListener('DOMContentLoaded', function() {
      if (!window.React || !window.ReactDOM || !window.THREE || !window.GLTFLoader || !window.Babel || window.__CDN_ERR__) {
        var errName = window.__CDN_ERR__ || 'Core libraries (React / Three.js / GLTFLoader)';
        var msgs = {
          en: { t: 'Failed to Load Game Libraries', d: 'Could not load: ' + errName + '. Please check your connection and reload.', b: 'Reload' },
          ar: { t: 'تعذّر تحميل مكتبات اللعبة', d: 'تعذّر تحميل: ' + errName + '. يرجى التحقق من الإنترنت وإعادة المحاولة.', b: 'إعادة التحميل' },
          es: { t: 'Error al cargar las librerías del juego', d: 'No se pudo cargar: ' + errName + '. Comprueba tu conexión e inténtalo de nuevo.', b: 'Recargar' },
          pt: { t: 'Falha ao carregar bibliotecas do jogo', d: 'Não foi possível carregar: ' + errName + '. Verifique sua conexão e recarregue.', b: 'Recarregar' },
          tr: { t: 'Oyun Kütüphaneleri Yüklenemedi', d: 'Yüklenemedi: ' + errName + '. Bağlantınızı kontrol edip yenileyin.', b: 'Yenile' }
        };
        var m = msgs[window.__INIT_LANG__] || msgs.en;
        var rootEl = document.getElementById('root');
        if (rootEl) {
          rootEl.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100dvh;padding:24px;text-align:center;font-family:sans-serif;background:#0b0e14;color:#fef3c7;">' +
            '<div style="max-width:460px;padding:24px;border-radius:14px;background:#24140b;border:2px solid #ef4444;">' +
            '<h2 style="color:#fca5a5;margin-bottom:10px;">' + m.t + '</h2>' +
            '<p style="font-size:14px;color:#e7d7be;line-height:1.6;margin-bottom:16px;">' + m.d + '</p>' +
            '<button onclick="location.reload()" style="min-height:48px;padding:10px 20px;border-radius:10px;border:1px solid #fef08a;background:#f59e0b;color:#1c0f06;font-weight:800;cursor:pointer;">' + m.b + '</button>' +
            '</div></div>';
        }
      }
    });
  </script>

  <script type="text/babel">
    const { useState, useEffect, useRef, useCallback } = React;

    // =========================================================================
    // CONSTANTS & KEYS
    // =========================================================================
    const SCHEMA_VERSION = 4;
    const BUILDERS = 10;
    const MAX_BUILD_MS = 8 * 60 * 60 * 1000; // 8 hours maximum
    const DAY_CYCLE_MS = 180000; // 3 minutes day/night cycle
    const BATTLE_DURATION_SEC = 180; // 3-minute raid timer
    const REWARDED_AD_GOLD = 500;
    const DAILY_AD_CAP = 5;
    const AD_COOLDOWN_SEC = 60;
    const MIDGAME_AD_INTERVAL_MS = 180000;
    const GRID_SIZE = 44;
    const HALF_GRID = 22;
    const WALL_MAX_LEVEL = 8;
    const WALL_BUILD_GOLD = 50;
    const SAVE_KEY = 'brigade_wars_standalone_aaa_v3';
    const BATTLE_SAVE_KEY = 'brigade_wars_active_battle_v3';
    const FB_CONFIG_KEY = 'brigade_wars_fb_config_v1';
    const LANG_STORAGE_KEY = 'brigade_wars_lang_v1';
    const CLOUD_COLLECTION = 'brigade_wars_saves';
    const PVP_COLLECTION = 'pvp_bases';
    const NATIONS_COLLECTION = 'nations';
    const PARTICLE_CAP = 220;
    const IS_DEBUG_MODE = (function() {
      try { return new URLSearchParams(window.location.search || '').get('debug') === '1'; } catch (e) { return false; }
    })();

    const DEFAULT_FIREBASE_CONFIG = window.BRIGADE_FIREBASE_CONFIG || null;

    // =========================================================================
    // EXTENSIBLE 5-LANGUAGE SYSTEM (en, ar, es, pt, tr)
    // =========================================================================
    const LANG_META = {
      en: { label: 'English', dir: 'ltr', bcp47: 'en' },
      ar: { label: 'العربية', dir: 'rtl', bcp47: 'ar' },
      es: { label: 'Español', dir: 'ltr', bcp47: 'es' },
      pt: { label: 'Português (Brasil)', dir: 'ltr', bcp47: 'pt-BR' },
      tr: { label: 'Türkçe', dir: 'ltr', bcp47: 'tr' },
    };

    const LOCALES = {
      en: {
        'title.edition': '3D ISOMETRIC STRATEGY',
        'title.name': 'BRIGADE WARS',
        'title.subtitle': 'Build a fortified stronghold, train troops and siege engines, command 10 male heroes, and raid rival forts.',
        'auth.playGuest': 'Play as Guest',
        'auth.signInGoogle': 'Sign in with Google (Optional Sync)',
        'auth.linkGoogle': 'Link Google Account',
        'auth.signOut': 'Sign Out',
        'auth.signedInAs': 'Signed in as {name}',
        'auth.guestPlayer': 'Guest Commander (Local)',
        'auth.cloudUnavailable': 'Cloud sync unavailable (Firebase not configured or offline). Local save active.',
        'auth.unauthorizedDomain': 'Unauthorized domain in Firebase Auth. Add host in Firebase Console.',
        'auth.redirecting': 'Redirecting to Google Sign-In...',
        'sync.localOnly': 'Local only',
        'sync.syncing': 'Syncing...',
        'sync.synced': 'Synced {time}',
        'sync.failedRetry': 'Sync failed - retry',
        'sync.autoSync': 'Auto-sync (30s & tab hide)',
        'sync.now': 'Sync Now',
        'sync.savedToast': 'Progress synced to Firebase Cloud.',
        'sync.loadedToast': 'Cloud save restored.',
        'sync.backupSaved': 'Kept local save and downloaded cloud backup.',
        'sync.errOffline': 'Offline or network error. Local save preserved.',
        'sync.errPermission': 'Permission denied by Firestore security rules.',
        'sync.errQuota': 'Cloud storage quota exceeded. Export a JSON backup.',
        'conflict.title': 'Cloud vs Local Save Conflict',
        'conflict.desc': 'Your device save differs from your cloud save. Choose which version to keep:',
        'conflict.local': 'This Device (Local)',
        'conflict.cloud': 'Firebase Cloud',
        'conflict.useCloud': 'Use cloud save',
        'conflict.keepDevice': 'Keep this device',
        'conflict.keepBoth': 'Keep both (backup cloud)',
        'conflict.meta': 'Lv.{level} | {gold} Gold | {count} Buildings | {time}',
        'hud.levelXp': 'Lv.{level} ({xp} XP)',
        'hud.builders': '{free}/{total}',
        'hud.buildersBusy': '{free}/{total} ({busy} busy)',
        'hud.trophies': '{count}',
        'hud.fps': 'FPS {fps} | Draws {draws} | Units {units}',
        'hud.debugGrid': 'Grid/Paths',
        'phase.dawn': 'Dawn',
        'phase.day': 'Day',
        'phase.dusk': 'Dusk',
        'phase.night': 'Night',
        'nav.build': 'Build',
        'nav.army': 'Army',
        'nav.attack': 'Raid',
        'nav.heroes': 'Heroes',
        'nav.settings': 'Settings',
        'nav.guide': 'Guide',
        'nav.mute': 'Mute',
        'nav.unmute': 'Unmute',
        'nav.fullscreen': 'Fullscreen',
        'nav.exitFullscreen': 'Exit Fullscreen',
        'nav.retreat': 'Retreat',
        'nav.close': 'Close',
        'nav.cancel': 'Cancel',
        'nav.confirm': 'Confirm',
        'nav.on': 'ON',
        'nav.off': 'OFF',
        'res.gold': 'Gold',
        'res.elixir': 'Elixir',
        'res.wood': 'Wood',
        'res.gems': 'Gems',
        'building.townhall': 'Town Hall',
        'building.gold_mine': 'Gold Mine',
        'building.elixir_pump': 'Elixir Pump',
        'building.archer_tower': 'Archer Tower',
        'building.cannon': 'Royal Cannon',
        'building.wall': 'Fortress Wall',
        'buildingDesc.townhall': 'Core command keep. Increases army camp capacity.',
        'buildingDesc.gold_mine': 'Extracts Gold continuously for upgrades and walls.',
        'buildingDesc.elixir_pump': 'Produces Elixir for troops and tactical spells.',
        'buildingDesc.archer_tower': 'Long-range defense targeting ground and air troops.',
        'buildingDesc.cannon': 'Heavy artillery dealing splash damage to ground units.',
        'buildingDesc.wall': '1x1 barrier forcing ground armies to detour or breach.',
        'troop.barbarian': 'Swordsman',
        'troop.archer': 'Archer',
        'troop.giant': 'Rock Giant',
        'troop.dragon': 'Fire Dragon',
        'troopDesc.barbarian': 'Fast melee fighter. Detours around open walls.',
        'troopDesc.archer': 'Ranged marksman. Fires over low walls from afar.',
        'troopDesc.giant': 'Heavy wall-breacher with massive health.',
        'troopDesc.dragon': 'Flying beast. Ignores walls completely.',
        'unit.troops.one': '{count} troop',
        'unit.troops.other': '{count} troops',
        'spell.rage': 'Rage Spell (1.5x DMG, 8s)',
        'spell.heal': 'Heal Spell (+40% HP)',
        'spell.freeze': 'Freeze Spell (5s Stun)',
        'spellShort.rage': 'Rage',
        'spellShort.heal': 'Heal',
        'spellShort.freeze': 'Freeze',
        'siege.catapult': 'Siege Catapult',
        'siegeDesc.catapult': 'Long-range boulder siege engine. Breaches walls rapidly.',
        'hero.navigator.name': 'The Grand Navigator',
        'hero.navigator.title': 'Fleet Admiral',
        'hero.navigator.ability': 'Tidal Barrage',
        'hero.desert_master.name': 'Master of the Sands',
        'hero.desert_master.title': 'Dune Warlord',
        'hero.desert_master.ability': 'Sandstorm Fury',
        'hero.frost_monarch.name': 'Frost Monarch',
        'hero.frost_monarch.title': 'Glacier King',
        'hero.frost_monarch.ability': 'Absolute Zero',
        'hero.warlord.name': 'Supreme Commander',
        'hero.warlord.title': 'Throne Guardian',
        'hero.warlord.ability': 'Imperial Wrath',
        'hero.knight_captain.name': 'Brigade Knight',
        'hero.knight_captain.title': 'Steel Vanguard',
        'hero.knight_captain.ability': 'Iron Charge',
        'hero.wall_sage.name': 'Wall Sage',
        'hero.wall_sage.title': 'Granite Elder',
        'hero.wall_sage.ability': 'Seismic Rift',
        'hero.night_hunter.name': 'Night Hunter',
        'hero.night_hunter.title': 'Shadow Stalker',
        'hero.night_hunter.ability': 'Phantom Strike',
        'hero.iron_prince.name': 'Iron Prince',
        'hero.iron_prince.title': 'Forge Master',
        'hero.iron_prince.ability': 'Meteor Slam',
        'hero.bow_king.name': 'Bow King',
        'hero.bow_king.title': 'Eastern Marksman',
        'hero.bow_king.ability': 'Arrow Tempest',
        'hero.ghost_lord.name': 'Ghost Lord',
        'hero.ghost_lord.title': 'Soul Warden',
        'hero.ghost_lord.ability': 'Spectral Wave',
        'shop.title': 'Royal Construction Yard',
        'shop.tabEconomy': 'Economy',
        'shop.tabDefense': 'Defenses',
        'shop.tabWalls': 'Walls',
        'shop.costLine': '{gold} Gold | {wood} Wood | {duration}',
        'shop.wallCostLine': '{gold} Gold / segment | Instant | No builder',
        'place.title': 'Place {name}',
        'place.tapToMove': 'Tap or drag on the village ground to position, then confirm.',
        'place.valid': 'Valid placement',
        'place.blocked': 'Blocked or overlapping',
        'place.wallTitle': 'Wall Paint Mode',
        'place.paintAdd': 'Paint Walls',
        'place.paintErase': 'Erase Walls',
        'place.wallSummary': '{count} cells | {gold} Gold',
        'place.confirmBatch': 'Apply ({count})',
        'place.clearMarks': 'Clear',
        'place.appliedWalls': 'Built {count} wall segments.',
        'place.removedWalls': 'Removed {count} wall segments.',
        'camp.title': 'Army Camp, Spells & Siege',
        'camp.tabTroops': 'Troops',
        'camp.tabSpells': 'Spells',
        'camp.tabSiege': 'Siege',
        'camp.tabCompare': 'Compare',
        'camp.capacity': 'Camp Space: {used}/{max}',
        'camp.queueTitle': 'Training Queue ({count})',
        'camp.ready': 'Ready: {count}',
        'camp.trainCost': 'Train ({cost} {res})',
        'camp.trainSiegeCost': 'Build ({gold} G, {wood} W)',
        'camp.statHp': 'HP',
        'camp.statDps': 'DMG',
        'camp.statRange': 'Rng',
        'camp.statSpeed': 'Spd',
        'camp.statSpace': 'Space',
        'camp.roleNormal': 'Paths around walls',
        'camp.roleBreacher': 'Breaches walls',
        'camp.roleFlying': 'Flies over walls',
        'inspect.levelHp': 'Lv.{level} | HP {hp}',
        'inspect.holdHint': 'Hold upgrade to compare',
        'inspect.compareTitle': 'Upgrade Preview',
        'inspect.levelCompare': 'Level: {cur} -> {next}',
        'inspect.hpCompare': 'Health: {cur} -> {next}',
        'btn.upgrade': 'Upgrade ({cost} Gold | {duration})',
        'btn.upgrading': 'Upgrading {time}',
        'btn.construct': 'Place Building',
        'btn.paintWalls': 'Enter Wall Paint Mode',
        'btn.selectHero': 'Assign Hero',
        'btn.currentHero': 'Active Leader',
        'btn.heroPower': 'Hero Power',
        'btn.commandHeroOn': 'Command Hero (ON)',
        'btn.commandHeroOff': 'Command Hero',
        'reason.needResource': 'Need {amount} {resource}',
        'reason.noFreeBuilder': 'All {total} builders busy',
        'reason.alreadyUpgrading': 'Upgrade in progress',
        'reason.campFull': 'Army camp full',
        'reason.maxLevel': 'Max level {max}',
        'reason.adUnavailable': 'Ads unavailable on this platform',
        'reason.adCapReached': 'Daily limit reached (0/{cap})',
        'reason.adCooldown': 'Wait {sec}s',
        'reason.adInBattle': 'Finish battle first',
        'ad.watchForGold': 'Watch Ad (+{gold} Gold)',
        'ad.remaining': '{left}/{cap} today',
        'ad.rewardToast': 'Reward granted: +{gold} Gold!',
        'ad.failedToast': 'Ad did not complete. No reward granted.',
        'scout.title': 'Scout Rival Stronghold',
        'scout.next': 'Next Opponent',
        'scout.attack': 'Launch Attack',
        'scout.trophies': 'Trophies: {count}',
        'scout.townHall': 'Town Hall Lv.{level}',
        'scout.loot': 'Available Loot: {gold} Gold | {elixir} Elixir | {wood} Wood',
        'scout.designNote': 'Intel: {note}',
        'ghost.fortress_ring.name': 'Iron Citadel Ring',
        'ghost.fortress_ring.note': 'Concentric walled fortress with overlapping Cannon and Archer coverage.',
        'ghost.split_compartments.name': 'Four-Chamber Bastion',
        'ghost.split_compartments.note': 'Four walled compartments forcing tough breach decisions.',
        'ghost.bait_backline.name': 'Mirage Frontline',
        'ghost.bait_backline.note': 'Exposed mines bait troops into an armored backline kill-zone.',
        'battle.destruction': '{pct}% Destroyed',
        'battle.timer': '{time}',
        'battle.speed': 'x{speed}',
        'battle.logTitle': 'Live Battle Log',
        'battle.startedLog': 'Battle started! Tap the field to deploy forces.',
        'battle.restoredLog': 'Active battle restored. Continue your assault!',
        'battle.tapSpellTip': 'Move pointer to preview spell radius, tap to cast.',
        'battle.retreatTitle': 'Retreat to Village?',
        'battle.retreatDesc': 'You will return immediately and forfeit remaining raid loot.',
        'battle.retreatConfirm': 'Confirm Retreat',
        'battle.continue': 'Continue Fighting',
        'battle.victoryTitle': 'Victory! ({stars}/3 Stars)',
        'battle.victoryDesc': 'Stronghold breached ({pct}%)! Earned +{gold} Gold, +{elixir} Elixir, +{wood} Wood, +{trophies} Trophies, +{xp} XP.',
        'battle.defeatTitle': 'Battle Defeat',
        'battle.defeatDesc': 'Forces wiped out at {pct}% destruction. Train more troops and try a new breach angle.',
        'battle.returnVillage': 'Return to Village',
        'log.deployed': 'Deployed {name}',
        'log.unitDefeated': '{name} was defeated.',
        'log.buildingDestroyed': '{name} destroyed!',
        'log.spellCast': 'Cast {name}',
        'log.heroPower': '{name} unleashed {ability} (-{damage})',
        'toast.buildStarted': 'Construction started: {name}',
        'toast.upgradeStarted': 'Upgrade started: {name}',
        'toast.taskCompleted': 'Builder finished: {names}',
        'toast.trained': '{name} ready in camp!',
        'toast.assignedHero': '{name} assigned as Village Commander.',
        'toast.heroDeployed': 'Hero deployed! Toggle Command Hero to direct movement.',
        'toast.heroAlready': 'Hero already deployed in this battle.',
        'toast.heroDead': 'Hero has fallen.',
        'toast.noUnitsLeft': 'No units left of this type.',
        'tut.skip': 'Skip',
        'tut.back': 'Back',
        'tut.next': 'Next',
        'tut.finish': 'Start Playing',
        'tut.step1.title': '1. Upgrade Your Keep',
        'tut.step1.desc': 'Tap any building to open its bottom sheet. Hold Upgrade to preview stats. 10 free builders, max 8h timers.',
        'tut.step2.title': '2. Build & Paint Walls',
        'tut.step2.desc': 'Open Build to place defenses with a live preview, or drag-paint 1x1 Walls to shape compartments.',
        'tut.step3.title': '3. Train Army & Compare',
        'tut.step3.desc': 'Use the Army Camp queue to train Swordsmen, Archers, Rock Giants, Dragons, Spells, and Siege Catapults.',
        'tut.step4.title': '4. Scout & Breach',
        'tut.step4.desc': 'Tap Raid to scout rival bases, pick your breach angle, cast spells with preview rings, and unleash Hero Power!',
        'settings.title': 'Settings & Account',
        'settings.language': 'Language',
        'settings.sound': 'Sound Effects (No Music)',
        'settings.quality': 'Graphics Quality',
        'settings.account': 'Cloud Sync (Optional)',
        'settings.fbConfig': 'Firebase Config',
        'settings.fbDesc': 'Paste Firebase Web App JSON (apiKey, authDomain, projectId) to enable optional Google Cloud Sync.',
        'settings.fbSave': 'Save & Connect',
        'settings.fbClear': 'Clear Config',
        'settings.fbSaved': 'Firebase config saved.',
        'settings.fbInvalid': 'Invalid JSON or missing apiKey/authDomain/projectId.',
        'settings.backup': 'Backup & Guide',
        'settings.export': 'Export Save (.json)',
        'settings.import': 'Import Save (.json)',
        'settings.importOk': 'Save imported successfully.',
        'settings.importErr': 'Invalid save file.',
        'settings.replayGuide': 'Replay Guide',
        'settings.danger': 'Danger Zone',
        'settings.resetBtn': 'Reset All Progress',
        'settings.resetStep1': 'Are you sure you want to erase local progress?',
        'settings.resetStep2': 'Confirm Permanent Reset',
        'settings.resetDone': 'Village reset to fresh state.',
        'quality.low': 'Low',
        'quality.medium': 'Medium',
        'quality.high': 'High',
        'context.title': 'Graphics context lost - tap to reload',
        'context.desc': 'Your browser paused WebGL graphics. Tap below to restore the 3D battlefield.',
        'context.reload': 'Reload Graphics',
        'models.loading': 'Loading 3D Models ({loaded}/{total})...',
        'models.errorTitle': 'Failed to Load 3D GLB Models',
        'models.errorDesc': 'Could not load: {files}. Make sure townhall.glb, tower.glb, cannon.glb, wall.glb, and tree.glb are in the same root folder as index.html on your local server.',
        'models.retry': 'Retry Loading',
        'models.fallback': 'Continue with Fallback Shapes',
        'time.sec': '{s}s',
        'time.minSec': '{m}m {s}s',
        'time.hrMin': '{h}h {m}m',
        'nav.conquest': 'Conquest',
        'nav.nation': 'Nation',
        'counselor.name': 'Elder Counselor',
        'counselor.tapTip': 'Elder Counselor: Keep builders busy, upgrade your Town Hall, and conquer the World Map!',
        'conquest.title': 'Conquest & Battle Command',
        'conquest.tabWorld': 'World Map (25)',
        'conquest.tabCampaign': 'Campaign (10)',
        'conquest.tabPvp': 'Async PvP Raids',
        'conquest.filterAll': 'All (25)',
        'conquest.filterVillage': 'Villages (12)',
        'conquest.filterBattlefield': 'Battlefields (7)',
        'conquest.filterSpecial': 'Special (6)',
        'conquest.thReq': 'TH Lv.{lv}',
        'conquest.recPower': 'Power {p}',
        'conquest.conquered': 'Conquered',
        'conquest.locked': 'Locked',
        'conquest.launchAttack': 'Launch Attack',
        'conquest.campaignIntro': 'Conquer 10 sequential story strongholds across diverse 3D biomes.',
        'conquest.stageBadge': 'Stage {n}',
        'conquest.starsEarned': '{earned}/{total} Stars',
        'conquest.earlyBalance': 'Balanced Start: -50% Enemy Tower HP & DMG',
        'conquest.heroRestrictedAlert': 'Heroes Prohibited in Stage 5 — Troops & Spells Only',
        'conquest.pvpRealBadge': 'Live Cloud Base',
        'conquest.pvpGhostBadge': 'Offline Fortress',
        'conquest.refreshPvp': 'Find New Opponents',
        'conquest.noPvpFound': 'No online opponent bases found yet — showing offline fortresses.',
        'toast.thTooLow': 'Requires Town Hall Level {lv}',
        'toast.stageLocked': 'Complete previous campaign stage first.',
        'toast.heroRestricted': 'Heroes are banned in Stage 5! Deploying troops & spells only.',
        'biome.meadow': 'Green Meadow',
        'biome.desert': 'Golden Desert',
        'biome.oasis': 'Sunlit Oasis',
        'biome.snow': 'Frozen Tundra',
        'biome.volcano': 'Volcanic Caldera',
        'biome.swamp': 'Misty Swamp',
        'biome.mist': 'Highland Mist',
        'nation.title': 'Nations & Emblem Forge',
        'nation.tabMy': 'My Nation',
        'nation.tabEmblem': 'Emblem Designer',
        'nation.tabBrowse': 'Browse Nations',
        'nation.noneTitle': 'Found or Join a Nation',
        'nation.noneDesc': 'Create your own sovereign nation with a custom hand-drawn emblem or join another commander.',
        'nation.nameLabel': 'Nation Name',
        'nation.tagLabel': 'Clan Tag (2-5 chars)',
        'nation.descLabel': 'Banner Motto',
        'nation.createBtn': 'Found Nation',
        'nation.saveBtn': 'Save Nation Changes',
        'nation.leaveBtn': 'Leave Nation',
        'nation.joinBtn': 'Join',
        'nation.joinedToast': 'Joined nation: {name}',
        'nation.savedToast': 'Nation and emblem saved.',
        'nation.leftToast': 'You left the nation.',
        'nation.needName': 'Please enter a nation name (2+ chars).',
        'nation.membersCount': '{n} Commanders',
        'nation.emblemTitle': 'Interactive Canvas Emblem Studio',
        'nation.shieldShape': 'Shield Frame',
        'nation.primaryColor': 'Primary',
        'nation.accentColor': 'Accent',
        'nation.brushColor': 'Brush',
        'nation.stamps': 'Heraldry Stamps',
        'nation.undo': 'Undo',
        'nation.clear': 'Reset Canvas',
        'nation.applyEmblem': 'Save Emblem (PNG)',
        'nation.emblemSaved': 'Custom emblem saved to Nation banner.',
        'nation.refreshBrowse': 'Refresh List',
        'nation.emptyBrowse': 'No cloud nations published yet. Found the first one!',
      },
      ar: {
        'title.edition': 'استراتيجية ثلاثية الأبعاد',
        'title.name': 'حرب الكتائب',
        'title.subtitle': 'ابنِ حصنك المنيع، درّب الجنود وآلات الحصار، قُد 10 أبطال ذكور، واغزُ قلاع الخصوم.',
        'auth.playGuest': 'اللعب كضيف',
        'auth.signInGoogle': 'الدخول عبر Google (مزامنة اختيارية)',
        'auth.linkGoogle': 'ربط حساب Google',
        'auth.signOut': 'تسجيل الخروج',
        'auth.signedInAs': 'مسجل باسم {name}',
        'auth.guestPlayer': 'قائد ضيف (حفظ محلي)',
        'auth.cloudUnavailable': 'المزامنة السحابية غير متاحة حالياً. الحفظ المحلي يعمل بأمان.',
        'auth.unauthorizedDomain': 'النطاق غير مصرح في Firebase Auth. أضف النطاق في لوحة Firebase.',
        'auth.redirecting': 'جاري التحويل إلى تسجيل دخول Google...',
        'sync.localOnly': 'محلي فقط',
        'sync.syncing': 'جاري المزامنة...',
        'sync.synced': 'تمت المزامنة {time}',
        'sync.failedRetry': 'فشلت المزامنة - أعد المحاولة',
        'sync.autoSync': 'مزامنة تلقائية (30ث وإغلاق التبويب)',
        'sync.now': 'مزامنة الآن',
        'sync.savedToast': 'تمت مزامنة التقدم مع سحابة Firebase.',
        'sync.loadedToast': 'تم استرجاع الحفظ السحابي.',
        'sync.backupSaved': 'تم إبقاء حفظ الجهاز وتنزيل نسخة احتياطية للسحابة.',
        'sync.errOffline': 'لا يوجد اتصال بالإنترنت. تم الحفاظ على الحفظ المحلي.',
        'sync.errPermission': 'تم رفض الصلاحيات في قواعد Firestore.',
        'sync.errQuota': 'تم تجاوز حصة التخزين السحابي. صدّر نسخة JSON.',
        'conflict.title': 'تعارض بين الحفظ السحابي والمحلي',
        'conflict.desc': 'بيانات هذا الجهاز تختلف عن النسخة السحابية. اختر النسخة المعتمدة:',
        'conflict.local': 'هذا الجهاز (محلي)',
        'conflict.cloud': 'سحابة Firebase',
        'conflict.useCloud': 'اعتماد الحفظ السحابي',
        'conflict.keepDevice': 'إبقاء نسخة الجهاز',
        'conflict.keepBoth': 'حفظ الاثنين (نسخة سحابية)',
        'conflict.meta': 'مستوى {level} | {gold} ذهب | {count} مبنى | {time}',
        'hud.levelXp': 'مستوى {level} ({xp} خبرة)',
        'hud.builders': '{free}/{total}',
        'hud.buildersBusy': '{free}/{total} ({busy} مشغول)',
        'hud.trophies': '{count}',
        'hud.fps': 'إطار {fps} | رسم {draws} | وحدات {units}',
        'hud.debugGrid': 'الشبكة/المسار',
        'phase.dawn': 'الفجر',
        'phase.day': 'النهار',
        'phase.dusk': 'الغسق',
        'phase.night': 'الليل',
        'nav.build': 'البناء',
        'nav.army': 'الجيش',
        'nav.attack': 'غزو',
        'nav.heroes': 'الأبطال',
        'nav.settings': 'الإعدادات',
        'nav.guide': 'الدليل',
        'nav.mute': 'كتم',
        'nav.unmute': 'صوت',
        'nav.fullscreen': 'ملء الشاشة',
        'nav.exitFullscreen': 'إنهاء ملء الشاشة',
        'nav.retreat': 'انسحاب',
        'nav.close': 'إغلاق',
        'nav.cancel': 'إلغاء',
        'nav.confirm': 'تأكيد',
        'nav.on': 'مفعل',
        'nav.off': 'معطل',
        'res.gold': 'ذهب',
        'res.elixir': 'إكسير',
        'res.wood': 'خشب',
        'res.gems': 'جواهر',
        'building.townhall': 'قاعة القيادة',
        'building.gold_mine': 'منجم الذهب',
        'building.elixir_pump': 'مضخة الإكسير',
        'building.archer_tower': 'برج الرماة',
        'building.cannon': 'المدفع الملكي',
        'building.wall': 'سور الحصن',
        'buildingDesc.townhall': 'مركز القيادة الرئيسي. يرفع سعة معسكر الجيش.',
        'buildingDesc.gold_mine': 'ينتج الذهب باستمرار للترقيات وبناء الأسوار.',
        'buildingDesc.elixir_pump': 'ينتج الإكسير لتدريب القوات والتعاويذ.',
        'buildingDesc.archer_tower': 'دفاع بعيد المدى يستهدف القوات البرية والجوية.',
        'buildingDesc.cannon': 'مدفع ثقيل يدك القوات البرية المهاجمة.',
        'buildingDesc.wall': 'حاجز 1×1 يجبر القوات البرية على الالتفاف أو الاختراق.',
        'troop.barbarian': 'محارب السيف',
        'troop.archer': 'رامي السهام',
        'troop.giant': 'العملاق الصخري',
        'troop.dragon': 'التنين الناري',
        'troopDesc.barbarian': 'مقاتل سريع. يلتف حول الأسوار المفتوحة.',
        'troopDesc.archer': 'قناص يرمي السهام من فوق الأسوار.',
        'troopDesc.giant': 'محطم أسوار مدرع بصلابة عالية.',
        'troopDesc.dragon': 'تنين طائر يتجاوز الأسوار بالكامل.',
        'unit.troops.one': 'جندي واحد ({count})',
        'unit.troops.other': '{count} جنود',
        'spell.rage': 'تعويذة الغضب (ضرر ×1.5، 8ث)',
        'spell.heal': 'تعويذة الشفاء (+40% صحة)',
        'spell.freeze': 'تعويذة التجميد (تجميد 5ث)',
        'spellShort.rage': 'غضب',
        'spellShort.heal': 'شفاء',
        'spellShort.freeze': 'تجميد',
        'siege.catapult': 'منجنيق الحصار',
        'siegeDesc.catapult': 'آلة حصار بعيدة المدى تدمر الأسوار والمباني بقوة.',
        'hero.navigator.name': 'الملاح الأعظم',
        'hero.navigator.title': 'قبطان الأساطيل',
        'hero.navigator.ability': 'قصف الأسطول',
        'hero.desert_master.name': 'سيد الصحراء',
        'hero.desert_master.title': 'أمير الكثبان',
        'hero.desert_master.ability': 'عاصفة الرمال',
        'hero.frost_monarch.name': 'عاهل الصقيع',
        'hero.frost_monarch.title': 'ملك الجليد',
        'hero.frost_monarch.ability': 'التجميد المطلق',
        'hero.warlord.name': 'القائد الأعلى',
        'hero.warlord.title': 'حارس العرش',
        'hero.warlord.ability': 'غضب الإمبراطورية',
        'hero.knight_captain.name': 'فارس الكتائب',
        'hero.knight_captain.title': 'طليعة الفولاذ',
        'hero.knight_captain.ability': 'الاندفاع الحديدي',
        'hero.wall_sage.name': 'حكيم الأسوار',
        'hero.wall_sage.title': 'شيخ الصوان',
        'hero.wall_sage.ability': 'الصدع الزلزالي',
        'hero.night_hunter.name': 'صياد الليل',
        'hero.night_hunter.title': 'شبح الظلال',
        'hero.night_hunter.ability': 'ضربة الشبح',
        'hero.iron_prince.name': 'أمير الحديد',
        'hero.iron_prince.title': 'سيد المطارق',
        'hero.iron_prince.ability': 'سحق النيزك',
        'hero.bow_king.name': 'ملك القوس',
        'hero.bow_king.title': 'قناص الشرق',
        'hero.bow_king.ability': 'عاصفة السهام',
        'hero.ghost_lord.name': 'سيد الأشباح',
        'hero.ghost_lord.title': 'حارس الأرواح',
        'hero.ghost_lord.ability': 'الموجة الطيفية',
        'shop.title': 'ساحة التشييد الملكية',
        'shop.tabEconomy': 'الاقتصاد',
        'shop.tabDefense': 'الدفاعات',
        'shop.tabWalls': 'الأسوار',
        'shop.costLine': '{gold} ذهب | {wood} خشب | {duration}',
        'shop.wallCostLine': '{gold} ذهب / قطعة | فوري | بدون بنّاء',
        'place.title': 'وضع {name}',
        'place.tapToMove': 'انقر أو اسحب على أرض القرية لتحديد الموقع ثم أكّد.',
        'place.valid': 'موقع صالح للبناء',
        'place.blocked': 'موقع محجوز أو متداخل',
        'place.wallTitle': 'وضع رسم الأسوار',
        'place.paintAdd': 'رسم أسوار',
        'place.paintErase': 'إزالة أسوار',
        'place.wallSummary': '{count} خانة | {gold} ذهب',
        'place.confirmBatch': 'تطبيق ({count})',
        'place.clearMarks': 'مسح',
        'place.appliedWalls': 'تم بناء {count} قطعة سور.',
        'place.removedWalls': 'تمت إزالة {count} قطعة سور.',
        'camp.title': 'معسكر الجيش والتعاويذ والحصار',
        'camp.tabTroops': 'القوات',
        'camp.tabSpells': 'التعاويذ',
        'camp.tabSiege': 'الحصار',
        'camp.tabCompare': 'مقارنة',
        'camp.capacity': 'سعة المعسكر: {used}/{max}',
        'camp.queueTitle': 'طابور التدريب ({count})',
        'camp.ready': 'جاهز: {count}',
        'camp.trainCost': 'تدريب ({cost} {res})',
        'camp.trainSiegeCost': 'صنع ({gold} ذهب، {wood} خشب)',
        'camp.statHp': 'الصحة',
        'camp.statDps': 'الضرر',
        'camp.statRange': 'المدى',
        'camp.statSpeed': 'السرعة',
        'camp.statSpace': 'السعة',
        'camp.roleNormal': 'يلتف حول الأسوار',
        'camp.roleBreacher': 'يخترق الأسوار',
        'camp.roleFlying': 'يطير فوق الأسوار',
        'inspect.levelHp': 'مستوى {level} | صحة {hp}',
        'inspect.holdHint': 'اضغط مطولاً على الترقية للمقارنة',
        'inspect.compareTitle': 'معاينة الترقية',
        'inspect.levelCompare': 'المستوى: {cur} -> {next}',
        'inspect.hpCompare': 'الصحة: {cur} -> {next}',
        'btn.upgrade': 'ترقية ({cost} ذهب | {duration})',
        'btn.upgrading': 'جاري الترقية {time}',
        'btn.construct': 'تحديد الموقع',
        'btn.paintWalls': 'فتح وضع رسم الأسوار',
        'btn.selectHero': 'تعيين البطل',
        'btn.currentHero': 'القائد الحالي',
        'btn.heroPower': 'قدرة البطل',
        'btn.commandHeroOn': 'توجيه البطل (مفعل)',
        'btn.commandHeroOff': 'توجيه البطل',
        'reason.needResource': 'تحتاج {amount} {resource}',
        'reason.noFreeBuilder': 'كل البنّائين ({total}) مشغولون',
        'reason.alreadyUpgrading': 'قيد الترقية حالياً',
        'reason.campFull': 'معسكر الجيش ممتلئ',
        'reason.maxLevel': 'الحد الأقصى {max}',
        'reason.adUnavailable': 'الإعلانات غير متاحة على هذه المنصة',
        'reason.adCapReached': 'اكتمل الحد اليومي (0/{cap})',
        'reason.adCooldown': 'انتظر {sec}ث',
        'reason.adInBattle': 'أنهِ المعركة أولاً',
        'ad.watchForGold': 'شاهد إعلاناً (+{gold} ذهب)',
        'ad.remaining': '{left}/{cap} اليوم',
        'ad.rewardToast': 'تمت إضافة المكافأة: +{gold} ذهب!',
        'ad.failedToast': 'لم يكتمل الإعلان. لم تُمنح المكافأة.',
        'scout.title': 'استطلاع قلعة الخصم',
        'scout.next': 'الخصم التالي',
        'scout.attack': 'بدء الهجوم',
        'scout.trophies': 'الكؤوس: {count}',
        'scout.townHall': 'قاعة القيادة مستوى {level}',
        'scout.loot': 'الغنائم المتاحة: {gold} ذهب | {elixir} إكسير | {wood} خشب',
        'scout.designNote': 'تقرير الاستطلاع: {note}',
        'ghost.fortress_ring.name': 'حصن الحلقة الحديدية',
        'ghost.fortress_ring.note': 'أسوار متحدة المركز تحمي القاعة بتغطية متداخلة للمدافع والأبراج.',
        'ghost.split_compartments.name': 'معقل الغرف الأربع',
        'ghost.split_compartments.note': 'أربع حجرات مسوّرة تفرض عليك اختيار نقطة الاختراق بحكمة.',
        'ghost.bait_backline.name': 'خط السراب الأمامي',
        'ghost.bait_backline.note': 'مناجم مكشوفة لاستدراج الجنود نحو كمين الدفاعات الخلفية.',
        'battle.destruction': 'تدمير {pct}%',
        'battle.timer': '{time}',
        'battle.speed': '×{speed}',
        'battle.logTitle': 'سجل المعركة المباشر',
        'battle.startedLog': 'بدأت المعركة! انقر على الميدان لإنزال القوات.',
        'battle.restoredLog': 'تم استئناف المعركة الجارية. واصل الهجوم!',
        'battle.tapSpellTip': 'حرّك المؤشر لمعاينة نطاق التعويذة ثم انقر لإطلاقها.',
        'battle.retreatTitle': 'الانسحاب إلى القرية؟',
        'battle.retreatDesc': 'ستعود فوراً لقريتك وتتنازل عن بقية غنائم الهجوم.',
        'battle.retreatConfirm': 'تأكيد الانسحاب',
        'battle.continue': 'مواصلة القتال',
        'battle.victoryTitle': 'انتصار! ({stars}/3 نجوم)',
        'battle.victoryDesc': 'تم اختراق الحصن ({pct}%)! الغنيمة: +{gold} ذهب، +{elixir} إكسير، +{wood} خشب، +{trophies} كأس، +{xp} خبرة.',
        'battle.defeatTitle': 'هزيمة في المعركة',
        'battle.defeatDesc': 'أبيدت قواتك عند تدمير {pct}%. درّب المزيد وجرّب زاوية اختراق أخرى.',
        'battle.returnVillage': 'العودة للقرية',
        'log.deployed': 'تم إنزال {name}',
        'log.unitDefeated': 'سقط {name}.',
        'log.buildingDestroyed': 'تم تدمير {name}!',
        'log.spellCast': 'أُطلقت تعويذة {name}',
        'log.heroPower': 'أطلق {name} قدرة {ability} (-{damage})',
        'toast.buildStarted': 'بدأ التشييد: {name}',
        'toast.upgradeStarted': 'بدأت الترقية: {name}',
        'toast.taskCompleted': 'أنهى البنّاء العمل على: {names}',
        'toast.trained': '{name} جاهز في المعسكر!',
        'toast.assignedHero': 'تم تعيين {name} قائداً للقرية.',
        'toast.heroDeployed': 'نزل البطل! فعّل توجيه البطل لتحريكه.',
        'toast.heroAlready': 'تم إنزال البطل بالفعل في هذه المعركة.',
        'toast.heroDead': 'سقط البطل في المعركة.',
        'toast.noUnitsLeft': 'لا توجد وحدات متبقية من هذا النوع.',
        'tut.skip': 'تخطي',
        'tut.back': 'السابق',
        'tut.next': 'التالي',
        'tut.finish': 'ابدأ اللعب',
        'tut.step1.title': '1. طوّر قاعتك ومبانيك',
        'tut.step1.desc': 'انقر على أي مبنى لفتح لوحته السفلية. اضغط مطولاً على الترقية للمقارنة. 10 بنّائين مجاناً بحد 8 ساعات.',
        'tut.step2.title': '2. شيّد وارسم الأسوار',
        'tut.step2.desc': 'افتح البناء لوضع الدفاعات بمعاينة حية، أو ارسم الأسوار بالسحب لتشكيل تحصيناتك.',
        'tut.step3.title': '3. درّب جيشك وقارن القوات',
        'tut.step3.desc': 'استخدم طابور المعسكر لتدريب المحاربين والرماة والعمالقة والتنانين والتعاويذ والمنجنيق.',
        'tut.step4.title': '4. استطلع واخترق الحصون',
        'tut.step4.desc': 'انقر غزو لاستطلاع قلاع الخصوم واختيار زاوية الاختراق وإطلاق التعاويذ وقدرة البطل!',
        'settings.title': 'الإعدادات والحساب',
        'settings.language': 'اللغة',
        'settings.sound': 'المؤثرات الصوتية (بدون موسيقى)',
        'settings.quality': 'جودة الرسوميات',
        'settings.account': 'المزامنة السحابية (اختياري)',
        'settings.fbConfig': 'إعدادات Firebase',
        'settings.fbDesc': 'الصق إعدادات تطبيق الويب JSON (تشمل apiKey وauthDomain وprojectId) لتفعيل مزامنة Google.',
        'settings.fbSave': 'حفظ واتصال',
        'settings.fbClear': 'مسح الإعدادات',
        'settings.fbSaved': 'تم حفظ إعدادات Firebase.',
        'settings.fbInvalid': 'صيغة JSON غير صالحة أو ينقصها apiKey/authDomain/projectId.',
        'settings.backup': 'النسخ الاحتياطي والدليل',
        'settings.export': 'تصدير الحفظ (.json)',
        'settings.import': 'استيراد الحفظ (.json)',
        'settings.importOk': 'تم استيراد الحفظ بنجاح.',
        'settings.importErr': 'ملف الحفظ غير صالح.',
        'settings.replayGuide': 'إعادة عرض الدليل',
        'settings.danger': 'منطقة الخطر',
        'settings.resetBtn': 'إعادة ضبط اللعبة بالكامل',
        'settings.resetStep1': 'هل أنت متأكد من مسح التقدم المحلي؟',
        'settings.resetStep2': 'تأكيد المسح النهائي',
        'settings.resetDone': 'تمت إعادة ضبط القرية من جديد.',
        'quality.low': 'منخفضة',
        'quality.medium': 'متوسطة',
        'quality.high': 'عالية',
        'context.title': 'فُقد سياق الرسوميات — انقر لإعادة التحميل',
        'context.desc': 'أوقف المتصفح رسوميات WebGL مؤقتاً. انقر أدناه لاستعادة ساحة المعركة.',
        'context.reload': 'إعادة تحميل الرسوميات',
        'models.loading': 'جاري تحميل النماذج ثلاثية الأبعاد ({loaded}/{total})...',
        'models.errorTitle': 'تعذّر تحميل ملفات النماذج ثلاثية الأبعاد (GLB)',
        'models.errorDesc': 'تعذّر تحميل: {files}. تأكد من وجود ملفات townhall.glb وtower.glb وcannon.glb وwall.glb وtree.glb في نفس مجلد index.html على الخادم المحلي.',
        'models.retry': 'إعادة المحاولة',
        'models.fallback': 'المتابعة بالأشكال الاحتياطية',
        'time.sec': '{s}ث',
        'time.minSec': '{m}د {s}ث',
        'time.hrMin': '{h}س {m}د',
        'nav.conquest': 'الفتوحات',
        'nav.nation': 'الدولة',
        'counselor.name': 'المستشار الحكيم',
        'counselor.tapTip': 'المستشار الحكيم: واصل تشغيل البنّائين، وطوّر قاعة القيادة، وافتح مواقع خريطة العالم!',
        'conquest.title': 'مركز الفتوحات والقيادة الحربية',
        'conquest.tabWorld': 'خريطة العالم (25)',
        'conquest.tabCampaign': 'الحملة (10)',
        'conquest.tabPvp': 'غارات PvP',
        'conquest.filterAll': 'الكل (25)',
        'conquest.filterVillage': 'القرى (12)',
        'conquest.filterBattlefield': 'الميادين (7)',
        'conquest.filterSpecial': 'خاصة (6)',
        'conquest.thReq': 'قاعة م{lv}',
        'conquest.recPower': 'قوة {p}',
        'conquest.conquered': 'مفتوح',
        'conquest.locked': 'مغلق',
        'conquest.launchAttack': 'شن الهجوم',
        'conquest.campaignIntro': 'أخضع 10 مراحل متتالية عبر بيئات ثلاثية الأبعاد متنوعة.',
        'conquest.stageBadge': 'المرحلة {n}',
        'conquest.starsEarned': '{earned}/{total} نجوم',
        'conquest.earlyBalance': 'بداية متوازنة: خصم 50% من صحة وضرر أبراج العدو',
        'conquest.heroRestrictedAlert': 'الأبطال محظورون في المرحلة 5 — القوات والتعاويذ فقط',
        'conquest.pvpRealBadge': 'قاعدة سحابية حية',
        'conquest.pvpGhostBadge': 'قلعة محلية',
        'conquest.refreshPvp': 'بحث عن خصوم جدد',
        'conquest.noPvpFound': 'لا توجد قواعد سحابية بعد — يتم عرض القلاع المحلية.',
        'toast.thTooLow': 'يتطلب قاعة القيادة مستوى {lv}',
        'toast.stageLocked': 'أكمل المرحلة السابقة في الحملة أولاً.',
        'toast.heroRestricted': 'الأبطال محظورون في المرحلة 5! الهجوم بالقوات والتعاويذ فقط.',
        'biome.meadow': 'السهول الخضراء',
        'biome.desert': 'الصحراء الذهبية',
        'biome.oasis': 'واحة النخيل',
        'biome.snow': 'الجليد المتجمد',
        'biome.volcano': 'فوهة البركان',
        'biome.swamp': 'المستنقع المظلم',
        'biome.mist': 'مرتفعات الضباب',
        'nation.title': 'نظام الدول ومصمم الشعارات',
        'nation.tabMy': 'دولتي',
        'nation.tabEmblem': 'مصمم الشعار',
        'nation.tabBrowse': 'تصفح الدول',
        'nation.noneTitle': 'أسّس دولتك أو انضم لحلف',
        'nation.noneDesc': 'أنشئ دولة مستقلة بشعار مرسوم يدوياً بالفرشاة أو انضم إلى دولة قائد آخر.',
        'nation.nameLabel': 'اسم الدولة',
        'nation.tagLabel': 'الوسم (2-5 أحرف)',
        'nation.descLabel': 'شعار الراية',
        'nation.createBtn': 'تأسيس الدولة',
        'nation.saveBtn': 'حفظ التعديلات',
        'nation.leaveBtn': 'مغادرة الدولة',
        'nation.joinBtn': 'انضمام',
        'nation.joinedToast': 'انضممت إلى دولة: {name}',
        'nation.savedToast': 'تم حفظ الدولة والشعار بنجاح.',
        'nation.leftToast': 'غادرت الدولة.',
        'nation.needName': 'أدخل اسم الدولة (حرفان على الأقل).',
        'nation.membersCount': '{n} قادة',
        'nation.emblemTitle': 'استوديو رسم الشعار بالفرشاة',
        'nation.shieldShape': 'شكل الدرع',
        'nation.primaryColor': 'الأساسي',
        'nation.accentColor': 'الحواف',
        'nation.brushColor': 'الفرشاة',
        'nation.stamps': 'ختم الرموز',
        'nation.undo': 'تراجع',
        'nation.clear': 'إعادة اللوحة',
        'nation.applyEmblem': 'اعتماد الشعار (PNG)',
        'nation.emblemSaved': 'تم اعتماد الشعار المخصص لراية الدولة.',
        'nation.refreshBrowse': 'تحديث القائمة',
        'nation.emptyBrowse': 'لا توجد دول سحابية منشورة بعد. كن أول من يؤسس دولة!',
      },
      es: {
        'title.edition': 'ESTRATEGIA 3D ISOMÉTRICA',
        'title.name': 'BRIGADE WARS',
        'title.subtitle': 'Construye tu fortaleza, entrena tropas y asedio, lidera a 10 héroes y asalta fortalezas rivales.',
        'auth.playGuest': 'Jugar como invitado',
        'auth.signInGoogle': 'Iniciar con Google (sincronización opcional)',
        'auth.linkGoogle': 'Vincular cuenta de Google',
        'auth.signOut': 'Cerrar sesión',
        'auth.signedInAs': 'Conectado como {name}',
        'auth.guestPlayer': 'Comandante invitado (local)',
        'auth.cloudUnavailable': 'Sincronización en la nube no disponible. Guardado local activo.',
        'auth.unauthorizedDomain': 'Dominio no autorizado en Firebase Auth. Agrégalo en Firebase Console.',
        'auth.redirecting': 'Redirigiendo al inicio de sesión de Google...',
        'sync.localOnly': 'Solo local',
        'sync.syncing': 'Sincronizando...',
        'sync.synced': 'Sincronizado {time}',
        'sync.failedRetry': 'Error al sincronizar - reintentar',
        'sync.autoSync': 'Autosincronizar (30s y al ocultar pestaña)',
        'sync.now': 'Sincronizar ahora',
        'sync.savedToast': 'Progreso sincronizado con Firebase.',
        'sync.loadedToast': 'Partida en la nube restaurada.',
        'sync.backupSaved': 'Se conservó la partida local y se descargó copia de la nube.',
        'sync.errOffline': 'Sin conexión o error de red. Guardado local seguro.',
        'sync.errPermission': 'Permiso denegado por las reglas de Firestore.',
        'sync.errQuota': 'Cuota de nube superada. Exporta un respaldo JSON.',
        'conflict.title': 'Conflicto entre guardado local y nube',
        'conflict.desc': 'Tu dispositivo difiere de la nube. Elige qué versión conservar:',
        'conflict.local': 'Este dispositivo (local)',
        'conflict.cloud': 'Nube de Firebase',
        'conflict.useCloud': 'Usar partida de la nube',
        'conflict.keepDevice': 'Conservar este dispositivo',
        'conflict.keepBoth': 'Conservar ambas (respaldar nube)',
        'conflict.meta': 'Nv.{level} | {gold} Oro | {count} Edificios | {time}',
        'hud.levelXp': 'Nv.{level} ({xp} XP)',
        'hud.builders': '{free}/{total}',
        'hud.buildersBusy': '{free}/{total} ({busy} ocupados)',
        'hud.trophies': '{count}',
        'hud.fps': 'FPS {fps} | Dibujos {draws} | Unidades {units}',
        'hud.debugGrid': 'Grilla/Rutas',
        'phase.dawn': 'Alba',
        'phase.day': 'Día',
        'phase.dusk': 'Ocaso',
        'phase.night': 'Noche',
        'nav.build': 'Construir',
        'nav.army': 'Ejército',
        'nav.attack': 'Asaltar',
        'nav.heroes': 'Héroes',
        'nav.settings': 'Ajustes',
        'nav.guide': 'Guía',
        'nav.mute': 'Silenciar',
        'nav.unmute': 'Sonido',
        'nav.fullscreen': 'Pantalla completa',
        'nav.exitFullscreen': 'Salir pantalla completa',
        'nav.retreat': 'Retirarse',
        'nav.close': 'Cerrar',
        'nav.cancel': 'Cancelar',
        'nav.confirm': 'Confirmar',
        'nav.on': 'SÍ',
        'nav.off': 'NO',
        'res.gold': 'Oro',
        'res.elixir': 'Elixir',
        'res.wood': 'Madera',
        'res.gems': 'Gemas',
        'building.townhall': 'Ayuntamiento',
        'building.gold_mine': 'Mina de oro',
        'building.elixir_pump': 'Extractor de elixir',
        'building.archer_tower': 'Torre de arqueros',
        'building.cannon': 'Cañón real',
        'building.wall': 'Muralla',
        'buildingDesc.townhall': 'Bastión central. Aumenta la capacidad del campamento.',
        'buildingDesc.gold_mine': 'Produce oro continuamente para mejoras y murallas.',
        'buildingDesc.elixir_pump': 'Genera elixir para entrenar tropas y hechizos.',
        'buildingDesc.archer_tower': 'Defensa de largo alcance contra tierra y aire.',
        'buildingDesc.cannon': 'Artillería pesada contra unidades terrestres.',
        'buildingDesc.wall': 'Barrera 1x1 que obliga a rodear o abrir brecha.',
        'troop.barbarian': 'Espadachín',
        'troop.archer': 'Arquero',
        'troop.giant': 'Gigante de roca',
        'troop.dragon': 'Dragón de fuego',
        'troopDesc.barbarian': 'Luchador veloz. Rodea murallas si hay ruta abierta.',
        'troopDesc.archer': 'Tirador a distancia. Dispara por encima de muros.',
        'troopDesc.giant': 'Demoledor de murallas con gran resistencia.',
        'troopDesc.dragon': 'Bestia voladora. Ignora por completo las murallas.',
        'unit.troops.one': '{count} tropa',
        'unit.troops.other': '{count} tropas',
        'spell.rage': 'Hechizo de Furia (1.5x daño, 8s)',
        'spell.heal': 'Hechizo de Curación (+40% vida)',
        'spell.freeze': 'Hechizo de Congelación (5s)',
        'spellShort.rage': 'Furia',
        'spellShort.heal': 'Cura',
        'spellShort.freeze': 'Hielo',
        'siege.catapult': 'Catapulta de asedio',
        'siegeDesc.catapult': 'Máquina de asedio de largo alcance que derriba murallas.',
        'hero.navigator.name': 'El Gran Navegante',
        'hero.navigator.title': 'Almirante de Flota',
        'hero.navigator.ability': 'Descarga Mareal',
        'hero.desert_master.name': 'Señor de las Arenas',
        'hero.desert_master.title': 'Caudillo de Dunas',
        'hero.desert_master.ability': 'Furia de Arena',
        'hero.frost_monarch.name': 'Monarca Glacial',
        'hero.frost_monarch.title': 'Rey del Hielo',
        'hero.frost_monarch.ability': 'Cero Absoluto',
        'hero.warlord.name': 'Comandante Supremo',
        'hero.warlord.title': 'Guardián del Trono',
        'hero.warlord.ability': 'Ira Imperial',
        'hero.knight_captain.name': 'Caballero de Brigada',
        'hero.knight_captain.title': 'Vanguardia de Acero',
        'hero.knight_captain.ability': 'Carga Férrea',
        'hero.wall_sage.name': 'Sabio de Murallas',
        'hero.wall_sage.title': 'Anciano de Granito',
        'hero.wall_sage.ability': 'Grieta Sísmica',
        'hero.night_hunter.name': 'Cazador Nocturno',
        'hero.night_hunter.title': 'Acechador Sombrío',
        'hero.night_hunter.ability': 'Golpe Fantasma',
        'hero.iron_prince.name': 'Príncipe de Hierro',
        'hero.iron_prince.title': 'Maestro de Forja',
        'hero.iron_prince.ability': 'Impacto Meteoro',
        'hero.bow_king.name': 'Rey del Arco',
        'hero.bow_king.title': 'Tirador Oriental',
        'hero.bow_king.ability': 'Tempestad de Flechas',
        'hero.ghost_lord.name': 'Señor Espectral',
        'hero.ghost_lord.title': 'Guardián de Almas',
        'hero.ghost_lord.ability': 'Onda Espectral',
        'shop.title': 'Astillero Real de Construcción',
        'shop.tabEconomy': 'Economía',
        'shop.tabDefense': 'Defensas',
        'shop.tabWalls': 'Murallas',
        'shop.costLine': '{gold} Oro | {wood} Madera | {duration}',
        'shop.wallCostLine': '{gold} Oro / tramo | Instantáneo | Sin constructor',
        'place.title': 'Colocar {name}',
        'place.tapToMove': 'Toca o arrastra sobre el terreno para ubicar y confirma.',
        'place.valid': 'Posición válida',
        'place.blocked': 'Bloqueado o superpuesto',
        'place.wallTitle': 'Modo pintar murallas',
        'place.paintAdd': 'Pintar muros',
        'place.paintErase': 'Borrar muros',
        'place.wallSummary': '{count} celdas | {gold} Oro',
        'place.confirmBatch': 'Aplicar ({count})',
        'place.clearMarks': 'Limpiar',
        'place.appliedWalls': 'Construidos {count} tramos de muralla.',
        'place.removedWalls': 'Eliminados {count} tramos de muralla.',
        'camp.title': 'Campamento, Hechizos y Asedio',
        'camp.tabTroops': 'Tropas',
        'camp.tabSpells': 'Hechizos',
        'camp.tabSiege': 'Asedio',
        'camp.tabCompare': 'Comparar',
        'camp.capacity': 'Capacidad: {used}/{max}',
        'camp.queueTitle': 'Cola de entrenamiento ({count})',
        'camp.ready': 'Listos: {count}',
        'camp.trainCost': 'Entrenar ({cost} {res})',
        'camp.trainSiegeCost': 'Forjar ({gold} Oro, {wood} Mad.)',
        'camp.statHp': 'Vida',
        'camp.statDps': 'Daño',
        'camp.statRange': 'Alc.',
        'camp.statSpeed': 'Vel.',
        'camp.statSpace': 'Esp.',
        'camp.roleNormal': 'Rodea murallas',
        'camp.roleBreacher': 'Rompe murallas',
        'camp.roleFlying': 'Vuela sobre muros',
        'inspect.levelHp': 'Nv.{level} | Vida {hp}',
        'inspect.holdHint': 'Mantén pulsado mejorar para comparar',
        'inspect.compareTitle': 'Vista previa de mejora',
        'inspect.levelCompare': 'Nivel: {cur} -> {next}',
        'inspect.hpCompare': 'Vida: {cur} -> {next}',
        'btn.upgrade': 'Mejorar ({cost} Oro | {duration})',
        'btn.upgrading': 'Mejorando {time}',
        'btn.construct': 'Colocar edificio',
        'btn.paintWalls': 'Pintar murallas',
        'btn.selectHero': 'Asignar héroe',
        'btn.currentHero': 'Líder activo',
        'btn.heroPower': 'Poder Heroico',
        'btn.commandHeroOn': 'Dirigir héroe (SÍ)',
        'btn.commandHeroOff': 'Dirigir héroe',
        'reason.needResource': 'Faltan {amount} de {resource}',
        'reason.noFreeBuilder': 'Los {total} constructores ocupados',
        'reason.alreadyUpgrading': 'Mejora en curso',
        'reason.campFull': 'Campamento lleno',
        'reason.maxLevel': 'Nivel máx. {max}',
        'reason.adUnavailable': 'Anuncios no disponibles aquí',
        'reason.adCapReached': 'Límite diario alcanzado (0/{cap})',
        'reason.adCooldown': 'Espera {sec}s',
        'reason.adInBattle': 'Termina la batalla primero',
        'ad.watchForGold': 'Ver anuncio (+{gold} Oro)',
        'ad.remaining': '{left}/{cap} hoy',
        'ad.rewardToast': 'Recompensa recibida: +{gold} Oro.',
        'ad.failedToast': 'El anuncio no se completó.',
        'scout.title': 'Explorar fortaleza rival',
        'scout.next': 'Siguiente rival',
        'scout.attack': 'Lanzar ataque',
        'scout.trophies': 'Trofeos: {count}',
        'scout.townHall': 'Ayuntamiento Nv.{level}',
        'scout.loot': 'Botín disponible: {gold} Oro | {elixir} Elixir | {wood} Madera',
        'scout.designNote': 'Informe: {note}',
        'ghost.fortress_ring.name': 'Anillo de Ciudadela',
        'ghost.fortress_ring.note': 'Murallas concéntricas con cañones y torres superpuestos.',
        'ghost.split_compartments.name': 'Bastión de 4 Cámaras',
        'ghost.split_compartments.note': 'Cuatro compartimentos amurallados que exigen brechas tácticas.',
        'ghost.bait_backline.name': 'Frente de Espejismo',
        'ghost.bait_backline.note': 'Minas expuestas atraen tropas hacia defensas blindadas atrás.',
        'battle.destruction': '{pct}% destruido',
        'battle.timer': '{time}',
        'battle.speed': 'x{speed}',
        'battle.logTitle': 'Registro de batalla',
        'battle.startedLog': '¡Batalla iniciada! Toca el campo para desplegar.',
        'battle.restoredLog': 'Batalla restaurada. ¡Continúa el asalto!',
        'battle.tapSpellTip': 'Mueve el puntero para ver el radio y toca para lanzar.',
        'battle.retreatTitle': '¿Retirarse a la aldea?',
        'battle.retreatDesc': 'Volverás de inmediato y perderás el botín restante.',
        'battle.retreatConfirm': 'Confirmar retirada',
        'battle.continue': 'Seguir luchando',
        'battle.victoryTitle': '¡Victoria! ({stars}/3 estrellas)',
        'battle.victoryDesc': '¡Fortaleza tomada ({pct}%)! Botín: +{gold} Oro, +{elixir} Elixir, +{wood} Madera, +{trophies} Trofeos, +{xp} XP.',
        'battle.defeatTitle': 'Derrota en batalla',
        'battle.defeatDesc': 'Tropas caídas al {pct}% de destrucción. Entrena más refuerzos.',
        'battle.returnVillage': 'Volver a la aldea',
        'log.deployed': 'Desplegado {name}',
        'log.unitDefeated': '{name} fue derrotado.',
        'log.buildingDestroyed': '¡{name} destruido!',
        'log.spellCast': 'Lanzado {name}',
        'log.heroPower': '{name} usó {ability} (-{damage})',
        'toast.buildStarted': 'Construcción iniciada: {name}',
        'toast.upgradeStarted': 'Mejora iniciada: {name}',
        'toast.taskCompleted': 'Constructor terminó: {names}',
        'toast.trained': '¡{name} listo en el campamento!',
        'toast.assignedHero': '{name} asignado como comandante.',
        'toast.heroDeployed': '¡Héroe desplegado! Activa Dirigir héroe para moverlo.',
        'toast.heroAlready': 'El héroe ya está en batalla.',
        'toast.heroDead': 'El héroe ha caído.',
        'toast.noUnitsLeft': 'No quedan unidades de este tipo.',
        'tut.skip': 'Omitir',
        'tut.back': 'Atrás',
        'tut.next': 'Siguiente',
        'tut.finish': 'Comenzar',
        'tut.step1.title': '1. Mejora tu bastión',
        'tut.step1.desc': 'Toca un edificio para abrir su panel inferior. Mantén Mejorar para comparar. 10 constructores gratis, máx. 8h.',
        'tut.step2.title': '2. Construye y pinta murallas',
        'tut.step2.desc': 'Abre Construir para colocar defensas o pinta murallas 1x1 arrastrando.',
        'tut.step3.title': '3. Entrena tropas y compara',
        'tut.step3.desc': 'Usa la cola del campamento para entrenar tropas, hechizos y catapultas.',
        'tut.step4.title': '4. Explora y abre brecha',
        'tut.step4.desc': 'Toca Asaltar para explorar bases rivales, lanzar hechizos y activar Poder Heroico.',
        'settings.title': 'Ajustes y cuenta',
        'settings.language': 'Idioma',
        'settings.sound': 'Efectos de sonido (sin música)',
        'settings.quality': 'Calidad gráfica',
        'settings.account': 'Nube (opcional)',
        'settings.fbConfig': 'Configuración Firebase',
        'settings.fbDesc': 'Pega tu JSON de Firebase Web (apiKey, authDomain, projectId) para sincronizar con Google.',
        'settings.fbSave': 'Guardar y conectar',
        'settings.fbClear': 'Borrar config',
        'settings.fbSaved': 'Configuración de Firebase guardada.',
        'settings.fbInvalid': 'JSON inválido o falta apiKey/authDomain/projectId.',
        'settings.backup': 'Respaldo y guía',
        'settings.export': 'Exportar partida (.json)',
        'settings.import': 'Importar partida (.json)',
        'settings.importOk': 'Partida importada correctamente.',
        'settings.importErr': 'Archivo de guardado inválido.',
        'settings.replayGuide': 'Ver guía otra vez',
        'settings.danger': 'Zona de peligro',
        'settings.resetBtn': 'Reiniciar todo el progreso',
        'settings.resetStep1': '¿Seguro que deseas borrar tu progreso local?',
        'settings.resetStep2': 'Confirmar reinicio permanente',
        'settings.resetDone': 'Aldea reiniciada desde cero.',
        'quality.low': 'Baja',
        'quality.medium': 'Media',
        'quality.high': 'Alta',
        'context.title': 'Contexto gráfico perdido - toca para recargar',
        'context.desc': 'El navegador pausó WebGL. Toca abajo para restaurar la vista 3D.',
        'context.reload': 'Recargar gráficos',
        'models.loading': 'Cargando modelos 3D ({loaded}/{total})...',
        'models.errorTitle': 'Error al cargar modelos 3D GLB',
        'models.errorDesc': 'No se pudo cargar: {files}. Asegúrate de tener townhall.glb, tower.glb, cannon.glb, wall.glb y tree.glb junto a index.html en tu servidor local.',
        'models.retry': 'Reintentar carga',
        'models.fallback': 'Continuar con geometría alternativa',
        'time.sec': '{s}s',
        'time.minSec': '{m}m {s}s',
        'time.hrMin': '{h}h {m}m',
        'nav.conquest': 'Conquista',
        'nav.nation': 'Nación',
        'counselor.name': 'Sabio Consejero',
        'counselor.tapTip': 'Sabio Consejero: Mantén activos a los constructores y conquista el Mapa del Mundo.',
        'conquest.title': 'Centro de Conquista y Guerra',
        'conquest.tabWorld': 'Mapa Mundial (25)',
        'conquest.tabCampaign': 'Campaña (10)',
        'conquest.tabPvp': 'Asaltos PvP',
        'conquest.filterAll': 'Todos (25)',
        'conquest.filterVillage': 'Aldeas (12)',
        'conquest.filterBattlefield': 'Campos (7)',
        'conquest.filterSpecial': 'Especiales (6)',
        'conquest.thReq': 'Ayunt. Nv.{lv}',
        'conquest.recPower': 'Poder {p}',
        'conquest.conquered': 'Conquistado',
        'conquest.locked': 'Bloqueado',
        'conquest.launchAttack': 'Lanzar Ataque',
        'conquest.campaignIntro': 'Conquista 10 fortalezas en biomas 3D únicos.',
        'conquest.stageBadge': 'Fase {n}',
        'conquest.starsEarned': '{earned}/{total} Estrellas',
        'conquest.earlyBalance': 'Inicio equilibrado: -50% PS y daño de torres enemigas',
        'conquest.heroRestrictedAlert': 'Héroes prohibidos en la Fase 5 — Solo tropas y hechizos',
        'conquest.pvpRealBadge': 'Base en la Nube',
        'conquest.pvpGhostBadge': 'Fortaleza Local',
        'conquest.refreshPvp': 'Buscar Rivales',
        'conquest.noPvpFound': 'Sin bases en línea aún — mostrando fortalezas locales.',
        'toast.thTooLow': 'Requiere Ayuntamiento Nivel {lv}',
        'toast.stageLocked': 'Completa la fase anterior primero.',
        'toast.heroRestricted': 'Héroes bloqueados en Fase 5. Solo tropas y hechizos.',
        'biome.meadow': 'Pradera Verde',
        'biome.desert': 'Desierto Dorado',
        'biome.oasis': 'Oasis Soleado',
        'biome.snow': 'Tundra Helada',
        'biome.volcano': 'Caldera Volcánica',
        'biome.swamp': 'Pantano Brumoso',
        'biome.mist': 'Cumbres con Niebla',
        'nation.title': 'Naciones y Forja de Emblemas',
        'nation.tabMy': 'Mi Nación',
        'nation.tabEmblem': 'Diseñador',
        'nation.tabBrowse': 'Explorar',
        'nation.noneTitle': 'Funda o Únete a una Nación',
        'nation.noneDesc': 'Crea tu nación con un emblema pintado a mano o únete a otro comandante.',
        'nation.nameLabel': 'Nombre de Nación',
        'nation.tagLabel': 'Etiqueta (2-5 letras)',
        'nation.descLabel': 'Lema del Estandarte',
        'nation.createBtn': 'Fundar Nación',
        'nation.saveBtn': 'Guardar Cambios',
        'nation.leaveBtn': 'Abandonar Nación',
        'nation.joinBtn': 'Unirse',
        'nation.joinedToast': 'Unido a la nación: {name}',
        'nation.savedToast': 'Nación y emblema guardados.',
        'nation.leftToast': 'Has abandonado la nación.',
        'nation.needName': 'Ingresa un nombre válido (2+ caracteres).',
        'nation.membersCount': '{n} Comandantes',
        'nation.emblemTitle': 'Estudio Interactivo de Emblemas',
        'nation.shieldShape': 'Forma del Escudo',
        'nation.primaryColor': 'Primario',
        'nation.accentColor': 'Borde',
        'nation.brushColor': 'Pincel',
        'nation.stamps': 'Sellos Heráldicos',
        'nation.undo': 'Deshacer',
        'nation.clear': 'Reiniciar',
        'nation.applyEmblem': 'Guardar Emblema (PNG)',
        'nation.emblemSaved': 'Emblema guardado en el estandarte.',
        'nation.refreshBrowse': 'Actualizar Lista',
        'nation.emptyBrowse': 'No hay naciones publicadas aún. ¡Funda la primera!',
      },
      pt: {
        'title.edition': 'ESTRATÉGIA 3D ISOMÉTRICA',
        'title.name': 'BRIGADE WARS',
        'title.subtitle': 'Construa uma fortaleza, treine tropas e cercos, lidere 10 heróis e invada bases rivais.',
        'auth.playGuest': 'Jogar como convidado',
        'auth.signInGoogle': 'Entrar com Google (nuvem opcional)',
        'auth.linkGoogle': 'Vincular conta Google',
        'auth.signOut': 'Sair',
        'auth.signedInAs': 'Conectado como {name}',
        'auth.guestPlayer': 'Comandante convidado (local)',
        'auth.cloudUnavailable': 'Nuvem indisponível. Salvamento local ativo.',
        'auth.unauthorizedDomain': 'Domínio não autorizado no Firebase Auth. Adicione no console.',
        'auth.redirecting': 'Redirecionando para login do Google...',
        'sync.localOnly': 'Apenas local',
        'sync.syncing': 'Sincronizando...',
        'sync.synced': 'Sincronizado {time}',
        'sync.failedRetry': 'Falha na sincronização - tentar de novo',
        'sync.autoSync': 'Sincronia automática (30s e ao ocultar aba)',
        'sync.now': 'Sincronizar agora',
        'sync.savedToast': 'Progresso salvo no Firebase.',
        'sync.loadedToast': 'Progresso da nuvem restaurado.',
        'sync.backupSaved': 'Progresso local mantido e cópia da nuvem baixada.',
        'sync.errOffline': 'Sem internet ou erro de rede. Salvamento local preservado.',
        'sync.errPermission': 'Permissão negada pelas regras do Firestore.',
        'sync.errQuota': 'Cota de armazenamento atingida. Exporte o JSON.',
        'conflict.title': 'Conflito entre nuvem e dispositivo',
        'conflict.desc': 'Os dados locais diferem dos da nuvem. Escolha qual manter:',
        'conflict.local': 'Este dispositivo (local)',
        'conflict.cloud': 'Nuvem Firebase',
        'conflict.useCloud': 'Usar dados da nuvem',
        'conflict.keepDevice': 'Manter este dispositivo',
        'conflict.keepBoth': 'Manter ambos (baixar nuvem)',
        'conflict.meta': 'Nv.{level} | {gold} Ouro | {count} Construções | {time}',
        'hud.levelXp': 'Nv.{level} ({xp} XP)',
        'hud.builders': '{free}/{total}',
        'hud.buildersBusy': '{free}/{total} ({busy} ocupados)',
        'hud.trophies': '{count}',
        'hud.fps': 'FPS {fps} | Chamadas {draws} | Unid. {units}',
        'hud.debugGrid': 'Grade/Rotas',
        'phase.dawn': 'Alvorada',
        'phase.day': 'Dia',
        'phase.dusk': 'Crepúsculo',
        'phase.night': 'Noite',
        'nav.build': 'Construir',
        'nav.army': 'Exército',
        'nav.attack': 'Invadir',
        'nav.heroes': 'Heróis',
        'nav.settings': 'Opções',
        'nav.guide': 'Guia',
        'nav.mute': 'Mudo',
        'nav.unmute': 'Som',
        'nav.fullscreen': 'Tela cheia',
        'nav.exitFullscreen': 'Sair da tela cheia',
        'nav.retreat': 'Recuar',
        'nav.close': 'Fechar',
        'nav.cancel': 'Cancelar',
        'nav.confirm': 'Confirmar',
        'nav.on': 'SIM',
        'nav.off': 'NÃO',
        'res.gold': 'Ouro',
        'res.elixir': 'Elixir',
        'res.wood': 'Madeira',
        'res.gems': 'Gemas',
        'building.townhall': 'Centro da Vila',
        'building.gold_mine': 'Mina de Ouro',
        'building.elixir_pump': 'Coletor de Elixir',
        'building.archer_tower': 'Torre Arqueira',
        'building.cannon': 'Canhão Real',
        'building.wall': 'Muralha',
        'buildingDesc.townhall': 'Quartel central. Aumenta a capacidade do acampamento.',
        'buildingDesc.gold_mine': 'Produz ouro continuamente para melhorias e muralhas.',
        'buildingDesc.elixir_pump': 'Gera elixir para treinar tropas e feitiços.',
        'buildingDesc.archer_tower': 'Defesa de longo alcance contra alvos terrestres e aéreos.',
        'buildingDesc.cannon': 'Artilharia pesada contra tropas terrestres.',
        'buildingDesc.wall': 'Barreira 1x1 que força desvios ou abertura de brechas.',
        'troop.barbarian': 'Espadachim',
        'troop.archer': 'Arqueiro',
        'troop.giant': 'Gigante de Pedra',
        'troop.dragon': 'Dragão de Fogo',
        'troopDesc.barbarian': 'Combatente rápido. Contorna muralhas quando há caminho.',
        'troopDesc.archer': 'Atirador preciso. Ataca por cima de muros baixos.',
        'troopDesc.giant': 'Quebra-muralhas resistente com muita vida.',
        'troopDesc.dragon': 'Fera voadora. Ignora completamente todas as muralhas.',
        'unit.troops.one': '{count} tropa',
        'unit.troops.other': '{count} tropas',
        'spell.rage': 'Feitiço de Fúria (1.5x dano, 8s)',
        'spell.heal': 'Feitiço de Cura (+40% vida)',
        'spell.freeze': 'Feitiço de Gelo (5s atord.)',
        'spellShort.rage': 'Fúria',
        'spellShort.heal': 'Cura',
        'spellShort.freeze': 'Gelo',
        'siege.catapult': 'Catapulta de Cerco',
        'siegeDesc.catapult': 'Máquina de cerco que destrói muralhas à distância.',
        'hero.navigator.name': 'O Grande Navegador',
        'hero.navigator.title': 'Almirante da Frota',
        'hero.navigator.ability': 'Barragem das Marés',
        'hero.desert_master.name': 'Senhor das Areias',
        'hero.desert_master.title': 'Lorde das Dunas',
        'hero.desert_master.ability': 'Fúria da Tempestade',
        'hero.frost_monarch.name': 'Monarca Glacial',
        'hero.frost_monarch.title': 'Rei da Geada',
        'hero.frost_monarch.ability': 'Zero Absoluto',
        'hero.warlord.name': 'Comandante Supremo',
        'hero.warlord.title': 'Guardião do Trono',
        'hero.warlord.ability': 'Ira Imperial',
        'hero.knight_captain.name': 'Cavaleiro da Brigada',
        'hero.knight_captain.title': 'Vanguarda de Aço',
        'hero.knight_captain.ability': 'Investida Férrea',
        'hero.wall_sage.name': 'Sábio das Muralhas',
        'hero.wall_sage.title': 'Ancião de Granito',
        'hero.wall_sage.ability': 'Fenda Sísmica',
        'hero.night_hunter.name': 'Caçador Noturno',
        'hero.night_hunter.title': 'Perseguidor Sombrio',
        'hero.night_hunter.ability': 'Golpe Fantasma',
        'hero.iron_prince.name': 'Príncipe de Ferro',
        'hero.iron_prince.title': 'Mestre da Forja',
        'hero.iron_prince.ability': 'Impacto Meteoro',
        'hero.bow_king.name': 'Rei do Arco',
        'hero.bow_king.title': 'Atirador Oriental',
        'hero.bow_king.ability': 'Chuva de Flechas',
        'hero.ghost_lord.name': 'Lorde Espectral',
        'hero.ghost_lord.title': 'Guardião das Almas',
        'hero.ghost_lord.ability': 'Onda Espectral',
        'shop.title': 'Estaleiro Real de Obras',
        'shop.tabEconomy': 'Economia',
        'shop.tabDefense': 'Defesas',
        'shop.tabWalls': 'Muralhas',
        'shop.costLine': '{gold} Ouro | {wood} Madeira | {duration}',
        'shop.wallCostLine': '{gold} Ouro / peça | Imediato | Sem construtor',
        'place.title': 'Posicionar {name}',
        'place.tapToMove': 'Toque ou arraste no terreno para posicionar e confirme.',
        'place.valid': 'Posição válida',
        'place.blocked': 'Bloqueado ou sobreposto',
        'place.wallTitle': 'Modo pintar muralhas',
        'place.paintAdd': 'Pintar muros',
        'place.paintErase': 'Remover muros',
        'place.wallSummary': '{count} células | {gold} Ouro',
        'place.confirmBatch': 'Aplicar ({count})',
        'place.clearMarks': 'Limpar',
        'place.appliedWalls': '{count} trechos de muralha construídos.',
        'place.removedWalls': '{count} trechos de muralha removidos.',
        'camp.title': 'Acampamento, Feitiços e Cerco',
        'camp.tabTroops': 'Tropas',
        'camp.tabSpells': 'Feitiços',
        'camp.tabSiege': 'Cerco',
        'camp.tabCompare': 'Comparar',
        'camp.capacity': 'Capacidade: {used}/{max}',
        'camp.queueTitle': 'Fila de treino ({count})',
        'camp.ready': 'Prontos: {count}',
        'camp.trainCost': 'Treinar ({cost} {res})',
        'camp.trainSiegeCost': 'Forjar ({gold} Ouro, {wood} Mad.)',
        'camp.statHp': 'Vida',
        'camp.statDps': 'Dano',
        'camp.statRange': 'Alc.',
        'camp.statSpeed': 'Vel.',
        'camp.statSpace': 'Esp.',
        'camp.roleNormal': 'Contorna muralhas',
        'camp.roleBreacher': 'Quebra muralhas',
        'camp.roleFlying': 'Voa sobre muros',
        'inspect.levelHp': 'Nv.{level} | Vida {hp}',
        'inspect.holdHint': 'Segure melhorar para comparar',
        'inspect.compareTitle': 'Prévia da melhoria',
        'inspect.levelCompare': 'Nível: {cur} -> {next}',
        'inspect.hpCompare': 'Vida: {cur} -> {next}',
        'btn.upgrade': 'Melhorar ({cost} Ouro | {duration})',
        'btn.upgrading': 'Melhorando {time}',
        'btn.construct': 'Posicionar',
        'btn.paintWalls': 'Pintar muralhas',
        'btn.selectHero': 'Designar herói',
        'btn.currentHero': 'Líder ativo',
        'btn.heroPower': 'Poder Heroico',
        'btn.commandHeroOn': 'Comandar herói (SIM)',
        'btn.commandHeroOff': 'Comandar herói',
        'reason.needResource': 'Faltam {amount} de {resource}',
        'reason.noFreeBuilder': 'Todos os {total} construtores ocupados',
        'reason.alreadyUpgrading': 'Melhoria em andamento',
        'reason.campFull': 'Acampamento cheio',
        'reason.maxLevel': 'Nível máx. {max}',
        'reason.adUnavailable': 'Anúncios indisponíveis aqui',
        'reason.adCapReached': 'Limite diário atingido (0/{cap})',
        'reason.adCooldown': 'Aguarde {sec}s',
        'reason.adInBattle': 'Termine a batalha primeiro',
        'ad.watchForGold': 'Ver anúncio (+{gold} Ouro)',
        'ad.remaining': '{left}/{cap} hoje',
        'ad.rewardToast': 'Recompensa ganha: +{gold} Ouro!',
        'ad.failedToast': 'O anúncio não foi concluído.',
        'scout.title': 'Reconhecer fortaleza rival',
        'scout.next': 'Próximo oponente',
        'scout.attack': 'Iniciar ataque',
        'scout.trophies': 'Troféus: {count}',
        'scout.townHall': 'Centro da Vila Nv.{level}',
        'scout.loot': 'Saque disponível: {gold} Ouro | {elixir} Elixir | {wood} Madeira',
        'scout.designNote': 'Relatório: {note}',
        'ghost.fortress_ring.name': 'Anel da Cidadela',
        'ghost.fortress_ring.note': 'Muralhas concêntricas com cobertura cruzada de canhões e arqueiros.',
        'ghost.split_compartments.name': 'Bastião em 4 Câmaras',
        'ghost.split_compartments.note': 'Quatro setores murados exigindo escolha tática de invasão.',
        'ghost.bait_backline.name': 'Isca na Vanguarda',
        'ghost.bait_backline.note': 'Minas expostas atraem tropas para defesas pesadas atrás dos muros.',
        'battle.destruction': '{pct}% destruído',
        'battle.timer': '{time}',
        'battle.speed': 'x{speed}',
        'battle.logTitle': 'Registro da batalha',
        'battle.startedLog': 'Batalha iniciada! Toque no campo para enviar tropas.',
        'battle.restoredLog': 'Batalha restaurada. Continue o ataque!',
        'battle.tapSpellTip': 'Mova o ponteiro para ver o raio e toque para lançar.',
        'battle.retreatTitle': 'Recuar para a vila?',
        'battle.retreatDesc': 'Você voltará na hora e abrirá mão do restante do saque.',
        'battle.retreatConfirm': 'Confirmar recuo',
        'battle.continue': 'Continuar batalha',
        'battle.victoryTitle': 'Vitória! ({stars}/3 estrelas)',
        'battle.victoryDesc': 'Fortaleza invadida ({pct}%)! Ganho: +{gold} Ouro, +{elixir} Elixir, +{wood} Madeira, +{trophies} Troféus, +{xp} XP.',
        'battle.defeatTitle': 'Derrota na batalha',
        'battle.defeatDesc': 'Forças derrotadas com {pct}% de destruição. Treine mais reforços.',
        'battle.returnVillage': 'Voltar para a vila',
        'log.deployed': 'Enviado: {name}',
        'log.unitDefeated': '{name} foi derrotado.',
        'log.buildingDestroyed': '{name} destruído!',
        'log.spellCast': 'Feitiço lançado: {name}',
        'log.heroPower': '{name} ativou {ability} (-{damage})',
        'toast.buildStarted': 'Construção iniciada: {name}',
        'toast.upgradeStarted': 'Melhoria iniciada: {name}',
        'toast.taskCompleted': 'Construtor concluiu: {names}',
        'toast.trained': '{name} pronto no acampamento!',
        'toast.assignedHero': '{name} definido como comandante.',
        'toast.heroDeployed': 'Herói em campo! Ative Comandar herói para movê-lo.',
        'toast.heroAlready': 'O herói já foi enviado nesta batalha.',
        'toast.heroDead': 'O herói caiu em combate.',
        'toast.noUnitsLeft': 'Sem unidades deste tipo.',
        'tut.skip': 'Pular',
        'tut.back': 'Voltar',
        'tut.next': 'Próximo',
        'tut.finish': 'Jogar agora',
        'tut.step1.title': '1. Evolua sua vila',
        'tut.step1.desc': 'Toque em qualquer prédio para abrir o painel inferior. Segure Melhorar para comparar. 10 construtores grátis, máx. 8h.',
        'tut.step2.title': '2. Construa e pinte muralhas',
        'tut.step2.desc': 'Abra Construir para posicionar defesas ou pinte muralhas 1x1 arrastando.',
        'tut.step3.title': '3. Treine e compare tropas',
        'tut.step3.desc': 'Use a fila do acampamento para treinar tropas, feitiços e catapultas.',
        'tut.step4.title': '4. Explore e invada',
        'tut.step4.desc': 'Toque em Invadir para explorar rivais, lançar feitiços e ativar o Poder Heroico!',
        'settings.title': 'Opções e conta',
        'settings.language': 'Idioma',
        'settings.sound': 'Efeitos sonoros (sem música)',
        'settings.quality': 'Qualidade gráfica',
        'settings.account': 'Sincronização em nuvem (opcional)',
        'settings.fbConfig': 'Configurar Firebase',
        'settings.fbDesc': 'Cole o JSON do Firebase Web (apiKey, authDomain, projectId) para sincronizar com o Google.',
        'settings.fbSave': 'Salvar e conectar',
        'settings.fbClear': 'Limpar config',
        'settings.fbSaved': 'Configuração do Firebase salva.',
        'settings.fbInvalid': 'JSON inválido ou falta apiKey/authDomain/projectId.',
        'settings.backup': 'Backup e guia',
        'settings.export': 'Exportar progresso (.json)',
        'settings.import': 'Importar progresso (.json)',
        'settings.importOk': 'Progresso importado com sucesso.',
        'settings.importErr': 'Arquivo de progresso inválido.',
        'settings.replayGuide': 'Rever guia',
        'settings.danger': 'Zona de perigo',
        'settings.resetBtn': 'Apagar todo o progresso',
        'settings.resetStep1': 'Tem certeza que deseja apagar o progresso local?',
        'settings.resetStep2': 'Confirmar reinício permanente',
        'settings.resetDone': 'Vila reiniciada do zero.',
        'quality.low': 'Baixa',
        'quality.medium': 'Média',
        'quality.high': 'Alta',
        'context.title': 'Contexto gráfico perdido - toque para recarregar',
        'context.desc': 'O navegador pausou o WebGL. Toque abaixo para restaurar a cena 3D.',
        'context.reload': 'Recarregar gráficos',
        'models.loading': 'Carregando modelos 3D ({loaded}/{total})...',
        'models.errorTitle': 'Falha ao carregar modelos 3D GLB',
        'models.errorDesc': 'Não foi possível carregar: {files}. Verifique se townhall.glb, tower.glb, cannon.glb, wall.glb e tree.glb estão na mesma pasta que index.html.',
        'models.retry': 'Tentar novamente',
        'models.fallback': 'Continuar com formas alternativas',
        'time.sec': '{s}s',
        'time.minSec': '{m}m {s}s',
        'time.hrMin': '{h}h {m}m',
        'nav.conquest': 'Conquista',
        'nav.nation': 'Nação',
        'counselor.name': 'Conselheiro Ancião',
        'counselor.tapTip': 'Conselheiro Ancião: Mantenha os construtores ativos e conquiste o Mapa Mundi!',
        'conquest.title': 'Comando de Conquista e Guerra',
        'conquest.tabWorld': 'Mapa Mundi (25)',
        'conquest.tabCampaign': 'Campanha (10)',
        'conquest.tabPvp': 'Ataques PvP',
        'conquest.filterAll': 'Todos (25)',
        'conquest.filterVillage': 'Vilas (12)',
        'conquest.filterBattlefield': 'Campos (7)',
        'conquest.filterSpecial': 'Especiais (6)',
        'conquest.thReq': 'Centro Nv.{lv}',
        'conquest.recPower': 'Poder {p}',
        'conquest.conquered': 'Conquistado',
        'conquest.locked': 'Bloqueado',
        'conquest.launchAttack': 'Lançar Ataque',
        'conquest.campaignIntro': 'Conquiste 10 fortalezas em biomas 3D distintos.',
        'conquest.stageBadge': 'Fase {n}',
        'conquest.starsEarned': '{earned}/{total} Estrelas',
        'conquest.earlyBalance': 'Início equilibrado: -50% PV e dano de torres inimigas',
        'conquest.heroRestrictedAlert': 'Heróis banidos na Fase 5 — Apenas tropas e feitiços',
        'conquest.pvpRealBadge': 'Base na Nuvem',
        'conquest.pvpGhostBadge': 'Fortaleza Local',
        'conquest.refreshPvp': 'Buscar Rivais',
        'conquest.noPvpFound': 'Sem bases online ainda — exibindo fortalezas locais.',
        'toast.thTooLow': 'Requer Centro da Vila Nível {lv}',
        'toast.stageLocked': 'Conclua a fase anterior primeiro.',
        'toast.heroRestricted': 'Heróis proibidos na Fase 5! Apenas tropas e feitiços.',
        'biome.meadow': 'Campina Verde',
        'biome.desert': 'Deserto Dourado',
        'biome.oasis': 'Oásis Ensolarado',
        'biome.snow': 'Tundra Congelada',
        'biome.volcano': 'Caldeira Vulcânica',
        'biome.swamp': 'Pântano Sombrio',
        'biome.mist': 'Terras da Névoa',
        'nation.title': 'Nações e Forja de Emblemas',
        'nation.tabMy': 'Minha Nação',
        'nation.tabEmblem': 'Emblema',
        'nation.tabBrowse': 'Explorar',
        'nation.noneTitle': 'Funde ou Junte-se a uma Nação',
        'nation.noneDesc': 'Crie sua nação com emblema desenhado à mão ou entre para outro clã.',
        'nation.nameLabel': 'Nome da Nação',
        'nation.tagLabel': 'Sigla (2-5 letras)',
        'nation.descLabel': 'Lema da Bandeira',
        'nation.createBtn': 'Fundar Nação',
        'nation.saveBtn': 'Salvar Alterações',
        'nation.leaveBtn': 'Sair da Nação',
        'nation.joinBtn': 'Entrar',
        'nation.joinedToast': 'Entrou na nação: {name}',
        'nation.savedToast': 'Nação e emblema salvos.',
        'nation.leftToast': 'Você saiu da nação.',
        'nation.needName': 'Digite um nome válido (2+ caracteres).',
        'nation.membersCount': '{n} Comandantes',
        'nation.emblemTitle': 'Estúdio Interativo de Emblemas',
        'nation.shieldShape': 'Formato do Escudo',
        'nation.primaryColor': 'Primária',
        'nation.accentColor': 'Borda',
        'nation.brushColor': 'Pincel',
        'nation.stamps': 'Selos Heráldicos',
        'nation.undo': 'Desfazer',
        'nation.clear': 'Limpar Tela',
        'nation.applyEmblem': 'Salvar Emblema (PNG)',
        'nation.emblemSaved': 'Emblema salvo na bandeira da Nação.',
        'nation.refreshBrowse': 'Atualizar Lista',
        'nation.emptyBrowse': 'Nenhuma nação publicada ainda. Funde a primeira!',
      },
      tr: {
        'title.edition': '3B İZOMETRİK STRATEJİ',
        'title.name': 'BRIGADE WARS',
        'title.subtitle': 'Kalenizi kurun, birlik ve kuşatma silahı eğitin, 10 kahramana komuta edin ve rakiplere baskın düzenleyin.',
        'auth.playGuest': 'Misafir Olarak Oyna',
        'auth.signInGoogle': 'Google ile Giriş (İsteğe Bağlı Bulut)',
        'auth.linkGoogle': 'Google Hesabı Bağla',
        'auth.signOut': 'Çıkış Yap',
        'auth.signedInAs': 'Giriş yapıldı: {name}',
        'auth.guestPlayer': 'Misafir Komutan (Yerel)',
        'auth.cloudUnavailable': 'Bulut eşitleme kullanılamıyor. Yerel kayıt etkin.',
        'auth.unauthorizedDomain': 'Firebase Auth alanında yetkisiz alan adı. Konsoldan ekleyin.',
        'auth.redirecting': 'Google girişine yönlendiriliyor...',
        'sync.localOnly': 'Yalnızca yerel',
        'sync.syncing': 'Eşitleniyor...',
        'sync.synced': 'Eşitlendi {time}',
        'sync.failedRetry': 'Eşitleme başarısız - yeniden dene',
        'sync.autoSync': 'Otomatik eşitleme (30sn ve sekme gizlenince)',
        'sync.now': 'Şimdi Eşitle',
        'sync.savedToast': 'İlerleme Firebase Bulut ile eşitlendi.',
        'sync.loadedToast': 'Bulut kaydı geri yüklendi.',
        'sync.backupSaved': 'Cihaz kaydı korundu ve bulut yedeği indirildi.',
        'sync.errOffline': 'Çevrimdışı veya ağ hatası. Yerel kayıt korundu.',
        'sync.errPermission': 'Firestore kuralları izni reddetti.',
        'sync.errQuota': 'Bulut kotası doldu. JSON yedeği dışa aktarın.',
        'conflict.title': 'Bulut ve Yerel Kayıt Çakışması',
        'conflict.desc': 'Cihazınızdaki kayıt buluttan farklı. Hangisinin korunacağını seçin:',
        'conflict.local': 'Bu Cihaz (Yerel)',
        'conflict.cloud': 'Firebase Bulut',
        'conflict.useCloud': 'Bulut kaydını kullan',
        'conflict.keepDevice': 'Bu cihazı koru',
        'conflict.keepBoth': 'İkisini de koru (bulutu yedekle)',
        'conflict.meta': 'Sv.{level} | {gold} Altın | {count} Yapı | {time}',
        'hud.levelXp': 'Sv.{level} ({xp} TP)',
        'hud.builders': '{free}/{total}',
        'hud.buildersBusy': '{free}/{total} ({busy} meşgul)',
        'hud.trophies': '{count}',
        'hud.fps': 'FPS {fps} | Çizim {draws} | Birim {units}',
        'hud.debugGrid': 'Izgara/Yollar',
        'phase.dawn': 'Şafak',
        'phase.day': 'Gündüz',
        'phase.dusk': 'Alacakaranlık',
        'phase.night': 'Gece',
        'nav.build': 'İnşa Et',
        'nav.army': 'Ordu',
        'nav.attack': 'Baskın',
        'nav.heroes': 'Kahramanlar',
        'nav.settings': 'Ayarlar',
        'nav.guide': 'Rehber',
        'nav.mute': 'Sessiz',
        'nav.unmute': 'Ses Aç',
        'nav.fullscreen': 'Tam Ekran',
        'nav.exitFullscreen': 'Tam Ekrandan Çık',
        'nav.retreat': 'Geri Çekil',
        'nav.close': 'Kapat',
        'nav.cancel': 'İptal',
        'nav.confirm': 'Onayla',
        'nav.on': 'AÇIK',
        'nav.off': 'KAPALI',
        'res.gold': 'Altın',
        'res.elixir': 'İksir',
        'res.wood': 'Odun',
        'res.gems': 'Mücevher',
        'building.townhall': 'Komuta Binası',
        'building.gold_mine': 'Altın Madeni',
        'building.elixir_pump': 'İksir Pompası',
        'building.archer_tower': 'Okçu Kulesi',
        'building.cannon': 'Kraliyet Topu',
        'building.wall': 'Kale Duvarı',
        'buildingDesc.townhall': 'Ana komuta merkezi. Ordu kampı kapasitesini artırır.',
        'buildingDesc.gold_mine': 'Yükseltmeler ve duvarlar için sürekli Altın üretir.',
        'buildingDesc.elixir_pump': 'Birlikler ve büyüler için İksir üretir.',
        'buildingDesc.archer_tower': 'Kara ve hava birliklerine karşı uzun menzilli savunma.',
        'buildingDesc.cannon': 'Kara birimlerine ağır hasar veren topçu savunması.',
        'buildingDesc.wall': '1x1 engel; düşmanları dolaşmaya veya duvar kırmaya zorlar.',
        'troop.barbarian': 'Kılıççı',
        'troop.archer': 'Okçu',
        'troop.giant': 'Kaya Devi',
        'troop.dragon': 'Ateş Ejderhası',
        'troopDesc.barbarian': 'Hızlı yakın dövüşçü. Açık duvarların etrafından dolaşır.',
        'troopDesc.archer': 'Uzak menzilli nişancı. Duvarların üzerinden ateş eder.',
        'troopDesc.giant': 'Yüksek canlı ağır duvar kırıcı.',
        'troopDesc.dragon': 'Uçan canavar. Duvarları tamamen aşar.',
        'unit.troops.one': '{count} birlik',
        'unit.troops.other': '{count} birlik',
        'spell.rage': 'Öfke Büyüsü (1.5x Hasar, 8sn)',
        'spell.heal': 'Şifa Büyüsü (+40% Can)',
        'spell.freeze': 'Dondurma Büyüsü (5sn)',
        'spellShort.rage': 'Öfke',
        'spellShort.heal': 'Şifa',
        'spellShort.freeze': 'Buz',
        'siege.catapult': 'Kuşatma Mancınığı',
        'siegeDesc.catapult': 'Duvarları hızla yıkan uzun menzilli kuşatma silahı.',
        'hero.navigator.name': 'Büyük Kaptan',
        'hero.navigator.title': 'Donanma Amirali',
        'hero.navigator.ability': 'Gelgit Yaylımı',
        'hero.desert_master.name': 'Kumların Efendisi',
        'hero.desert_master.title': 'Çöl Savaş Lordu',
        'hero.desert_master.ability': 'Kum Fırtınası',
        'hero.frost_monarch.name': 'Buzul Hükümdarı',
        'hero.frost_monarch.title': 'Buz Kralı',
        'hero.frost_monarch.ability': 'Mutlak Sıfır',
        'hero.warlord.name': 'Başkomutan',
        'hero.warlord.title': 'Taht Muhafızı',
        'hero.warlord.ability': 'İmparatorluk Gazabı',
        'hero.knight_captain.name': 'Tugay Şövalyesi',
        'hero.knight_captain.title': 'Çelik Öncü',
        'hero.knight_captain.ability': 'Demir Hücum',
        'hero.wall_sage.name': 'Sur Bilgesi',
        'hero.wall_sage.title': 'Granit İhtiyar',
        'hero.wall_sage.ability': 'Sismik Yarık',
        'hero.night_hunter.name': 'Gece Avcısı',
        'hero.night_hunter.title': 'Gölge İzci',
        'hero.night_hunter.ability': 'Hayalet Darbe',
        'hero.iron_prince.name': 'Demir Prens',
        'hero.iron_prince.title': 'Demirhane Ustası',
        'hero.iron_prince.ability': 'Meteor Vuruşu',
        'hero.bow_king.name': 'Yay Kralı',
        'hero.bow_king.title': 'Doğu Nişancısı',
        'hero.bow_king.ability': 'Ok Fırtınası',
        'hero.ghost_lord.name': 'Hayalet Lord',
        'hero.ghost_lord.title': 'Ruh Bekçisi',
        'hero.ghost_lord.ability': 'Tayf Dalgası',
        'shop.title': 'Kraliyet İnşaat Alanı',
        'shop.tabEconomy': 'Ekonomi',
        'shop.tabDefense': 'Savunma',
        'shop.tabWalls': 'Duvarlar',
        'shop.costLine': '{gold} Altın | {wood} Odun | {duration}',
        'shop.wallCostLine': '{gold} Altın / parça | Anında | İnşaatçı gerekmez',
        'place.title': '{name} Yerleştir',
        'place.tapToMove': 'Konumlandırmak için zemine dokunun veya sürükleyin, ardından onaylayın.',
        'place.valid': 'Geçerli konum',
        'place.blocked': 'Engelli veya çakışıyor',
        'place.wallTitle': 'Duvar Çizim Modu',
        'place.paintAdd': 'Duvar Çiz',
        'place.paintErase': 'Duvar Sil',
        'place.wallSummary': '{count} kare | {gold} Altın',
        'place.confirmBatch': 'Uygula ({count})',
        'place.clearMarks': 'Temizle',
        'place.appliedWalls': '{count} duvar parçası inşa edildi.',
        'place.removedWalls': '{count} duvar parçası kaldırıldı.',
        'camp.title': 'Ordu Kampı, Büyüler ve Kuşatma',
        'camp.tabTroops': 'Birlikler',
        'camp.tabSpells': 'Büyüler',
        'camp.tabSiege': 'Kuşatma',
        'camp.tabCompare': 'Karşılaştır',
        'camp.capacity': 'Kamp Alanı: {used}/{max}',
        'camp.queueTitle': 'Eğitim Sırası ({count})',
        'camp.ready': 'Hazır: {count}',
        'camp.trainCost': 'Eğit ({cost} {res})',
        'camp.trainSiegeCost': 'Üret ({gold} Altın, {wood} Odun)',
        'camp.statHp': 'Can',
        'camp.statDps': 'Hasar',
        'camp.statRange': 'Menzil',
        'camp.statSpeed': 'Hız',
        'camp.statSpace': 'Alan',
        'camp.roleNormal': 'Duvarları dolaşır',
        'camp.roleBreacher': 'Duvar kırar',
        'camp.roleFlying': 'Duvar üstünden uçar',
        'inspect.levelHp': 'Sv.{level} | Can {hp}',
        'inspect.holdHint': 'Karşılaştırmak için yükseltmeye basılı tutun',
        'inspect.compareTitle': 'Yükseltme Önizlemesi',
        'inspect.levelCompare': 'Seviye: {cur} -> {next}',
        'inspect.hpCompare': 'Can: {cur} -> {next}',
        'btn.upgrade': 'Yükselt ({cost} Altın | {duration})',
        'btn.upgrading': 'Yükseltiliyor {time}',
        'btn.construct': 'Konum Seç',
        'btn.paintWalls': 'Duvar Çizim Modunu Aç',
        'btn.selectHero': 'Kahraman Ata',
        'btn.currentHero': 'Aktif Lider',
        'btn.heroPower': 'Kahraman Gücü',
        'btn.commandHeroOn': 'Kahramanı Yönlendir (AÇIK)',
        'btn.commandHeroOff': 'Kahramanı Yönlendir',
        'reason.needResource': '{amount} {resource} gerekli',
        'reason.noFreeBuilder': '{total} inşaatçının tamamı meşgul',
        'reason.alreadyUpgrading': 'Yükseltme sürüyor',
        'reason.campFull': 'Ordu kampı dolu',
        'reason.maxLevel': 'Maks. seviye {max}',
        'reason.adUnavailable': 'Bu platformda reklam yok',
        'reason.adCapReached': 'Günlük sınır doldu (0/{cap})',
        'reason.adCooldown': '{sec}sn bekleyin',
        'reason.adInBattle': 'Önce savaşı bitirin',
        'ad.watchForGold': 'Reklam İzle (+{gold} Altın)',
        'ad.remaining': 'Bugün {left}/{cap}',
        'ad.rewardToast': 'Ödül verildi: +{gold} Altın!',
        'ad.failedToast': 'Reklam tamamlanmadı. Ödül verilmedi.',
        'scout.title': 'Rakip Kaleyi Keşfet',
        'scout.next': 'Sonraki Rakip',
        'scout.attack': 'Saldırıyı Başlat',
        'scout.trophies': 'Kupa: {count}',
        'scout.townHall': 'Komuta Binası Sv.{level}',
        'scout.loot': 'Mevcut Ganimet: {gold} Altın | {elixir} İksir | {wood} Odun',
        'scout.designNote': 'İstihbarat: {note}',
        'ghost.fortress_ring.name': 'Demir Hisar Halkası',
        'ghost.fortress_ring.note': 'Çakışan top ve okçu menzilleriyle iç içe surlu kale.',
        'ghost.split_compartments.name': 'Dört Odalı Tabya',
        'ghost.split_compartments.note': 'Zorlu gedik kararları gerektiren dört surlu bölme.',
        'ghost.bait_backline.name': 'Serap Cephesi',
        'ghost.bait_backline.note': 'Açık madenler birlikleri arkadaki zırhlı pusuya çeker.',
        'battle.destruction': '%{pct} Yıkım',
        'battle.timer': '{time}',
        'battle.speed': 'x{speed}',
        'battle.logTitle': 'Canlı Savaş Günlüğü',
        'battle.startedLog': 'Savaş başladı! Birlik konuşlandırmak için alana dokunun.',
        'battle.restoredLog': 'Devam eden savaş yüklendi. Saldırıyı sürdürün!',
        'battle.tapSpellTip': 'Menzili görmek için imleci gezdirin, atmak için dokunun.',
        'battle.retreatTitle': 'Köye Geri Çekilinsin mi?',
        'battle.retreatDesc': 'Hemen köyünüze dönecek ve kalan ganimetten vazgeçeceksiniz.',
        'battle.retreatConfirm': 'Geri Çekilmeyi Onayla',
        'battle.continue': 'Savaşa Devam Et',
        'battle.victoryTitle': 'Zafer! ({stars}/3 Yıldız)',
        'battle.victoryDesc': 'Kale aşıldı (%{pct})! Kazanılan: +{gold} Altın, +{elixir} İksir, +{wood} Odun, +{trophies} Kupa, +{xp} TP.',
        'battle.defeatTitle': 'Savaş Yenilgisi',
        'battle.defeatDesc': 'Birlikler %{pct} yıkımda tükendi. Daha fazla kuvvet eğitin.',
        'battle.returnVillage': 'Köye Dön',
        'log.deployed': '{name} konuşlandırıldı',
        'log.unitDefeated': '{name} yenildi.',
        'log.buildingDestroyed': '{name} yok edildi!',
        'log.spellCast': '{name} kullanıldı',
        'log.heroPower': '{name}, {ability} gücünü kullandı (-{damage})',
        'toast.buildStarted': 'İnşaat başladı: {name}',
        'toast.upgradeStarted': 'Yükseltme başladı: {name}',
        'toast.taskCompleted': 'İnşaatçı tamamladı: {names}',
        'toast.trained': '{name} kampta hazır!',
        'toast.assignedHero': '{name} Köy Komutanı atandı.',
        'toast.heroDeployed': 'Kahraman indi! Yönlendirmek için Kahramanı Yönlendir açın.',
        'toast.heroAlready': 'Kahraman bu savaşta zaten konuşlandırıldı.',
        'toast.heroDead': 'Kahraman düştü.',
        'toast.noUnitsLeft': 'Bu türden birim kalmadı.',
        'tut.skip': 'Atla',
        'tut.back': 'Geri',
        'tut.next': 'İleri',
        'tut.finish': 'Başla',
        'tut.step1.title': '1. Kaleni Yükselt',
        'tut.step1.desc': 'Alt paneli açmak için bir yapıya dokunun. Karşılaştırmak için Yükselt düğmesine basılı tutun. 10 ücretsiz inşaatçı, en fazla 8sa.',
        'tut.step2.title': '2. İnşa Et ve Duvar Çiz',
        'tut.step2.desc': 'Canlı önizleme ile savunma yerleştirmek veya sürükleyerek 1x1 duvar çizmek için İnşa Et menüsünü açın.',
        'tut.step3.title': '3. Ordu Eğit ve Karşılaştır',
        'tut.step3.desc': 'Kılıççı, Okçu, Kaya Devi, Ejderha, Büyü ve Mancınık için Ordu Kampı sırasını kullanın.',
        'tut.step4.title': '4. Keşfet ve Gedik Aç',
        'tut.step4.desc': 'Rakip üsleri görmek, büyü atmak ve Kahraman Gücünü kullanmak için Baskın düğmesine dokunun!',
        'settings.title': 'Ayarlar ve Hesap',
        'settings.language': 'Dil',
        'settings.sound': 'Ses Efektleri (Müzik Yok)',
        'settings.quality': 'Grafik Kalitesi',
        'settings.account': 'Bulut Eşitleme (İsteğe Bağlı)',
        'settings.fbConfig': 'Firebase Ayarları',
        'settings.fbDesc': 'Google Bulut Eşitleme için Firebase Web JSON (apiKey, authDomain, projectId) yapıştırın.',
        'settings.fbSave': 'Kaydet ve Bağlan',
        'settings.fbClear': 'Ayarları Temizle',
        'settings.fbSaved': 'Firebase ayarları kaydedildi.',
        'settings.fbInvalid': 'Geçersiz JSON veya eksik apiKey/authDomain/projectId.',
        'settings.backup': 'Yedek ve Rehber',
        'settings.export': 'Kaydı Dışa Aktar (.json)',
        'settings.import': 'Kaydı İçe Aktar (.json)',
        'settings.importOk': 'Kayıt başarıyla içe aktarıldı.',
        'settings.importErr': 'Geçersiz kayıt dosyası.',
        'settings.replayGuide': 'Rehberi Tekrar Oynat',
        'settings.danger': 'Tehlikeli Bölge',
        'settings.resetBtn': 'Tüm İlerlemeyi Sıfırla',
        'settings.resetStep1': 'Yerel ilerlemeyi silmek istediğinize emin misiniz?',
        'settings.resetStep2': 'Kalıcı Sıfırlamayı Onayla',
        'settings.resetDone': 'Köy sıfırdan başlatıldı.',
        'quality.low': 'Düşük',
        'quality.medium': 'Orta',
        'quality.high': 'Yüksek',
        'context.title': 'Grafik bağlamı kayboldu - yeniden yüklemek için dokunun',
        'context.desc': 'Tarayıcı WebGL grafiklerini duraklattı. 3B alanı geri yüklemek için aşağıya dokunun.',
        'context.reload': 'Grafikleri Yenile',
        'models.loading': '3B Modeller Yükleniyor ({loaded}/{total})...',
        'models.errorTitle': '3B GLB Modelleri Yüklenemedi',
        'models.errorDesc': 'Yüklenemedi: {files}. Yerel sunucunuzda townhall.glb, tower.glb, cannon.glb, wall.glb ve tree.glb dosyalarının index.html ile aynı klasörde olduğundan emin olun.',
        'models.retry': 'Tekrar Dene',
        'models.fallback': 'Yedek Şekillerle Devam Et',
        'time.sec': '{s}sn',
        'time.minSec': '{m}dk {s}sn',
        'time.hrMin': '{h}sa {m}dk',
        'nav.conquest': 'Fetih',
        'nav.nation': 'Ulus',
        'counselor.name': 'Bilge Danışman',
        'counselor.tapTip': 'Bilge Danışman: İnşaatçıları meşgul tutun ve Dünya Haritasını fethedin!',
        'conquest.title': 'Fetih ve Savaş Komutanlığı',
        'conquest.tabWorld': 'Dünya Haritası (25)',
        'conquest.tabCampaign': 'Sefer (10)',
        'conquest.tabPvp': 'Eşzamansız PvP',
        'conquest.filterAll': 'Tümü (25)',
        'conquest.filterVillage': 'Köyler (12)',
        'conquest.filterBattlefield': 'Savaşlar (7)',
        'conquest.filterSpecial': 'Özel (6)',
        'conquest.thReq': 'KB Sv.{lv}',
        'conquest.recPower': 'Güç {p}',
        'conquest.conquered': 'Fethedildi',
        'conquest.locked': 'Kilitli',
        'conquest.launchAttack': 'Saldırı Başlat',
        'conquest.campaignIntro': 'Farklı 3B biyomlarda 10 ardışık kaleyi fethedin.',
        'conquest.stageBadge': 'Aşama {n}',
        'conquest.starsEarned': '{earned}/{total} Yıldız',
        'conquest.earlyBalance': 'Dengeli Başlangıç: Düşman Kule Can/Hasar -%50',
        'conquest.heroRestrictedAlert': '5. Aşamada Kahramanlar Yasak — Yalnızca Birlik ve Büyü',
        'conquest.pvpRealBadge': 'Canlı Bulut Üssü',
        'conquest.pvpGhostBadge': 'Yerel Kale',
        'conquest.refreshPvp': 'Yeni Rakip Bul',
        'conquest.noPvpFound': 'Henüz çevrimiçi üs yok — yerel kaleler gösteriliyor.',
        'toast.thTooLow': 'Köy Binası Seviye {lv} gerekir',
        'toast.stageLocked': 'Önce bir önceki sefer aşamasını tamamlayın.',
        'toast.heroRestricted': '5. Aşamada kahramanlar yasak! Yalnızca birlik ve büyü.',
        'biome.meadow': 'Yeşil Çayır',
        'biome.desert': 'Altın Çöl',
        'biome.oasis': 'Güneşli Vaha',
        'biome.snow': 'Donmuş Tundra',
        'biome.volcano': 'Volkanik Krater',
        'biome.swamp': 'Sisli Bataklık',
        'biome.mist': 'Sisli Yaylalar',
        'nation.title': 'Uluslar ve Arma Atölyesi',
        'nation.tabMy': 'Ulusum',
        'nation.tabEmblem': 'Arma Tasarımı',
        'nation.tabBrowse': 'Göz At',
        'nation.noneTitle': 'Bir Ulus Kur veya Katıl',
        'nation.noneDesc': 'El çizimi armaya sahip kendi ulusunu kur veya başka bir komutana katıl.',
        'nation.nameLabel': 'Ulus Adı',
        'nation.tagLabel': 'Klan Etiketi (2-5 harf)',
        'nation.descLabel': 'Sancak Sloganı',
        'nation.createBtn': 'Ulus Kur',
        'nation.saveBtn': 'Değişiklikleri Kaydet',
        'nation.leaveBtn': 'Ulustan Ayrıl',
        'nation.joinBtn': 'Katıl',
        'nation.joinedToast': 'Ulusa katıldın: {name}',
        'nation.savedToast': 'Ulus ve arma kaydedildi.',
        'nation.leftToast': 'Ulustan ayrıldın.',
        'nation.needName': 'Geçerli bir ulus adı girin (en az 2 karakter).',
        'nation.membersCount': '{n} Komutan',
        'nation.emblemTitle': 'Etkileşimli Tuval Arma Stüdyosu',
        'nation.shieldShape': 'Kalkan Biçimi',
        'nation.primaryColor': 'Ana Renk',
        'nation.accentColor': 'Kenar',
        'nation.brushColor': 'Fırça',
        'nation.stamps': 'Hanedan Damgaları',
        'nation.undo': 'Geri Al',
        'nation.clear': 'Tuvali Temizle',
        'nation.applyEmblem': 'Armayı Kaydet (PNG)',
        'nation.emblemSaved': 'Özel arma ulus sancağına kaydedildi.',
        'nation.refreshBrowse': 'Listeyi Yenile',
        'nation.emptyBrowse': 'Henüz yayımlanmış bulut ulusu yok. İlkini sen kur!',
      },
    };

    const _warnedMissingKeys = {};
    function translate(key, params, langOverride) {
      const lang = langOverride || (typeof window !== 'undefined' && window.__CUR_LANG__) || 'en';
      const dict = LOCALES[lang] || LOCALES.en;
      let tpl = dict[key];
      if (typeof tpl !== 'string') {
        tpl = LOCALES.en[key];
        if (typeof tpl !== 'string') {
          if (IS_DEBUG_MODE && !_warnedMissingKeys[key]) {
            _warnedMissingKeys[key] = true;
            console.warn('[i18n] Missing key:', key);
          }
          tpl = key;
        }
      }
      if (!params) return tpl;
      return tpl.replace(/\{([a-zA-Z0-9_]+)\}/g, function(match, pKey) {
        return params[pKey] !== undefined && params[pKey] !== null ? String(params[pKey]) : match;
      });
    }

    function translatePlural(baseKey, count, params, langOverride) {
      const lang = langOverride || (typeof window !== 'undefined' && window.__CUR_LANG__) || 'en';
      const bcp = (LANG_META[lang] && LANG_META[lang].bcp47) || 'en';
      let cat = count === 1 ? 'one' : 'other';
      try {
        if (typeof Intl !== 'undefined' && Intl.PluralRules) {
          cat = new Intl.PluralRules(bcp).select(count);
        }
      } catch (e) {}
      const dict = LOCALES[lang] || LOCALES.en;
      const chosenKey = typeof dict[baseKey + '.' + cat] === 'string'
        ? baseKey + '.' + cat
        : baseKey + '.other';
      return translate(chosenKey, Object.assign({ count: formatNumber(count, lang) }, params || {}), lang);
    }

    function formatNumber(n, lang) {
      const l = lang || (typeof window !== 'undefined' && window.__CUR_LANG__) || 'en';
      const meta = LANG_META[l] || LANG_META.en;
      const localeStr = l === 'ar' ? 'ar-u-nu-latn' : meta.bcp47;
      try {
        return new Intl.NumberFormat(localeStr).format(Number(n) || 0);
      } catch (e) {
        return String(n);
      }
    }

    function formatClockTime(ts, lang) {
      if (!ts) return '';
      const l = lang || (typeof window !== 'undefined' && window.__CUR_LANG__) || 'en';
      const meta = LANG_META[l] || LANG_META.en;
      const localeStr = l === 'ar' ? 'ar-u-nu-latn' : meta.bcp47;
      try {
        return new Intl.DateTimeFormat(localeStr, { hour: '2-digit', minute: '2-digit' }).format(new Date(ts));
      } catch (e) {
        return '';
      }
    }

    function formatDuration(totalSec, lang) {
      const sec = Math.max(0, Math.round(totalSec));
      if (sec < 60) return translate('time.sec', { s: formatNumber(sec, lang) }, lang);
      if (sec < 3600) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return translate('time.minSec', { m: formatNumber(m, lang), s: formatNumber(s, lang) }, lang);
      }
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      return translate('time.hrMin', { h: formatNumber(h, lang), m: formatNumber(m, lang) }, lang);
    }

    function validateLocales() {
      const enKeys = Object.keys(LOCALES.en);
      const enKeySet = {};
      enKeys.forEach(function(k) { enKeySet[k] = true; });
      const extractPh = function(str) {
        const m = String(str || '').match(/\{([a-zA-Z0-9_]+)\}/g);
        return m ? m.slice().sort().join(',') : '';
      };
      const report = { missing: [], extra: [], placeholders: [] };
      Object.keys(LOCALES).forEach(function(langCode) {
        if (langCode === 'en') return;
        const loc = LOCALES[langCode] || {};
        enKeys.forEach(function(k) {
          if (typeof loc[k] !== 'string') {
            report.missing.push(langCode + ':' + k);
          } else if (extractPh(LOCALES.en[k]) !== extractPh(loc[k])) {
            report.placeholders.push(langCode + ':' + k);
          }
        });
        Object.keys(loc).forEach(function(k) {
          if (!enKeySet[k]) report.extra.push(langCode + ':' + k);
        });
      });
      if (IS_DEBUG_MODE && (report.missing.length || report.extra.length || report.placeholders.length)) {
        console.warn('[validateLocales]', report);
      }
      return report;
    }
    if (IS_DEBUG_MODE) validateLocales();

    // =========================================================================
    // DATA DEFINITIONS (10 Male Heroes, 4 Troops, 3 Spells, 1 Siege, Walls)
    // =========================================================================
    const HEROES_DATA = [
      { id: 'navigator', power: 340, hp: 1650, speed: 3.1, effectColor: '#38bdf8', colorHex: 0x1e3a8a, accentHex: 0x38bdf8, weapon: 'saber' },
      { id: 'desert_master', power: 315, hp: 1520, speed: 3.3, effectColor: '#f59e0b', colorHex: 0xb45309, accentHex: 0xfbbf24, weapon: 'scimitar' },
      { id: 'frost_monarch', power: 360, hp: 1480, speed: 2.9, effectColor: '#22d3ee', colorHex: 0x0e7490, accentHex: 0x67e8f9, weapon: 'halberd' },
      { id: 'warlord', power: 390, hp: 1850, speed: 2.7, effectColor: '#ef4444', colorHex: 0x991b1b, accentHex: 0xfca5a5, weapon: 'greatsword' },
      { id: 'knight_captain', power: 330, hp: 1750, speed: 2.8, effectColor: '#3b82f6', colorHex: 0x1d4ed8, accentHex: 0x93c5fd, weapon: 'lance' },
      { id: 'wall_sage', power: 300, hp: 1600, speed: 2.6, effectColor: '#a855f7', colorHex: 0x6b21a8, accentHex: 0xd8b4fe, weapon: 'staff' },
      { id: 'night_hunter', power: 410, hp: 1320, speed: 3.7, effectColor: '#6366f1', colorHex: 0x1e1b4b, accentHex: 0x818cf8, weapon: 'daggers' },
      { id: 'iron_prince', power: 375, hp: 1780, speed: 2.5, effectColor: '#94a3b8', colorHex: 0x334155, accentHex: 0xe2e8f0, weapon: 'hammer' },
      { id: 'bow_king', power: 355, hp: 1380, speed: 3.4, effectColor: '#10b981', colorHex: 0x065f46, accentHex: 0x34d399, weapon: 'bow' },
      { id: 'ghost_lord', power: 380, hp: 1420, speed: 3.2, effectColor: '#ec4899', colorHex: 0x4c1d95, accentHex: 0xf472b6, weapon: 'scythe' },
    ];

    const TROOP_TYPES = [
      { id: 'barbarian', cost: 40, hp: 180, dmg: 26, speed: 3.4, range: 1.9, space: 1, trainMs: 3000, icon: 'sword', role: 'melee', tint: 0xef4444 },
      { id: 'archer', cost: 55, hp: 120, dmg: 32, speed: 3.8, range: 4.5, space: 1, trainMs: 3500, icon: 'bow', role: 'ranged', tint: 0x3b82f6 },
      { id: 'giant', cost: 140, hp: 620, dmg: 48, speed: 2.0, range: 2.1, space: 5, trainMs: 6000, icon: 'giant', role: 'breacher', tint: 0xd97706 },
      { id: 'dragon', cost: 260, hp: 850, dmg: 95, speed: 3.1, range: 4.2, space: 10, trainMs: 9000, icon: 'dragon', role: 'flying', tint: 0x10b981 },
    ];

    const SPELL_TYPES = [
      { id: 'rage', cost: 120, radius: 4.5, duration: 8000, trainMs: 7000, color: 0xd946ef, hex: '#d946ef', icon: 'spell-rage' },
      { id: 'heal', cost: 110, radius: 4.5, duration: 3000, trainMs: 6000, color: 0x22c55e, hex: '#22c55e', icon: 'spell-heal' },
      { id: 'freeze', cost: 130, radius: 4.5, duration: 5000, trainMs: 7000, color: 0x38bdf8, hex: '#38bdf8', icon: 'spell-freeze' },
    ];

    const SIEGE_TYPES = [
      { id: 'catapult', costGold: 220, costWood: 180, hp: 900, dmg: 125, speed: 1.4, range: 7.2, trainMs: 10000, icon: 'catapult' },
    ];

    const BUILDING_SIZES = {
      townhall: 3,
      gold_mine: 2,
      elixir_pump: 2,
      archer_tower: 2,
      cannon: 2,
      wall: 1,
    };

    const BUILD_CATALOG = [
      { type: 'gold_mine', goldCost: 220, woodCost: 120, hp: 650, buildMs: 12000, size: 2, icon: 'gold' },
      { type: 'elixir_pump', goldCost: 200, woodCost: 140, hp: 620, buildMs: 12000, size: 2, icon: 'elixir' },
      { type: 'archer_tower', goldCost: 340, woodCost: 200, hp: 780, buildMs: 15000, size: 2, icon: 'tower' },
      { type: 'cannon', goldCost: 400, woodCost: 160, hp: 820, buildMs: 18000, size: 2, icon: 'cannon' },
      { type: 'wall', goldCost: WALL_BUILD_GOLD, woodCost: 0, hp: 420, buildMs: 0, size: 1, icon: 'wall' },
    ];

    // Grid-snapped coordinates: odd sizes (1,3) use n+0.5; even sizes (2) use integers.
    const INITIAL_BUILDINGS = [
      { id: 'th-1', type: 'townhall', level: 2, x: 0.5, z: 0.5, hp: 2200, maxHp: 2200 },
      { id: 'gm-1', type: 'gold_mine', level: 2, x: -5, z: -2, hp: 680, maxHp: 680 },
      { id: 'ep-1', type: 'elixir_pump', level: 1, x: 5, z: -2, hp: 620, maxHp: 620 },
      { id: 'at-1', type: 'archer_tower', level: 2, x: -4, z: 4, hp: 780, maxHp: 780 },
      { id: 'cn-1', type: 'cannon', level: 1, x: 4, z: 4, hp: 820, maxHp: 820 },
      { id: 'wl-1', type: 'wall', level: 1, x: -1.5, z: 3.5, hp: 420, maxHp: 420 },
      { id: 'wl-2', type: 'wall', level: 1, x: -0.5, z: 3.5, hp: 420, maxHp: 420 },
      { id: 'wl-3', type: 'wall', level: 1, x: 0.5, z: 3.5, hp: 420, maxHp: 420 },
      { id: 'wl-4', type: 'wall', level: 1, x: 1.5, z: 3.5, hp: 420, maxHp: 420 },
      { id: 'wl-5', type: 'wall', level: 1, x: 2.5, z: 3.5, hp: 420, maxHp: 420 },
    ];

    // Helper: Build straight line of wall definitions with no duplicates
    function buildWallRing(prefix, x1, z1, x2, z2, level, skipFn) {
      const out = [];
      const hp = 360 + level * 95;
      for (let x = x1; x <= x2; x += 1) {
        for (let z = z1; z <= z2; z += 1) {
          const isBorder = x === x1 || x === x2 || z === z1 || z === z2;
          if (!isBorder) continue;
          if (skipFn && skipFn(x, z)) continue;
          out.push({
            id: prefix + '-' + Math.round(x + 22) + '-' + Math.round(z + 22),
            type: 'wall',
            level: level,
            x: x,
            z: z,
            hp: hp,
            maxHp: hp,
          });
        }
      }
      return out;
    }

    // 3 curated async PvP ghost bases (non-overlapping on 44x44 grid)
    const GHOST_BASES = [
      {
        id: 'fortress_ring',
        nameKey: 'ghost.fortress_ring.name',
        noteKey: 'ghost.fortress_ring.note',
        trophies: 120,
        loot: { gold: 980, elixir: 820, wood: 540 },
        xpReward: 150,
        buildings: [
          { id: 'g1-th', type: 'townhall', level: 3, x: 0.5, z: 0.5, hp: 2800, maxHp: 2800 },
          { id: 'g1-at1', type: 'archer_tower', level: 2, x: -3, z: -2, hp: 880, maxHp: 880 },
          { id: 'g1-at2', type: 'archer_tower', level: 2, x: 4, z: 3, hp: 880, maxHp: 880 },
          { id: 'g1-cn1', type: 'cannon', level: 2, x: 4, z: -2, hp: 940, maxHp: 940 },
          { id: 'g1-cn2', type: 'cannon', level: 2, x: -3, z: 3, hp: 940, maxHp: 940 },
          { id: 'g1-gm1', type: 'gold_mine', level: 2, x: -8, z: 0, hp: 720, maxHp: 720 },
          { id: 'g1-ep1', type: 'elixir_pump', level: 2, x: 9, z: 0, hp: 700, maxHp: 700 },
        ].concat(buildWallRing('g1-w', -5.5, -5.5, 6.5, 6.5, 2, function(x, z) {
          return x === 0.5 && z === 6.5; // south gate funnel
        })),
      },
      {
        id: 'split_compartments',
        nameKey: 'ghost.split_compartments.name',
        noteKey: 'ghost.split_compartments.note',
        trophies: 185,
        loot: { gold: 1320, elixir: 1080, wood: 720 },
        xpReward: 190,
        buildings: [
          { id: 'g2-th', type: 'townhall', level: 4, x: 0.5, z: 0.5, hp: 3300, maxHp: 3300 },
          { id: 'g2-cn1', type: 'cannon', level: 3, x: -4, z: 0, hp: 1080, maxHp: 1080 },
          { id: 'g2-cn2', type: 'cannon', level: 3, x: 5, z: 0, hp: 1080, maxHp: 1080 },
          { id: 'g2-at1', type: 'archer_tower', level: 3, x: 0, z: -4, hp: 980, maxHp: 980 },
          { id: 'g2-at2', type: 'archer_tower', level: 3, x: 0, z: 5, hp: 980, maxHp: 980 },
          { id: 'g2-gm1', type: 'gold_mine', level: 3, x: -9, z: -4, hp: 800, maxHp: 800 },
          { id: 'g2-gm2', type: 'gold_mine', level: 2, x: 10, z: 5, hp: 740, maxHp: 740 },
          { id: 'g2-ep1', type: 'elixir_pump', level: 3, x: -9, z: 5, hp: 780, maxHp: 780 },
          { id: 'g2-ep2', type: 'elixir_pump', level: 2, x: 10, z: -4, hp: 720, maxHp: 720 },
        ].concat(
          buildWallRing('g2-wc', -6.5, -6.5, 7.5, 7.5, 4),
          buildWallRing('g2-wl', -11.5, -6.5, -6.5, 7.5, 3, function(x) { return x === -6.5; }),
          buildWallRing('g2-wr', 7.5, -6.5, 12.5, 7.5, 3, function(x) { return x === 7.5; })
        ),
      },
      {
        id: 'bait_backline',
        nameKey: 'ghost.bait_backline.name',
        noteKey: 'ghost.bait_backline.note',
        trophies: 240,
        loot: { gold: 1680, elixir: 1420, wood: 940 },
        xpReward: 240,
        buildings: [
          { id: 'g3-th', type: 'townhall', level: 5, x: 0.5, z: -3.5, hp: 3900, maxHp: 3900 },
          { id: 'g3-at1', type: 'archer_tower', level: 4, x: -4, z: -4, hp: 1120, maxHp: 1120 },
          { id: 'g3-at2', type: 'archer_tower', level: 4, x: 5, z: -4, hp: 1120, maxHp: 1120 },
          { id: 'g3-cn1', type: 'cannon', level: 4, x: -3, z: 1, hp: 1220, maxHp: 1220 },
          { id: 'g3-cn2', type: 'cannon', level: 4, x: 4, z: 1, hp: 1220, maxHp: 1220 },
          { id: 'g3-cn3', type: 'cannon', level: 3, x: 0, z: 4, hp: 1100, maxHp: 1100 },
          { id: 'g3-gm1', type: 'gold_mine', level: 3, x: -5, z: 7, hp: 820, maxHp: 820 },
          { id: 'g3-gm2', type: 'gold_mine', level: 3, x: 6, z: 7, hp: 820, maxHp: 820 },
          { id: 'g3-ep1', type: 'elixir_pump', level: 3, x: -9, z: 1, hp: 800, maxHp: 800 },
          { id: 'g3-ep2', type: 'elixir_pump', level: 3, x: 10, z: 1, hp: 800, maxHp: 800 },
        ].concat(
          buildWallRing('g3-w1', -6.5, -7.5, 7.5, 5.5, 6, function(x, z) { return z === 5.5 && Math.abs(x - 0.5) <= 1.1; }),
          buildWallRing('g3-w2', -2.5, -6.5, 3.5, -0.5, 7)
        ),
      },
    ];

    function loadOpponentBase(index) {
      const safeIdx = ((index % GHOST_BASES.length) + GHOST_BASES.length) % GHOST_BASES.length;
      const base = GHOST_BASES[safeIdx];
      return {
        id: base.id,
        nameKey: base.nameKey,
        noteKey: base.noteKey,
        trophies: base.trophies,
        loot: Object.assign({}, base.loot),
        xpReward: base.xpReward,
        biome: 'meadow',
        buildings: base.buildings.map(function(b) { return Object.assign({}, b); }),
      };
    }

    function pickLocalized(map, lang) {
      if (!map) return '';
      if (typeof map === 'string') return map;
      const l = lang || (typeof window !== 'undefined' && window.__CUR_LANG__) || 'en';
      return map[l] || map.en || map.ar || '';
    }

    const BIOME_CONFIGS = {
      meadow: { id: 'meadow', texType: 'grass', groundTint: 0xffffff, outerColor: 0x3b7230, skyHex: 0x7cb9e8, fogHex: 0x8cc3eb, fogNear: 48, fogFar: 135, hemiSky: 0x99d9ff, hemiGround: 0x2a5422, hemiInt: 0.92, propStyle: 'trees', weatherType: 'none', weatherColor: 0xffffff },
      desert: { id: 'desert', texType: 'desert', groundTint: 0xffefd0, outerColor: 0xb8863f, skyHex: 0xedd29c, fogHex: 0xe8bc76, fogNear: 42, fogFar: 118, hemiSky: 0xffe4b3, hemiGround: 0x8a5e28, hemiInt: 1.02, propStyle: 'palms', weatherType: 'sand', weatherColor: 0xe6b86a },
      oasis:  { id: 'oasis',  texType: 'desert', groundTint: 0xf5ecd0, outerColor: 0x8f7a44, skyHex: 0x87d1de, fogHex: 0xaadbe0, fogNear: 45, fogFar: 125, hemiSky: 0xb8f0ff, hemiGround: 0x5c6932, hemiInt: 0.98, propStyle: 'oasis', weatherType: 'sand', weatherColor: 0xf4d38c },
      snow:   { id: 'snow',   texType: 'snow',   groundTint: 0xffffff, outerColor: 0xc2d8ee, skyHex: 0xbfd8ec, fogHex: 0xcde3f5, fogNear: 38, fogFar: 115, hemiSky: 0xe6f4ff, hemiGround: 0x627c96, hemiInt: 1.05, propStyle: 'snow',  weatherType: 'snow', weatherColor: 0xffffff },
      volcano:{ id: 'volcano',texType: 'volcano',groundTint: 0xffffff, outerColor: 0x261414, skyHex: 0x421814, fogHex: 0x591e16, fogNear: 34, fogFar: 105, hemiSky: 0xff8552, hemiGround: 0x220c09, hemiInt: 0.88, propStyle: 'lava',  weatherType: 'ember', weatherColor: 0xff6b2b },
      swamp:  { id: 'swamp',  texType: 'swamp',  groundTint: 0xffffff, outerColor: 0x243b2a, skyHex: 0x516859, fogHex: 0x4b6355, fogNear: 36, fogFar: 108, hemiSky: 0x8eb09b, hemiGround: 0x1c2b1e, hemiInt: 0.84, propStyle: 'swamp', weatherType: 'mist', weatherColor: 0x9fc4ae },
      mist:   { id: 'mist',   texType: 'mist',   groundTint: 0xffffff, outerColor: 0x4b5c6e, skyHex: 0x8fa3b8, fogHex: 0x9bb0c4, fogNear: 30, fogFar: 98,  hemiSky: 0xc8d8eb, hemiGround: 0x33404f, hemiInt: 0.90, propStyle: 'mist',  weatherType: 'mist', weatherColor: 0xd9e6f2 },
    };

    const WORLD_PLACES = [
      { id: 'p1_mother_village', category: 'village', biome: 'meadow', icon: 'crown', unlockedAtTh: 1, recommendedPower: 100, lootReward: { gold: 5000, elixir: 5000 },
        name: { en: 'Mother Village', ar: 'القرية الأم', es: 'Aldea Madre', pt: 'Vila Mãe', tr: 'Ana Köy' },
        desc: { en: 'Main tribe headquarters with supply depots and training grounds.', ar: 'المقر الرئيسي للقبيلة، مركز القيادة ومستودعات الموارد والجيوش.', es: 'Sede principal de la tribu con depósitos y cuarteles.', pt: 'Sede principal da tribo com depósitos e quartéis.', tr: 'İkmal depoları ve eğitim alanlarıyla ana kabile karargahı.' },
        perk: { en: '+15% tower defense and -10% troop training cost.', ar: 'مكافأة دفاعية +15% لكافة الأبراج وخصم 10% على تكلفة تدريب القوات.', es: '+15% defensa de torres y -10% costo de tropas.', pt: '+15% defesa de torres e -10% custo de tropas.', tr: '+%15 kule savunması ve -%10 birlik maliyeti.' } },
      { id: 'p2_forward_outpost', category: 'village', biome: 'meadow', icon: 'camp', unlockedAtTh: 2, recommendedPower: 250, lootReward: { gold: 12000, wood: 10000, elixir: 12000 },
        name: { en: 'Forward Outpost', ar: 'المخيم الأمامي', es: 'Puesto Avanzado', pt: 'Posto Avançado', tr: 'İleri Karakol' },
        desc: { en: 'Border watch camp staging rapid vanguard assaults.', ar: 'نقطة متقدمة لمراقبة حدود العدو وتجهيز طلائع الهجوم السريع.', es: 'Campamento fronterizo para asaltos rápidos.', pt: 'Acampamento avançado para ataques rápidos.', tr: 'Hızlı öncü saldırılar için sınır gözetleme kampı.' },
        perk: { en: '+20% initial vanguard march speed.', ar: 'سرعة تحرك القوات المهاجمة تزداد بنسبة +20% في الدقائق الأولى.', es: '+20% velocidad de marcha inicial.', pt: '+20% velocidade inicial das tropas.', tr: 'İlk dakikalarda +%20 yürüyüş hızı.' } },
      { id: 'p3_elite_oasis', category: 'village', biome: 'oasis', icon: 'oasis', unlockedAtTh: 3, recommendedPower: 450, lootReward: { gold: 20000, elixir: 25000, gems: 50 },
        name: { en: 'Elite Oasis', ar: 'واحة النخبة', es: 'Oasis de Élite', pt: 'Oásis de Elite', tr: 'Seçkin Vaha' },
        desc: { en: 'Freshwater oasis in the deep desert where knights sharpen blades.', ar: 'واحة عذبة في قلب الصحراء، يستريح فيها كبار الفرسان لشحذ أسلحتهم.', es: 'Oasis en el desierto donde los caballeros afilan sus armas.', pt: 'Oásis no deserto onde cavaleiros afiam suas armas.', tr: 'Şövalyelerin dinlendiği çöl kalbindeki tatlı su vahası.' },
        perk: { en: 'Troops regenerate 2% HP per second during battle.', ar: 'تجدد صحة القوات بمقدار 2% كل ثانية طوال المعركة.', es: 'Las tropas regeneran 2% PS por segundo.', pt: 'Tropas regeneram 2% de PV por segundo.', tr: 'Birlikler savaşta saniyede %2 can yeniler.' } },
      { id: 'p4_narrow_pass', category: 'village', biome: 'mist', icon: 'shield', unlockedAtTh: 4, recommendedPower: 700, lootReward: { gold: 30000, iron: 18000, wood: 15000 },
        name: { en: 'Narrow Pass', ar: 'الممر الضيق', es: 'Paso Estrecho', pt: 'Desfiladeiro', tr: 'Dar Geçit' },
        desc: { en: 'Rocky mountain pass ideal for crossfire ambushes.', ar: 'ممر جبلي وعر يسهل الدفاع عنه بنصب الكمائن والمدافع المتقاطعة.', es: 'Paso rocoso ideal para emboscadas y fuego cruzado.', pt: 'Passagem rochosa ideal para emboscadas.', tr: 'Çapraz ateş pusuları için ideal kayalık dağ geçidi.' },
        perk: { en: 'Cannons deal +25% splash impact.', ar: 'المدافع وقاذفات الحجارة تسبب ضرراً جماعياً إضافياً بنسبة +25%.', es: 'Los cañones causan +25% de daño en área.', pt: 'Canhões causam +25% de dano em área.', tr: 'Toplar +%25 alan hasarı verir.' } },
      { id: 'p5_iron_ruins', category: 'village', biome: 'desert', icon: 'iron', unlockedAtTh: 5, recommendedPower: 1000, lootReward: { iron: 45000, gold: 35000 },
        name: { en: 'Iron Ruins', ar: 'أطلال الحديد', es: 'Ruinas de Hierro', pt: 'Ruínas de Ferro', tr: 'Demir Harabeler' },
        desc: { en: 'Ancient foundries rich in forged steel and rare ores.', ar: 'بقايا مصانع قديمة غنية بخامات الحديد الصلب والمعادن النادرة.', es: 'Antiguas fundiciones ricas en acero y minerales.', pt: 'Antigas fundições ricas em ferro e minérios.', tr: 'Çelik ve nadir madenlerce zengin eski dökümhaneler.' },
        perk: { en: '+40% iron yield and +20% siege build speed.', ar: 'زيادة إنتاج الحديد بنسبة +40% وسرعة بناء آلات الحصار +20%.', es: '+40% hierro y +20% velocidad de asedio.', pt: '+40% ferro e +20% velocidade de cerco.', tr: '+%40 demir ve +%20 kuşatma üretim hızı.' } },
      { id: 'p6_watchtower_peak', category: 'village', biome: 'mist', icon: 'tower', unlockedAtTh: 5, recommendedPower: 1300, lootReward: { gold: 50000, wood: 40000, gems: 30 },
        name: { en: 'Watchtower Peak', ar: 'برج المراقبة', es: 'Pico de Vigilancia', pt: 'Pico da Vigia', tr: 'Gözetleme Zirvesi' },
        desc: { en: 'High stone summit scanning all approaching armies.', ar: 'قمة صخرية عالية تكشف كامل تحركات الجيوش قبل اقترابها بيوم كامل.', es: 'Cumbre alta que detecta ejércitos a gran distancia.', pt: 'Pico elevado que detecta exércitos à distância.', tr: 'Yaklaşan orduları önceden gören yüksek kaya zirvesi.' },
        perk: { en: '+2 tiles bonus range for archer towers.', ar: 'مدى الرماة وقناصة الأبراج يزداد بمقدار +2 رقعة كاملة.', es: '+2 casillas de alcance para arqueras.', pt: '+2 blocos de alcance para torres arqueiras.', tr: 'Okçu kuleleri için +2 kare menzil.' } },
      { id: 'p7_mercenary_camp', category: 'village', biome: 'meadow', icon: 'swords', unlockedAtTh: 6, recommendedPower: 1650, lootReward: { gold: 75000, elixir: 65000 },
        name: { en: 'Mercenary Camp', ar: 'مخيم المرتزقة', es: 'Campamento Mercenario', pt: 'Campo Mercenário', tr: 'Paralı Asker Kampı' },
        desc: { en: 'Gathering of seasoned sellswords ready for battle.', ar: 'تجمع لأشرس المقاتلين المأجورين المستعدين للقتال تحت أي راية تدفع بسخاء.', es: 'Reunión de guerreros veteranos listos para luchar.', pt: 'Reunião de guerreiros veteranos prontos para lutar.', tr: 'Savaşa hazır deneyimli paralı savaşçıların toplandığı yer.' },
        perk: { en: 'Bonus reinforcement soldiers join battle.', ar: 'إمكانية توظيف قوات إضافية مجانية للدفاع عن القرية.', es: 'Tropas de refuerzo adicionales sin costo.', pt: 'Reforços gratuitos se juntam ao combate.', tr: 'Savaşa ücretsiz takviye birlikler katılır.' } },
      { id: 'p8_fire_mountain', category: 'village', biome: 'volcano', icon: 'volcano', unlockedAtTh: 7, recommendedPower: 2100, lootReward: { gold: 100000, iron: 60000, elixir: 80000 },
        name: { en: 'Fire Mountain', ar: 'جبل النار', es: 'Montaña de Fuego', pt: 'Montanha de Fogo', tr: 'Ateş Dağı' },
        desc: { en: 'Smoldering caldera forging superheated arrowheads and steel.', ar: 'بركان خامد جزئياً تنبعث منه حمم تسخن النبال وتصهر سبائك الدروع.', es: 'Volcán activo que templa flechas incandescentes.', pt: 'Vulcão que aquece flechas e armaduras.', tr: 'Okları ısıtan ve zırhları eriten yanardağ.' },
        perk: { en: 'All basic attacks ignite targets over time.', ar: 'كل الهجمات العادية تصبح حارقة وتحدث ضرراً مستمراً.', es: 'Los ataques aplican quemadura continua.', pt: 'Ataques básicos causam dano contínuo de fogo.', tr: 'Tüm temel saldırılar zamanla yakma hasarı verir.' } },
      { id: 'p9_alliance_gate', category: 'village', biome: 'meadow', icon: 'shield', unlockedAtTh: 8, recommendedPower: 2600, lootReward: { gold: 120000, wood: 90000, elixir: 110000 },
        name: { en: 'Alliance Gate', ar: 'بوابة التحالف', es: 'Puerta de Alianza', pt: 'Portão da Aliança', tr: 'İttifak Kapısı' },
        desc: { en: 'Grand war gate linking allied nation garrisons.', ar: 'المعبر الضخم الذي يربط القرية بقوات دعم العشيرة وإمداداتها الحربية.', es: 'Gran puerta que conecta las guarniciones aliadas.', pt: 'Grande portão que liga os reforços aliados.', tr: 'Müttefik ulus garnizonlarını bağlayan büyük savaş kapısı.' },
        perk: { en: '+50% Nation support capacity.', ar: 'تزيد سعة قوات دعم العشيرة في قلعة القبيلة بنسبة +50%.', es: '+50% capacidad de refuerzos del clan.', pt: '+50% capacidade de reforços da nação.', tr: '+%50 Ulus destek kapasitesi.' } },
      { id: 'p10_temple_of_heroes', category: 'village', biome: 'oasis', icon: 'crown', unlockedAtTh: 9, recommendedPower: 3200, lootReward: { elixir: 150000, gems: 100 },
        name: { en: 'Temple of Heroes', ar: 'معبد الأبطال', es: 'Templo de Héroes', pt: 'Templo dos Heróis', tr: 'Kahramanlar Tapınağı' },
        desc: { en: 'Sacred citadel honoring immortal male brigade commanders.', ar: 'صرح مقدس تنقش فيه بطولات القادة وتسترجع فيه أرواحهم الخالدة عافيتها.', es: 'Santuario donde los comandantes recuperan su vigor.', pt: 'Santuário onde os heróis recuperam o vigor.', tr: 'Komutanların güçlerini yenilediği kutsal tapınak.' },
        perk: { en: '-30% hero ability cooldown.', ar: 'تقليص وقت شحن مهارات الأبطال بنسبة 30% وزيادة طاقتهم.', es: '-30% recarga de habilidades de héroes.', pt: '-30% recarga de habilidades dos heróis.', tr: '-%30 kahraman yeteneği bekleme süresi.' } },
      { id: 'p11_caravan_market', category: 'village', biome: 'desert', icon: 'gold', unlockedAtTh: 10, recommendedPower: 3800, lootReward: { gold: 180000, wood: 140000, iron: 90000 },
        name: { en: 'Caravan Market', ar: 'سوق القوافل', es: 'Mercado Caravana', pt: 'Mercado Caravana', tr: 'Kervan Pazarı' },
        desc: { en: 'Desert trade hub for East-West merchants.', ar: 'مركز التجارة وتبادل المحاصيل والأسلحة مع تجار الشرق والغرب.', es: 'Centro comercial del desierto.', pt: 'Centro comercial de caravanas do deserto.', tr: 'Doğu ve Batı tüccarlarının çöl ticaret merkezi.' },
        perk: { en: '-15% economy building upgrade cost.', ar: 'تخفيض تكلفة ترقيات المباني الاقتصادية بنسبة 15%.', es: '-15% costo en mejoras económicas.', pt: '-15% custo em melhorias econômicas.', tr: 'Ekonomi binalarında -%15 yükseltme maliyeti.' } },
      { id: 'p12_wisdom_lake', category: 'village', biome: 'oasis', icon: 'elixir', unlockedAtTh: 11, recommendedPower: 4500, lootReward: { elixir: 250000, gems: 150 },
        name: { en: 'Wisdom Lake', ar: 'بحيرة الحكمة', es: 'Lago de Sabiduría', pt: 'Lago da Sabedoria', tr: 'Bilgelik Gölü' },
        desc: { en: 'Crystal springs fueling arcane elixir synthesis.', ar: 'مياه بلورية أسطورية تغذي مختبرات الأبحاث بتركيبات إكسير سرية.', es: 'Aguas cristalinas para el laboratorio de elixir.', pt: 'Águas cristalinas para síntese de elixir.', tr: 'İksir laboratuvarlarını besleyen kristal kaynaklar.' },
        perk: { en: '+50% elixir research and spell power.', ar: 'سرعة أبحاث القوات والتعاويذ في المختبر تتضاعف +50%.', es: '+50% potencia de hechizos e investigación.', pt: '+50% poder de feitiços e pesquisas.', tr: '+%50 iksir araştırması ve büyü gücü.' } },
      { id: 'p13_sand_arena', category: 'battlefield', biome: 'desert', icon: 'desert', unlockedAtTh: 3, recommendedPower: 800, lootReward: { gold: 40000, elixir: 40000 },
        name: { en: 'Sand Arena', ar: 'ساحة الرمل', es: 'Arena de Arena', pt: 'Arena de Areia', tr: 'Kum Arenası' },
        desc: { en: 'Open scorching dunes with nowhere to hide.', ar: 'ميدان مفتوح واسع لا مكان للاختباء فيه، النصر فيه للأقوى جسداً وسلاحاً.', es: 'Dunas abiertas donde manda el acero.', pt: 'Dunas abertas sem esconderijos.', tr: 'Saklanacak yer olmayan açık çöl arenası.' },
        perk: { en: 'Vanguard melee troops gain +15% attack speed.', ar: 'قوات الطليعة والاقتحام تكتسب +15% سرعة ضربات.', es: '+15% velocidad de ataque cuerpo a cuerpo.', pt: '+15% velocidade de ataque corpo a corpo.', tr: 'Öncü birlikler +%15 saldırı hızı kazanır.' } },
      { id: 'p14_mountain_gorge', category: 'battlefield', biome: 'mist', icon: 'cannon', unlockedAtTh: 5, recommendedPower: 1500, lootReward: { gold: 70000, iron: 45000 },
        name: { en: 'Mountain Gorge', ar: 'المضيق الجبلي', es: 'Desfiladero', pt: 'Garganta Serrana', tr: 'Dağ Boğazı' },
        desc: { en: 'Canyon chokepoints echoing with heavy artillery.', ar: 'أخاديد صخرية تضيق على الجيوش وتجعل نيران المدافع شديدة الفتك.', es: 'Cañones estrechos con artillería letal.', pt: 'Desfiladeiro com artilharia mortal.', tr: 'Top ateşinin yankılandığı dar kayalık kanyon.' },
        perk: { en: 'Siege shells deal +30% structural damage.', ar: 'قذائف الهاون تسبب أضراراً مضاعفة بنسبة +30%.', es: 'Asedio inflige +30% daño estructural.', pt: 'Cerco causa +30% dano em estruturas.', tr: 'Kuşatma mermileri +%30 yapı hasarı verir.' } },
      { id: 'p15_dense_forest', category: 'battlefield', biome: 'meadow', icon: 'wood', unlockedAtTh: 7, recommendedPower: 2200, lootReward: { wood: 120000, elixir: 90000 },
        name: { en: 'Dense Forest', ar: 'الغابة الكثيفة', es: 'Bosque Denso', pt: 'Floresta Densa', tr: 'Sık Orman' },
        desc: { en: 'Towering pines sheltering infantry maneuvers.', ar: 'أشجار عملاقة تحجب السماء وتصعب من دقة الرماة وتمنح المشاة غطاءً واقياً.', es: 'Pinos gigantes que cubren a la infantería.', pt: 'Árvores altas que protegem a infantaria.', tr: 'Piyadelere siper sağlayan dev çam ormanı.' },
        perk: { en: '-25% incoming ranged projectile damage.', ar: 'الأضرار الناتجة عن هجمات الجو تقل بنسبة 25%.', es: '-25% daño recibido a distancia.', pt: '-25% dano recebido à distância.', tr: 'Gelen menzilli hasar -%25 azalır.' } },
      { id: 'p16_open_plain', category: 'battlefield', biome: 'meadow', icon: 'meadow', unlockedAtTh: 8, recommendedPower: 3000, lootReward: { gold: 140000, elixir: 140000 },
        name: { en: 'Open Plain', ar: 'السهل المفتوح', es: 'Llanura Abierta', pt: 'Planície Aberta', tr: 'Açık Ova' },
        desc: { en: 'Flat grasslands built for sweeping cavalry and siege.', ar: 'أرض معشوشبة منبسطة مثالية لمناورات الفرسان وآلات الحصار الكبرى.', es: 'Praderas ideales para caballería y asedio.', pt: 'Campos perfeitos para cavalaria e cerco.', tr: 'Süvari ve kuşatma manevraları için geniş ova.' },
        perk: { en: 'Siege engines move +35% faster.', ar: 'آلات الحصار تتحرك بسرعة +35% وتطلق لمسافة أطول.', es: 'Máquinas de asedio +35% más rápidas.', pt: 'Máquinas de cerco +35% mais rápidas.', tr: 'Kuşatma makineleri +%35 daha hızlı.' } },
      { id: 'p17_ice_fortress', category: 'battlefield', biome: 'snow', icon: 'snow', unlockedAtTh: 10, recommendedPower: 4000, lootReward: { iron: 150000, gold: 160000 },
        name: { en: 'Ice Fortress', ar: 'الحصن الجليدي', es: 'Fortaleza Helada', pt: 'Fortaleza de Gelo', tr: 'Buz Kalesi' },
        desc: { en: 'Bastion carved straight into an arctic glacier.', ar: 'قلعة محفورة في صميم الجبل الجليدي، صلبة ولا تخترقها القذائف العادية بسهولة.', es: 'Bastión tallado en un glaciar ártico.', pt: 'Bastião esculpido em geleira ártica.', tr: 'Kutup buzuluna oyulmuş aşılmaz kale.' },
        perk: { en: 'Glacial walls resist 20% heavy siege damage.', ar: 'أسوار القرية تكتسب درع صلابة يقلل الأضرار الواردة بنسبة 20%.', es: 'Muros glaciales resisten 20% de daño.', pt: 'Muralhas resistem a 20% de dano.', tr: 'Buzul surlar hasarın %20 kadarına direnir.' } },
      { id: 'p18_valley_of_bones', category: 'battlefield', biome: 'swamp', icon: 'swamp', unlockedAtTh: 12, recommendedPower: 5000, lootReward: { gold: 220000, elixir: 220000, gems: 80 },
        name: { en: 'Valley of Bones', ar: 'وادي العظام', es: 'Valle de Huesos', pt: 'Vale dos Ossos', tr: 'Kemik Vadisi' },
        desc: { en: 'Ancient battleground haunted by echoes of fallen armies.', ar: 'أرض مقبرة الملوك والجيوش السابقة، تسكنها ذكريات الحروب الكبرى.', es: 'Antiguo campo de batalla lleno de leyendas.', pt: 'Antigo campo de batalha lendário.', tr: 'Eski orduların izlerini taşıyan savaş alanı.' },
        perk: { en: 'Surviving squads gain +10% fury morale.', ar: 'عند سقوط أي فرقة من جنودك، ترتفع معنويات البقية بنسبة +10%.', es: 'Los escuadrones ganan +10% de furia.', pt: 'Esquadrões ganham +10% de fúria.', tr: 'Hayatta kalan birlikler +%10 öfke kazanır.' } },
      { id: 'p19_fog_island', category: 'battlefield', biome: 'mist', icon: 'mist', unlockedAtTh: 13, recommendedPower: 6200, lootReward: { gold: 300000, wood: 200000, elixir: 300000 },
        name: { en: 'Fog Island', ar: 'جزيرة الضباب', es: 'Isla de Niebla', pt: 'Ilha da Névoa', tr: 'Sis Adası' },
        desc: { en: 'Isolated sea isle shrouded in thick mist.', ar: 'جزيرة بحرية معزولة يلفها ضباب كثيف يمنع الرؤية لأكثر من أمتار معدودة.', es: 'Isla aislada cubierta de densa niebla.', pt: 'Ilha isolada envolta em neblina espessa.', tr: 'Yoğun sisle kaplı izole deniz adası.' },
        perk: { en: 'Deployed troops gain 6s mist stealth.', ar: 'قواتك المهاجمة تبدأ متخفية لأول 6 ثوانٍ من النزول.', es: 'Tropas ocultas los primeros 6 segundos.', pt: 'Tropas ficam furtivas nos primeiros 6s.', tr: 'Konuşlanan birlikler 6sn sis gizliliği alır.' } },
      { id: 'p20_dragon_cave', category: 'special', biome: 'volcano', icon: 'flame', unlockedAtTh: 8, recommendedPower: 7500, lootReward: { gold: 500000, elixir: 500000, gems: 500 },
        name: { en: 'Dragon Cave', ar: 'كهف التنين', es: 'Cueva del Dragón', pt: 'Caverna do Dragão', tr: 'Ejderha Mağarası' },
        desc: { en: 'Blazing lair of the Grand Dragon guarding ancient treasures.', ar: 'عرين التنين الأعظم المشتعل، وحش أسطوري يحرس أعظم كنوز العالم القديم.', es: 'Guarida del Gran Dragón y sus tesoros.', pt: 'Covil do Grande Dragão e seus tesouros.', tr: 'Antik hazineleri koruyan Büyük Ejderha ini.' },
        perk: { en: 'Defeating the boss grants 500 Gems.', ar: 'هزيمة التنين تمنح 500 جوهرة وفتح تدريب التنانين النارية بتكلفة مخفضة.', es: 'Derrotar al jefe otorga 500 Gemas.', pt: 'Derrotar o chefe concede 500 Gemas.', tr: 'Patronu yenmek 500 Elmas kazandırır.' },
        boss: { id: 'grand_dragon', hp: 35000, damage: 650 } },
      { id: 'p21_hidden_gem_mine', category: 'special', biome: 'volcano', icon: 'gems', unlockedAtTh: 7, recommendedPower: 3500, lootReward: { gems: 250, gold: 100000 },
        name: { en: 'Hidden Gem Mine', ar: 'منجم الجواهر الخفي', es: 'Mina de Gemas Oculta', pt: 'Mina Oculta de Gemas', tr: 'Gizli Elmas Madeni' },
        desc: { en: 'Deep cavern gleaming with pure emerald and ruby veins.', ar: 'كهف باطني عميق تتلألأ في جدرانه عروق الزمرد والياقوت النقي الصافي.', es: 'Caverna profunda rica en esmeraldas.', pt: 'Caverna profunda com veios de gemas.', tr: 'Saf zümrüt ve yakut damarlarıyla dolu mağara.' },
        perk: { en: 'Bonus +250 Gems plundered on victory.', ar: 'ينتج 25 جوهرة خضراء مجانية كل 12 ساعة بشكل دائم.', es: 'Recompensa de +250 Gemas al ganar.', pt: 'Recompensa de +250 Gemas na vitória.', tr: 'Zaferde +250 bonus Elmas kazandırır.' } },
      { id: 'p22_treasury_of_kings', category: 'special', biome: 'desert', icon: 'gold', unlockedAtTh: 9, recommendedPower: 4500, lootReward: { gold: 600000, elixir: 400000 },
        name: { en: 'Treasury of Kings', ar: 'خزينة الملوك', es: 'Tesoro de Reyes', pt: 'Tesouro dos Reis', tr: 'Kralların Hazinesi' },
        desc: { en: 'Subterranean vault housing royal pure gold bullion.', ar: 'قبو ضخم تحت الأرض أودع فيه ملوك الشرق الأوائل سبائك الذهب الخالص.', es: 'Bóveda subterránea con lingotes reales.', pt: 'Cofre subterrâneo com barras de ouro.', tr: 'Kraliyet altın külçelerinin korunduğu yeraltı mahzeni.' },
        perk: { en: 'Protects 50% of stored loot from raiders.', ar: 'يحمي 50% من جميع مواردك المخزنة من النهب في أي هجوم.', es: 'Protege 50% del botín almacenado.', pt: 'Protege 50% dos recursos contra saques.', tr: 'Depolanan ganimetin %50 kısmını korur.' } },
      { id: 'p23_pirate_island', category: 'special', biome: 'oasis', icon: 'swords', unlockedAtTh: 11, recommendedPower: 5500, lootReward: { gold: 400000, wood: 350000, elixir: 350000 },
        name: { en: 'Corsair Cove', ar: 'جزيرة القراصنة', es: 'Isla Corsaria', pt: 'Ilha Pirata', tr: 'Korsan Koyu' },
        desc: { en: 'Secret harbor staging raids on enemy cargo fleets.', ar: 'مرسى سفن سرية لنهب أساطيل العدو في عرض البحر والاستيلاء على شحناتها.', es: 'Puerto secreto para saquear flotas.', pt: 'Porto secreto para saquear navios.', tr: 'Düşman kargo filolarına baskın düzenlenen gizli liman.' },
        perk: { en: '+35% loot bonus on external raids.', ar: 'نهب إضافي +35% على كل انتصار تحققه في المعارك الخارجية.', es: '+35% botín extra en incursiones.', pt: '+35% saque extra em batalhas.', tr: 'Dış baskınlarda +%35 ekstra ganimet.' } },
      { id: 'p24_throne_of_storms', category: 'special', biome: 'mist', icon: 'lightning', unlockedAtTh: 13, recommendedPower: 7000, lootReward: { elixir: 600000, gems: 300 },
        name: { en: 'Throne of Storms', ar: 'عرش العواصف', es: 'Trono de Tormentas', pt: 'Trono das Tempestades', tr: 'Fırtınalar Tahtı' },
        desc: { en: 'Cloudtop sanctum charging lightning spells with sky fury.', ar: 'هيكل صاعق فوق الغيوم تشحن فيه تعاويذ الصواعق بطاقة سماوية جبارة.', es: 'Santuario que potencia los rayos.', pt: 'Santuário que carrega feitiços de raio.', tr: 'Yıldırım büyülerini gök gücüyle şarj eden tapınak.' },
        perk: { en: '+50% lightning spell damage vs defenses.', ar: 'تعاويذ الصاعقة تضاعف ضررها على الدفاعات بمقدار +50%.', es: '+50% daño de hechizos de rayo.', pt: '+50% dano do feitiço de raio.', tr: 'Savunmalara karşı +%50 yıldırım büyüsü hasarı.' } },
      { id: 'p25_invaders_stronghold', category: 'special', biome: 'volcano', icon: 'crown', unlockedAtTh: 14, recommendedPower: 9000, lootReward: { gold: 1000000, wood: 1000000, iron: 1000000, elixir: 1000000, gems: 1000 },
        name: { en: 'Invaders Stronghold', ar: 'معقل الغزاة', es: 'Bastión Invasor', pt: 'Fortaleza Invasora', tr: 'İstilacı Kalesi' },
        desc: { en: 'Grand barbarian capital requiring a full Nation assault.', ar: 'أعظم معسكر للغزاة البرابرة، الهجوم عليه يتطلب تحالف العشيرة بالكامل.', es: 'Capital bárbara suprema para toda la Nación.', pt: 'Capital bárbara máxima para toda a Nação.', tr: 'Tüm Ulusun saldırısını gerektiren büyük istilacı başkenti.' },
        perk: { en: 'Victory elevates Nation rank and fills treasuries.', ar: 'السيطرة عليه ترفع رتبة العشيرة فوراً وتمنح خزانة القبيلة مليون وحدة من كل مورد.', es: 'Eleva el rango de la Nación y su tesoro.', pt: 'Eleva o ranking da Nação e enche o cofre.', tr: 'Zafer Ulus rütbesini yükseltir ve hazineyi doldurur.' } },
    ];

    const CAMPAIGN_DATA = [
      { id: 1, biome: 'desert', icon: 'desert', enemyThLevel: 2, isRestrictedHeroes: false, earlyBalance: true, rewards: { gold: 12000, elixir: 12000, gems: 15 },
        title: { en: 'Stage 1: Desert Gate', ar: 'المرحلة 1: بوابة الصحراء', es: 'Fase 1: Puerta del Desierto', pt: 'Fase 1: Portão do Deserto', tr: 'Aşama 1: Çöl Kapısı' },
        subtitle: { en: 'First Recon Battle', ar: 'معركة الاستطلاع الأولى', es: 'Primera Batalla', pt: 'Primeira Batalha', tr: 'İlk Keşif Savaşı' },
        story: { en: 'Outer rebel sand outpost. Test your basic brigade breaking early defenses.', ar: 'خط الدفاع الخارجي لحلف المتمردين في الرمال المتحركة. اختبر قواتك الأساسية.', es: 'Puesto exterior rebelde en la arena.', pt: 'Posto avançado rebelde nas dunas.', tr: 'Dış isyancı kum karakolu. Temel birliğini test et.' },
        challenge: { en: 'Balanced opener — enemy tower HP & DMG halved (-50%).', ar: 'بداية متوازنة — صحة وضرر أبراج العدو مخفضة بنسبة 50%.', es: 'Inicio equilibrado — torres enemigas al 50%.', pt: 'Início equilibrado — torres inimigas em 50%.', tr: 'Dengeli başlangıç — düşman kuleleri %50 zayıflatıldı.' } },
      { id: 2, biome: 'oasis', icon: 'oasis', enemyThLevel: 3, isRestrictedHeroes: false, earlyBalance: true, rewards: { gold: 20000, elixir: 20000, gems: 20 },
        title: { en: 'Stage 2: Oasis of Shadows', ar: 'المرحلة 2: واحة الظلال', es: 'Fase 2: Oasis de Sombras', pt: 'Fase 2: Oásis das Sombras', tr: 'Aşama 2: Gölgeler Vahası' },
        subtitle: { en: 'Siege of the Vital Wells', ar: 'حصار الآبار الحيوية', es: 'Asedio a los Pozos', pt: 'Cerco aos Poços', tr: 'Hayati Kuyular Kuşatması' },
        story: { en: 'Strategic water hub guarded by linked archer towers.', ar: 'منجم مائي استراتيجي محمي بأبراج الرماة المترابطة.', es: 'Oasis protegido por torres de arqueras.', pt: 'Oásis protegido por torres arqueiras.', tr: 'Okçu kuleleriyle korunan stratejik su vahası.' },
        challenge: { en: 'Balanced early stage (-50% tower HP/DMG). Watch crossfire.', ar: 'مرحلة تمهيدية متوازنة (-50% قوة الأبراج). راقب الرماة.', es: 'Fase temprana equilibrada (-50% poder de torres).', pt: 'Fase inicial equilibrada (-50% poder de torres).', tr: 'Dengeli erken aşama (-%50 kule gücü).' } },
      { id: 3, biome: 'meadow', icon: 'shield', enemyThLevel: 4, isRestrictedHeroes: false, earlyBalance: true, rewards: { gold: 35000, elixir: 25000, iron: 15000, gems: 25 },
        title: { en: 'Stage 3: Granite Fort', ar: 'المرحلة 3: حصن الجرانيت', es: 'Fase 3: Fuerte Granito', pt: 'Fase 3: Forte Granito', tr: 'Aşama 3: Granit Kalesi' },
        subtitle: { en: 'Breaching Stone Walls', ar: 'اختراق الجدران الصخرية', es: 'Romper Murallas', pt: 'Rompendo Muralhas', tr: 'Taş Surları Aşma' },
        story: { en: 'Double stone walls and heavy cannons guard iron vaults.', ar: 'أسوار صخرية مزدوجة ومدافع ثقيلة تحرس مخازن الحديد الملكية.', es: 'Murallas dobles y cañones protegen el hierro.', pt: 'Muralhas duplas protegem os cofres de ferro.', tr: 'Çift taş surlar ve ağır toplar demir mahzenini korur.' },
        challenge: { en: 'Balanced start (-50% tower HP/DMG). Bring siege or rams.', ar: 'توازن مبكر (-50% صحة وضرر الأبراج). جهز آلات الحصار.', es: 'Inicio equilibrado (-50% poder de torres). Usa asedio.', pt: 'Início equilibrado (-50% poder de torres). Use cerco.', tr: 'Dengeli başlangıç (-%50 kule gücü). Kuşatma getir.' } },
      { id: 4, biome: 'swamp', icon: 'swamp', enemyThLevel: 5, isRestrictedHeroes: false, earlyBalance: false, rewards: { gold: 48000, elixir: 48000, iron: 20000, gems: 30 },
        title: { en: 'Stage 4: Serpent Swamp', ar: 'المرحلة 4: مستنقع الأفاعي', es: 'Fase 4: Pantano Serpiente', pt: 'Fase 4: Pântano das Cobras', tr: 'Aşama 4: Yılan Bataklığı' },
        subtitle: { en: 'March Through the Mire', ar: 'الزحف وسط الأوحال', es: 'Marcha en el Lodo', pt: 'Marcha na Lama', tr: 'Çamurda İlerleyiş' },
        story: { en: 'Misty rain-soaked bog hiding central island artillery.', ar: 'أمطار ومستنقع موحل يخفي مدافع الجزيرة الوسطى.', es: 'Pantano lluvioso que oculta la artillería central.', pt: 'Pântano lamacento com artilharia central.', tr: 'Orta ada topçusunu gizleyen yağmurlu bataklık.' },
        challenge: { en: 'Full strength defenders! Coordinate heal & rage spells.', ar: 'دفاعات بقوة كاملة! نسق تعاويذ الشفاء والغضب.', es: '¡Defensores al 100%! Coordina curación y furia.', pt: 'Defensores com força total! Use cura e fúria.', tr: 'Tam güç savunma! İyileştirme ve öfke büyülerini kullan.' } },
      { id: 5, biome: 'volcano', icon: 'flame', enemyThLevel: 6, isRestrictedHeroes: true, earlyBalance: false, rewards: { gold: 75000, elixir: 75000, iron: 35000, gems: 50 },
        title: { en: 'Stage 5: Fire Pass (No Heroes)', ar: 'المرحلة 5: ممر النار - حظر الأبطال', es: 'Fase 5: Paso de Fuego (Sin Héroes)', pt: 'Fase 5: Passo de Fogo (Sem Heróis)', tr: 'Aşama 5: Ateş Geçidi (Kahramansız)' },
        subtitle: { en: 'Trial of Field Discipline', ar: 'امتحان الشجاعة الميداني', es: 'Prueba de Disciplina', pt: 'Prova de Disciplina', tr: 'Saha Disiplini Sınavı' },
        story: { en: 'Scorching volcanic field blocks all heroes from entering battle.', ar: 'حقل طاقي ملتهب يمنع الأبطال من التدخل. اعتمد على القوات والتعاويذ.', es: 'Campo volcánico que prohíbe la entrada de héroes.', pt: 'Campo vulcânico que impede a entrada de heróis.', tr: 'Yanan volkanik alan tüm kahramanların girişini engeller.' },
        challenge: { en: 'HEROES PROHIBITED! Victory relies strictly on troops, siege & spells.', ar: 'الأبطال محظورون! الاعتماد فقط على القوات والتعاويذ وآلات الحصار.', es: '¡HÉROES PROHIBIDOS! Solo tropas, asedio y hechizos.', pt: 'HERÓIS PROIBIDOS! Apenas tropas, cerco e feitiços.', tr: 'KAHRAMANLAR YASAK! Yalnızca birlik, kuşatma ve büyü.' } },
      { id: 6, biome: 'mist', icon: 'mist', enemyThLevel: 7, isRestrictedHeroes: false, earlyBalance: false, rewards: { gold: 90000, elixir: 70000, iron: 45000, gems: 60 },
        title: { en: 'Stage 6: Mist Highlands', ar: 'المرحلة 6: مرتفعات الضباب', es: 'Fase 6: Tierras de Niebla', pt: 'Fase 6: Terras da Névoa', tr: 'Aşama 6: Sis Yaylaları' },
        subtitle: { en: 'Combat in Zero Visibility', ar: 'قتال في الرؤية المحجوبة', es: 'Combate en la Niebla', pt: 'Combate na Neblina', tr: 'Görüşsüz Çatışma' },
        story: { en: 'Dense mountain fog cloaks layered defense towers.', ar: 'قمم جبلية يلفها ضباب كثيف يحجب الأبراج المتدرجة.', es: 'Niebla densa que oculta torres defensivas.', pt: 'Neblina densa que oculta torres.', tr: 'Yoğun dağ sisi katmanlı savunma kulelerini gizler.' },
        challenge: { en: 'Layered walls in fog — break frontlines with knights & giants.', ar: 'أسوار متدرجة وسط الضباب — اكسر الصف الأول بالعمالقة.', es: 'Murallas en capas — rompe líneas con gigantes.', pt: 'Muralhas em camadas — use gigantes.', tr: 'Sis içinde katmanlı surlar — devlerle ön hattı kır.' } },
      { id: 7, biome: 'mist', icon: 'cannon', enemyThLevel: 8, isRestrictedHeroes: false, earlyBalance: false, rewards: { gold: 120000, elixir: 110000, iron: 60000, gems: 75 },
        title: { en: 'Stage 7: Steel Citadel', ar: 'المرحلة 7: قلعة الفولاذ', es: 'Fase 7: Ciudadela de Acero', pt: 'Fase 7: Cidadela de Aço', tr: 'Aşama 7: Çelik Hisar' },
        subtitle: { en: 'Heavy Cannon Grid', ar: 'شبكة المدافع الثقيلة', es: 'Red de Cañones', pt: 'Rede de Canhões', tr: 'Ağır Topçu Ağı' },
        story: { en: 'Armored fortress bristling with interlocking cannon batteries.', ar: 'معقل فولاذي محاط ببطاريات مدفعية متداخلة.', es: 'Fortaleza blindada con baterías de cañones.', pt: 'Fortaleza blindada com baterias de canhões.', tr: 'Birbirine bağlı top bataryalarıyla dolu zırhlı kale.' },
        challenge: { en: 'Dense steel cannon batteries — use freeze spells wisely.', ar: 'بطاريات مدافع كثيفة — استخدم تعاويذ التجميد بحكمة.', es: 'Cañones densos — usa hechizos de hielo.', pt: 'Canhões densos — use feitiços de gelo.', tr: 'Yoğun top bataryaları — dondurma büyüsünü akıllıca kullan.' } },
      { id: 8, biome: 'volcano', icon: 'volcano', enemyThLevel: 9, isRestrictedHeroes: false, earlyBalance: false, rewards: { gold: 160000, elixir: 140000, iron: 80000, gems: 90 },
        title: { en: 'Stage 8: Black Dragon Embers', ar: 'المرحلة 8: جمر التنين الأسود', es: 'Fase 8: Brasas del Dragón', pt: 'Fase 8: Brasas do Dragão', tr: 'Aşama 8: Kara Ejder Közü' },
        subtitle: { en: 'Volcanic Magma Bastion', ar: 'حمم البركان الثائر', es: 'Bastión Volcánico', pt: 'Bastião Vulcânico', tr: 'Volkanik Magma Kalesi' },
        story: { en: 'Volcanic citadel forged above glowing magma fissures.', ar: 'قاعدة بركانية مبنية فوق شقوق الحمم المشتعلة.', es: 'Ciudadela construida sobre fisuras de lava.', pt: 'Cidadela sobre fissuras de lava.', tr: 'Parlayan magma yarıklarının üzerine kurulu volkanik kale.' },
        challenge: { en: 'High-heat towers melt frontline tanks rapidly.', ar: 'أبراج شديدة الحرارة — دمرها بسرعة بالتعاويذ.', es: 'Torres de alto daño térmico.', pt: 'Torres de fogo intenso.', tr: 'Yüksek ısılı kuleler ön safları hızla eritir.' } },
      { id: 9, biome: 'snow', icon: 'snow', enemyThLevel: 10, isRestrictedHeroes: false, earlyBalance: false, rewards: { gold: 210000, elixir: 210000, iron: 100000, gems: 120 },
        title: { en: 'Stage 9: Eternal Frost Lair', ar: 'المرحلة 9: عرين الصقيع الأبدي', es: 'Fase 9: Guarida Glacial', pt: 'Fase 9: Covil Glacial', tr: 'Aşama 9: Ebedi Buz İn' },
        subtitle: { en: 'Frozen Northern Stronghold', ar: 'معقل الصقيع الشمالي', es: 'Fortaleza del Norte', pt: 'Fortaleza do Norte', tr: 'Donmuş Kuzey Kalesi' },
        story: { en: 'Snow-buried elite fortress in the deep northern tundra.', ar: 'معقل متجمد في أقصى الشمال تديره نخبة الحرس الجليدي.', es: 'Fortaleza helada en el extremo norte.', pt: 'Fortaleza congelada no extremo norte.', tr: 'Uzak kuzey tundrasında karlarla kaplı seçkin kale.' },
        challenge: { en: 'Frost fortifications have +25% durability.', ar: 'تحصينات جليدية أشد صلابة بنسبة +25%.', es: 'Fortificaciones con +25% resistencia.', pt: 'Fortificações com +25% durabilidade.', tr: 'Buz tahkimatları +%25 dayanıklılığa sahip.' } },
      { id: 10, biome: 'volcano', icon: 'crown', enemyThLevel: 12, isRestrictedHeroes: false, earlyBalance: false, rewards: { gold: 350000, elixir: 350000, iron: 150000, gems: 200 },
        title: { en: 'Stage 10: Immortal Kings', ar: 'المرحلة 10: معركة الملوك الخالدين', es: 'Fase 10: Reyes Inmortales', pt: 'Fase 10: Reis Imortais', tr: 'Aşama 10: Ölümsüz Krallar' },
        subtitle: { en: 'Imperial Capital Showdown', ar: 'معركة الحسم الإمبراطورية', es: 'Batalla Imperial Final', pt: 'Batalha Imperial Final', tr: 'İmparatorluk Başkenti Hesaplaşması' },
        story: { en: 'Imperial capital fortress with concentric walls and elite crossfire.', ar: 'عاصمة الحلف الإمبراطوري المحمية بتحصينات دائرية وقاعة قيادة جبارة.', es: 'Capital imperial con murallas concéntricas.', pt: 'Capital imperial com muralhas concêntricas.', tr: 'Eşmerkezli surlara sahip imparatorluk başkenti.' },
        challenge: { en: 'Ultimate test: TH Lv.12 citadel & maximum defenses.', ar: 'أقصى تحدٍ استراتيجي: قاعة قيادة م12 ونيران متقاطعة.', es: 'Desafío supremo: Ayuntamiento Nv.12.', pt: 'Desafio supremo: Centro Nv.12.', tr: 'Nihai sınav: KB Sv.12 ve tam savunma ağı.' } },
    ];

    function generateMissionBase(spec) {
      const thLv = clampNum(spec.thLevel || 3, 1, 14);
      const earlyMult = spec.earlyBalance ? 0.5 : 1.0;
      const seedStr = String(spec.id || 'mission');
      let hash = 2166136261;
      for (let i = 0; i < seedStr.length; i++) {
        hash ^= seedStr.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      function nextRand() {
        hash ^= hash << 13;
        hash ^= hash >>> 17;
        hash ^= hash << 5;
        return ((hash >>> 0) % 10000) / 10000;
      }

      const bldgs = [];
      const thHp = Math.round(1800 + thLv * 520);
      bldgs.push({
        id: seedStr + '-th',
        type: 'townhall',
        level: thLv,
        x: 0,
        z: 0,
        hp: thHp,
        maxHp: thHp,
      });

      const cannonCount = clampNum(2 + Math.floor(thLv / 2), 2, 6);
      const archerCount = clampNum(2 + Math.floor(thLv / 2), 2, 6);
      const radiusInner = 5.5;
      const totalDefs = cannonCount + archerCount;

      for (let i = 0; i < totalDefs; i++) {
        const isCannon = i % 2 === 0 && (i / 2) < cannonCount;
        const type = isCannon ? 'cannon' : 'archer_tower';
        const angle = (i / totalDefs) * Math.PI * 2 + (nextRand() - 0.5) * 0.25;
        const dist = radiusInner + (i % 2) * 2.2;
        const gx = Math.round(Math.cos(angle) * dist);
        const gz = Math.round(Math.sin(angle) * dist);
        const defLv = clampNum(Math.ceil(thLv * 0.75), 1, 12);
        const baseHp = (isCannon ? 680 : 620) + defLv * 140;
        const finalHp = Math.max(120, Math.round(baseHp * earlyMult));
        bldgs.push({
          id: seedStr + '-d' + i,
          type: type,
          level: defLv,
          x: gx,
          z: gz,
          hp: finalHp,
          maxHp: finalHp,
          dmgScale: earlyMult,
        });
      }

      const econTypes = ['gold_mine', 'elixir_pump', 'gold_mine', 'elixir_pump'];
      for (let i = 0; i < econTypes.length; i++) {
        const angle = (i / econTypes.length) * Math.PI * 2 + 0.65;
        const dist = 9.5 + (i % 2) * 1.5;
        const eLv = clampNum(Math.ceil(thLv * 0.8), 1, 12);
        const eHp = Math.round(520 + eLv * 110);
        bldgs.push({
          id: seedStr + '-e' + i,
          type: econTypes[i],
          level: eLv,
          x: Math.round(Math.cos(angle) * dist),
          z: Math.round(Math.sin(angle) * dist),
          hp: eHp,
          maxHp: eHp,
        });
      }

      const wallLv = clampNum(Math.ceil(thLv * 0.7), 1, WALL_MAX_LEVEL);
      const r1 = 4.5 + Math.min(3, Math.floor(thLv / 3));
      const walls = buildWallRing(seedStr + '-w', -r1, -r1, r1, r1, wallLv, function(x, z) {
        return (Math.abs(x) <= 0.6 && z === r1) || (Math.abs(z) <= 0.6 && x === -r1);
      });

      return {
        id: seedStr,
        modeKind: spec.modeKind || 'campaign',
        missionId: spec.id,
        titleMap: spec.titleMap,
        biome: spec.biome || 'meadow',
        earlyBalance: !!spec.earlyBalance,
        isRestrictedHeroes: !!spec.isRestrictedHeroes,
        trophies: 12 + thLv * 4,
        loot: Object.assign({ gold: 0, wood: 0, iron: 0, elixir: 0, gems: 0 }, spec.loot || {}),
        xpReward: 40 + thLv * 20,
        buildings: bldgs.concat(walls),
      };
    }

    // =========================================================================
    // CRAZYGAMES SDK V3 WRAPPER (Graceful No-Op Outside Portal)
    // =========================================================================
    const PlatformSDK = {
      available: false,
      initialized: false,
      gameplayActive: false,
      loadingActive: false,
      adInFlight: false,
      init: function() {
        if (this.initialized) return Promise.resolve(this.available);
        this.initialized = true;
        try {
          if (window.CrazyGames && window.CrazyGames.SDK && typeof window.CrazyGames.SDK.init === 'function') {
            return window.CrazyGames.SDK.init()
              .then(function() { PlatformSDK.available = true; return true; })
              .catch(function() { PlatformSDK.available = false; return false; });
          }
        } catch (e) {}
        return Promise.resolve(false);
      },
      loadingStart: function() {
        if (this.loadingActive) return;
        this.loadingActive = true;
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game) {
            window.CrazyGames.SDK.game.loadingStart();
          }
        } catch (e) {}
      },
      loadingStop: function() {
        if (!this.loadingActive) return;
        this.loadingActive = false;
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game) {
            window.CrazyGames.SDK.game.loadingStop();
          }
        } catch (e) {}
      },
      gameplayStart: function() {
        if (this.gameplayActive) return;
        this.gameplayActive = true;
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game) {
            window.CrazyGames.SDK.game.gameplayStart();
          }
        } catch (e) {}
      },
      gameplayStop: function() {
        if (!this.gameplayActive) return;
        this.gameplayActive = false;
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game) {
            window.CrazyGames.SDK.game.gameplayStop();
          }
        } catch (e) {}
      },
      happytime: function() {
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game) {
            window.CrazyGames.SDK.game.happytime();
          }
        } catch (e) {}
      },
      requestRewardedAd: function(onBeforeAd, onRewardGranted, onAfterAd) {
        if (this.adInFlight) return Promise.resolve(false);
        this.adInFlight = true;
        const finish = function() {
          PlatformSDK.adInFlight = false;
          if (onAfterAd) onAfterAd();
        };
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.ad) {
            let rewarded = false;
            return new Promise(function(resolve) {
              window.CrazyGames.SDK.ad.requestAd('rewarded', {
                adStarted: function() { if (onBeforeAd) onBeforeAd(); },
                adFinished: function() {
                  rewarded = true;
                  if (onRewardGranted) onRewardGranted();
                  finish();
                  resolve(true);
                },
                adError: function() {
                  finish();
                  resolve(rewarded);
                },
              });
            });
          }
        } catch (e) {}
        // Standalone offline fallback: short simulated preview when not on portal
        if (onBeforeAd) onBeforeAd();
        return new Promise(function(resolve) {
          setTimeout(function() {
            if (onRewardGranted) onRewardGranted();
            finish();
            resolve(true);
          }, 900);
        });
      },
      requestMidgameAd: function(onBeforeAd, onAfterAd) {
        if (this.adInFlight) return Promise.resolve();
        try {
          if (this.available && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.ad) {
            this.adInFlight = true;
            return new Promise(function(resolve) {
              window.CrazyGames.SDK.ad.requestAd('midgame', {
                adStarted: function() { if (onBeforeAd) onBeforeAd(); },
                adFinished: function() { PlatformSDK.adInFlight = false; if (onAfterAd) onAfterAd(); resolve(); },
                adError: function() { PlatformSDK.adInFlight = false; if (onAfterAd) onAfterAd(); resolve(); },
              });
            });
          }
        } catch (e) {}
        return Promise.resolve();
      },
    };

    function detectMobileDevice() {
      const ua = navigator.userAgent || '';
      const hasTouch = typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 0;
      return /Mobi|Android|iPhone|iPad|iPod/i.test(ua) || (hasTouch && window.innerWidth < 1024);
    }

    function getTodayDateKey() {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function getDefaultState() {
      const initLang = typeof window.__INIT_LANG__ === 'string' && LOCALES[window.__INIT_LANG__] ? window.__INIT_LANG__ : 'en';
      return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: Date.now(),
        lang: initLang,
        quality: detectMobileDevice() ? 'medium' : 'high',
        autoSync: false,
        resources: { gold: 4500, elixir: 3600, wood: 2800, gems: 350 },
        trophies: 120,
        xp: 120,
        level: 2,
        selectedHero: 'navigator',
        buildings: INITIAL_BUILDINGS.map(function(b) { return Object.assign({}, b); }),
        buildTasks: [],
        armyCamp: { barbarian: 12, archer: 8, giant: 3, dragon: 1 },
        spells: { rage: 2, heal: 2, freeze: 2 },
        siege: { catapult: 1 },
        trainQueue: [],
        adStats: { day: getTodayDateKey(), count: 0, lastAt: 0 },
        tutorialDone: false,
        campaignProgress: {},
        conqueredPlaces: {},
        nation: null,
      };
    }

    function snapCoordForType(type, val) {
      const size = BUILDING_SIZES[type] || 2;
      const clamped = Math.max(-HALF_GRID + 1, Math.min(HALF_GRID - 1, val));
      if (size % 2 === 1) return Math.floor(clamped) + 0.5;
      return Math.round(clamped);
    }

    function sanitizeLoadedState(raw) {
      const def = getDefaultState();
      if (!raw || typeof raw !== 'object') return def;
      const safeNum = function(v, fb, minV) {
        return typeof v === 'number' && isFinite(v) && !isNaN(v) ? Math.max(minV || 0, v) : fb;
      };
      const res = raw.resources && typeof raw.resources === 'object' ? raw.resources : {};
      const buildingsRaw = Array.isArray(raw.buildings) && raw.buildings.length > 0 ? raw.buildings : def.buildings;
      const validTypes = ['townhall', 'gold_mine', 'elixir_pump', 'archer_tower', 'cannon', 'wall'];
      const buildings = buildingsRaw
        .filter(function(b) { return b && typeof b === 'object' && validTypes.indexOf(b.type) !== -1; })
        .map(function(b, idx) {
          const maxHp = safeNum(b.maxHp, b.type === 'wall' ? 420 : 800, 100);
          const rawX = typeof b.x === 'number' && isFinite(b.x) ? b.x : 0;
          const rawZ = typeof b.z === 'number' && isFinite(b.z) ? b.z : 0;
          const maxLvl = b.type === 'wall' ? WALL_MAX_LEVEL : 20;
          return {
            id: typeof b.id === 'string' && b.id ? b.id : 'b-restored-' + idx,
            type: b.type,
            level: Math.max(1, Math.min(maxLvl, Math.round(safeNum(b.level, 1, 1)))),
            x: snapCoordForType(b.type, rawX),
            z: snapCoordForType(b.type, rawZ),
            hp: Math.min(maxHp, safeNum(b.hp, maxHp, 1)),
            maxHp: maxHp,
          };
        });
      const safeBuildings = buildings.length > 0 ? buildings : def.buildings;

      const campRaw = raw.armyCamp && typeof raw.armyCamp === 'object' ? raw.armyCamp : {};
      const armyCamp = {
        barbarian: Math.round(safeNum(campRaw.barbarian, def.armyCamp.barbarian, 0)),
        archer: Math.round(safeNum(campRaw.archer, def.armyCamp.archer, 0)),
        giant: Math.round(safeNum(campRaw.giant, def.armyCamp.giant, 0)),
        dragon: Math.round(safeNum(campRaw.dragon, def.armyCamp.dragon, 0)),
      };

      const spRaw = raw.spells && typeof raw.spells === 'object' ? raw.spells : {};
      const spells = {
        rage: Math.round(safeNum(spRaw.rage, def.spells.rage, 0)),
        heal: Math.round(safeNum(spRaw.heal, def.spells.heal, 0)),
        freeze: Math.round(safeNum(spRaw.freeze, def.spells.freeze, 0)),
      };

      const sgRaw = raw.siege && typeof raw.siege === 'object' ? raw.siege : {};
      const siege = {
        catapult: Math.round(safeNum(sgRaw.catapult, def.siege.catapult, 0)),
      };

      const heroValid = HEROES_DATA.some(function(h) { return h.id === raw.selectedHero; });
      const tasksRaw = Array.isArray(raw.buildTasks) ? raw.buildTasks : [];
      const seenB = {};
      const buildTasks = tasksRaw
        .filter(function(tk) {
          if (!tk || typeof tk.buildingId !== 'string' || seenB[tk.buildingId]) return false;
          if (!safeBuildings.some(function(b) { return b.id === tk.buildingId; })) return false;
          seenB[tk.buildingId] = true;
          return true;
        })
        .slice(0, BUILDERS)
        .map(function(tk) {
          const start = safeNum(tk.startedAt, Date.now(), 0);
          const rawEnd = safeNum(tk.endsAt, start + 10000, start);
          return {
            buildingId: tk.buildingId,
            kind: tk.kind === 'construct' ? 'construct' : 'upgrade',
            startedAt: start,
            endsAt: Math.min(rawEnd, start + MAX_BUILD_MS),
          };
        });

      const queueRaw = Array.isArray(raw.trainQueue) ? raw.trainQueue : [];
      const trainQueue = queueRaw
        .filter(function(q) { return q && typeof q.id === 'string' && (q.category === 'troop' || q.category === 'spell' || q.category === 'siege'); })
        .slice(0, 24)
        .map(function(q, idx) {
          return {
            uid: typeof q.uid === 'string' ? q.uid : 'tq-' + idx + '-' + Date.now(),
            category: q.category,
            id: q.id,
            durationMs: safeNum(q.durationMs, 4000, 1000),
            startedAt: safeNum(q.startedAt, Date.now(), 0),
            endsAt: safeNum(q.endsAt, Date.now() + 4000, 0),
            costGold: safeNum(q.costGold, 0, 0),
            costElixir: safeNum(q.costElixir, 0, 0),
            costWood: safeNum(q.costWood, 0, 0),
          };
        });

      const today = getTodayDateKey();
      const adRaw = raw.adStats && typeof raw.adStats === 'object' ? raw.adStats : {};
      const adStats = adRaw.day === today
        ? { day: today, count: Math.min(DAILY_AD_CAP, Math.round(safeNum(adRaw.count, 0, 0))), lastAt: safeNum(adRaw.lastAt, 0, 0) }
        : { day: today, count: 0, lastAt: 0 };

      const qVal = raw.quality === 'low' || raw.quality === 'medium' || raw.quality === 'high' ? raw.quality : def.quality;
      const langVal = typeof raw.lang === 'string' && LOCALES[raw.lang] ? raw.lang : def.lang;

      const campProg = {};
      if (raw.campaignProgress && typeof raw.campaignProgress === 'object') {
        Object.keys(raw.campaignProgress).forEach(function(k) {
          const item = raw.campaignProgress[k];
          if (item && typeof item === 'object') {
            campProg[String(k)] = {
              stars: Math.max(0, Math.min(3, Math.round(safeNum(item.stars, 0, 0)))),
              completed: Boolean(item.completed),
              bestPct: Math.max(0, Math.min(100, Math.round(safeNum(item.bestPct, 0, 0)))),
            };
          }
        });
      }

      const conqPlaces = {};
      if (raw.conqueredPlaces && typeof raw.conqueredPlaces === 'object') {
        Object.keys(raw.conqueredPlaces).forEach(function(k) {
          const item = raw.conqueredPlaces[k];
          if (item && typeof item === 'object') {
            conqPlaces[String(k)] = {
              stars: Math.max(0, Math.min(3, Math.round(safeNum(item.stars, 0, 0)))),
              conquered: Boolean(item.conquered),
            };
          }
        });
      }

      let cleanNation = null;
      if (raw.nation && typeof raw.nation === 'object' && typeof raw.nation.name === 'string' && raw.nation.name.trim()) {
        cleanNation = {
          id: typeof raw.nation.id === 'string' && raw.nation.id ? raw.nation.id : 'nat-' + Date.now(),
          name: raw.nation.name.slice(0, 32),
          tag: typeof raw.nation.tag === 'string' ? raw.nation.tag.slice(0, 5).toUpperCase() : 'BW',
          desc: typeof raw.nation.desc === 'string' ? raw.nation.desc.slice(0, 120) : '',
          primaryColor: typeof raw.nation.primaryColor === 'string' ? raw.nation.primaryColor : '#1e3a8a',
          accentColor: typeof raw.nation.accentColor === 'string' ? raw.nation.accentColor : '#f59e0b',
          emblemDataUrl: typeof raw.nation.emblemDataUrl === 'string' && raw.nation.emblemDataUrl.indexOf('data:image/') === 0
            ? raw.nation.emblemDataUrl.slice(0, 65000) : '',
          membersCount: Math.max(1, Math.round(safeNum(raw.nation.membersCount, 1, 1))),
          ownerUid: typeof raw.nation.ownerUid === 'string' ? raw.nation.ownerUid : '',
          updatedAt: safeNum(raw.nation.updatedAt, Date.now(), 0),
        };
      }

      return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: safeNum(raw.updatedAt, Date.now(), 0),
        lang: langVal,
        quality: qVal,
        autoSync: Boolean(raw.autoSync),
        resources: {
          gold: Math.round(safeNum(res.gold, def.resources.gold, 0)),
          elixir: Math.round(safeNum(res.elixir, def.resources.elixir, 0)),
          wood: Math.round(safeNum(res.wood, def.resources.wood, 0)),
          gems: Math.round(safeNum(res.gems, def.resources.gems, 0)),
        },
        trophies: Math.round(safeNum(raw.trophies, def.trophies, 0)),
        xp: Math.round(safeNum(raw.xp, def.xp, 0)),
        level: Math.max(1, Math.round(safeNum(raw.level, def.level, 1))),
        selectedHero: heroValid ? raw.selectedHero : def.selectedHero,
        buildings: safeBuildings,
        buildTasks: buildTasks,
        armyCamp: armyCamp,
        spells: spells,
        siege: siege,
        trainQueue: trainQueue,
        adStats: adStats,
        tutorialDone: Boolean(raw.tutorialDone),
        campaignProgress: campProg,
        conqueredPlaces: conqPlaces,
        nation: cleanNation,
      };
    }

    function extractCloudSavePayload(st) {
      const clean = sanitizeLoadedState(st);
      return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: clean.updatedAt || Date.now(),
        lang: clean.lang,
        quality: clean.quality,
        autoSync: clean.autoSync,
        resources: clean.resources,
        trophies: clean.trophies,
        xp: clean.xp,
        level: clean.level,
        selectedHero: clean.selectedHero,
        buildings: clean.buildings,
        buildTasks: clean.buildTasks,
        armyCamp: clean.armyCamp,
        spells: clean.spells,
        siege: clean.siege,
        trainQueue: clean.trainQueue,
        adStats: clean.adStats,
        tutorialDone: clean.tutorialDone,
        campaignProgress: clean.campaignProgress,
        conqueredPlaces: clean.conqueredPlaces,
        nation: clean.nation,
      };
    }

    function statesMeaningfullyDiffer(a, b) {
      if (!a || !b) return true;
      return (
        a.level !== b.level ||
        a.xp !== b.xp ||
        a.trophies !== b.trophies ||
        a.resources.gold !== b.resources.gold ||
        a.resources.elixir !== b.resources.elixir ||
        a.resources.wood !== b.resources.wood ||
        a.buildings.length !== b.buildings.length ||
        a.selectedHero !== b.selectedHero
      );
    }

    // =========================================================================
    // PROCEDURAL WEB AUDIO SOUND EFFECTS (NO BACKGROUND MUSIC, MASTER GAIN)
    // =========================================================================
    const SoundFX = {
      ctx: null,
      masterGain: null,
      muted: false,
      lastPlayed: {},
      unlock: function() {
        try {
          if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) {
              this.ctx = new AC();
              this.masterGain = this.ctx.createGain();
              this.masterGain.gain.value = this.muted ? 0 : 0.85;
              this.masterGain.connect(this.ctx.destination);
            }
          }
          if (this.ctx && this.ctx.state === 'suspended' && !this.muted && !PlatformSDK.adInFlight) {
            this.ctx.resume();
          }
        } catch (e) {}
      },
      setMuted: function(val) {
        this.muted = Boolean(val);
        if (this.masterGain && this.ctx) {
          try {
            this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.85, this.ctx.currentTime);
          } catch (e) {}
        }
      },
      suspend: function() {
        try { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend(); } catch (e) {}
      },
      resume: function() {
        try { if (this.ctx && this.ctx.state === 'suspended' && !this.muted && !PlatformSDK.adInFlight) this.ctx.resume(); } catch (e) {}
      },
      canPlay: function(tag, minGapMs) {
        const now = performance.now();
        if (this.lastPlayed[tag] && now - this.lastPlayed[tag] < (minGapMs || 45)) return false;
        this.lastPlayed[tag] = now;
        return true;
      },
      tone: function(freq, dur, type, vol, endFreq) {
        if (this.muted || PlatformSDK.adInFlight) return;
        this.unlock();
        if (!this.ctx || !this.masterGain) return;
        try {
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type || 'sine';
          osc.frequency.setValueAtTime(freq, now);
          if (endFreq) {
            osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + dur);
          }
          gain.gain.setValueAtTime(vol || 0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + dur);
        } catch (e) {}
      },
      click: function() { if (this.canPlay('click', 35)) this.tone(620, 0.055, 'triangle', 0.06, 420); },
      build: function() {
        if (!this.canPlay('build', 80)) return;
        this.tone(190, 0.09, 'square', 0.07, 110);
        setTimeout(function() { SoundFX.tone(320, 0.12, 'triangle', 0.08, 480); }, 90);
      },
      sword: function() { if (this.canPlay('sword', 65)) this.tone(920, 0.075, 'sawtooth', 0.045, 240); },
      arrow: function() { if (this.canPlay('arrow', 65)) this.tone(1320, 0.07, 'triangle', 0.04, 520); },
      cannon: function() { if (this.canPlay('cannon', 110)) this.tone(145, 0.19, 'sawtooth', 0.1, 42); },
      wallBreak: function() {
        if (!this.canPlay('wallBreak', 100)) return;
        this.tone(160, 0.22, 'square', 0.09, 48);
        setTimeout(function() { SoundFX.tone(95, 0.2, 'sawtooth', 0.08, 34); }, 60);
      },
      explosion: function() {
        if (!this.canPlay('explosion', 110)) return;
        this.tone(120, 0.28, 'sawtooth', 0.12, 34);
        this.tone(75, 0.32, 'triangle', 0.1, 28);
      },
      spell: function(kind) {
        if (!this.canPlay('spell', 80)) return;
        if (kind === 'freeze') {
          this.tone(980, 0.22, 'sine', 0.07, 1480);
          setTimeout(function() { SoundFX.tone(1240, 0.18, 'triangle', 0.05, 880); }, 70);
        } else if (kind === 'heal') {
          this.tone(440, 0.2, 'sine', 0.07, 660);
          setTimeout(function() { SoundFX.tone(660, 0.22, 'sine', 0.07, 880); }, 85);
        } else {
          this.tone(310, 0.22, 'sawtooth', 0.08, 690);
          setTimeout(function() { SoundFX.tone(520, 0.2, 'triangle', 0.06, 940); }, 70);
        }
      },
      heroPower: function() {
        if (!this.canPlay('hero', 150)) return;
        this.tone(240, 0.35, 'sawtooth', 0.11, 680);
        setTimeout(function() { SoundFX.tone(520, 0.3, 'triangle', 0.09, 1040); }, 100);
      },
      adReward: function() {
        [523.25, 659.25, 783.99, 1046.5].forEach(function(n, idx) {
          setTimeout(function() { SoundFX.tone(n, 0.18, 'triangle', 0.08); }, idx * 75);
        });
      },
      victory: function() {
        [523.25, 659.25, 783.99, 1046.5].forEach(function(n, idx) {
          setTimeout(function() { SoundFX.tone(n, 0.24, 'triangle', 0.09); }, idx * 110);
        });
      },
      defeat: function() {
        [349.23, 293.66, 220.0].forEach(function(n, idx) {
          setTimeout(function() { SoundFX.tone(n, 0.28, 'sawtooth', 0.07); }, idx * 150);
        });
      },
    };

    // =========================================================================
    // THREE.JS PROCEDURAL CANVAS TEXTURES, BEVELED GEOMETRY & SHARED MATERIALS
    // =========================================================================
    const texCache = {};
    const matCache = {};
    let maxAnisoSetting = 4;

    function seededHash2D(x, y, seed) {
      const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
      return n - Math.floor(n);
    }

    function createCanvasTexture(type, repeatX, repeatY) {
      const rx = repeatX || 1;
      const ry = repeatY || 1;
      const cacheKey = type + '_' + rx + '_' + ry;
      if (texCache[cacheKey]) return texCache[cacheKey];

      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');

      if (type === 'grass') {
        ctx.fillStyle = '#2d6a32';
        ctx.fillRect(0, 0, size, size);
        // Organic patch mottling
        for (let py = 0; py < size; py += 8) {
          for (let px = 0; px < size; px += 8) {
            const v = seededHash2D(px, py, 1);
            const gVal = 92 + Math.floor(v * 36);
            const rVal = 36 + Math.floor(v * 20);
            const bVal = 38 + Math.floor(v * 14);
            ctx.fillStyle = 'rgb(' + rVal + ',' + gVal + ',' + bVal + ')';
            ctx.fillRect(px, py, 8, 8);
          }
        }
        // Subtle Clash-style lush turf blades & clover specks
        for (let i = 0; i < 650; i++) {
          const x = seededHash2D(i, 1, 3) * size;
          const y = seededHash2D(1, i, 7) * size;
          const h = 4 + seededHash2D(i, i, 11) * 7;
          ctx.strokeStyle = i % 3 === 0 ? 'rgba(134, 239, 172, 0.28)' : (i % 3 === 1 ? 'rgba(20, 83, 45, 0.38)' : 'rgba(74, 222, 128, 0.22)');
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + (i % 2 === 0 ? 2 : -2), y - h * 0.6, x + (i % 2 === 0 ? 3 : -3), y - h);
          ctx.stroke();
        }
        // Subtle warm soil/pebble speckles
        for (let i = 0; i < 90; i++) {
          const x = seededHash2D(i, 9, 19) * size;
          const y = seededHash2D(9, i, 23) * size;
          ctx.fillStyle = 'rgba(161, 130, 82, 0.16)';
          ctx.fillRect(x, y, 2.5, 2.5);
        }
      } else if (type === 'dirt') {
        ctx.fillStyle = '#8b633c';
        ctx.fillRect(0, 0, size, size);
        for (let py = 0; py < size; py += 6) {
          for (let px = 0; px < size; px += 6) {
            const v = seededHash2D(px, py, 31);
            const r = 122 + Math.floor(v * 34);
            const g = 86 + Math.floor(v * 26);
            const b = 50 + Math.floor(v * 20);
            ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            ctx.fillRect(px, py, 6, 6);
          }
        }
        // Packed path pebbles & gritty wear
        for (let i = 0; i < 220; i++) {
          const x = seededHash2D(i, 4, 41) * size;
          const y = seededHash2D(4, i, 43) * size;
          const rad = 1.5 + seededHash2D(i, i, 47) * 3.5;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(214, 180, 132, 0.34)' : 'rgba(69, 41, 18, 0.35)';
          ctx.beginPath();
          ctx.ellipse(x, y, rad, rad * 0.72, i * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (type === 'brick') {
        ctx.fillStyle = '#3a241b';
        ctx.fillRect(0, 0, size, size);
        const rows = 8;
        const cols = 4;
        const bh = size / rows;
        const bw = size / cols;
        for (let r = 0; r < rows; r++) {
          const off = (r % 2) * (bw * 0.5);
          for (let c = -1; c <= cols; c++) {
            const bx = c * bw + off + 2;
            const by = r * bh + 2;
            const v = seededHash2D(c + 5, r + 3, 59);
            const cr = 152 + Math.floor(v * 38);
            const cg = 54 + Math.floor(v * 26);
            const cb = 36 + Math.floor(v * 18);
            ctx.fillStyle = 'rgb(' + cr + ',' + cg + ',' + cb + ')';
            ctx.fillRect(bx, by, bw - 4, bh - 4);
            ctx.fillStyle = 'rgba(255, 220, 185, 0.18)';
            ctx.fillRect(bx, by, bw - 4, 3);
            ctx.fillStyle = 'rgba(25, 10, 8, 0.25)';
            ctx.fillRect(bx, by + bh - 7, bw - 4, 3);
          }
        }
      } else if (type === 'wood') {
        ctx.fillStyle = '#6c3814';
        ctx.fillRect(0, 0, size, size);
        const planks = 6;
        const pw = size / planks;
        for (let p = 0; p < planks; p++) {
          const x0 = p * pw;
          const tone = seededHash2D(p, 1, 71);
          const r = 98 + Math.floor(tone * 36);
          const g = 50 + Math.floor(tone * 24);
          const b = 19 + Math.floor(tone * 12);
          ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
          ctx.fillRect(x0 + 1, 0, pw - 2, size);
          // Wood grain waves
          for (let gIdx = 0; gIdx < 7; gIdx++) {
            const gx = x0 + 4 + (gIdx / 7) * (pw - 8);
            ctx.strokeStyle = gIdx % 2 === 0 ? 'rgba(42, 18, 6, 0.34)' : 'rgba(217, 146, 78, 0.2)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.bezierCurveTo(gx + 3, size * 0.33, gx - 3, size * 0.66, gx, size);
            ctx.stroke();
          }
          // Plank bevel highlight & dark seam
          ctx.fillStyle = 'rgba(28, 12, 4, 0.65)';
          ctx.fillRect(x0, 0, 2, size);
          // Nail rivets
          ctx.fillStyle = '#334155';
          ctx.beginPath(); ctx.arc(x0 + pw * 0.25, 16, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x0 + pw * 0.75, size - 16, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      } else if (type === 'stone') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, size, size);
        const rows = 6;
        const cols = 4;
        const sh = size / rows;
        const sw = size / cols;
        for (let r = 0; r < rows; r++) {
          const off = (r % 2) * (sw * 0.5);
          for (let c = -1; c <= cols; c++) {
            const sx = c * sw + off + 2;
            const sy = r * sh + 2;
            const v = seededHash2D(c + 9, r + 2, 89);
            const base = 95 + Math.floor(v * 42);
            ctx.fillStyle = 'rgb(' + base + ',' + (base + 7) + ',' + (base + 16) + ')';
            ctx.fillRect(sx, sy, sw - 4, sh - 4);
            ctx.fillStyle = 'rgba(241, 245, 249, 0.16)';
            ctx.fillRect(sx, sy, sw - 4, 3);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
            ctx.fillRect(sx, sy + sh - 7, sw - 4, 3);
            // Cracks on select blocks
            if (v > 0.55) {
              ctx.strokeStyle = 'rgba(15, 23, 42, 0.52)';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(sx + sw * 0.22, sy + 4);
              ctx.lineTo(sx + sw * 0.48, sy + sh * 0.45);
              ctx.lineTo(sx + sw * 0.38, sy + sh - 5);
              ctx.stroke();
            }
          }
        }
        // Mineral grain
        for (let i = 0; i < 240; i++) {
          const x = seededHash2D(i, 5, 97) * size;
          const y = seededHash2D(5, i, 101) * size;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.12)';
          ctx.fillRect(x, y, 2, 2);
        }
      } else if (type === 'roof') {
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(0, 0, size, size);
        const rows = 8;
        const cols = 8;
        const rh = size / rows;
        const rw = size / cols;
        for (let r = 0; r < rows; r++) {
          const off = (r % 2) * (rw * 0.5);
          for (let c = -1; c <= cols; c++) {
            const x = c * rw + off;
            const y = r * rh;
            const v = seededHash2D(c + 2, r + 7, 113);
            ctx.fillStyle = 'rgb(' + (165 + Math.floor(v * 35)) + ',' + (28 + Math.floor(v * 22)) + ',' + (28 + Math.floor(v * 18)) + ')';
            ctx.beginPath();
            ctx.arc(x + rw * 0.5, y + rh * 0.35, rw * 0.48, 0, Math.PI, false);
            ctx.lineTo(x + 2, y);
            ctx.lineTo(x + rw - 2, y);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = 'rgba(40, 8, 8, 0.5)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      } else if (type === 'bark') {
        ctx.fillStyle = '#3b1c0a';
        ctx.fillRect(0, 0, size, size);
        for (let i = 0; i < 64; i++) {
          const x = (i / 64) * size;
          const v = seededHash2D(i, 2, 127);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(26, 12, 4, 0.65)' : 'rgba(116, 66, 32, 0.36)';
          ctx.lineWidth = 2 + v * 3;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.bezierCurveTo(x + (v - 0.5) * 12, size * 0.33, x - (v - 0.5) * 12, size * 0.66, x, size);
          ctx.stroke();
        }
      } else if (type === 'foliage') {
        ctx.fillStyle = '#14532d';
        ctx.fillRect(0, 0, size, size);
        for (let i = 0; i < 360; i++) {
          const x = seededHash2D(i, 3, 139) * size;
          const y = seededHash2D(3, i, 149) * size;
          const r = 6 + seededHash2D(i, i, 151) * 12;
          const v = seededHash2D(x, y, 157);
          ctx.fillStyle = v > 0.65 ? 'rgba(74, 222, 128, 0.28)' : (v > 0.3 ? 'rgba(22, 163, 74, 0.38)' : 'rgba(10, 48, 24, 0.45)');
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (type === 'metal' || type === 'gold') {
        const isGold = type === 'gold';
        ctx.fillStyle = isGold ? '#d97706' : '#64748b';
        ctx.fillRect(0, 0, size, size);
        for (let i = 0; i < 90; i++) {
          const y = (i / 90) * size;
          const v = seededHash2D(i, 8, 163);
          ctx.strokeStyle = isGold
            ? (v > 0.5 ? 'rgba(254, 240, 138, 0.28)' : 'rgba(120, 53, 15, 0.28)')
            : (v > 0.5 ? 'rgba(226, 232, 240, 0.22)' : 'rgba(15, 23, 42, 0.26)');
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
        }
        // Forged border rivets
        for (let x = 16; x < size; x += 48) {
          ctx.fillStyle = isGold ? '#fef08a' : '#cbd5e1';
          ctx.beginPath(); ctx.arc(x, 16, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(x, size - 16, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      } else if (type === 'desert') {
        ctx.fillStyle = '#d4a65a';
        ctx.fillRect(0, 0, size, size);
        for (let py = 0; py < size; py += 6) {
          for (let px = 0; px < size; px += 8) {
            const v = seededHash2D(px, py, 211);
            const wave = Math.sin((px + py * 0.6) * 0.08) * 14;
            const r = Math.min(255, Math.max(140, 204 + Math.floor(v * 26 + wave)));
            const g = Math.min(255, Math.max(100, 156 + Math.floor(v * 22 + wave * 0.8)));
            const b = Math.min(220, Math.max(50, 84 + Math.floor(v * 18)));
            ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
            ctx.fillRect(px, py, 8, 6);
          }
        }
        for (let i = 0; i < 160; i++) {
          const x = seededHash2D(i, 3, 223) * size;
          const y = seededHash2D(3, i, 227) * size;
          ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 240, 195, 0.25)' : 'rgba(138, 88, 32, 0.24)';
          ctx.fillRect(x, y, 3, 2);
        }
      } else if (type === 'snow') {
        ctx.fillStyle = '#dbeafe';
        ctx.fillRect(0, 0, size, size);
        for (let py = 0; py < size; py += 8) {
          for (let px = 0; px < size; px += 8) {
            const v = seededHash2D(px, py, 239);
            const base = 216 + Math.floor(v * 36);
            ctx.fillStyle = 'rgb(' + base + ',' + Math.min(255, base + 8) + ',255)';
            ctx.fillRect(px, py, 8, 8);
          }
        }
        for (let i = 0; i < 180; i++) {
          const x = seededHash2D(i, 7, 251) * size;
          const y = seededHash2D(7, i, 257) * size;
          ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.8)' : 'rgba(147,197,253,0.34)';
          ctx.fillRect(x, y, 2.5, 2.5);
        }
      } else if (type === 'volcano') {
        ctx.fillStyle = '#1c1211';
        ctx.fillRect(0, 0, size, size);
        for (let py = 0; py < size; py += 8) {
          for (let px = 0; px < size; px += 8) {
            const v = seededHash2D(px, py, 263);
            const c = 26 + Math.floor(v * 28);
            ctx.fillStyle = 'rgb(' + (c + 12) + ',' + c + ',' + c + ')';
            ctx.fillRect(px, py, 8, 8);
          }
        }
        for (let c = 0; c < 18; c++) {
          let lx = seededHash2D(c, 1, 271) * size;
          let ly = seededHash2D(1, c, 277) * size;
          ctx.strokeStyle = c % 2 === 0 ? 'rgba(249, 115, 22, 0.72)' : 'rgba(239, 68, 68, 0.52)';
          ctx.lineWidth = c % 3 === 0 ? 2.8 : 1.6;
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          for (let s = 0; s < 5; s++) {
            lx += (seededHash2D(c, s, 281) - 0.5) * 44;
            ly += (seededHash2D(s, c, 283) - 0.5) * 44;
            ctx.lineTo(lx, ly);
          }
          ctx.stroke();
        }
      } else if (type === 'swamp') {
        ctx.fillStyle = '#243c2c';
        ctx.fillRect(0, 0, size, size);
        for (let py = 0; py < size; py += 8) {
          for (let px = 0; px < size; px += 8) {
            const v = seededHash2D(px, py, 293);
            ctx.fillStyle = 'rgb(' + (30 + Math.floor(v * 24)) + ',' + (58 + Math.floor(v * 34)) + ',' + (38 + Math.floor(v * 20)) + ')';
            ctx.fillRect(px, py, 8, 8);
          }
        }
        for (let i = 0; i < 24; i++) {
          const x = seededHash2D(i, 5, 307) * size;
          const y = seededHash2D(5, i, 311) * size;
          ctx.strokeStyle = 'rgba(134, 239, 172, 0.22)';
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(x, y, 8 + (i % 4) * 5, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (type === 'mist') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, size, size);
        for (let py = 0; py < size; py += 8) {
          for (let px = 0; px < size; px += 8) {
            const v = seededHash2D(px, py, 317);
            const g = 66 + Math.floor(v * 32);
            ctx.fillStyle = 'rgb(' + g + ',' + (g + 12) + ',' + (g + 22) + ')';
            ctx.fillRect(px, py, 8, 8);
          }
        }
      } else {
        // 'elixir' or fallback swirl
        ctx.fillStyle = '#9333ea';
        ctx.fillRect(0, 0, size, size);
        for (let i = 0; i < 45; i++) {
          const x = seededHash2D(i, 6, 179) * size;
          const y = seededHash2D(6, i, 181) * size;
          const r = 10 + seededHash2D(i, i, 191) * 26;
          const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
          grad.addColorStop(0, 'rgba(245, 208, 254, 0.55)');
          grad.addColorStop(1, 'rgba(126, 34, 206, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
      }

      const tex = new THREE.CanvasTexture(canvas);
      if ('colorSpace' in tex && THREE.SRGBColorSpace) {
        tex.colorSpace = THREE.SRGBColorSpace;
      } else if ('encoding' in tex && THREE.sRGBEncoding) {
        tex.encoding = THREE.sRGBEncoding;
      }
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(rx, ry);
      tex.anisotropy = maxAnisoSetting;
      tex.needsUpdate = true;
      texCache[cacheKey] = tex;
      return tex;
    }

    function createBeveledBoxGeometry(w, h, d, bevelSize, bevelThickness, cornerRadius) {
      const isFlat = h <= Math.min(w, d);
      const shapeW = w;
      const shapeH = isFlat ? d : h;
      const depthSpan = isFlat ? h : d;

      const rawBSize = bevelSize !== undefined ? bevelSize : Math.min(0.055, Math.min(shapeW, shapeH) * 0.14);
      const rawBThick = bevelThickness !== undefined ? bevelThickness : Math.min(0.055, depthSpan * 0.22);
      const bSize = Math.max(0.004, Math.min(rawBSize, shapeW * 0.18, shapeH * 0.18));
      const bThick = Math.max(0.004, Math.min(rawBThick, depthSpan * 0.26));

      const innerW = Math.max(0.02, shapeW - bSize * 2);
      const innerH = Math.max(0.02, shapeH - bSize * 2);
      const innerD = Math.max(0.01, depthSpan - bThick * 2);
      const r = cornerRadius !== undefined
        ? Math.min(cornerRadius, innerW * 0.38, innerH * 0.38)
        : Math.min(0.05, innerW * 0.16, innerH * 0.16);
      const hw = innerW * 0.5;
      const hh = innerH * 0.5;

      const shape = new THREE.Shape();
      if (r > 0.004) {
        shape.moveTo(-hw + r, -hh);
        shape.lineTo(hw - r, -hh);
        shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
        shape.lineTo(hw, hh - r);
        shape.quadraticCurveTo(hw, hh, hw - r, hh);
        shape.lineTo(-hw + r, hh);
        shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
        shape.lineTo(-hw, -hh + r);
        shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
      } else {
        shape.moveTo(-hw, -hh);
        shape.lineTo(hw, -hh);
        shape.lineTo(hw, hh);
        shape.lineTo(-hw, hh);
        shape.closePath();
      }

      const geo = new THREE.ExtrudeGeometry(shape, {
        steps: 1,
        depth: innerD,
        bevelEnabled: true,
        bevelThickness: bThick,
        bevelSize: bSize,
        bevelSegments: 2,
        curveSegments: 5,
      });
      if (isFlat) geo.rotateX(Math.PI / 2);
      geo.center();

      // Scale ExtrudeGeometry world-unit UVs so procedural CanvasTextures map cleanly across all box sizes
      const uvAttr = geo.attributes.uv;
      if (uvAttr) {
        const scaleU = 1 / Math.max(1, shapeW);
        const scaleV = 1 / Math.max(1, shapeH);
        for (let i = 0; i < uvAttr.count; i++) {
          uvAttr.setXY(i, uvAttr.getX(i) * scaleU + 0.5, uvAttr.getY(i) * scaleV + 0.5);
        }
        uvAttr.needsUpdate = true;
      }

      geo.computeVertexNormals();
      return geo;
    }

    function getSharedMat(key, opts) {
      if (!matCache[key]) {
        matCache[key] = new THREE.MeshStandardMaterial(opts);
      }
      return matCache[key];
    }

    function disposeAllSharedMaterials() {
      Object.keys(matCache).forEach(function(k) {
        if (matCache[k] && typeof matCache[k].dispose === 'function') {
          matCache[k].dispose();
        }
        delete matCache[k];
      });
      Object.keys(texCache).forEach(function(k) {
        if (texCache[k] && typeof texCache[k].dispose === 'function') {
          texCache[k].dispose();
        }
        delete texCache[k];
      });
    }

    function disposeObject3D(obj) {
      if (!obj) return;
      obj.traverse(function(child) {
        if (child.userData && child.userData.sharedAsset) return;
        if (child.geometry && typeof child.geometry.dispose === 'function') {
          child.geometry.dispose();
        }
        if (child.material && child.userData && child.userData.disposeMat) {
          if (Array.isArray(child.material)) {
            child.material.forEach(function(m) { if (m && m.dispose) m.dispose(); });
          } else if (child.material.dispose) {
            child.material.dispose();
          }
        }
      });
    }

    function shadowify(mesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    }

    function createMaterialsPalette() {
      const stoneTex = createCanvasTexture('stone', 1, 1);
      const woodTex = createCanvasTexture('wood', 1, 1);
      const brickTex = createCanvasTexture('brick', 1, 1);
      const roofTex = createCanvasTexture('roof', 2, 2);
      const metalTex = createCanvasTexture('metal', 1, 1);
      const goldTex = createCanvasTexture('gold', 1, 1);
      const barkTex = createCanvasTexture('bark', 1, 2);
      const foliageTex = createCanvasTexture('foliage', 2, 2);
      const elixirTex = createCanvasTexture('elixir', 1, 1);

      return {
        stoneDark: getSharedMat('stoneDark', { color: 0x64748b, map: stoneTex, roughness: 0.9, metalness: 0.1 }),
        stoneBase: getSharedMat('stoneBase', { color: 0x94a3b8, map: stoneTex, roughness: 0.84, metalness: 0.12 }),
        stoneCarved: getSharedMat('stoneCarved', { color: 0xcbd5e1, map: stoneTex, roughness: 0.72, metalness: 0.16 }),
        stoneLight: getSharedMat('stoneLight', { color: 0xe2e8f0, map: stoneTex, roughness: 0.76, metalness: 0.08 }),
        brickWall: getSharedMat('brickWall', { color: 0xfef2f2, map: brickTex, roughness: 0.82, metalness: 0.05 }),
        woodDark: getSharedMat('woodDark', { color: 0x854d27, map: woodTex, roughness: 0.86, metalness: 0.04 }),
        woodPlanks: getSharedMat('woodPlanks', { color: 0xd99b66, map: woodTex, roughness: 0.76, metalness: 0.05 }),
        woodLight: getSharedMat('woodLight', { color: 0xf4c28e, map: woodTex, roughness: 0.7, metalness: 0.05 }),
        woodTrim: getSharedMat('woodTrim', { color: 0xa16236, map: woodTex, roughness: 0.8, metalness: 0.06 }),
        roofRed: getSharedMat('roofRed', { color: 0xfca5a5, map: roofTex, roughness: 0.45, metalness: 0.1 }),
        roofCrimson: getSharedMat('roofCrimson', { color: 0xe11d48, map: roofTex, roughness: 0.4, metalness: 0.14 }),
        coatNavy: getSharedMat('coatNavy', { color: 0x1e3a8a, map: woodTex, roughness: 0.55, metalness: 0.1 }),
        roofNavy: getSharedMat('roofNavy', { color: 0x3b82f6, map: roofTex, roughness: 0.42, metalness: 0.14 }),
        hatBlack: getSharedMat('hatBlack', { color: 0x1f2937, map: metalTex, roughness: 0.65, metalness: 0.1 }),
        hatWhite: getSharedMat('hatWhite', { color: 0xf8fafc, map: stoneTex, roughness: 0.5, metalness: 0.05 }),
        bannerBlue: getSharedMat('bannerBlue', { color: 0x3b82f6, map: roofTex, roughness: 0.46, metalness: 0.1, side: THREE.DoubleSide }),
        ironSteel: getSharedMat('ironSteel', { color: 0xcbd5e1, map: metalTex, roughness: 0.3, metalness: 0.86 }),
        ironDark: getSharedMat('ironDark', { color: 0x475569, map: metalTex, roughness: 0.42, metalness: 0.84 }),
        brassPolish: getSharedMat('brassPolish', { color: 0xfacc15, map: goldTex, roughness: 0.25, metalness: 0.88 }),
        goldShine: getSharedMat('goldShine', { color: 0xfef08a, map: goldTex, roughness: 0.2, metalness: 0.92, emissive: 0x92400e, emissiveIntensity: 0.22 }),
        goldOre: getSharedMat('goldOre', { color: 0xfde047, map: goldTex, roughness: 0.16, metalness: 0.96, emissive: 0xb45309, emissiveIntensity: 0.3 }),
        skinLight: getSharedMat('skinLight', { color: 0xffdfc4, map: stoneTex, roughness: 0.62, metalness: 0.0 }),
        beardDark: getSharedMat('beardDark', { color: 0x3e2214, map: barkTex, roughness: 0.88, metalness: 0.02 }),
        leatherBrown: getSharedMat('leatherBrown', { color: 0x92400e, map: woodTex, roughness: 0.72, metalness: 0.06 }),
        parchment: getSharedMat('parchment', { color: 0xfef3c7, map: stoneTex, roughness: 0.82, metalness: 0.02 }),
        ropeTan: getSharedMat('ropeTan', { color: 0xd6b076, map: woodTex, roughness: 0.88, metalness: 0.02 }),
        eyeDark: getSharedMat('eyeDark', { color: 0x0f172a, map: metalTex, roughness: 0.22, metalness: 0.15 }),
        windowGlow: getSharedMat('windowGlow', { color: 0xfef08a, map: goldTex, emissive: 0xfacc15, emissiveIntensity: 1.55, roughness: 0.2 }),
        elixirGlow: getSharedMat('elixirGlow', { color: 0xe9d5ff, map: elixirTex, emissive: 0x9333ea, emissiveIntensity: 1.2, roughness: 0.16, transparent: true, opacity: 0.9 }),
        barkWood: getSharedMat('barkWood', { color: 0x854d27, map: barkTex, roughness: 0.92, metalness: 0.02 }),
        foliageDark: getSharedMat('foliageDark', { color: 0x4ade80, map: foliageTex, roughness: 0.82, metalness: 0.02 }),
        foliagePine: getSharedMat('foliagePine', { color: 0x86efac, map: foliageTex, roughness: 0.76, metalness: 0.02 }),
        foliageMid: getSharedMat('foliageMid', { color: 0xbbf7d0, map: foliageTex, roughness: 0.72, metalness: 0.02 }),
        obsidian: getSharedMat('obsidian', { color: 0x1e293b, map: metalTex, roughness: 0.22, metalness: 0.8 }),
        fireGlow: getSharedMat('fireGlow', { color: 0xfb923c, map: goldTex, emissive: 0xea580c, emissiveIntensity: 1.8, roughness: 0.2 }),
        iceCrystal: getSharedMat('iceCrystal', { color: 0xa5f3fc, map: elixirTex, emissive: 0x06b6d4, emissiveIntensity: 1.35, roughness: 0.12, metalness: 0.35 }),
      };
    }

    // =========================================================================
    // GLB MODEL LOADER (GLTFLoader + LoadingManager + Box3 Dynamic Grid Fitting)
    // =========================================================================
    const GLB_MODEL_SPECS = {
      townhall: { url: 'townhall.glb', spanXZ: 3.6, maxY: 5.4 },
      archer_tower: { url: 'tower.glb', spanXZ: 2.1, maxY: 4.8 },
      cannon: { url: 'cannon.glb', spanXZ: 2.1, maxY: 2.8 },
      wall: { url: 'wall.glb', spanXZ: 1.02, maxY: 1.85 },
      tree: { url: 'tree.glb', spanXZ: 2.5, maxY: 4.8 },
    };
    const ALL_GLB_URLS = ['townhall.glb', 'tower.glb', 'cannon.glb', 'wall.glb', 'tree.glb'];
    const modelCache = {};
    const modelLoadPromises = {};
    let activeLoadingManager = null;
    let activeGltfLoader = null;
    let useProceduralFallback = false;

    function createModelLoadingManager(callbacks) {
      const cb = callbacks || {};
      const manager = new THREE.LoadingManager();
      manager.onStart = function(url, itemsLoaded, itemsTotal) {
        if (cb.onStart) cb.onStart(url, itemsLoaded, itemsTotal);
      };
      manager.onProgress = function(url, itemsLoaded, itemsTotal) {
        if (cb.onProgress) cb.onProgress(url, itemsLoaded, itemsTotal);
      };
      manager.onLoad = function() {
        if (cb.onLoad) cb.onLoad();
      };
      manager.onError = function(url) {
        if (cb.onError) cb.onError(url);
      };
      activeLoadingManager = manager;
      const LoaderCtor = window.GLTFLoader || THREE.GLTFLoader;
      activeGltfLoader = new LoaderCtor(manager);
      return manager;
    }

    function applyShadowsToHierarchy(root, markShared) {
      if (!root) return root;
      root.traverse(function(child) {
        child.castShadow = true;
        child.receiveShadow = true;
        if (markShared) {
          child.userData = child.userData || {};
          child.userData.sharedAsset = true;
        }
      });
      return root;
    }

    function normalizeModelToGrid(rawScene, targetSpanXZ, maxSpanY) {
      const container = new THREE.Group();
      const pivot = new THREE.Group();
      pivot.add(rawScene);
      container.add(pivot);
      pivot.updateMatrixWorld(true);

      const box = new THREE.Box3().setFromObject(pivot);
      if (!box.isEmpty()) {
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxXZ = Math.max(size.x, size.z, 0.0001);
        let scale = targetSpanXZ / maxXZ;
        if (maxSpanY && size.y > 0.0001 && size.y * scale > maxSpanY) {
          scale = maxSpanY / size.y;
        }

        pivot.scale.setScalar(scale);
        pivot.position.set(
          -center.x * scale,
          -box.min.y * scale,
          -center.z * scale
        );
      }

      applyShadowsToHierarchy(container, false);
      return container;
    }

    async function loadModel(url) {
      if (modelCache[url]) {
        const cachedClone = modelCache[url].clone(true);
        applyShadowsToHierarchy(cachedClone, false);
        return cachedClone;
      }
      if (!activeGltfLoader) {
        createModelLoadingManager();
      }
      if (!modelLoadPromises[url]) {
        modelLoadPromises[url] = new Promise(function(resolve, reject) {
          activeGltfLoader.load(
            url,
            function(gltf) {
              const sceneRoot = gltf.scene || (gltf.scenes && gltf.scenes[0]) || new THREE.Group();
              applyShadowsToHierarchy(sceneRoot, true);
              modelCache[url] = sceneRoot;
              resolve(sceneRoot);
            },
            undefined,
            function(error) {
              delete modelLoadPromises[url];
              reject(error || new Error('Failed to load GLB model: ' + url));
            }
          );
        });
      }
      const loadedTemplate = await modelLoadPromises[url];
      const clone = loadedTemplate.clone(true);
      applyShadowsToHierarchy(clone, false);
      return clone;
    }

    // =========================================================================
    // 3D MODELS (GLB BUILDINGS & TREES + PROCEDURAL FALLBACKS & HEROES)
    // =========================================================================
    function createTownHall3D(level) {
      const M = createMaterialsPalette();
      const group = new THREE.Group();

      // Stepped beveled stone foundation plinths
      const plinthSpecs = [
        [4.55, 0.22, 4.55, 0.11, M.stoneDark, 0.05],
        [4.28, 0.20, 4.28, 0.30, M.stoneBase, 0.05],
        [3.98, 0.18, 3.98, 0.48, M.stoneCarved, 0.04],
        [3.72, 0.16, 3.72, 0.64, M.stoneLight, 0.04],
      ];
      plinthSpecs.forEach(function(sp) {
        const geo = createBeveledBoxGeometry(sp[0], sp[1], sp[2], sp[5], sp[5], 0.08);
        const box = shadowify(new THREE.Mesh(geo, sp[4]));
        box.position.y = sp[3];
        group.add(box);
      });

      // Beveled brick & timber stronghold core walls
      const wallCore = shadowify(new THREE.Mesh(createBeveledBoxGeometry(3.26, 1.78, 3.26, 0.06, 0.06, 0.08), M.brickWall));
      wallCore.position.y = 1.62;
      group.add(wallCore);

      // Horizontal beveled wood plank bands around exterior
      const pLongGeo = createBeveledBoxGeometry(3.38, 0.22, 0.16, 0.025, 0.025, 0.02);
      const pSideGeo = createBeveledBoxGeometry(0.16, 0.22, 3.38, 0.025, 0.025, 0.02);
      [0.92, 1.62, 2.34].forEach(function(py, idx) {
        const pMat = idx % 2 === 0 ? M.woodPlanks : M.woodTrim;
        const pf = shadowify(new THREE.Mesh(pLongGeo, pMat)); pf.position.set(0, py, 1.6); group.add(pf);
        const pb = shadowify(new THREE.Mesh(pLongGeo, pMat)); pb.position.set(0, py, -1.6); group.add(pb);
        const pl = shadowify(new THREE.Mesh(pSideGeo, pMat)); pl.position.set(-1.6, py, 0); group.add(pl);
        const pr = shadowify(new THREE.Mesh(pSideGeo, pMat)); pr.position.set(1.6, py, 0); group.add(pr);
      });

      // Corner beveled timber pillars + golden corner studs
      const cGeo = createBeveledBoxGeometry(0.32, 1.88, 0.32, 0.04, 0.04, 0.04);
      const studGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.08, 12);
      [[-1.62, -1.62], [1.62, -1.62], [-1.62, 1.62], [1.62, 1.62]].forEach(function(pt) {
        const b = shadowify(new THREE.Mesh(cGeo, M.woodDark));
        b.position.set(pt[0], 1.64, pt[1]);
        group.add(b);
        const cap = shadowify(new THREE.Mesh(studGeo, M.goldShine));
        cap.position.set(pt[0], 2.58, pt[1]);
        group.add(cap);
      });

      // Arched oak double door + stone portal + brass knockers
      const jGeo = createBeveledBoxGeometry(0.18, 1.48, 0.24, 0.03, 0.03, 0.03);
      const jL = shadowify(new THREE.Mesh(jGeo, M.stoneCarved)); jL.position.set(-0.56, 1.44, 1.66); group.add(jL);
      const jR = shadowify(new THREE.Mesh(jGeo, M.stoneCarved)); jR.position.set(0.56, 1.44, 1.66); group.add(jR);

      const winCoords = [
        [-1.12, 1.92, 1.68, 0],
        [1.12, 1.92, 1.68, 0],
        [-1.68, 1.92, 0.45, Math.PI / 2],
        [1.68, 1.92, 0.45, Math.PI / 2],
      ];
      const wFrameGeo = createBeveledBoxGeometry(0.56, 0.68, 0.14, 0.025, 0.025, 0.04);
      const wGlassGeo = createBeveledBoxGeometry(0.4, 0.5, 0.17, 0.015, 0.015, 0.02);
      const wSillGeo = createBeveledBoxGeometry(0.68, 0.11, 0.24, 0.02, 0.02, 0.02);
      winCoords.forEach(function(wc) {
        const frame = shadowify(new THREE.Mesh(wFrameGeo, M.woodDark));
        frame.position.set(wc[0], wc[1], wc[2]); frame.rotation.y = wc[3]; group.add(frame);
        const glass = shadowify(new THREE.Mesh(wGlassGeo, M.windowGlow));
        glass.position.set(wc[0], wc[1], wc[2]); glass.rotation.y = wc[3]; group.add(glass);
        const sill = shadowify(new THREE.Mesh(wSillGeo, M.stoneLight));
        sill.position.set(wc[0], wc[1] - 0.36, wc[2]); sill.rotation.y = wc[3]; group.add(sill);
      });

      const doorArch = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.12, 10, 18, Math.PI), M.stoneCarved));
      doorArch.position.set(0, 1.6, 1.7); group.add(doorArch);
      const leafGeo = createBeveledBoxGeometry(0.4, 1.24, 0.12, 0.02, 0.02, 0.02);
      const leafL = shadowify(new THREE.Mesh(leafGeo, M.woodDark)); leafL.position.set(-0.21, 1.34, 1.66); group.add(leafL);
      const leafR = shadowify(new THREE.Mesh(leafGeo, M.woodDark)); leafR.position.set(0.21, 1.34, 1.66); group.add(leafR);
      const handle = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.022, 8, 14), M.goldShine));
      handle.position.set(0.11, 1.32, 1.75); group.add(handle);

      // Stepped beveled shingled roof tiers
      const roofTiers = [
        [4.18, 0.28, 2.66, M.roofCrimson],
        [3.66, 0.28, 2.94, M.roofRed],
        [3.12, 0.28, 3.22, M.roofCrimson],
        [2.54, 0.28, 3.50, M.roofRed],
        [1.92, 0.28, 3.78, M.roofCrimson],
        [1.30, 0.34, 4.06, M.roofRed],
      ];
      roofTiers.forEach(function(rt) {
        const tier = shadowify(new THREE.Mesh(createBeveledBoxGeometry(rt[0], rt[1], rt[0], 0.05, 0.04, 0.08), rt[3]));
        tier.position.y = rt[2]; group.add(tier);
      });
      const rGeo = createBeveledBoxGeometry(0.18, 0.18, 2.85, 0.03, 0.03, 0.03);
      [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4].forEach(function(ang) {
        const rafter = shadowify(new THREE.Mesh(rGeo, M.woodDark));
        rafter.position.set(Math.sin(ang) * 1.15, 3.28, Math.cos(ang) * 1.15);
        rafter.rotation.y = ang; rafter.rotation.x = -0.58; group.add(rafter);
      });

      const poleY = level >= 3 ? 5.12 : 4.22;
      const pole = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 1.85, 14), M.brassPolish));
      pole.position.set(0, poleY + 0.85, 0); group.add(pole);
      const orb = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), M.goldShine));
      orb.position.set(0, poleY + 1.82, 0); group.add(orb);
      const cloth = shadowify(new THREE.Mesh(createBeveledBoxGeometry(1.12, 0.6, 0.06, 0.02, 0.02, 0.02), M.bannerBlue));
      cloth.position.set(0.58, poleY + 1.38, 0); cloth.name = 'wavingFlag'; group.add(cloth);
      const cord = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.82, 8), M.ropeTan));
      cord.position.set(0.12, poleY + 0.92, 0.05); cord.rotation.z = 0.14; group.add(cord);

      if (level >= 3) {
        const keep = shadowify(new THREE.Mesh(createBeveledBoxGeometry(1.56, 0.95, 1.56, 0.05, 0.05, 0.08), M.stoneCarved));
        keep.position.y = 4.55; group.add(keep);
        const crestRing = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.56, 0.22, 16), M.goldShine));
        crestRing.position.y = 5.08; group.add(crestRing);
      }
      return group;
    }

    function createGoldMine3D() {
      const M = createMaterialsPalette();
      const mine = new THREE.Group();

      // Smooth multi-segment rock cavern dome + beveled foundation apron
      const apron = shadowify(new THREE.Mesh(createBeveledBoxGeometry(3.8, 0.24, 3.8, 0.05, 0.04, 0.15), M.stoneDark));
      apron.position.y = 0.12; mine.add(apron);

      const dome = shadowify(new THREE.Mesh(new THREE.SphereGeometry(2.05, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.stoneBase));
      dome.position.set(0, 0.12, -0.72); dome.scale.set(1.22, 1.12, 1.0); mine.add(dome);
      const tunnel = shadowify(new THREE.Mesh(createBeveledBoxGeometry(1.48, 1.44, 0.5, 0.04, 0.04, 0.06), M.obsidian));
      tunnel.position.set(0, 0.78, -0.34); mine.add(tunnel);

      const rockPts = [
        [-1.6, 0.36, 0.25, 0.42], [-1.9, 0.28, 0.85, 0.34], [-1.42, 0.25, 1.35, 0.28],
        [-1.82, 0.44, -0.45, 0.46], [1.6, 0.38, 0.25, 0.44], [1.9, 0.28, 0.85, 0.32],
        [1.45, 0.25, 1.4, 0.29], [1.8, 0.45, -0.5, 0.46], [-0.9, 1.82, -0.2, 0.36], [0.9, 1.8, -0.22, 0.35],
      ];
      rockPts.forEach(function(rp, idx) {
        const rk = shadowify(new THREE.Mesh(new THREE.IcosahedronGeometry(rp[3], 1), idx % 2 === 0 ? M.stoneBase : M.stoneLight));
        rk.position.set(rp[0], rp[1], rp[2]); rk.rotation.set(idx * 0.3, idx * 0.7, 0); mine.add(rk);
      });

      const pillarGeo = createBeveledBoxGeometry(0.26, 1.86, 0.26, 0.03, 0.03, 0.03);
      [[-0.92, -0.15], [0.92, -0.15], [-1.06, 0.56], [1.06, 0.56]].forEach(function(pp) {
        const pil = shadowify(new THREE.Mesh(pillarGeo, M.woodDark));
        pil.position.set(pp[0], 0.98, pp[1]); mine.add(pil);
      });
      const lintel = shadowify(new THREE.Mesh(createBeveledBoxGeometry(2.56, 0.26, 0.38, 0.035, 0.035, 0.04), M.woodTrim));
      lintel.position.set(0, 1.92, 0.2); mine.add(lintel);

      const slGeo = createBeveledBoxGeometry(1.24, 0.1, 0.16, 0.015, 0.015, 0.02);
      for (let i = 0; i < 8; i++) {
        const sl = shadowify(new THREE.Mesh(slGeo, M.woodPlanks));
        sl.position.set(0, 0.24, -0.3 + i * 0.3); mine.add(sl);
      }
      const rMainGeo = createBeveledBoxGeometry(0.1, 0.12, 2.74, 0.015, 0.015, 0.02);
      const r1 = shadowify(new THREE.Mesh(rMainGeo, M.ironSteel)); r1.position.set(-0.44, 0.31, 0.85); mine.add(r1);
      const r2 = shadowify(new THREE.Mesh(rMainGeo, M.ironSteel)); r2.position.set(0.44, 0.31, 0.85); mine.add(r2);

      const cz = 1.22;
      const cBot = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.98, 0.1, 1.14, 0.02, 0.02, 0.02), M.woodPlanks)); cBot.position.set(0, 0.44, cz); mine.add(cBot);
      const cFB = createBeveledBoxGeometry(0.98, 0.48, 0.1, 0.02, 0.02, 0.02);
      const cFr = shadowify(new THREE.Mesh(cFB, M.woodPlanks)); cFr.position.set(0, 0.68, cz + 0.51); mine.add(cFr);
      const cBk = shadowify(new THREE.Mesh(cFB, M.woodPlanks)); cBk.position.set(0, 0.68, cz - 0.51); mine.add(cBk);
      const cS = createBeveledBoxGeometry(0.1, 0.48, 0.96, 0.02, 0.02, 0.02);
      const cWL = shadowify(new THREE.Mesh(cS, M.woodPlanks)); cWL.position.set(-0.44, 0.68, cz); mine.add(cWL);
      const cWR = shadowify(new THREE.Mesh(cS, M.woodPlanks)); cWR.position.set(0.44, 0.68, cz); mine.add(cWR);

      const whGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.1, 14); whGeo.rotateZ(Math.PI / 2);
      [[-0.5, cz - 0.32], [0.5, cz - 0.32], [-0.5, cz + 0.32], [0.5, cz + 0.32]].forEach(function(wp) {
        const wh = shadowify(new THREE.Mesh(whGeo, M.ironDark)); wh.position.set(wp[0], 0.38, wp[1]); mine.add(wh);
      });

      const oreSph = new THREE.IcosahedronGeometry(0.16, 1);
      const oreCub = createBeveledBoxGeometry(0.22, 0.2, 0.22, 0.03, 0.03, 0.03);
      const orePts = [
        [-0.22, 0.68, cz - 0.24, 1], [0, 0.7, cz - 0.26, 0], [0.22, 0.68, cz - 0.22, 1],
        [-0.23, 0.7, cz + 0.02, 0], [0, 0.74, cz, 1], [0.23, 0.7, cz + 0.03, 0],
        [-0.1, 0.88, cz - 0.08, 0], [0.12, 0.89, cz + 0.08, 1], [0, 0.97, cz, 0],
      ];
      orePts.forEach(function(op, i) {
        const ore = shadowify(new THREE.Mesh(op[3] ? oreSph : oreCub, M.goldOre));
        ore.position.set(op[0], op[1], op[2]); ore.rotation.set(i * 0.4, i * 0.6, 0); mine.add(ore);
      });

      return mine;
    }

    function createPineTree3D() {
      const M = createMaterialsPalette();
      const tree = new THREE.Group();
      // Multi-segment tapered trunk + organic flared roots using CylinderGeometry & bark texture
      const trunk = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 2.35, 14), M.barkWood));
      trunk.position.y = 1.18; tree.add(trunk);

      const branchGeo = new THREE.CylinderGeometry(0.08, 0.14, 0.9, 10);
      for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + 0.35;
        const rt = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.17, 0.72, 10), M.barkWood));
        rt.position.set(Math.cos(ang) * 0.36, 0.2, Math.sin(ang) * 0.36);
        rt.rotation.x = Math.sin(ang) * 0.68; rt.rotation.z = -Math.cos(ang) * 0.68;
        tree.add(rt);

        const limb = shadowify(new THREE.Mesh(branchGeo, M.barkWood));
        limb.position.set(Math.cos(ang) * 0.35, 2.05 + (i % 2) * 0.25, Math.sin(ang) * 0.35);
        limb.rotation.x = Math.sin(ang) * 0.85; limb.rotation.z = -Math.cos(ang) * 0.85;
        tree.add(limb);
      }

      // Organic sculpted leaf clusters using IcosahedronGeometry (no cones!)
      const leafClusters = [
        [0, 2.55, 0, 1.15, 1.12, 0.88, M.foliageDark],
        [-0.78, 2.35, 0.38, 0.76, 0.95, 0.85, M.foliagePine],
        [0.78, 2.42, -0.34, 0.74, 0.92, 0.85, M.foliageDark],
        [0.32, 2.48, 0.76, 0.72, 0.9, 0.85, M.foliageMid],
        [-0.35, 2.52, -0.74, 0.7, 0.92, 0.85, M.foliagePine],
        [0.24, 3.28, 0.18, 0.82, 0.96, 0.9, M.foliageMid],
        [-0.3, 3.22, -0.22, 0.76, 0.94, 0.88, M.foliagePine],
        [0, 3.92, 0, 0.62, 1.0, 0.94, M.foliageMid],
      ];
      leafClusters.forEach(function(cl, idx) {
        const icoGeo = new THREE.IcosahedronGeometry(cl[3], 1);
        const leaf = shadowify(new THREE.Mesh(icoGeo, cl[6]));
        leaf.position.set(cl[0], cl[1], cl[2]);
        leaf.scale.set(cl[4], cl[5], cl[4]);
        leaf.rotation.set(idx * 0.4, idx * 0.8, idx * 0.2);
        tree.add(leaf);
      });
      return tree;
    }

    // Distinct 3D Hero Builder for all 10 male heroes
    function createHero3D(heroId) {
      const M = createMaterialsPalette();
      const spec = HEROES_DATA.find(function(h) { return h.id === heroId; }) || HEROES_DATA[0];
      const h = new THREE.Group();

      const coatMat = getSharedMat('heroCoat_' + spec.id, { color: spec.colorHex, map: createCanvasTexture('wood', 1, 1), roughness: 0.45, metalness: 0.22 });
      const accentMat = getSharedMat('heroAcc_' + spec.id, { color: spec.accentHex, map: createCanvasTexture('gold', 1, 1), roughness: 0.25, metalness: 0.58, emissive: spec.accentHex, emissiveIntensity: 0.26 });

      // Aura Base Ring
      const aura = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 24), accentMat);
      aura.rotation.x = -Math.PI / 2;
      aura.position.y = 0.04;
      h.add(aura);

      // Male Body Base (beveled torso/belt/cape + smooth 14-seg limbs & head)
      const head = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), M.skinLight)); head.position.y = 1.66; h.add(head);
      const eyeL = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), M.eyeDark)); eyeL.position.set(-0.08, 1.7, 0.21); h.add(eyeL);
      const eyeR = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), M.eyeDark)); eyeR.position.set(0.08, 1.7, 0.21); h.add(eyeR);
      const beard = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.3, 10), M.beardDark)); beard.position.set(0, 1.45, 0.15); beard.rotation.x = Math.PI; h.add(beard);

      const torso = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.62, 0.76, 0.42, 0.04, 0.04, 0.06), coatMat)); torso.position.y = 1.12; h.add(torso);
      const cape = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.56, 0.86, 0.07, 0.02, 0.02, 0.02), accentMat)); cape.position.set(0, 0.96, -0.25); cape.rotation.x = 0.12; h.add(cape);
      const belt = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.68, 0.13, 0.46, 0.02, 0.02, 0.03), M.leatherBrown)); belt.position.set(0, 0.84, 0); h.add(belt);
      const buckle = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.18, 0.14, 0.09, 0.02, 0.02, 0.02), M.goldShine)); buckle.position.set(0, 0.84, 0.23); h.add(buckle);

      const armGeo = new THREE.CylinderGeometry(0.1, 0.09, 0.64, 12);
      const armL = shadowify(new THREE.Mesh(armGeo, coatMat)); armL.position.set(-0.4, 1.12, 0.05); armL.rotation.z = 0.18; h.add(armL);
      const armR = shadowify(new THREE.Mesh(armGeo, coatMat)); armR.position.set(0.4, 1.12, 0.12); armR.rotation.z = -0.22; armR.rotation.x = -0.35; h.add(armR);

      const legGeo = new THREE.CylinderGeometry(0.12, 0.11, 0.74, 12);
      const legL = shadowify(new THREE.Mesh(legGeo, M.stoneDark)); legL.position.set(-0.16, 0.37, 0); h.add(legL);
      const legR = shadowify(new THREE.Mesh(legGeo, M.stoneDark)); legR.position.set(0.16, 0.37, 0); h.add(legR);

      // Unique Headgear per Hero
      if (spec.id === 'navigator') {
        const hBase = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.36, 0.14, 14), M.hatBlack)); hBase.position.y = 1.88; hBase.scale.set(1.2, 1, 0.85); h.add(hBase);
        const hTop = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.22, 14), M.hatWhite)); hTop.position.y = 2.04; hTop.scale.set(1.1, 1, 0.82); h.add(hTop);
        const feather = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.42, 8), M.roofRed)); feather.position.set(-0.26, 2.22, 0); feather.rotation.z = 0.45; h.add(feather);
      } else if (spec.id === 'desert_master') {
        const turban = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.11, 10, 18), M.parchment)); turban.position.y = 1.86; turban.rotation.x = Math.PI / 2; h.add(turban);
        const jewel = shadowify(new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), accentMat)); jewel.position.set(0, 1.9, 0.26); h.add(jewel);
      } else if (spec.id === 'frost_monarch') {
        const crown = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.26, 8), M.iceCrystal)); crown.position.y = 1.92; h.add(crown);
        const spike = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 8), M.iceCrystal)); spike.position.set(0, 2.15, 0); h.add(spike);
      } else if (spec.id === 'warlord') {
        const helm = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), M.goldShine)); helm.position.y = 1.72; h.add(helm);
        const crest = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.09, 0.28, 0.45, 0.02, 0.02, 0.02), M.roofRed)); crest.position.set(0, 2.02, -0.02); h.add(crest);
      } else if (spec.id === 'knight_captain') {
        const helm = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.34, 12), M.ironSteel)); helm.position.y = 1.78; h.add(helm);
        const shield = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.13, 0.9, 0.65, 0.03, 0.03, 0.04), accentMat)); shield.position.set(-0.52, 1.12, 0.15); h.add(shield);
      } else if (spec.id === 'wall_sage') {
        const hood = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 12), coatMat)); hood.position.set(0, 2.04, -0.02); h.add(hood);
      } else if (spec.id === 'night_hunter') {
        const mask = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.36, 12), M.obsidian)); mask.position.y = 1.74; h.add(mask);
        const cowl = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.4, 10), coatMat)); cowl.position.set(0, 1.98, -0.05); cowl.rotation.x = -0.25; h.add(cowl);
      } else if (spec.id === 'iron_prince') {
        const hornHelm = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.54, 0.34, 0.48, 0.04, 0.04, 0.05), M.ironDark)); hornHelm.position.y = 1.8; h.add(hornHelm);
        const hL = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.35, 8), M.goldShine)); hL.position.set(-0.28, 1.98, 0); hL.rotation.z = 0.5; h.add(hL);
        const hR = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.35, 8), M.goldShine)); hR.position.set(0.28, 1.98, 0); hR.rotation.z = -0.5; h.add(hR);
      } else if (spec.id === 'bow_king') {
        const hood = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 10), M.foliageDark)); hood.position.set(0, 1.94, -0.04); hood.rotation.x = -0.2; h.add(hood);
        const quiver = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.65, 10), M.leatherBrown)); quiver.position.set(-0.2, 1.15, -0.26); quiver.rotation.z = 0.3; h.add(quiver);
      } else {
        const crown = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 16), accentMat)); crown.position.y = 1.94; crown.rotation.x = Math.PI / 2; h.add(crown);
      }

      // Unique Weapon per Hero
      if (spec.weapon === 'hammer') {
        const shaft = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.25, 10), M.woodDark)); shaft.position.set(0.48, 1.2, 0.35); shaft.rotation.x = Math.PI / 5; h.add(shaft);
        const headH = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.34, 0.36, 0.54, 0.04, 0.04, 0.04), M.ironSteel)); headH.position.set(0.48, 1.68, 0.68); headH.rotation.x = Math.PI / 5; h.add(headH);
      } else if (spec.weapon === 'staff') {
        const staff = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.65, 10), M.woodTrim)); staff.position.set(0.48, 1.15, 0.28); h.add(staff);
        const orb = shadowify(new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 1), accentMat)); orb.position.set(0.48, 2.02, 0.28); h.add(orb);
      } else if (spec.weapon === 'bow') {
        const bowArc = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 16, Math.PI), M.woodLight)); bowArc.position.set(0.45, 1.2, 0.35); bowArc.rotation.y = Math.PI / 2; h.add(bowArc);
      } else if (spec.weapon === 'scythe') {
        const pole = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.7, 10), M.obsidian)); pole.position.set(0.48, 1.2, 0.25); pole.rotation.x = 0.2; h.add(pole);
        const sBlade = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.07, 0.16, 0.72, 0.015, 0.015, 0.01), accentMat)); sBlade.position.set(0.48, 1.98, 0.55); h.add(sBlade);
      } else if (spec.weapon === 'daggers') {
        const d1 = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.06, 0.6, 0.09, 0.015, 0.015, 0.01), accentMat)); d1.position.set(0.48, 1.05, 0.45); d1.rotation.x = Math.PI / 3; h.add(d1);
        const d2 = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.06, 0.6, 0.09, 0.015, 0.015, 0.01), accentMat)); d2.position.set(-0.48, 1.05, 0.45); d2.rotation.x = Math.PI / 3; h.add(d2);
      } else {
        const hilt = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), M.brassPolish)); hilt.position.set(0.48, 0.86, 0.28); h.add(hilt);
        const guard = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.24, 0.06, 0.09, 0.015, 0.015, 0.01), M.goldShine)); guard.position.set(0.48, 1.0, 0.38); h.add(guard);
        const blade = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.07, 1.05, 0.12, 0.015, 0.015, 0.01), spec.weapon === 'halberd' ? M.iceCrystal : M.ironSteel)); blade.position.set(0.48, 1.44, 0.68); blade.rotation.x = Math.PI / 5; h.add(blade);
      }

      h.scale.set(1.25, 1.25, 1.25);
      return h;
    }

    function normalizeGeoForMerge(geo) {
      let g = geo.index ? geo.toNonIndexed() : geo.clone();
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) {
        const count = g.attributes.position ? g.attributes.position.count : 0;
        g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
      }
      Object.keys(g.attributes).forEach(function(k) {
        if (k !== 'position' && k !== 'normal' && k !== 'uv') {
          g.deleteAttribute(k);
        }
      });
      return g;
    }

    // Elder Counselor Statue / NPC: 500+ procedural geometric primitives merged via BufferGeometryUtils.mergeGeometries
    function createCounselor() {
      const M = createMaterialsPalette();
      const group = new THREE.Group();
      const buckets = {
        skin: { mat: M.skinLight, geos: [] },
        beard: { mat: M.hatWhite, geos: [] },
        robe: { mat: M.coatNavy, geos: [] },
        trim: { mat: M.roofCrimson, geos: [] },
        gold: { mat: M.goldShine, geos: [] },
        wood: { mat: M.woodDark, geos: [] },
        stone: { mat: M.stoneCarved, geos: [] },
        orb: { mat: M.elixirGlow, geos: [] },
      };
      let totalParts = 0;
      const mat4 = new THREE.Matrix4();
      const quat = new THREE.Quaternion();
      const euler = new THREE.Euler();
      const pos = new THREE.Vector3();
      const scl = new THREE.Vector3();

      function pushPart(bucketKey, rawGeo, x, y, z, rx, ry, rz, sx, sy, sz) {
        const g = normalizeGeoForMerge(rawGeo);
        euler.set(rx || 0, ry || 0, rz || 0);
        quat.setFromEuler(euler);
        pos.set(x || 0, y || 0, z || 0);
        scl.set(sx !== undefined ? sx : 1, sy !== undefined ? sy : 1, sz !== undefined ? sz : 1);
        mat4.compose(pos, quat, scl);
        g.applyMatrix4(mat4);
        buckets[bucketKey].geos.push(g);
        totalParts++;
      }

      // 1) Ceremonial dais & mosaic tiles (24 parts)
      const baseDisc = new THREE.CylinderGeometry(0.92, 1.05, 0.14, 18);
      pushPart('stone', baseDisc, 0, 0.07, 0);
      const tileGeo = new THREE.BoxGeometry(0.16, 0.04, 0.16);
      for (let t = 0; t < 20; t++) {
        const ang = (t / 20) * Math.PI * 2;
        pushPart(t % 2 === 0 ? 'gold' : 'stone', tileGeo, Math.cos(ang) * 0.78, 0.15, Math.sin(ang) * 0.78, 0, ang, 0);
      }
      baseDisc.dispose(); tileGeo.dispose();

      // 2) Flowing pleated robes & mantle (112 parts)
      const pleatGeo = new THREE.CylinderGeometry(0.06, 0.11, 0.92, 6);
      for (let p = 0; p < 36; p++) {
        const ang = (p / 36) * Math.PI * 2;
        const rad = 0.34 + (p % 2) * 0.03;
        pushPart(p % 6 === 0 ? 'trim' : 'robe', pleatGeo, Math.cos(ang) * rad, 0.62, Math.sin(ang) * rad, 0, ang, 0);
      }
      const upperRibGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.62, 6);
      for (let u = 0; u < 28; u++) {
        const ang = (u / 28) * Math.PI * 2;
        pushPart('robe', upperRibGeo, Math.cos(ang) * 0.27, 1.32, Math.sin(ang) * 0.27, 0, ang, 0);
      }
      const mantleGeo = new THREE.BoxGeometry(0.09, 0.12, 0.28);
      for (let m = 0; m < 24; m++) {
        const ang = (m / 24) * Math.PI * 2;
        pushPart(m % 3 === 0 ? 'gold' : 'trim', mantleGeo, Math.cos(ang) * 0.34, 1.56, Math.sin(ang) * 0.34, 0.25, -ang, 0);
      }
      const cuffGeo = new THREE.BoxGeometry(0.05, 0.22, 0.05);
      for (let c = 0; c < 24; c++) {
        const ang = (c / 12) * Math.PI * 2;
        const side = c < 12 ? -0.44 : 0.44;
        pushPart('robe', cuffGeo, side + Math.cos(ang) * 0.08, 1.24 + Math.sin(ang) * 0.04, 0.12, 0.2, 0, c < 12 ? 0.25 : -0.25);
      }
      pleatGeo.dispose(); upperRibGeo.dispose(); mantleGeo.dispose(); cuffGeo.dispose();

      // 3) Ornate belt, buckles, sandals & scroll pouch (66 parts)
      const studGeo = new THREE.BoxGeometry(0.075, 0.08, 0.06);
      for (let b = 0; b < 32; b++) {
        const ang = (b / 32) * Math.PI * 2;
        pushPart(b % 2 === 0 ? 'gold' : 'trim', studGeo, Math.cos(ang) * 0.31, 1.06, Math.sin(ang) * 0.31, 0, -ang, 0);
      }
      const strapGeo = new THREE.BoxGeometry(0.06, 0.04, 0.12);
      for (let s = 0; s < 18; s++) {
        const sx = s < 9 ? -0.16 : 0.16;
        pushPart('wood', strapGeo, sx + ((s % 3) - 1) * 0.04, 0.18 + Math.floor((s % 9) / 3) * 0.04, 0.18, 0, 0, 0);
      }
      const scrollGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.22, 6);
      for (let sc = 0; sc < 16; sc++) {
        pushPart(sc % 4 === 0 ? 'gold' : 'stone', scrollGeo, -0.34 + (sc % 4) * 0.035, 1.02 - Math.floor(sc / 4) * 0.05, 0.18, 0.2, 0.3, 0);
      }
      studGeo.dispose(); strapGeo.dispose(); scrollGeo.dispose();

      // 4) Head, ears, eyes, eyebrows & facial wrinkles (42 parts)
      const headCore = new THREE.SphereGeometry(0.24, 10, 8);
      pushPart('skin', headCore, 0, 1.84, 0);
      const microSph = new THREE.SphereGeometry(0.032, 6, 5);
      pushPart('skin', microSph, -0.24, 1.84, 0, 0, 0, 0, 0.8, 1.3, 0.7);
      pushPart('skin', microSph, 0.24, 1.84, 0, 0, 0, 0, 0.8, 1.3, 0.7);
      pushPart('skin', microSph, 0, 1.83, 0.23, 0, 0, 0, 0.9, 1.2, 1.3);
      pushPart('skin', microSph, -0.09, 1.81, 0.21, 0, 0, 0, 1.1, 0.8, 0.8);
      pushPart('skin', microSph, 0.09, 1.81, 0.21, 0, 0, 0, 1.1, 0.8, 0.8);
      pushPart('orb', microSph, -0.075, 1.87, 0.215, 0, 0, 0, 0.7, 0.7, 0.7);
      pushPart('orb', microSph, 0.075, 1.87, 0.215, 0, 0, 0, 0.7, 0.7, 0.7);
      const browLockGeo = new THREE.BoxGeometry(0.025, 0.025, 0.045);
      for (let br = 0; br < 18; br++) {
        const side = br < 9 ? -1 : 1;
        const idx = br % 9;
        pushPart('beard', browLockGeo, side * (0.04 + idx * 0.011), 1.925 + Math.sin(idx * 0.4) * 0.012, 0.215, 0, 0, side * -0.15);
      }
      const wrinkleGeo = new THREE.BoxGeometry(0.028, 0.01, 0.02);
      for (let wr = 0; wr < 16; wr++) {
        const row = Math.floor(wr / 8);
        const col = wr % 8;
        pushPart('skin', wrinkleGeo, -0.09 + col * 0.025, 1.95 + row * 0.025, 0.21);
      }
      headCore.dispose(); microSph.dispose(); browLockGeo.dispose(); wrinkleGeo.dispose();

      // 5) Dense layered flowing beard & mustache (184 whisker locks)
      const whiskerGeo = new THREE.ConeGeometry(0.028, 0.14, 5);
      for (let ring = 0; ring < 7; ring++) {
        const countInRing = 20;
        const ry = 1.72 - ring * 0.072;
        const fwd = 0.23 - ring * 0.014;
        const spread = 0.17 - ring * 0.016;
        for (let k = 0; k < countInRing; k++) {
          const frac = (k / (countInRing - 1)) - 0.5;
          const x = frac * spread * 2;
          const z = fwd - Math.abs(frac) * 0.08;
          pushPart('beard', whiskerGeo, x, ry, z, Math.PI + (ring % 2) * 0.08, 0, frac * 0.22);
        }
      }
      const mustGeo = new THREE.ConeGeometry(0.022, 0.11, 5);
      for (let ms = 0; ms < 24; ms++) {
        const side = ms < 12 ? -1 : 1;
        const i = ms % 12;
        pushPart('beard', mustGeo, side * (0.018 + i * 0.012), 1.77 - i * 0.008, 0.235 - i * 0.004, Math.PI * 0.72, 0, side * 0.55);
      }
      for (let sb = 0; sb < 20; sb++) {
        const side = sb < 10 ? -1 : 1;
        const i = sb % 10;
        pushPart('beard', mustGeo, side * 0.21, 1.82 - i * 0.025, 0.06 + (i % 2) * 0.03, Math.PI, 0, side * 0.12);
      }
      whiskerGeo.dispose(); mustGeo.dispose();

      // 6) Layered wound turban & crown crest (96 parts)
      const wrapGeo = new THREE.BoxGeometry(0.065, 0.07, 0.09);
      for (let tier = 0; tier < 4; tier++) {
        const n = 18;
        const r = 0.27 - tier * 0.028;
        const ty = 1.98 + tier * 0.065;
        for (let w = 0; w < n; w++) {
          const ang = (w / n) * Math.PI * 2 + tier * 0.18;
          pushPart(tier === 1 && w % 3 === 0 ? 'gold' : 'beard', wrapGeo, Math.cos(ang) * r, ty, Math.sin(ang) * r, 0.15, -ang, 0.08);
        }
      }
      const gemGeo = new THREE.OctahedronGeometry(0.045, 0);
      pushPart('orb', gemGeo, 0, 2.08, 0.28);
      for (let cb = 0; cb < 23; cb++) {
        const ang = (cb / 23) * Math.PI * 0.85 - 0.1;
        pushPart(cb % 3 === 0 ? 'gold' : 'trim', wrapGeo, 0.04 * Math.sin(cb), 2.18 + Math.sin(ang) * 0.16, 0.22 - cb * 0.014, ang * 0.4, 0, 0, 0.55, 0.8, 0.55);
      }
      wrapGeo.dispose(); gemGeo.dispose();

      // 7) Gnarled wisdom staff & crystal lantern (36 parts)
      const segGeo = new THREE.CylinderGeometry(0.035, 0.042, 0.18, 6);
      for (let st = 0; st < 14; st++) {
        pushPart('wood', segGeo, 0.52 + Math.sin(st * 0.7) * 0.02, 0.16 + st * 0.145, 0.24 + Math.cos(st * 0.6) * 0.015, Math.sin(st) * 0.05, 0, Math.cos(st) * 0.05);
      }
      const ringGeo = new THREE.TorusGeometry(0.06, 0.016, 5, 8);
      for (let rg = 0; rg < 10; rg++) {
        pushPart('gold', ringGeo, 0.52, 0.4 + rg * 0.18, 0.24, Math.PI / 2, 0, 0);
      }
      const orbGeo = new THREE.IcosahedronGeometry(0.11, 1);
      pushPart('orb', orbGeo, 0.52, 2.26, 0.24);
      const runeGeo = new THREE.BoxGeometry(0.03, 0.07, 0.03);
      for (let rn = 0; rn < 11; rn++) {
        const ang = (rn / 11) * Math.PI * 2;
        pushPart('gold', runeGeo, 0.52 + Math.cos(ang) * 0.16, 2.26 + Math.sin(ang * 2) * 0.04, 0.24 + Math.sin(ang) * 0.16, 0, -ang, 0.2);
      }
      segGeo.dispose(); ringGeo.dispose(); orbGeo.dispose(); runeGeo.dispose();

      const mergeFn = (THREE.BufferGeometryUtils && THREE.BufferGeometryUtils.mergeGeometries)
        || (window.BufferGeometryUtils && window.BufferGeometryUtils.mergeGeometries);

      Object.keys(buckets).forEach(function(k) {
        const bkt = buckets[k];
        if (!bkt.geos.length) return;
        let finalGeo = null;
        if (mergeFn && bkt.geos.length > 1) {
          finalGeo = mergeFn(bkt.geos, false);
          bkt.geos.forEach(function(gg) { gg.dispose(); });
        } else {
          finalGeo = bkt.geos[0];
        }
        if (finalGeo) {
          const mesh = shadowify(new THREE.Mesh(finalGeo, bkt.mat));
          group.add(mesh);
        }
      });

      group.userData.totalParts = totalParts;
      group.scale.set(1.08, 1.08, 1.08);
      return group;
    }

    function createWall3D(level) {
      const M = createMaterialsPalette();
      const g = new THREE.Group();
      const lvl = Math.max(1, Math.min(WALL_MAX_LEVEL, level || 1));
      const h = 0.72 + Math.min(lvl, 8) * 0.11;
      let mainMat = M.woodPlanks;
      let capMat = M.woodDark;
      let trimMat = M.woodTrim;
      if (lvl >= 3 && lvl <= 4) {
        mainMat = M.stoneBase;
        capMat = M.stoneLight;
        trimMat = M.ironDark;
      } else if (lvl >= 5 && lvl <= 6) {
        mainMat = M.stoneCarved;
        capMat = M.ironSteel;
        trimMat = M.brassPolish;
      } else if (lvl >= 7) {
        mainMat = M.obsidian;
        capMat = M.goldShine;
        trimMat = M.fireGlow;
      }
      const plinth = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.96, 0.18, 0.96, 0.03, 0.03, 0.04), M.stoneDark));
      plinth.position.y = 0.09; g.add(plinth);
      const body = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.86, h, 0.86, 0.04, 0.04, 0.05), mainMat));
      body.position.y = 0.16 + h * 0.5; g.add(body);
      const cap = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.94, 0.16, 0.94, 0.03, 0.03, 0.04), capMat));
      cap.position.y = 0.16 + h + 0.07; g.add(cap);
      const merlonGeo = createBeveledBoxGeometry(0.22, 0.2, 0.22, 0.025, 0.025, 0.03);
      [[-0.28, -0.28], [0.28, -0.28], [-0.28, 0.28], [0.28, 0.28]].forEach(function(mc) {
        const merlon = shadowify(new THREE.Mesh(merlonGeo, capMat));
        merlon.position.set(mc[0], 0.16 + h + 0.22, mc[1]); g.add(merlon);
      });
      // Corner iron rivets / reinforcement brackets
      const rivetGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.12, 8);
      [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].forEach(function(rc) {
        const rv = shadowify(new THREE.Mesh(rivetGeo, M.ironSteel));
        rv.position.set(rc[0], 0.16 + h * 0.5, rc[1]); g.add(rv);
      });
      if (lvl >= 5) {
        const band = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.92, 0.11, 0.92, 0.02, 0.02, 0.03), trimMat));
        band.position.y = 0.16 + h * 0.55; g.add(band);
      }
      return g;
    }

    function createElixirPump3D() {
      const M = createMaterialsPalette();
      const g = new THREE.Group();
      const pad = shadowify(new THREE.Mesh(createBeveledBoxGeometry(3.4, 0.24, 3.4, 0.05, 0.04, 0.18), M.stoneDark));
      pad.position.y = 0.12; g.add(pad);
      const b1 = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.82, 0.36, 18), M.stoneBase));
      b1.position.y = 0.36; g.add(b1);
      const vat = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 1.82, 20), M.elixirGlow));
      vat.position.y = 1.42; g.add(vat);
      const ringBot = shadowify(new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.07, 10, 22), M.ironDark));
      ringBot.position.y = 0.68; ringBot.rotation.x = Math.PI / 2; g.add(ringBot);
      const ringMid = shadowify(new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.07, 10, 22), M.brassPolish));
      ringMid.position.y = 1.42; ringMid.rotation.x = Math.PI / 2; g.add(ringMid);
      const cap = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.96, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.brassPolish));
      cap.position.y = 2.3; g.add(cap);
      const pipe = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.9, 12), M.ironSteel));
      pipe.position.set(1.12, 1.15, 0); pipe.rotation.z = Math.PI / 3; g.add(pipe);
      const braceGeo = createBeveledBoxGeometry(0.12, 1.65, 0.12, 0.02, 0.02, 0.02);
      [0, Math.PI * 0.66, Math.PI * 1.33].forEach(function(ang) {
        const br = shadowify(new THREE.Mesh(braceGeo, M.ironDark));
        br.position.set(Math.cos(ang) * 1.12, 1.4, Math.sin(ang) * 1.12);
        g.add(br);
      });
      const valve = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 16), M.goldShine));
      valve.position.set(1.26, 1.46, 0); valve.rotation.y = Math.PI / 2; valve.name = 'elixirValve'; g.add(valve);
      return g;
    }

    function createArcherTowerFallback3D() {
      const M = createMaterialsPalette();
      const g = new THREE.Group();
      const pad = shadowify(new THREE.Mesh(createBeveledBoxGeometry(3.2, 0.28, 3.2, 0.05, 0.04, 0.14), M.stoneDark));
      pad.position.y = 0.14; g.add(pad);
      const p1 = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.56, 0.6, 14), M.stoneBase));
      p1.position.y = 0.52; g.add(p1);
      const postGeo = new THREE.CylinderGeometry(0.14, 0.18, 3.55, 12);
      [[-0.82, -0.82], [0.82, -0.82], [-0.82, 0.82], [0.82, 0.82]].forEach(function(sc) {
        const st = shadowify(new THREE.Mesh(postGeo, M.woodDark)); st.position.set(sc[0], 2.32, sc[1]); g.add(st);
      });
      const brace = shadowify(new THREE.Mesh(createBeveledBoxGeometry(1.9, 0.22, 1.9, 0.03, 0.03, 0.05), M.woodTrim));
      brace.position.y = 2.35; g.add(brace);
      const ladderRail = createBeveledBoxGeometry(0.08, 3.4, 0.08, 0.015, 0.015, 0.02);
      const lr1 = shadowify(new THREE.Mesh(ladderRail, M.woodPlanks)); lr1.position.set(-0.22, 2.25, 0.92); g.add(lr1);
      const lr2 = shadowify(new THREE.Mesh(ladderRail, M.woodPlanks)); lr2.position.set(0.22, 2.25, 0.92); g.add(lr2);
      const deck = shadowify(new THREE.Mesh(createBeveledBoxGeometry(2.65, 0.34, 2.65, 0.05, 0.04, 0.1), M.woodPlanks));
      deck.position.y = 4.15; g.add(deck);
      const parapet = shadowify(new THREE.Mesh(createBeveledBoxGeometry(2.74, 0.24, 2.74, 0.03, 0.03, 0.08), M.brickWall));
      parapet.position.y = 4.44; g.add(parapet);
      const body = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.78, 12), M.bannerBlue));
      body.position.y = 4.86; g.add(body);
      const head = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), M.skinLight));
      head.position.y = 5.36; g.add(head);
      const hood = shadowify(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.32, 10), M.foliageDark));
      hood.position.y = 5.56; g.add(hood);
      return g;
    }

    function createCannonFallback3D() {
      const M = createMaterialsPalette();
      const g = new THREE.Group();
      const pad = shadowify(new THREE.Mesh(createBeveledBoxGeometry(3.2, 0.24, 3.2, 0.05, 0.04, 0.16), M.stoneDark));
      pad.position.y = 0.12; g.add(pad);
      const cb = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.65, 0.42, 18), M.stoneBase));
      cb.position.y = 0.42; g.add(cb);

      const turret = new THREE.Group();
      turret.name = 'cannonTurret';
      const cr = shadowify(new THREE.Mesh(createBeveledBoxGeometry(1.26, 0.56, 1.54, 0.04, 0.04, 0.06), M.woodDark));
      cr.position.y = 0.86; turret.add(cr);
      const wheelGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.12, 14);
      wheelGeo.rotateZ(Math.PI / 2);
      [[-0.7, 0.42], [0.7, 0.42], [-0.7, -0.42], [0.7, -0.42]].forEach(function(wp) {
        const w = shadowify(new THREE.Mesh(wheelGeo, M.ironDark));
        w.position.set(wp[0], 0.66, wp[1]); turret.add(w);
      });
      const barrel = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 1.92, 18), M.ironSteel));
      barrel.position.set(0, 1.28, 0.12); barrel.rotation.x = -Math.PI / 6; turret.add(barrel);
      const collar = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.07, 10, 18), M.brassPolish));
      collar.position.set(0, 1.18, -0.05); collar.rotation.x = -Math.PI / 6; turret.add(collar);
      const rim = shadowify(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.065, 10, 18), M.brassPolish));
      rim.position.set(0, 1.88, 1.0); rim.rotation.x = -Math.PI / 6; turret.add(rim);
      g.add(turret);
      return g;
    }

    function createBuilding3D(type, level) {
      const spec = GLB_MODEL_SPECS[type];
      if (spec && !useProceduralFallback) {
        const group = new THREE.Group();
        const attach = function(rawModel) {
          const fitted = normalizeModelToGrid(rawModel, spec.spanXZ, spec.maxY);
          applyShadowsToHierarchy(fitted, false);
          group.add(fitted);
        };
        if (modelCache[spec.url]) {
          attach(modelCache[spec.url].clone(true));
        } else {
          loadModel(spec.url).then(attach).catch(function() {});
        }
        return group;
      }
      if (type === 'townhall') return createTownHall3D(level);
      if (type === 'gold_mine') return createGoldMine3D();
      if (type === 'wall') return createWall3D(level);
      if (type === 'elixir_pump') return createElixirPump3D();
      if (type === 'archer_tower') return createArcherTowerFallback3D();
      return createCannonFallback3D();
    }

    function createTree() {
      const spec = GLB_MODEL_SPECS.tree;
      if (!useProceduralFallback) {
        const group = new THREE.Group();
        const attach = function(rawTree) {
          const fitted = normalizeModelToGrid(rawTree, spec.spanXZ, spec.maxY);
          applyShadowsToHierarchy(fitted, false);
          group.add(fitted);
        };
        if (modelCache[spec.url]) {
          attach(modelCache[spec.url].clone(true));
        } else {
          loadModel(spec.url).then(attach).catch(function() {});
        }
        return group;
      }
      return createPineTree3D();
    }

    function createCatapult3D() {
      const M = createMaterialsPalette();
      const c = new THREE.Group();
      const base = shadowify(new THREE.Mesh(createBeveledBoxGeometry(1.52, 0.28, 2.02, 0.03, 0.03, 0.04), M.woodDark)); base.position.y = 0.35; c.add(base);
      const railGeo = createBeveledBoxGeometry(0.18, 0.92, 0.2, 0.02, 0.02, 0.02);
      const railL = shadowify(new THREE.Mesh(railGeo, M.woodPlanks)); railL.position.set(-0.62, 0.85, 0); c.add(railL);
      const railR = shadowify(new THREE.Mesh(railGeo, M.woodPlanks)); railR.position.set(0.62, 0.85, 0); c.add(railR);
      const cross = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.42, 12), M.ironSteel)); cross.position.set(0, 1.15, 0); cross.rotation.z = Math.PI / 2; c.add(cross);
      const arm = shadowify(new THREE.Mesh(createBeveledBoxGeometry(0.18, 0.15, 1.82, 0.02, 0.02, 0.02), M.woodLight)); arm.position.set(0, 1.25, -0.35); arm.rotation.x = 0.52; c.add(arm);
      const cup = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.22, 12), M.ironDark)); cup.position.set(0, 1.7, -1.05); c.add(cup);
      const boulder = shadowify(new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), M.stoneCarved)); boulder.position.set(0, 1.88, -1.05); c.add(boulder);
      const wGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.14, 14); wGeo.rotateZ(Math.PI / 2);
      [[-0.84, -0.7], [0.84, -0.7], [-0.84, 0.7], [0.84, 0.7]].forEach(function(wp) {
        const wh = shadowify(new THREE.Mesh(wGeo, M.woodTrim)); wh.position.set(wp[0], 0.32, wp[1]); c.add(wh);
      });
      return c;
    }

    // =========================================================================
    // 44x44 GRID & A* PATHFINDING ENGINE (Typed Arrays, Min-Heap, No Corner Cut)
    // =========================================================================
    function worldToCell(x, z) {
      return [
        Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(x + HALF_GRID))),
        Math.max(0, Math.min(GRID_SIZE - 1, Math.floor(z + HALF_GRID))),
      ];
    }

    function cellToWorld(gx, gz) {
      return [gx - HALF_GRID + 0.5, gz - HALF_GRID + 0.5];
    }

    function getBuildingCells(b) {
      const size = BUILDING_SIZES[b.type] || 2;
      const cells = [];
      const minX = b.x - size * 0.5;
      const minZ = b.z - size * 0.5;
      const gx0 = Math.round(minX + HALF_GRID);
      const gz0 = Math.round(minZ + HALF_GRID);
      for (let dx = 0; dx < size; dx++) {
        for (let dz = 0; dz < size; dz++) {
          cells.push([gx0 + dx, gz0 + dz]);
        }
      }
      return cells;
    }

    function isPlacementValid(type, x, z, existingBuildings, ignoreId) {
      const cand = { type: type, x: x, z: z };
      const candCells = getBuildingCells(cand);
      for (let i = 0; i < candCells.length; i++) {
        const cx = candCells[i][0];
        const cz = candCells[i][1];
        if (cx < 1 || cx >= GRID_SIZE - 1 || cz < 1 || cz >= GRID_SIZE - 1) return false;
      }
      const occ = {};
      for (let b = 0; b < existingBuildings.length; b++) {
        const eb = existingBuildings[b];
        if (ignoreId && eb.id === ignoreId) continue;
        const bc = getBuildingCells(eb);
        for (let j = 0; j < bc.length; j++) {
          occ[bc[j][0] + ',' + bc[j][1]] = true;
        }
      }
      for (let i = 0; i < candCells.length; i++) {
        if (occ[candCells[i][0] + ',' + candCells[i][1]]) return false;
      }
      return true;
    }

    // Cell states: 0 = open ground, 1 = solid building, 2 = destructible wall
    function NavGrid(size) {
      this.size = size || GRID_SIZE;
      this.cells = new Uint8Array(this.size * this.size);
      this.wallIds = new Array(this.size * this.size);
      this.version = 1;
    }
    NavGrid.prototype.rebuild = function(buildings) {
      this.cells.fill(0);
      this.wallIds.fill(null);
      for (let i = 0; i < buildings.length; i++) {
        this.addBuilding(buildings[i], true);
      }
      this.version++;
    };
    NavGrid.prototype.addBuilding = function(b, skipBump) {
      if (!b || b.hp <= 0) return;
      const cs = getBuildingCells(b);
      const isWall = b.type === 'wall';
      for (let i = 0; i < cs.length; i++) {
        const gx = cs[i][0];
        const gz = cs[i][1];
        if (gx < 0 || gz < 0 || gx >= this.size || gz >= this.size) continue;
        const idx = gz * this.size + gx;
        this.cells[idx] = isWall ? 2 : 1;
        this.wallIds[idx] = isWall ? b.id : null;
      }
      if (!skipBump) this.version++;
    };
    NavGrid.prototype.removeBuilding = function(b) {
      if (!b) return;
      const cs = getBuildingCells(b);
      for (let i = 0; i < cs.length; i++) {
        const gx = cs[i][0];
        const gz = cs[i][1];
        if (gx < 0 || gz < 0 || gx >= this.size || gz >= this.size) continue;
        const idx = gz * this.size + gx;
        this.cells[idx] = 0;
        this.wallIds[idx] = null;
      }
      this.version++;
    };

    function AStarFinder(grid) {
      const N = grid.size * grid.size;
      this.grid = grid;
      this.gScore = new Float32Array(N);
      this.fScore = new Float32Array(N);
      this.parent = new Int32Array(N);
      this.closed = new Uint8Array(N);
      this.heapIdx = new Int32Array(N);
      this.heapSize = 0;
      this.cache = new Map();
      this.cacheVersion = -1;
      this.searchesThisFrame = 0;
    }
    AStarFinder.prototype.beginFrame = function() {
      this.searchesThisFrame = 0;
      if (this.cacheVersion !== this.grid.version) {
        this.cache.clear();
        this.cacheVersion = this.grid.version;
      }
    };
    AStarFinder.prototype._pushHeap = function(nodeIdx) {
      let i = this.heapSize++;
      const h = this.heapIdx;
      const f = this.fScore;
      h[i] = nodeIdx;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (f[h[p]] <= f[h[i]]) break;
        const tmp = h[p]; h[p] = h[i]; h[i] = tmp;
        i = p;
      }
    };
    AStarFinder.prototype._popHeap = function() {
      const h = this.heapIdx;
      const f = this.fScore;
      const top = h[0];
      const n = --this.heapSize;
      if (n > 0) {
        h[0] = h[n];
        let i = 0;
        while (true) {
          const l = (i << 1) + 1;
          const r = l + 1;
          let smallest = i;
          if (l < n && f[h[l]] < f[h[smallest]]) smallest = l;
          if (r < n && f[h[r]] < f[h[smallest]]) smallest = r;
          if (smallest === i) break;
          const tmp = h[i]; h[i] = h[smallest]; h[smallest] = tmp;
          i = smallest;
        }
      }
      return top;
    };
    AStarFinder.prototype.findPath = function(sx, sz, tx, tz, wallCost, respectBudget) {
      const S = this.grid.size;
      const cells = this.grid.cells;
      const startC = worldToCell(sx, sz);
      const goalC = worldToCell(tx, tz);
      const sgx = startC[0]; const sgz = startC[1];
      const tgx = goalC[0]; const tgz = goalC[1];
      const key = sgx + ',' + sgz + '>' + tgx + ',' + tgz + '@' + wallCost;
      if (this.cache.has(key)) return this.cache.get(key);
      if (respectBudget && this.searchesThisFrame >= 4) return null;
      this.searchesThisFrame++;

      const gScore = this.gScore;
      const fScore = this.fScore;
      const parent = this.parent;
      const closed = this.closed;
      gScore.fill(1e9);
      fScore.fill(1e9);
      parent.fill(-1);
      closed.fill(0);
      this.heapSize = 0;

      const startIdx = sgz * S + sgx;
      const goalIdx = tgz * S + tgx;
      const octile = function(ax, az, bx, bz) {
        const dx = Math.abs(ax - bx);
        const dz = Math.abs(az - bz);
        return (dx + dz) + (Math.SQRT2 - 2) * Math.min(dx, dz);
      };

      gScore[startIdx] = 0;
      fScore[startIdx] = octile(sgx, sgz, tgx, tgz);
      this._pushHeap(startIdx);

      const DIRS = [
        [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
        [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2],
      ];

      let bestIdx = startIdx;
      let bestDist = octile(sgx, sgz, tgx, tgz);
      let found = false;

      while (this.heapSize > 0) {
        const cur = this._popHeap();
        if (closed[cur]) continue;
        closed[cur] = 1;
        if (cur === goalIdx) { found = true; bestIdx = cur; break; }

        const cx = cur % S;
        const cz = (cur / S) | 0;
        const dGoal = octile(cx, cz, tgx, tgz);
        if (dGoal <= 1.5) {
          found = true; bestIdx = cur; break;
        }
        if (dGoal < bestDist) { bestDist = dGoal; bestIdx = cur; }

        for (let k = 0; k < 8; k++) {
          const dx = DIRS[k][0];
          const dz = DIRS[k][1];
          const stepCost = DIRS[k][2];
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= S || nz >= S) continue;
          const nIdx = nz * S + nx;
          if (closed[nIdx]) continue;
          const nType = cells[nIdx];
          if (nType === 1 && nIdx !== goalIdx) continue;
          // No corner-cutting across diagonal solid obstacles/walls
          if (dx !== 0 && dz !== 0) {
            const sideA = cells[cz * S + nx];
            const sideB = cells[nz * S + cx];
            if (sideA !== 0 || sideB !== 0) continue;
          }
          const extra = nType === 2 ? wallCost : 0;
          const candG = gScore[cur] + stepCost + extra;
          if (candG < gScore[nIdx]) {
            parent[nIdx] = cur;
            gScore[nIdx] = candG;
            fScore[nIdx] = candG + octile(nx, nz, tgx, tgz);
            this._pushHeap(nIdx);
          }
        }
      }

      const path = [];
      let trace = found ? bestIdx : bestIdx;
      let guard = 0;
      while (trace !== -1 && trace !== startIdx && guard++ < 400) {
        const gx = trace % S;
        const gz = (trace / S) | 0;
        const wc = cellToWorld(gx, gz);
        path.push({
          x: wc[0],
          z: wc[1],
          isWall: cells[trace] === 2,
          wallId: this.grid.wallIds[trace] || null,
        });
        trace = parent[trace];
      }
      path.reverse();
      if (this.cache.size > 240) this.cache.clear();
      this.cache.set(key, path);
      return path;
    };

    // =========================================================================
    // INSTANCED MESH SYSTEMS (Procedural Sculpted Scenery, Soldiers, Projectiles)
    // =========================================================================
    function mergeGeoInstances(geoSpecs) {
      const posArr = [];
      const normArr = [];
      const uvArr = [];
      const idxArr = [];
      let vOffset = 0;
      for (let p = 0; p < geoSpecs.length; p++) {
        const item = geoSpecs[p];
        const geo = item.geo;
        if (item.rx) geo.rotateX(item.rx);
        if (item.ry) geo.rotateY(item.ry);
        if (item.rz) geo.rotateZ(item.rz);
        if (item.sx || item.sy || item.sz) geo.scale(item.sx || 1, item.sy || 1, item.sz || 1);
        geo.translate(item.x || 0, item.y || 0, item.z || 0);
        const nonIdx = geo.index ? geo.toNonIndexed() : geo;
        const pos = nonIdx.attributes.position.array;
        const norm = nonIdx.attributes.normal.array;
        const uv = nonIdx.attributes.uv ? nonIdx.attributes.uv.array : null;
        const vCount = pos.length / 3;
        for (let i = 0; i < pos.length; i++) posArr.push(pos[i]);
        for (let i = 0; i < norm.length; i++) normArr.push(norm[i]);
        if (uv) {
          for (let i = 0; i < uv.length; i++) uvArr.push(uv[i]);
        } else {
          for (let i = 0; i < vCount; i++) { uvArr.push(0, 0); }
        }
        for (let i = 0; i < vCount; i++) idxArr.push(vOffset + i);
        vOffset += vCount;
        if (nonIdx !== geo) nonIdx.dispose();
        geo.dispose();
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
      out.setAttribute('normal', new THREE.Float32BufferAttribute(normArr, 3));
      out.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
      out.setIndex(idxArr);
      return out;
    }

    function createMergedGeometryList(parts) {
      return mergeGeoInstances(parts.map(function(spec) {
        return {
          geo: createBeveledBoxGeometry(spec.w, spec.h, spec.d, 0.025, 0.025, 0.025),
          rx: spec.rx, ry: spec.ry, rz: spec.rz,
          x: spec.x, y: spec.y, z: spec.z,
        };
      }));
    }

    function buildTroopInstancedGeometry(kind) {
      if (kind === 'giant') {
        return createMergedGeometryList([
          { w: 0.42, h: 0.72, d: 0.42, x: -0.28, y: 0.36, z: 0 },
          { w: 0.42, h: 0.72, d: 0.42, x: 0.28, y: 0.36, z: 0 },
          { w: 1.12, h: 1.15, d: 0.78, x: 0, y: 1.25, z: 0 },
          { w: 0.56, h: 0.52, d: 0.56, x: 0, y: 2.08, z: 0.04 },
          { w: 0.34, h: 0.92, d: 0.34, x: -0.74, y: 1.24, z: 0.12 },
          { w: 0.34, h: 0.92, d: 0.34, x: 0.74, y: 1.24, z: 0.12 },
        ]);
      }
      if (kind === 'dragon') {
        return createMergedGeometryList([
          { w: 0.64, h: 0.56, d: 1.24, x: 0, y: 1.8, z: 0, rx: 0.22 },
          { w: 0.44, h: 0.42, d: 0.58, x: 0, y: 2.1, z: 0.74 },
          { w: 1.35, h: 0.1, d: 0.78, x: -0.92, y: 1.98, z: -0.05, rz: 0.25 },
          { w: 1.35, h: 0.1, d: 0.78, x: 0.92, y: 1.98, z: -0.05, rz: -0.25 },
        ]);
      }
      if (kind === 'catapult') {
        return createMergedGeometryList([
          { w: 1.45, h: 0.28, d: 1.9, x: 0, y: 0.36, z: 0 },
          { w: 0.18, h: 0.85, d: 0.2, x: -0.62, y: 0.86, z: 0 },
          { w: 0.18, h: 0.85, d: 0.2, x: 0.62, y: 0.86, z: 0 },
          { w: 0.22, h: 0.16, d: 1.75, x: 0, y: 1.35, z: -0.28, rx: 0.48 },
          { w: 0.2, h: 0.52, d: 0.52, x: -0.82, y: 0.26, z: -0.66 },
          { w: 0.2, h: 0.52, d: 0.52, x: 0.82, y: 0.26, z: -0.66 },
          { w: 0.2, h: 0.52, d: 0.52, x: -0.82, y: 0.26, z: 0.66 },
          { w: 0.2, h: 0.52, d: 0.52, x: 0.82, y: 0.26, z: 0.66 },
        ]);
      }
      if (kind === 'archer') {
        return createMergedGeometryList([
          { w: 0.16, h: 0.45, d: 0.18, x: -0.12, y: 0.22, z: 0 },
          { w: 0.16, h: 0.45, d: 0.18, x: 0.12, y: 0.22, z: 0 },
          { w: 0.44, h: 0.58, d: 0.3, x: 0, y: 0.72, z: 0 },
          { w: 0.34, h: 0.34, d: 0.34, x: 0, y: 1.2, z: 0 },
          { w: 0.1, h: 0.72, d: 0.14, x: 0.34, y: 0.86, z: 0.24 },
        ]);
      }
      // barbarian default
      return createMergedGeometryList([
        { w: 0.18, h: 0.46, d: 0.2, x: -0.13, y: 0.23, z: 0 },
        { w: 0.18, h: 0.46, d: 0.2, x: 0.13, y: 0.23, z: 0 },
        { w: 0.5, h: 0.62, d: 0.36, x: 0, y: 0.74, z: 0 },
        { w: 0.36, h: 0.36, d: 0.36, x: 0, y: 1.24, z: 0 },
        { w: 0.12, h: 0.82, d: 0.12, x: 0.38, y: 0.9, z: 0.24, rx: 0.35 },
      ]);
    }

    function TroopInstancer(parentGroup, capacityPerType) {
      this.cap = capacityPerType || 200;
      this.types = ['barbarian', 'archer', 'giant', 'dragon', 'catapult'];
      this.buckets = {};
      this.dummy = new THREE.Object3D();
      this.tmpColor = new THREE.Color();
      const troopTex = createCanvasTexture('metal', 1, 1);
      for (let i = 0; i < this.types.length; i++) {
        const tp = this.types[i];
        const geo = buildTroopInstancedGeometry(tp);
        const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: troopTex, roughness: 0.54, metalness: 0.22 });
        const mesh = new THREE.InstancedMesh(geo, mat, this.cap);
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        mesh.frustumCulled = false;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.count = 0;
        parentGroup.add(mesh);
        this.buckets[tp] = { mesh: mesh, geo: geo, mat: mat, items: [] };
      }
    }
    TroopInstancer.prototype.clear = function() {
      for (let i = 0; i < this.types.length; i++) {
        const b = this.buckets[this.types[i]];
        b.items.length = 0;
        b.mesh.count = 0;
      }
    };
    TroopInstancer.prototype.add = function(type, unitObj) {
      const b = this.buckets[type];
      if (!b || b.items.length >= this.cap) return -1;
      unitObj._instIdx = b.items.length;
      unitObj._instType = type;
      b.items.push(unitObj);
      b.mesh.count = b.items.length;
      return unitObj._instIdx;
    };
    TroopInstancer.prototype.remove = function(unitObj) {
      const b = this.buckets[unitObj._instType];
      if (!b || unitObj._instIdx === undefined || unitObj._instIdx < 0) return;
      const idx = unitObj._instIdx;
      const lastIdx = b.items.length - 1;
      if (idx !== lastIdx) {
        const swapped = b.items[lastIdx];
        b.items[idx] = swapped;
        swapped._instIdx = idx;
      }
      b.items.pop();
      unitObj._instIdx = -1;
      b.mesh.count = b.items.length;
    };
    TroopInstancer.prototype.sync = function(timeSec, freezeTime) {
      const dummy = this.dummy;
      const col = this.tmpColor;
      const baseColors = { barbarian: 0xd9480f, archer: 0x2563eb, giant: 0x92400e, dragon: 0xb91c1c, catapult: 0x78350f };
      for (let tIdx = 0; tIdx < this.types.length; tIdx++) {
        const tp = this.types[tIdx];
        const b = this.buckets[tp];
        if (!b.items.length) { b.mesh.count = 0; continue; }
        let colorDirty = false;
        for (let i = 0; i < b.items.length; i++) {
          const u = b.items[i];
          const bob = u.moving ? Math.abs(Math.sin(timeSec * 8 + (u.bobOffset || 0))) * 0.14 : Math.sin(timeSec * 2 + (u.bobOffset || 0)) * 0.03;
          dummy.position.set(u.x, (u.baseY || 0) + bob, u.z);
          dummy.rotation.set(0, u.rotY || 0, 0);
          const sc = u.scale || 1;
          dummy.scale.set(sc, sc, sc);
          dummy.updateMatrix();
          b.mesh.setMatrixAt(i, dummy.matrix);
          if (u.hitFlashUntil && u.hitFlashUntil > freezeTime) {
            col.setHex(0xffffff);
          } else if (u.rageUntil && u.rageUntil > freezeTime) {
            col.setHex(0xe879f9);
          } else {
            col.setHex(u.tintHex || baseColors[tp] || 0xffffff);
          }
          b.mesh.setColorAt(i, col);
          colorDirty = true;
        }
        b.mesh.count = b.items.length;
        b.mesh.instanceMatrix.needsUpdate = true;
        if (colorDirty && b.mesh.instanceColor) b.mesh.instanceColor.needsUpdate = true;
      }
    };
    TroopInstancer.prototype.dispose = function() {
      for (let i = 0; i < this.types.length; i++) {
        const b = this.buckets[this.types[i]];
        b.geo.dispose();
        b.mat.dispose();
      }
    };

    function populateDirtPaths(buildings, parentGroup) {
      if (!parentGroup || !buildings || !buildings.length) return;
      const dirtTex = createCanvasTexture('dirt', 1, 2);
      const stoneTex = createCanvasTexture('stone', 2, 2);
      const pathMat = getSharedMat('dirtPathMat', {
        color: 0xd6b084, map: dirtTex, roughness: 0.94, metalness: 0.02,
        polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
      });
      const plazaMat = getSharedMat('stonePlazaMat', {
        color: 0xb6bec8, map: stoneTex, roughness: 0.85, metalness: 0.08,
        polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
      });

      const th = buildings.find(function(b) { return b.type === 'townhall'; }) || buildings[0];
      // Central flagstone courtyard pad around Town Hall
      const plazaGeo = createBeveledBoxGeometry(6.8, 0.06, 6.8, 0.04, 0.02, 0.65);
      const plaza = new THREE.Mesh(plazaGeo, plazaMat);
      plaza.position.set(th.x, 0.02, th.z);
      plaza.receiveShadow = true;
      plaza.userData.isDynamic = true;
      parentGroup.add(plaza);

      // Dirt footpaths linking Town Hall hub to nearby functional structures
      let count = 0;
      for (let i = 0; i < buildings.length && count < 18; i++) {
        const b = buildings[i];
        if (!b || b.id === th.id || b.type === 'wall') continue;
        const dx = b.x - th.x;
        const dz = b.z - th.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1.2 || dist > 26) continue;
        count++;
        const segGeo = createBeveledBoxGeometry(1.08, 0.045, dist, 0.03, 0.015, 0.14);
        const seg = new THREE.Mesh(segGeo, pathMat);
        seg.position.set((th.x + b.x) * 0.5, 0.018, (th.z + b.z) * 0.5);
        seg.rotation.y = Math.atan2(dx, dz);
        seg.receiveShadow = true;
        seg.userData.isDynamic = true;
        parentGroup.add(seg);
      }
    }

    function ParticlePool(parentGroup, maxCount) {
      this.cap = maxCount || PARTICLE_CAP;
      this.geo = new THREE.BoxGeometry(1, 1, 1);
      this.mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
      this.mesh = new THREE.InstancedMesh(this.geo, this.mat, this.cap);
      this.mesh.count = 0;
      this.mesh.frustumCulled = false;
      this.mesh.userData.isDynamic = false;
      parentGroup.add(this.mesh);
      this.dummy = new THREE.Object3D();
      this.col = new THREE.Color();
      this.weatherAccum = 0;
      this.pool = [];
      for (let i = 0; i < this.cap; i++) {
        this.pool.push({
          active: false, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
          life: 0, maxLife: 1, size: 0.2, gravity: 9.8, colHex: 0xffffff,
        });
      }
      this.cursor = 0;
    }
    ParticlePool.prototype.emitBurst = function(x, y, z, count, colorHex, speed, gravity, size, maxLife) {
      const n = Math.max(1, count || 6);
      const spd = speed !== undefined ? speed : 3.2;
      const g = gravity !== undefined ? gravity : 7.5;
      const sz = size !== undefined ? size : 0.22;
      const ml = maxLife !== undefined ? maxLife : 0.65;
      for (let i = 0; i < n; i++) {
        const p = this.pool[this.cursor];
        this.cursor = (this.cursor + 1) % this.cap;
        const ang = Math.random() * Math.PI * 2;
        const hSpd = (0.35 + Math.random() * 0.65) * spd;
        p.active = true;
        p.x = x + (Math.random() - 0.5) * 0.3;
        p.y = y + Math.random() * 0.25;
        p.z = z + (Math.random() - 0.5) * 0.3;
        p.vx = Math.cos(ang) * hSpd;
        p.vy = (0.45 + Math.random() * 0.85) * spd;
        p.vz = Math.sin(ang) * hSpd;
        p.life = 0;
        p.maxLife = ml * (0.75 + Math.random() * 0.5);
        p.size = sz * (0.75 + Math.random() * 0.5);
        p.gravity = g;
        p.colHex = colorHex || 0xfde047;
      }
    };
    ParticlePool.prototype.update = function(dt, weatherType, weatherColor) {
      if (weatherType && weatherType !== 'none') {
        this.weatherAccum += dt * (weatherType === 'snow' ? 24 : 14);
        while (this.weatherAccum >= 1) {
          this.weatherAccum -= 1;
          const p = this.pool[this.cursor];
          this.cursor = (this.cursor + 1) % this.cap;
          p.active = true;
          p.x = (Math.random() - 0.5) * (GRID_SIZE + 8);
          p.z = (Math.random() - 0.5) * (GRID_SIZE + 8);
          if (weatherType === 'ember') {
            p.y = 0.2 + Math.random() * 0.6;
            p.vx = (Math.random() - 0.5) * 1.4;
            p.vy = 1.6 + Math.random() * 2.2;
            p.vz = (Math.random() - 0.5) * 1.4;
            p.gravity = -0.35;
            p.size = 0.14;
            p.maxLife = 1.8;
          } else if (weatherType === 'snow') {
            p.y = 14 + Math.random() * 4;
            p.vx = (Math.random() - 0.5) * 1.1;
            p.vy = -2.8 - Math.random() * 1.2;
            p.vz = (Math.random() - 0.5) * 1.1;
            p.gravity = 0;
            p.size = 0.15;
            p.maxLife = 4.2;
          } else {
            p.y = 0.5 + Math.random() * 3.5;
            p.vx = 2.6 + Math.random() * 2.0;
            p.vy = (Math.random() - 0.5) * 0.4;
            p.vz = 1.0 + Math.random() * 1.2;
            p.gravity = 0;
            p.size = 0.13;
            p.maxLife = 2.2;
          }
          p.life = 0;
          p.colHex = weatherColor || 0xffffff;
        }
      }
      let activeCount = 0;
      const dummy = this.dummy;
      const col = this.col;
      for (let i = 0; i < this.cap; i++) {
        const p = this.pool[i];
        if (!p.active) continue;
        p.life += dt;
        if (p.life >= p.maxLife || p.y < -0.5) {
          p.active = false;
          continue;
        }
        p.vy -= p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        const fade = Math.max(0.05, 1 - p.life / p.maxLife);
        const s = p.size * fade;
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.life * 3.2, p.life * 2.4, 0);
        dummy.scale.set(s, s, s);
        dummy.updateMatrix();
        this.mesh.setMatrixAt(activeCount, dummy.matrix);
        col.setHex(p.colHex);
        this.mesh.setColorAt(activeCount, col);
        activeCount++;
      }
      this.mesh.count = activeCount;
      this.mesh.instanceMatrix.needsUpdate = true;
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    };
    ParticlePool.prototype.clear = function() {
      for (let i = 0; i < this.cap; i++) this.pool[i].active = false;
      this.mesh.count = 0;
    };
    ParticlePool.prototype.dispose = function() {
      this.geo.dispose();
      this.mat.dispose();
    };

    function createSceneryInstancedGroup(parentGroup, biomeId) {
      const bCfg = BIOME_CONFIGS[biomeId] || BIOME_CONFIGS.meadow;
      const style = bCfg.propStyle || 'trees';
      const dummy = new THREE.Object3D();
      const rockGeo = new THREE.IcosahedronGeometry(0.62, 1);
      const rockColor = style === 'snow' ? 0xcbe3f7 : (style === 'lava' ? 0x2b1d1d : (style === 'palms' || style === 'oasis' ? 0xc99c5b : 0x94a3b8));
      const rockMat = new THREE.MeshStandardMaterial({ color: rockColor, map: createCanvasTexture('stone', 1, 1), roughness: 0.86, metalness: 0.08 });

      const propGroup = new THREE.Group();
      const M = createMaterialsPalette();

      if (style === 'trees') {
        for (let i = 0; i < 36; i++) {
          const ang = (i / 36) * Math.PI * 2 + (i % 2) * 0.06;
          const dist = 24.6 + (i % 4) * 1.95;
          const treeObj = createTree();
          const sc = 0.86 + (i % 5) * 0.11;
          treeObj.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
          treeObj.rotation.y = i * 0.75;
          treeObj.scale.setScalar(sc);
          propGroup.add(treeObj);
        }
      } else if (style === 'palms' || style === 'oasis') {
        const trunkGeo = new THREE.CylinderGeometry(0.14, 0.24, 3.2, 8);
        const frondGeo = createBeveledBoxGeometry(0.45, 0.08, 1.65, 0.02, 0.02, 0.02);
        const count = style === 'oasis' ? 28 : 22;
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2;
          const dist = 24.8 + (i % 3) * 2.1;
          const palm = new THREE.Group();
          const tr = shadowify(new THREE.Mesh(trunkGeo, M.barkWood));
          tr.position.y = 1.6; tr.rotation.z = 0.14;
          palm.add(tr);
          for (let f = 0; f < 5; f++) {
            const fang = (f / 5) * Math.PI * 2;
            const fr = shadowify(new THREE.Mesh(frondGeo, style === 'oasis' ? M.foliagePine : M.foliageDark));
            fr.position.set(Math.cos(fang) * 0.75 - 0.15, 3.1, Math.sin(fang) * 0.75);
            fr.rotation.y = -fang; fr.rotation.x = 0.36;
            palm.add(fr);
          }
          palm.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
          palm.rotation.y = i * 0.9;
          palm.scale.setScalar(0.9 + (i % 4) * 0.1);
          propGroup.add(palm);
        }
        if (style === 'oasis') {
          const pool = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.4, 0.1, 24), M.iceCrystal);
          pool.position.set(27, 0.04, -14);
          propGroup.add(pool);
        }
      } else if (style === 'snow') {
        const crystalGeo = new THREE.OctahedronGeometry(0.75, 0);
        for (let i = 0; i < 30; i++) {
          const ang = (i / 30) * Math.PI * 2;
          const dist = 24.5 + (i % 4) * 1.9;
          if (i % 3 === 0) {
            const cry = shadowify(new THREE.Mesh(crystalGeo, M.iceCrystal));
            cry.position.set(Math.cos(ang) * dist, 1.1, Math.sin(ang) * dist);
            cry.scale.set(0.7, 2.2, 0.7);
            propGroup.add(cry);
          } else {
            const tr = createPineTree3D();
            const cap = shadowify(new THREE.Mesh(new THREE.IcosahedronGeometry(0.7, 1), M.hatWhite));
            cap.position.y = 3.9; cap.scale.set(1.1, 0.45, 1.1);
            tr.add(cap);
            tr.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
            tr.scale.setScalar(0.85 + (i % 3) * 0.12);
            propGroup.add(tr);
          }
        }
      } else if (style === 'lava') {
        const spireGeo = new THREE.ConeGeometry(0.85, 4.2, 6);
        const magmaGeo = new THREE.CylinderGeometry(0.95, 1.15, 0.1, 10);
        for (let i = 0; i < 28; i++) {
          const ang = (i / 28) * Math.PI * 2;
          const dist = 24.6 + (i % 4) * 2.0;
          const spire = shadowify(new THREE.Mesh(spireGeo, M.obsidian));
          spire.position.set(Math.cos(ang) * dist, 1.8, Math.sin(ang) * dist);
          spire.rotation.set((i % 2) * 0.15, i * 0.8, 0.1);
          propGroup.add(spire);
          if (i % 2 === 0) {
            const pool = new THREE.Mesh(magmaGeo, M.fireGlow);
            pool.position.set(Math.cos(ang + 0.1) * (dist - 1.2), 0.05, Math.sin(ang + 0.1) * (dist - 1.2));
            propGroup.add(pool);
          }
        }
      } else {
        // swamp / mist gnarled trunks & monoliths
        const monoGeo = createBeveledBoxGeometry(0.75, 2.8, 0.75, 0.06, 0.06, 0.08);
        for (let i = 0; i < 28; i++) {
          const ang = (i / 28) * Math.PI * 2;
          const dist = 24.6 + (i % 4) * 1.9;
          const obj = i % 2 === 0 ? createPineTree3D() : shadowify(new THREE.Mesh(monoGeo, M.stoneDark));
          obj.position.set(Math.cos(ang) * dist, i % 2 === 0 ? 0 : 1.3, Math.sin(ang) * dist);
          propGroup.add(obj);
        }
      }
      parentGroup.add(propGroup);

      const rockCount = 28;
      const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
      rocks.castShadow = true; rocks.receiveShadow = true;
      for (let i = 0; i < rockCount; i++) {
        const ang = (i / rockCount) * Math.PI * 2 + 0.15;
        const dist = 23.1 + (i % 4) * 1.45;
        dummy.position.set(Math.cos(ang) * dist, 0.34, Math.sin(ang) * dist);
        dummy.rotation.set(i * 0.4, i * 0.9, i * 0.2);
        dummy.scale.set(0.8 + (i % 3) * 0.25, 0.55 + (i % 2) * 0.25, 0.8 + (i % 3) * 0.2);
        dummy.updateMatrix();
        rocks.setMatrixAt(i, dummy.matrix);
      }
      rocks.instanceMatrix.needsUpdate = true;
      rocks.computeBoundingSphere();
      parentGroup.add(rocks);

      return function disposeScenery() {
        parentGroup.remove(propGroup);
        disposeObject3D(propGroup);
        parentGroup.remove(rocks);
        rockGeo.dispose();
        rockMat.dispose();
      };
    }

    function Icon({ name, className = 'w-4 h-4' }) {
      return (
        <svg className={'ico ' + className} aria-hidden="true">
          <use href={'#ico-' + name} />
        </svg>
      );
    }

    // =========================================================================
    // MAIN REACT APPLICATION
    // =========================================================================
    function BrigadeWarsApp() {
      const [state, setState] = useState(function() {
        try {
          const raw = localStorage.getItem(SAVE_KEY);
          if (raw) return sanitizeLoadedState(JSON.parse(raw));
        } catch (e) {}
        return getDefaultState();
      });

      const [started, setStarted] = useState(function() {
        return Boolean(localStorage.getItem(BATTLE_SAVE_KEY));
      });
      const [mode, setMode] = useState(function() {
        return localStorage.getItem(BATTLE_SAVE_KEY) ? 'battle' : 'village';
      });
      const [modal, setModal] = useState(null);
      const [shopTab, setShopTab] = useState('economy');
      const [armyTab, setArmyTab] = useState('troops');
      const [scoutIdx, setScoutIdx] = useState(0);
      const [scoutTab, setScoutTab] = useState('world');
      const [worldFilter, setWorldFilter] = useState('all');
      const [cloudPvpBases, setCloudPvpBases] = useState([]);
      const [pvpLoading, setPvpLoading] = useState(false);
      const [nationTab, setNationTab] = useState('my');
      const [nationNameInput, setNationNameInput] = useState('');
      const [nationTagInput, setNationTagInput] = useState('');
      const [nationDescInput, setNationDescInput] = useState('');
      const [emblemPrimary, setEmblemPrimary] = useState('#1e3a8a');
      const [emblemAccent, setEmblemAccent] = useState('#f59e0b');
      const [emblemBrushColor, setEmblemBrushColor] = useState('#fef08a');
      const [emblemShape, setEmblemShape] = useState('heater');
      const [cloudNations, setCloudNations] = useState([]);
      const [nationsLoading, setNationsLoading] = useState(false);
      const [draftEmblemUrl, setDraftEmblemUrl] = useState('');
      const [selectedBuildingId, setSelectedBuildingId] = useState(null);
      const [sheetExpanded, setSheetExpanded] = useState(false);
      const [compareHold, setCompareHold] = useState(false);
      const [placementMode, setPlacementMode] = useState(null); // null | { kind: 'building', item, x, z, valid } | { kind: 'wall', erase: false, cells: {}, goldTotal: 0 }
      const [toast, setToast] = useState(null);
      const [battleLog, setBattleLog] = useState([]);
      const [floatingDmgs, setFloatingDmgs] = useState([]);
      const [buildBadgePos, setBuildBadgePos] = useState([]);
      const [activeBattleTool, setActiveBattleTool] = useState('barbarian');
      const [toolKind, setToolKind] = useState('troop'); // 'troop' | 'spell' | 'siege' | 'hero'
      const [heroCommandMode, setHeroCommandMode] = useState(false);
      const [heroDeployed, setHeroDeployed] = useState(false);
      const [heroPowerCd, setHeroPowerCd] = useState(0);
      const [battleResult, setBattleResult] = useState(null); // null | { outcome: 'victory'|'defeat', stars: 0..3, pct: number, loot: {} }
      const [battleStats, setBattleStats] = useState({ pct: 0, stars: 0, secLeft: BATTLE_DURATION_SEC });
      const [battleSpeed, setBattleSpeed] = useState(1);
      const [muted, setMuted] = useState(false);
      const [isFullscreen, setIsFullscreen] = useState(false);
      const [dayPhaseKey, setDayPhaseKey] = useState('phase.day');
      const [tutStep, setTutStep] = useState(0);
      const [showTut, setShowTut] = useState(false);
      const [fbConfigText, setFbConfigText] = useState(function() {
        try { return localStorage.getItem(FB_CONFIG_KEY) || ''; } catch (e) { return ''; }
      });
      const [fbConfigVersion, setFbConfigVersion] = useState(0);
      const [authUser, setAuthUser] = useState(null);
      const [syncStatus, setSyncStatus] = useState('local');
      const [lastSyncedAt, setLastSyncedAt] = useState(null);
      const [syncErrorMsg, setSyncErrorMsg] = useState('');
      const [pendingConflict, setPendingConflict] = useState(null);
      const [contextLost, setContextLost] = useState(false);
      const [ctxRebuildTick, setCtxRebuildTick] = useState(0);
      const [sceneReadyTick, setSceneReadyTick] = useState(0);
      const [threeReady, setThreeReady] = useState(function() {
        return Boolean(window.THREE && (window.GLTFLoader || (window.THREE && window.THREE.GLTFLoader)));
      });
      const [modelsState, setModelsState] = useState({ status: 'loading', loaded: 0, total: ALL_GLB_URLS.length, failedUrl: '' });
      const [modelRetryTick, setModelRetryTick] = useState(0);
      const [resetStep, setResetStep] = useState(0);
      const [showFbCfgInSettings, setShowFbCfgInSettings] = useState(false);
      const [adBusy, setAdBusy] = useState(false);
      const [debugStats, setDebugStats] = useState({ fps: 60, draws: 0, units: 0, showGrid: IS_DEBUG_MODE });
      const [nowTick, setNowTick] = useState(function() { return Date.now(); });

      const mountRef = useRef(null);
      const importInputRef = useRef(null);
      const nationCanvasRef = useRef(null);
      const emblemHistoryRef = useRef([]);
      const emblemDrawingRef = useRef(false);
      const emblemLastPtRef = useRef(null);
      const stateRef = useRef(state);
      stateRef.current = state;
      const modeRef = useRef(mode);
      modeRef.current = mode;
      const startedRef = useRef(started);
      startedRef.current = started;
      const authUserRef = useRef(authUser);
      authUserRef.current = authUser;
      const pendingConflictRef = useRef(pendingConflict);
      pendingConflictRef.current = pendingConflict;
      const toolRef = useRef({ id: activeBattleTool, kind: toolKind, heroCmd: heroCommandMode });
      toolRef.current = { id: activeBattleTool, kind: toolKind, heroCmd: heroCommandMode };
      const placementRef = useRef(placementMode);
      placementRef.current = placementMode;
      const heroDeployedRef = useRef(heroDeployed);
      heroDeployedRef.current = heroDeployed;
      const battleSpeedRef = useRef(battleSpeed);
      battleSpeedRef.current = battleSpeed;
      const battleTimerRef = useRef(BATTLE_DURATION_SEC);
      const lastMidgameAdRef = useRef(0);
      const currentTargetBaseRef = useRef(null);

      // Cached scene objects (no per-frame scene.traverse)
      const animatedFlagsRef = useRef([]);
      const animatedValvesRef = useRef([]);
      const patrolHeroRef = useRef(null);
      const counselorRef = useRef(null);
      const activeBiomeRef = useRef('meadow');
      const particlePoolRef = useRef(null);
      const navGridRef = useRef(new NavGrid(GRID_SIZE));
      const astarRef = useRef(null);
      const troopInstancerRef = useRef(null);
      const campInstancerRef = useRef(null);
      const campUnitsRef = useRef([]);

      // Battle & Pooling refs
      const battleUnitsRef = useRef([]);
      const enemyBuildingsRef = useRef([]);
      const projectilesRef = useRef([]);
      const projPoolRef = useRef({ items: [], geoSmall: null, geoLarge: null });
      const activeSpellsRef = useRef([]);
      const spellPreviewRef = useRef(null);
      const shakeRef = useRef(0);
      const toastTimerRef = useRef(null);
      const autoSyncTimerRef = useRef(null);
      const autoSyncOnHideRef = useRef(null);
      const battleFinishedRef = useRef(false);
      const heroPowerCdRef = useRef(heroPowerCd);
      heroPowerCdRef.current = heroPowerCd;
      const keyHandlersRef = useRef({});
      const sceneObjRef = useRef({ scene: null, camera: null, renderer: null, villageGroup: null, battleGroup: null, debugGroup: null, previewGroup: null, wallPreviewMesh: null, applyBiome: null, particlePool: null });

      const t = useCallback(function(key, params) {
        return translate(key, params, stateRef.current.lang);
      }, [state.lang]);
      const tRef = useRef(t);
      tRef.current = t;

      const setLanguage = function(newLang) {
        if (!LOCALES[newLang]) return;
        SoundFX.click();
        try { localStorage.setItem(LANG_STORAGE_KEY, newLang); } catch (e) {}
        window.__CUR_LANG__ = newLang;
        setState(function(p) { return Object.assign({}, p, { lang: newLang }); });
      };

      // Sync document dir, lang, and quality CSS marker
      useEffect(function() {
        const meta = LANG_META[state.lang] || LANG_META.en;
        document.documentElement.lang = meta.bcp47;
        document.documentElement.dir = meta.dir;
        document.documentElement.setAttribute('data-quality', state.quality || 'medium');
        window.__CUR_LANG__ = state.lang;
      }, [state.lang, state.quality]);

      // Ensure ESM Three.js + GLTFLoader readiness & CrazyGames SDK init
      useEffect(function() {
        if (window.THREE && (window.GLTFLoader || window.THREE.GLTFLoader)) {
          setThreeReady(true);
        } else {
          const onReady = function() { setThreeReady(true); };
          window.addEventListener('three-ready', onReady);
          return function() { window.removeEventListener('three-ready', onReady); };
        }
      }, []);

      useEffect(function() {
        PlatformSDK.init().then(function(ok) {
          if (ok) PlatformSDK.loadingStart();
        });
      }, []);

      // Sync CrazyGames gameplayStart/gameplayStop accurately with active gameplay
      useEffect(function() {
        const isPlaying = started && !modal && !battleResult && !contextLost && !adBusy && !showTut;
        if (isPlaying) PlatformSDK.gameplayStart();
        else PlatformSDK.gameplayStop();
      }, [started, modal, battleResult, contextLost, adBusy, showTut, mode]);

      useEffect(function() {
        const onFsChange = function() {
          setIsFullscreen(Boolean(document.fullscreenElement));
        };
        document.addEventListener('fullscreenchange', onFsChange);
        return function() { document.removeEventListener('fullscreenchange', onFsChange); };
      }, []);

      useEffect(function() {
        try {
          const toSave = Object.assign({}, state, { schemaVersion: SCHEMA_VERSION, updatedAt: Date.now() });
          localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
        } catch (e) {}
      }, [state]);

      const showToast = useCallback(function(msg) {
        setToast(msg);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(function() { setToast(null); }, 3200);
      }, []);

      const getCampCapacityInfo = function(st) {
        const th = st.buildings.find(function(b) { return b.type === 'townhall'; });
        const thLvl = th ? th.level : 1;
        const maxSpace = 35 + thLvl * 15;
        let used = 0;
        TROOP_TYPES.forEach(function(tr) {
          used += (st.armyCamp[tr.id] || 0) * tr.space;
        });
        st.trainQueue.forEach(function(q) {
          if (q.category === 'troop') {
            const spec = TROOP_TYPES.find(function(tr) { return tr.id === q.id; });
            if (spec) used += spec.space;
          }
        });
        return { used: used, max: maxSpace };
      };

      const persistBattleSnapshot = useCallback(function() {
        if (modeRef.current !== 'battle' || battleFinishedRef.current) return;
        try {
          const unitsData = battleUnitsRef.current
            .filter(function(u) { return u.hp > 0; })
            .map(function(u) {
              return {
                id: u.id,
                isHero: Boolean(u.isHero),
                heroId: u.heroId || null,
                hp: u.hp,
                maxHp: u.maxHp,
                dmg: u.dmg,
                speed: u.speed,
                range: u.range,
                x: u.mesh ? u.mesh.position.x : u.x,
                z: u.mesh ? u.mesh.position.z : u.z,
              };
            });
          const bldData = enemyBuildingsRef.current.map(function(b) {
            return {
              id: b.id, type: b.type, level: b.level, x: b.x, z: b.z,
              hp: b.hp, maxHp: b.maxHp, dmgScale: b.dmgScale !== undefined ? b.dmgScale : 1,
              frozenUntil: b.frozenUntil || 0
            };
          });
          localStorage.setItem(BATTLE_SAVE_KEY, JSON.stringify({
            units: unitsData,
            buildings: bldData,
            baseInfo: currentTargetBaseRef.current,
            secLeft: battleTimerRef.current,
            heroDeployed: heroDeployedRef.current,
            heroPowerCd: heroPowerCdRef.current,
            savedAt: Date.now(),
          }));
        } catch (e) {}
      }, []);

      // 1-second tick: resources, builder jobs, training queue, badges, battle countdown
      useEffect(function() {
        const timer = setInterval(function() {
          const now = Date.now();
          setNowTick(now);
          setHeroPowerCd(function(prev) { return prev > 0 ? Math.max(0, prev - 1) : 0; });

          setState(function(prev) {
            let changed = false;
            const completedNames = [];
            const remainingTasks = [];
            let updatedBuildings = prev.buildings;
            const langCode = prev.lang;

            prev.buildTasks.forEach(function(task) {
              if (now >= task.endsAt) {
                changed = true;
                updatedBuildings = updatedBuildings.map(function(b) {
                  if (b.id !== task.buildingId) return b;
                  completedNames.push(translate('building.' + b.type, null, langCode));
                  if (task.kind === 'upgrade') {
                    const hpGain = b.type === 'wall' ? 140 : 300;
                    return Object.assign({}, b, { level: b.level + 1, maxHp: b.maxHp + hpGain, hp: b.maxHp + hpGain });
                  }
                  return b;
                });
              } else {
                remainingTasks.push(task);
              }
            });

            if (completedNames.length > 0) {
              SoundFX.build();
              showToast(translate('toast.taskCompleted', { names: completedNames.join(', ') }, langCode));
            }

            // Process Training Queue sequentially (head finishes at endsAt)
            let nextCamp = prev.armyCamp;
            let nextSpells = prev.spells;
            let nextSiege = prev.siege;
            let nextQueue = prev.trainQueue;
            if (prev.trainQueue.length > 0) {
              const qCopy = prev.trainQueue.slice();
              const head = qCopy[0];
              if (now >= head.endsAt) {
                changed = true;
                qCopy.shift();
                if (head.category === 'troop') {
                  nextCamp = Object.assign({}, prev.armyCamp);
                  nextCamp[head.id] = (nextCamp[head.id] || 0) + 1;
                  showToast(translate('toast.trained', { name: translate('troop.' + head.id, null, langCode) }, langCode));
                } else if (head.category === 'spell') {
                  nextSpells = Object.assign({}, prev.spells);
                  nextSpells[head.id] = (nextSpells[head.id] || 0) + 1;
                  showToast(translate('toast.trained', { name: translate('spellShort.' + head.id, null, langCode) }, langCode));
                } else if (head.category === 'siege') {
                  nextSiege = Object.assign({}, prev.siege);
                  nextSiege[head.id] = (nextSiege[head.id] || 0) + 1;
                  showToast(translate('toast.trained', { name: translate('siege.' + head.id, null, langCode) }, langCode));
                }
                if (qCopy.length > 0) {
                  qCopy[0] = Object.assign({}, qCopy[0], { startedAt: now, endsAt: now + qCopy[0].durationMs });
                }
                nextQueue = qCopy;
              }
            }

            // Mine & Pump income ticks
            const mineCount = updatedBuildings.filter(function(b) { return b.type === 'gold_mine'; }).length;
            const pumpCount = updatedBuildings.filter(function(b) { return b.type === 'elixir_pump'; }).length;
            if (startedRef.current && modeRef.current === 'village') {
              return Object.assign({}, prev, {
                updatedAt: now,
                xp: prev.xp + (completedNames.length > 0 ? 35 : 0),
                level: Math.floor((prev.xp + (completedNames.length > 0 ? 35 : 0)) / 250) + 1,
                buildings: updatedBuildings,
                buildTasks: remainingTasks,
                armyCamp: nextCamp,
                spells: nextSpells,
                siege: nextSiege,
                trainQueue: nextQueue,
                resources: Object.assign({}, prev.resources, {
                  gold: prev.resources.gold + 4 + mineCount * 3,
                  elixir: prev.resources.elixir + 3 + pumpCount * 3,
                  wood: prev.resources.wood + 3,
                }),
              });
            }
            return changed ? Object.assign({}, prev, {
              updatedAt: now, buildings: updatedBuildings, buildTasks: remainingTasks,
              armyCamp: nextCamp, spells: nextSpells, siege: nextSiege, trainQueue: nextQueue
            }) : prev;
          });

          // Screen-projected builder timer tags (only rendered inside .proj-overlay dir="ltr")
          const cam = sceneObjRef.current.camera;
          const ren = sceneObjRef.current.renderer;
          if (modeRef.current === 'village' && cam && ren && stateRef.current.buildTasks.length > 0) {
            const badges = [];
            stateRef.current.buildTasks.forEach(function(tk) {
              const b = stateRef.current.buildings.find(function(item) { return item.id === tk.buildingId; });
              if (!b) return;
              const v = new THREE.Vector3(b.x, 3.6, b.z);
              v.project(cam);
              const px = (v.x * 0.5 + 0.5) * ren.domElement.clientWidth;
              const py = (-(v.y * 0.5) + 0.5) * ren.domElement.clientHeight;
              badges.push({ id: b.id, x: px, y: py, remSec: Math.max(0, Math.ceil((tk.endsAt - now) / 1000)) });
            });
            setBuildBadgePos(badges);
          } else {
            setBuildBadgePos([]);
          }

          if (modeRef.current === 'battle') {
            persistBattleSnapshot();
          }
        }, 1000);
        return function() { clearInterval(timer); };
      }, [showToast, persistBattleSnapshot]);

      // Firebase Auth & Firestore Sync (Optional Guest-First)
      const getFirebaseApp = useCallback(function() {
        try {
          if (!window.firebase || window.__FB_ERR__) return null;
          let cfg = DEFAULT_FIREBASE_CONFIG;
          if (!cfg) {
            const savedCfg = localStorage.getItem(FB_CONFIG_KEY);
            if (savedCfg) cfg = JSON.parse(savedCfg);
          }
          if (!cfg || !cfg.apiKey || !cfg.authDomain || !cfg.projectId) return null;
          if (!window.firebase.apps.length) window.firebase.initializeApp(cfg);
          return window.firebase;
        } catch (e) { return null; }
      }, []);

      const classifySyncError = useCallback(function(err) {
        const tr = tRef.current;
        const code = err && err.code ? String(err.code) : '';
        if (!navigator.onLine || code.indexOf('unavailable') !== -1 || code.indexOf('network') !== -1) return tr('sync.errOffline');
        if (code.indexOf('permission-denied') !== -1) return tr('sync.errPermission');
        if (code.indexOf('resource-exhausted') !== -1 || code.indexOf('quota') !== -1) return tr('sync.errQuota');
        return (err && err.message) ? err.message : tr('sync.failedRetry');
      }, []);

      const publishPvpBase = useCallback(async function(fb, uid, payload, ownerName) {
        if (!fb || !fb.firestore || !uid || !payload || !Array.isArray(payload.buildings)) return;
        try {
          const th = payload.buildings.find(function(b) { return b.type === 'townhall'; });
          const thLv = th ? (th.level || 1) : 1;
          await fb.firestore().collection(PVP_COLLECTION).doc(uid).set({
            uid: uid,
            ownerName: ownerName || 'Commander',
            nationTag: payload.nation && payload.nation.tag ? payload.nation.tag : '',
            thLevel: thLv,
            trophies: payload.trophies || 0,
            buildings: payload.buildings.slice(0, 120).map(function(b) {
              return { id: b.id, type: b.type, level: b.level || 1, x: b.x, z: b.z, hp: b.maxHp || b.hp || 500, maxHp: b.maxHp || b.hp || 500 };
            }),
            updatedAt: Date.now(),
          });
        } catch (e) {}
      }, []);

      const fetchCloudPvpBases = useCallback(async function() {
        const fb = getFirebaseApp();
        if (!fb || !fb.firestore) {
          setCloudPvpBases([]);
          return [];
        }
        setPvpLoading(true);
        try {
          const snap = await fb.firestore().collection(PVP_COLLECTION).orderBy('updatedAt', 'desc').limit(15).get();
          const myUid = authUserRef.current ? authUserRef.current.uid : '';
          const list = [];
          snap.forEach(function(doc) {
            const d = doc.data();
            if (!d || d.uid === myUid || !Array.isArray(d.buildings) || d.buildings.length === 0) return;
            const thLv = clampNum(d.thLevel || 1, 1, 14);
            list.push({
              id: 'pvp-' + doc.id,
              isCloudPvp: true,
              modeKind: 'pvp',
              ownerName: d.ownerName || 'Commander',
              nationTag: d.nationTag || '',
              trophies: d.trophies || (80 + thLv * 25),
              biome: 'meadow',
              loot: { gold: 750 + thLv * 420, elixir: 680 + thLv * 380, wood: 450 + thLv * 250, gems: 0 },
              xpReward: 110 + thLv * 30,
              buildings: d.buildings.map(function(b) {
                return Object.assign({}, b, { hp: b.maxHp || b.hp || 500, maxHp: b.maxHp || b.hp || 500 });
              }),
            });
          });
          setCloudPvpBases(list);
          setPvpLoading(false);
          return list;
        } catch (err) {
          setPvpLoading(false);
          return [];
        }
      }, [getFirebaseApp]);

      const EMBLEM_SWATCHES = ['#1e3a8a', '#991b1b', '#065f46', '#6b21a8', '#0f172a', '#d97706', '#f59e0b', '#fef08a', '#38bdf8', '#ffffff'];

      const publishNationCloud = useCallback(async function(nationObj) {
        const fb = getFirebaseApp();
        if (!fb || !fb.firestore || !nationObj || !nationObj.id) return false;
        try {
          await fb.firestore().collection(NATIONS_COLLECTION).doc(nationObj.id).set(Object.assign({}, nationObj, { updatedAt: Date.now() }));
          return true;
        } catch (e) {
          return false;
        }
      }, [getFirebaseApp]);

      const fetchCloudNations = useCallback(async function() {
        const fb = getFirebaseApp();
        if (!fb || !fb.firestore) {
          setCloudNations(stateRef.current.nation ? [stateRef.current.nation] : []);
          return;
        }
        setNationsLoading(true);
        try {
          const snap = await fb.firestore().collection(NATIONS_COLLECTION).orderBy('updatedAt', 'desc').limit(20).get();
          const list = [];
          snap.forEach(function(doc) {
            const d = doc.data();
            if (d && d.name) list.push(Object.assign({ id: doc.id }, d));
          });
          if (stateRef.current.nation && !list.some(function(item) { return item.id === stateRef.current.nation.id; })) {
            list.unshift(stateRef.current.nation);
          }
          setCloudNations(list);
        } catch (e) {
          setCloudNations(stateRef.current.nation ? [stateRef.current.nation] : []);
        }
        setNationsLoading(false);
      }, [getFirebaseApp]);

      const traceShieldShape = function(ctx, shape, w, h) {
        const pad = 10;
        const cx = w / 2;
        ctx.beginPath();
        if (shape === 'round') {
          ctx.arc(cx, h / 2, w / 2 - pad, 0, Math.PI * 2);
        } else if (shape === 'kite') {
          ctx.moveTo(cx, pad);
          ctx.lineTo(w - pad, h * 0.36);
          ctx.quadraticCurveTo(w - pad * 1.4, h * 0.72, cx, h - pad);
          ctx.quadraticCurveTo(pad * 1.4, h * 0.72, pad, h * 0.36);
          ctx.closePath();
        } else if (shape === 'banner') {
          ctx.moveTo(pad, pad);
          ctx.lineTo(w - pad, pad);
          ctx.lineTo(w - pad, h - pad - 18);
          ctx.lineTo(cx, h - pad);
          ctx.lineTo(pad, h - pad - 18);
          ctx.closePath();
        } else {
          // heater shield default
          ctx.moveTo(pad, pad + 6);
          ctx.lineTo(w - pad, pad + 6);
          ctx.lineTo(w - pad, h * 0.56);
          ctx.quadraticCurveTo(w - pad, h * 0.84, cx, h - pad);
          ctx.quadraticCurveTo(pad, h * 0.84, pad, h * 0.56);
          ctx.closePath();
        }
      };

      const pushEmblemSnapshot = function(canvas) {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        try {
          const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
          emblemHistoryRef.current.push(snap);
          if (emblemHistoryRef.current.length > 20) emblemHistoryRef.current.shift();
        } catch (e) {}
      };

      const renderEmblemBase = useCallback(function(canvas, shape, primary, accent, resetHistory) {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        ctx.save();
        traceShieldShape(ctx, shape, w, h);
        ctx.clip();

        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, primary || '#1e3a8a');
        grad.addColorStop(1, '#0b1020');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(w * 0.52, 0);
        ctx.lineTo(w * 0.35, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.save();
        traceShieldShape(ctx, shape, w, h);
        ctx.lineWidth = 6;
        ctx.strokeStyle = accent || '#f59e0b';
        ctx.stroke();
        ctx.restore();

        if (resetHistory) emblemHistoryRef.current = [];
        pushEmblemSnapshot(canvas);
      }, []);

      useEffect(function() {
        if (modal !== 'nation' || nationTab !== 'emblem') return;
        const canvas = nationCanvasRef.current;
        if (!canvas) return;
        const existingUrl = draftEmblemUrl || (state.nation && state.nation.emblemDataUrl);
        if (emblemHistoryRef.current.length === 0) {
          if (existingUrl) {
            const img = new Image();
            img.onload = function() {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                pushEmblemSnapshot(canvas);
              }
            };
            img.src = existingUrl;
          } else {
            renderEmblemBase(canvas, emblemShape, emblemPrimary, emblemAccent, true);
          }
        }
      }, [modal, nationTab, draftEmblemUrl, state.nation, emblemShape, emblemPrimary, emblemAccent, renderEmblemBase]);

      const getCanvasPoint = function(e, canvas) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / (rect.width || 1);
        const scaleY = canvas.height / (rect.height || 1);
        return {
          x: (e.clientX - rect.left) * scaleX,
          y: (e.clientY - rect.top) * scaleY,
        };
      };

      const onEmblemPointerDown = function(e) {
        const canvas = nationCanvasRef.current;
        if (!canvas) return;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        const pt = getCanvasPoint(e, canvas);
        emblemDrawingRef.current = true;
        emblemLastPtRef.current = pt;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.save();
        traceShieldShape(ctx, emblemShape, canvas.width, canvas.height);
        ctx.clip();
        ctx.fillStyle = emblemBrushColor;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      const onEmblemPointerMove = function(e) {
        if (!emblemDrawingRef.current) return;
        const canvas = nationCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const pt = getCanvasPoint(e, canvas);
        const prev = emblemLastPtRef.current || pt;
        ctx.save();
        traceShieldShape(ctx, emblemShape, canvas.width, canvas.height);
        ctx.clip();
        ctx.strokeStyle = emblemBrushColor;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
        ctx.restore();
        emblemLastPtRef.current = pt;
      };

      const onEmblemPointerUp = function() {
        if (!emblemDrawingRef.current) return;
        emblemDrawingRef.current = false;
        emblemLastPtRef.current = null;
        pushEmblemSnapshot(nationCanvasRef.current);
      };

      const drawEmblemStamp = function(stampType) {
        const canvas = nationCanvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        SoundFX.click();
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        ctx.save();
        traceShieldShape(ctx, emblemShape, canvas.width, canvas.height);
        ctx.clip();
        ctx.fillStyle = emblemBrushColor;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        if (stampType === 'crown') {
          ctx.moveTo(cx - 28, cy + 16);
          ctx.lineTo(cx - 32, cy - 12);
          ctx.lineTo(cx - 14, cy + 2);
          ctx.lineTo(cx, cy - 24);
          ctx.lineTo(cx + 14, cy + 2);
          ctx.lineTo(cx + 32, cy - 12);
          ctx.lineTo(cx + 28, cy + 16);
          ctx.closePath();
        } else if (stampType === 'sword') {
          ctx.moveTo(cx, cy - 42);
          ctx.lineTo(cx + 7, cy + 10);
          ctx.lineTo(cx + 20, cy + 10);
          ctx.lineTo(cx + 20, cy + 18);
          ctx.lineTo(cx + 5, cy + 18);
          ctx.lineTo(cx + 5, cy + 36);
          ctx.lineTo(cx - 5, cy + 36);
          ctx.lineTo(cx - 5, cy + 18);
          ctx.lineTo(cx - 20, cy + 18);
          ctx.lineTo(cx - 20, cy + 10);
          ctx.lineTo(cx - 7, cy + 10);
          ctx.closePath();
        } else if (stampType === 'star') {
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? 34 : 15;
            const ang = (i * Math.PI) / 5 - Math.PI / 2;
            const sx = cx + Math.cos(ang) * rad;
            const sy = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
          }
          ctx.closePath();
        } else {
          // flame herald
          ctx.moveTo(cx, cy - 38);
          ctx.quadraticCurveTo(cx + 26, cy - 10, cx + 18, cy + 22);
          ctx.quadraticCurveTo(cx, cy + 36, cx - 18, cy + 22);
          ctx.quadraticCurveTo(cx - 26, cy - 10, cx, cy - 38);
          ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        pushEmblemSnapshot(canvas);
      };

      const undoEmblemStep = function() {
        const canvas = nationCanvasRef.current;
        if (!canvas || emblemHistoryRef.current.length <= 1) return;
        SoundFX.click();
        emblemHistoryRef.current.pop();
        const prev = emblemHistoryRef.current[emblemHistoryRef.current.length - 1];
        const ctx = canvas.getContext('2d');
        if (ctx && prev) ctx.putImageData(prev, 0, 0);
      };

      const generateFallbackEmblemDataUrl = function(shape, primary, accent) {
        try {
          const tmp = document.createElement('canvas');
          tmp.width = 160; tmp.height = 160;
          renderEmblemBase(tmp, shape || 'heater', primary || '#1e3a8a', accent || '#f59e0b', false);
          return tmp.toDataURL('image/png');
        } catch (e) { return ''; }
      };

      const applyEmblemToNation = function() {
        const canvas = nationCanvasRef.current;
        if (!canvas) return;
        SoundFX.build();
        const dataUrl = canvas.toDataURL('image/png');
        setDraftEmblemUrl(dataUrl);
        if (state.nation) {
          const updated = Object.assign({}, state.nation, {
            primaryColor: emblemPrimary,
            accentColor: emblemAccent,
            emblemDataUrl: dataUrl,
            updatedAt: Date.now(),
          });
          setState(function(p) { return Object.assign({}, p, { nation: updated }); });
          publishNationCloud(updated);
        }
        showToast(t('nation.emblemSaved'));
      };

      const handleCreateOrSaveNation = function() {
        const cleanName = nationNameInput.trim();
        if (cleanName.length < 2) {
          SoundFX.click();
          showToast(t('nation.needName'));
          return;
        }
        SoundFX.build();
        const cleanTag = (nationTagInput.trim().replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, '').slice(0, 5) || cleanName.slice(0, 3)).toUpperCase();
        const emblemUrl = draftEmblemUrl || (state.nation && state.nation.emblemDataUrl) || generateFallbackEmblemDataUrl(emblemShape, emblemPrimary, emblemAccent);
        const nextNation = {
          id: (state.nation && state.nation.id) || ('nat-' + Date.now() + '-' + Math.floor(Math.random() * 999)),
          name: cleanName.slice(0, 32),
          tag: cleanTag,
          desc: nationDescInput.trim().slice(0, 120),
          primaryColor: emblemPrimary,
          accentColor: emblemAccent,
          emblemDataUrl: emblemUrl,
          membersCount: (state.nation && state.nation.membersCount) || 1,
          ownerUid: authUser ? authUser.uid : ((state.nation && state.nation.ownerUid) || ''),
          updatedAt: Date.now(),
        };
        setState(function(p) { return Object.assign({}, p, { nation: nextNation }); });
        publishNationCloud(nextNation).then(function() { fetchCloudNations(); });
        showToast(t('nation.savedToast'));
      };

      const handleJoinNation = function(nat) {
        if (!nat || !nat.id) return;
        SoundFX.build();
        const joined = Object.assign({}, nat, { membersCount: Math.max(1, (nat.membersCount || 1) + 1), updatedAt: Date.now() });
        setState(function(p) { return Object.assign({}, p, { nation: joined }); });
        setNationNameInput(joined.name || '');
        setNationTagInput(joined.tag || '');
        setNationDescInput(joined.desc || '');
        setDraftEmblemUrl(joined.emblemDataUrl || '');
        publishNationCloud(joined).then(function() { fetchCloudNations(); });
        setNationTab('my');
        showToast(t('nation.joinedToast', { name: joined.name }));
      };

      const handleLeaveNation = function() {
        SoundFX.click();
        setState(function(p) { return Object.assign({}, p, { nation: null }); });
        setNationNameInput('');
        setNationTagInput('');
        setNationDescInput('');
        setDraftEmblemUrl('');
        showToast(t('nation.leftToast'));
      };

      const pushCloudSave = useCallback(async function(uid, notifyToast) {
        const fb = getFirebaseApp();
        if (!fb || !fb.firestore || !uid) return false;
        setSyncStatus('syncing');
        setSyncErrorMsg('');
        try {
          const payload = extractCloudSavePayload(stateRef.current);
          await fb.firestore().collection(CLOUD_COLLECTION).doc(uid).set({
            schemaVersion: SCHEMA_VERSION, updatedAt: payload.updatedAt, state: payload,
          });
          publishPvpBase(fb, uid, payload, authUserRef.current ? authUserRef.current.name : 'Commander');
          setSyncStatus('synced');
          setLastSyncedAt(Date.now());
          if (notifyToast) showToast(tRef.current('sync.savedToast'));
          return true;
        } catch (err) {
          const msg = classifySyncError(err);
          setSyncStatus('error');
          setSyncErrorMsg(msg);
          if (notifyToast) showToast(msg);
          return false;
        }
      }, [getFirebaseApp, classifySyncError, showToast, publishPvpBase]);

      const checkAndSyncOnAuth = useCallback(async function(user) {
        const fb = getFirebaseApp();
        if (!fb || !fb.firestore || !user) return;
        setSyncStatus('syncing');
        setSyncErrorMsg('');
        try {
          const doc = await fb.firestore().collection(CLOUD_COLLECTION).doc(user.uid).get();
          const localPayload = extractCloudSavePayload(stateRef.current);
          if (doc.exists && doc.data() && doc.data().state) {
            const cloudPayload = sanitizeLoadedState(doc.data().state);
            if (typeof doc.data().updatedAt === 'number') cloudPayload.updatedAt = doc.data().updatedAt;
            if (statesMeaningfullyDiffer(localPayload, cloudPayload)) {
              setPendingConflict({ uid: user.uid, local: localPayload, cloud: cloudPayload });
              setSyncStatus('local');
              return;
            }
            setSyncStatus('synced');
            setLastSyncedAt(Date.now());
            return;
          }
          await pushCloudSave(user.uid, false);
        } catch (err) {
          const msg = classifySyncError(err);
          setSyncStatus('error');
          setSyncErrorMsg(msg);
          showToast(msg);
        }
      }, [getFirebaseApp, pushCloudSave, classifySyncError, showToast]);

      useEffect(function() {
        const fb = getFirebaseApp();
        if (!fb || !fb.auth) {
          setAuthUser(null); setSyncStatus('local'); return;
        }
        fb.auth().getRedirectResult().catch(function(err) {
          if (err && err.code === 'auth/unauthorized-domain') showToast(tRef.current('auth.unauthorizedDomain'));
        });
        const unsub = fb.auth().onAuthStateChanged(function(user) {
          if (user) {
            const profile = { uid: user.uid, name: user.displayName || user.email || 'Commander', email: user.email || '' };
            setAuthUser(profile);
            checkAndSyncOnAuth(profile);
          } else {
            setAuthUser(null); setSyncStatus('local'); setLastSyncedAt(null);
          }
        });
        return function() { if (typeof unsub === 'function') unsub(); };
      }, [fbConfigVersion, getFirebaseApp, checkAndSyncOnAuth, showToast]);

      useEffect(function() {
        if (!authUser || !state.autoSync || pendingConflictRef.current) {
          if (autoSyncTimerRef.current) { clearTimeout(autoSyncTimerRef.current); autoSyncTimerRef.current = null; }
          return;
        }
        if (!autoSyncTimerRef.current) {
          autoSyncTimerRef.current = setTimeout(function() {
            autoSyncTimerRef.current = null;
            if (authUserRef.current && stateRef.current.autoSync && !pendingConflictRef.current) {
              pushCloudSave(authUserRef.current.uid, false);
            }
          }, 30000);
        }
      }, [state, authUser, pushCloudSave]);

      useEffect(function() {
        return function() { if (autoSyncTimerRef.current) clearTimeout(autoSyncTimerRef.current); };
      }, []);

      autoSyncOnHideRef.current = function() {
        if (authUserRef.current && stateRef.current.autoSync && !pendingConflictRef.current) {
          pushCloudSave(authUserRef.current.uid, false);
        }
      };

      const handleGoogleSignIn = async function(enterGameAfter) {
        SoundFX.click();
        const fb = getFirebaseApp();
        if (!fb || !fb.auth) { showToast(t('auth.cloudUnavailable')); return; }
        try {
          const provider = new fb.auth.GoogleAuthProvider();
          await fb.auth().signInWithPopup(provider);
          if (enterGameAfter) {
            setStarted(true);
            if (!stateRef.current.tutorialDone) setShowTut(true);
          }
        } catch (err) {
          const code = err && err.code ? String(err.code) : '';
          if (code === 'auth/unauthorized-domain') { showToast(t('auth.unauthorizedDomain')); return; }
          if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/popup-closed-by-user') {
            try {
              showToast(t('auth.redirecting'));
              const provider = new fb.auth.GoogleAuthProvider();
              await fb.auth().signInWithRedirect(provider);
            } catch (redErr) { showToast(classifySyncError(redErr)); }
            return;
          }
          showToast(classifySyncError(err));
        }
      };

      const handleSignOut = async function() {
        SoundFX.click();
        const fb = getFirebaseApp();
        try { if (fb && fb.auth) await fb.auth().signOut(); } catch (e) {}
        setAuthUser(null); setSyncStatus('local'); setLastSyncedAt(null); setPendingConflict(null);
      };

      const handleGuestPlay = function() {
        SoundFX.unlock();
        SoundFX.click();
        setStarted(true);
        if (!state.tutorialDone) setShowTut(true);
      };

      const handleCloudSync = async function() {
        SoundFX.click();
        if (!authUser) { showToast(t('auth.cloudUnavailable')); return; }
        if (pendingConflict) return;
        await pushCloudSave(authUser.uid, true);
      };

      const resolveUseCloud = function() {
        if (!pendingConflict) return;
        SoundFX.click();
        setState(sanitizeLoadedState(pendingConflict.cloud));
        setPendingConflict(null);
        setSyncStatus('synced');
        setLastSyncedAt(Date.now());
        showToast(t('sync.loadedToast'));
      };

      const resolveKeepDevice = async function() {
        if (!pendingConflict) return;
        SoundFX.click();
        const uid = pendingConflict.uid;
        setPendingConflict(null);
        await pushCloudSave(uid, true);
      };

      const resolveKeepBoth = async function() {
        if (!pendingConflict) return;
        SoundFX.click();
        const uid = pendingConflict.uid;
        try {
          localStorage.setItem('brigade_wars_cloud_backup_' + Date.now(), JSON.stringify(pendingConflict.cloud));
          const blob = new Blob([JSON.stringify(pendingConflict.cloud, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'brigade_wars_cloud_backup_' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          URL.revokeObjectURL(url);
        } catch (e) {}
        setPendingConflict(null);
        showToast(t('sync.backupSaved'));
        await pushCloudSave(uid, false);
      };

      const handleWatchRewardedAd = function() {
        if (adBusy || modeRef.current === 'battle') return;
        const today = getTodayDateKey();
        const curStats = stateRef.current.adStats && stateRef.current.adStats.day === today
          ? stateRef.current.adStats : { day: today, count: 0, lastAt: 0 };
        if (curStats.count >= DAILY_AD_CAP) return;
        const cdRem = Math.ceil((curStats.lastAt + AD_COOLDOWN_SEC * 1000 - Date.now()) / 1000);
        if (cdRem > 0) return;

        SoundFX.click();
        PlatformSDK.requestRewardedAd(
          function onBefore() {
            setAdBusy(true);
            SoundFX.suspend();
          },
          function onRewarded() {
            const grantAt = Date.now();
            setState(function(prev) {
              const prevAd = prev.adStats && prev.adStats.day === today ? prev.adStats : { day: today, count: 0, lastAt: 0 };
              return Object.assign({}, prev, {
                updatedAt: grantAt,
                resources: Object.assign({}, prev.resources, { gold: prev.resources.gold + REWARDED_AD_GOLD }),
                adStats: { day: today, count: Math.min(DAILY_AD_CAP, prevAd.count + 1), lastAt: grantAt },
              });
            });
            SoundFX.resume();
            SoundFX.adReward();
            showToast(tRef.current('ad.rewardToast', { gold: formatNumber(REWARDED_AD_GOLD, stateRef.current.lang) }));
          },
          function onAfter() {
            setAdBusy(false);
            SoundFX.resume();
          }
        );
      };

      const maybeTriggerMidgameAd = function() {
        const now = Date.now();
        if (now - lastMidgameAdRef.current < MIDGAME_AD_INTERVAL_MS) return;
        lastMidgameAdRef.current = now;
        PlatformSDK.requestMidgameAd(
          function() { setAdBusy(true); SoundFX.suspend(); },
          function() { setAdBusy(false); SoundFX.resume(); }
        );
      };

      const handleExportJson = function() {
        SoundFX.click();
        const payload = extractCloudSavePayload(stateRef.current);
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'brigade_wars_save_' + new Date().toISOString().slice(0, 10) + '.json';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
      };

      const handleImportJsonFile = function(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function() {
          try {
            const parsed = JSON.parse(String(reader.result || ''));
            setState(sanitizeLoadedState(parsed));
            SoundFX.build();
            showToast(tRef.current('settings.importOk'));
          } catch (err) {
            showToast(tRef.current('settings.importErr'));
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      };

      const handleConfirmResetAll = function() {
        SoundFX.click();
        if (resetStep === 0) { setResetStep(1); return; }
        if (resetStep === 1) { setResetStep(2); return; }
        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(BATTLE_SAVE_KEY);
        const fresh = getDefaultState();
        fresh.lang = stateRef.current.lang;
        fresh.quality = stateRef.current.quality;
        setState(fresh);
        battleFinishedRef.current = true;
        setMode('village');
        setSelectedBuildingId(null);
        setPlacementMode(null);
        setResetStep(0);
        setModal(null);
        showToast(t('settings.resetDone'));
      };

      // =========================================================================
      // BUILD THREE.JS SCENE (44x44 GRID, INSTANCERS, A* PATHING, VISIBILITY)
      // =========================================================================
      useEffect(function() {
        const container = mountRef.current;
        if (!container || !threeReady || !window.THREE) return;

        const qMode = state.quality || 'medium';
        const isMobile = detectMobileDevice();
        const maxDpr = qMode === 'low' ? 1 : (qMode === 'high' ? 2 : (isMobile ? 1.5 : 1.75));
        const shadowSize = qMode === 'low' ? 1024 : 2048;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x6fb7e6);
        scene.fog = new THREE.Fog(0x6fb7e6, 46, 108);

        const d = 17;
        const aspect = Math.max(0.4, container.clientWidth / Math.max(1, container.clientHeight));
        const camera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 160);
        camera.position.set(24, 26, 24);
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({ antialias: qMode !== 'low', powerPreference: 'high-performance' });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
        if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
          renderer.outputColorSpace = THREE.SRGBColorSpace;
        } else if ('outputEncoding' in renderer && THREE.sRGBEncoding) {
          renderer.outputEncoding = THREE.sRGBEncoding;
        }
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.domElement.style.touchAction = 'none';
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        maxAnisoSetting = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4);

        // Sky-blue to dark-green bounce HemisphereLight + High-res PCFSoftShadowMap Sun
        const ambient = new THREE.AmbientLight(0xffffff, 0.25);
        scene.add(ambient);
        const hemi = new THREE.HemisphereLight(0x87ceeb, 0x1b4332, 1.15);
        scene.add(hemi);
        const dirLight = new THREE.DirectionalLight(0xfff3db, 2.0);
        dirLight.position.set(18, 28, 16);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = shadowSize;
        dirLight.shadow.mapSize.height = shadowSize;
        dirLight.shadow.radius = 2.5;
        dirLight.shadow.bias = -0.0004;
        dirLight.shadow.normalBias = 0.02;
        dirLight.shadow.camera.near = 2;
        dirLight.shadow.camera.far = 90;
        dirLight.shadow.camera.left = -26; dirLight.shadow.camera.right = 26;
        dirLight.shadow.camera.top = 26; dirLight.shadow.camera.bottom = -26;
        scene.add(dirLight);

        // Multi-toned procedural grass terrain + outer highland meadow skirt
        const grassTex = createCanvasTexture('grass', 14, 14);
        const outerGrassTex = createCanvasTexture('grass', 28, 28);
        const cliffTex = createCanvasTexture('stone', 12, 2);

        const ground = new THREE.Mesh(
          createBeveledBoxGeometry(GRID_SIZE, 0.85, GRID_SIZE, 0.08, 0.08, 0.25),
          getSharedMat('groundGrass', { color: 0xffffff, map: grassTex, roughness: 0.94, metalness: 0.02 })
        );
        ground.position.y = -0.42;
        ground.receiveShadow = true;
        scene.add(ground);

        const borderPlate = new THREE.Mesh(
          createBeveledBoxGeometry(GRID_SIZE + 2.8, 0.65, GRID_SIZE + 2.8, 0.12, 0.1, 0.4),
          getSharedMat('groundBorder', { color: 0x94a3b8, map: cliffTex, roughness: 0.9, metalness: 0.05 })
        );
        borderPlate.position.y = -0.7;
        borderPlate.receiveShadow = true;
        scene.add(borderPlate);

        const outerMeadow = new THREE.Mesh(
          new THREE.PlaneGeometry(140, 140),
          getSharedMat('outerMeadowMat', { color: 0xb7e4c7, map: outerGrassTex, roughness: 0.98 })
        );
        outerMeadow.rotation.x = -Math.PI / 2;
        outerMeadow.position.y = -1.02;
        outerMeadow.receiveShadow = true;
        scene.add(outerMeadow);

        const gridHelper = new THREE.GridHelper(GRID_SIZE, GRID_SIZE, 0xfbbf24, 0x334155);
        gridHelper.position.y = 0.02;
        gridHelper.material.opacity = 0.25;
        gridHelper.material.transparent = true;
        gridHelper.visible = false;
        scene.add(gridHelper);

        const villageGroup = new THREE.Group();
        const battleGroup = new THREE.Group();
        const previewGroup = new THREE.Group();
        const debugGroup = new THREE.Group();
        debugGroup.visible = IS_DEBUG_MODE;
        scene.add(villageGroup);
        scene.add(battleGroup);
        scene.add(previewGroup);
        scene.add(debugGroup);

        let disposeScenery = null;
        const particlePool = new ParticlePool(scene, PARTICLE_CAP);
        particlePoolRef.current = particlePool;
        const applyBiome = function(biomeId) {
          const bCfg = BIOME_CONFIGS[biomeId] || BIOME_CONFIGS.meadow;
          activeBiomeRef.current = bCfg.id;
          ground.material.map = createCanvasTexture(bCfg.texType, 14, 14);
          ground.material.color.setHex(bCfg.groundTint);
          ground.material.needsUpdate = true;
          outerMeadow.material.map = createCanvasTexture(bCfg.texType, 28, 28);
          outerMeadow.material.color.setHex(bCfg.outerColor);
          outerMeadow.material.needsUpdate = true;
          borderPlate.material.color.setHex(
            bCfg.id === 'volcano' ? 0x2a1414 : (bCfg.id === 'snow' ? 0xcbe3f7 : (bCfg.id === 'desert' || bCfg.id === 'oasis' ? 0xc8a464 : 0x94a3b8))
          );
          scene.background.setHex(bCfg.skyHex);
          scene.fog.color.setHex(bCfg.fogHex);
          scene.fog.near = bCfg.fogNear;
          scene.fog.far = bCfg.fogFar;
          hemi.color.setHex(bCfg.hemiSky);
          hemi.groundColor.setHex(bCfg.hemiGround);
          hemi.intensity = bCfg.hemiInt;
          if (typeof disposeScenery === 'function') {
            disposeScenery();
          }
          disposeScenery = createSceneryInstancedGroup(scene, bCfg.id);
        };
        const troopInstancer = new TroopInstancer(battleGroup, 200);
        const campInstancer = new TroopInstancer(villageGroup, 200);
        troopInstancerRef.current = troopInstancer;
        campInstancerRef.current = campInstancer;
        astarRef.current = new AStarFinder(navGridRef.current);

        // Placement Preview Footprint & Batch Wall Preview InstancedMesh
        const bPrevMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.42 });
        const bPrevMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 0.35, 1), bPrevMat);
        bPrevMesh.position.y = 0.2;
        bPrevMesh.visible = false;
        bPrevMesh.userData.disposeMat = true;
        previewGroup.add(bPrevMesh);

        const wallPrevGeo = new THREE.BoxGeometry(0.92, 0.85, 0.92);
        const wallPrevMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.55 });
        const wallPrevMesh = new THREE.InstancedMesh(wallPrevGeo, wallPrevMat, 128);
        wallPrevMesh.count = 0;
        wallPrevMesh.frustumCulled = false;
        wallPrevMesh.userData.disposeMat = true;
        previewGroup.add(wallPrevMesh);

        // Shared Projectile Pool
        const projGeoSmall = new THREE.SphereGeometry(0.14, 6, 6);
        const projGeoLarge = new THREE.SphereGeometry(0.28, 7, 7);
        const poolItems = [];
        projPoolRef.current = { items: poolItems, geoSmall: projGeoSmall, geoLarge: projGeoLarge };

        const acquireProjectile = function(isLarge, matKey, matProps) {
          const targetGeo = isLarge ? projGeoLarge : projGeoSmall;
          const targetMat = getSharedMat(matKey, matProps);
          let chosen = null;
          for (let i = 0; i < poolItems.length; i++) {
            if (!poolItems[i].inUse && poolItems[i].isLarge === isLarge) { chosen = poolItems[i]; break; }
          }
          if (!chosen) {
            const mesh = new THREE.Mesh(targetGeo, targetMat);
            mesh.visible = false;
            mesh.userData.isPooledProj = true;
            battleGroup.add(mesh);
            chosen = { mesh: mesh, isLarge: isLarge, inUse: false };
            poolItems.push(chosen);
          } else {
            chosen.mesh.material = targetMat;
          }
          chosen.inUse = true;
          chosen.mesh.visible = true;
          return chosen;
        };

        const releaseProjectile = function(poolEntry) {
          if (!poolEntry) return;
          poolEntry.inUse = false;
          if (poolEntry.mesh) poolEntry.mesh.visible = false;
        };

        const previewGeo = new THREE.RingGeometry(4.2, 4.55, 36);
        previewGeo.rotateX(-Math.PI / 2);
        const previewMat = new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.65, side: THREE.DoubleSide });
        const spellPreview = new THREE.Mesh(previewGeo, previewMat);
        spellPreview.position.y = 0.08;
        spellPreview.visible = false;
        spellPreview.userData.disposeMat = true;
        battleGroup.add(spellPreview);
        spellPreviewRef.current = spellPreview;

        sceneObjRef.current = {
          scene: scene, camera: camera, renderer: renderer,
          villageGroup: villageGroup, battleGroup: battleGroup,
          debugGroup: debugGroup, previewGroup: previewGroup,
          bPrevMesh: bPrevMesh, wallPrevMesh: wallPrevMesh, gridHelper: gridHelper,
          applyBiome: applyBiome, particlePool: particlePool
        };

        let isDragging = false;
        let isPaintingWall = false;
        let lastPaintCell = null;
        let dragDist = 0;
        let prevX = 0;
        let prevY = 0;
        let panX = 0;
        let panZ = 0;
        const keysHeld = {};
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        const getGroundPoint = function(cx, cy) {
          const rect = renderer.domElement.getBoundingClientRect();
          mouse.x = ((cx - rect.left) / rect.width) * 2 - 1;
          mouse.y = -((cy - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouse, camera);
          const hits = raycaster.intersectObject(ground);
          return hits.length > 0 ? hits[0].point : null;
        };

        const paintWallLineTo = function(gx, gz) {
          if (gx < 1 || gz < 1 || gx >= GRID_SIZE - 1 || gz >= GRID_SIZE - 1) return;
          const x0 = lastPaintCell ? lastPaintCell[0] : gx;
          const z0 = lastPaintCell ? lastPaintCell[1] : gz;
          lastPaintCell = [gx, gz];
          const steps = Math.max(Math.abs(gx - x0), Math.abs(gz - z0), 1);
          const curPm = placementRef.current;
          if (!curPm || curPm.kind !== 'wall') return;
          const nextCells = Object.assign({}, curPm.cells);
          let changed = false;
          for (let s = 0; s <= steps; s++) {
            const cx = Math.round(x0 + ((gx - x0) * s) / steps);
            const cz = Math.round(z0 + ((gz - z0) * s) / steps);
            if (cx < 1 || cz < 1 || cx >= GRID_SIZE - 1 || cz >= GRID_SIZE - 1) continue;
            const key = cx + ',' + cz;
            if (!nextCells[key]) {
              const wc = cellToWorld(cx, cz);
              const existingWall = stateRef.current.buildings.find(function(b) {
                return b.type === 'wall' && Math.abs(b.x - wc[0]) < 0.25 && Math.abs(b.z - wc[1]) < 0.25;
              });
              const valid = curPm.erase ? Boolean(existingWall) : isPlacementValid('wall', wc[0], wc[1], stateRef.current.buildings);
              nextCells[key] = { gx: cx, gz: cz, x: wc[0], z: wc[1], valid: valid, existingId: existingWall ? existingWall.id : null };
              changed = true;
            }
          }
          if (changed) {
            let validCount = 0;
            Object.keys(nextCells).forEach(function(k) { if (nextCells[k].valid) validCount++; });
            setPlacementMode(Object.assign({}, curPm, {
              cells: nextCells,
              goldTotal: curPm.erase ? 0 : validCount * WALL_BUILD_GOLD,
            }));
          }
        };

        const updatePreviewPos = function(cx, cy) {
          if (modeRef.current === 'battle' && toolRef.current.kind === 'spell' && spellPreviewRef.current) {
            const pt = getGroundPoint(cx, cy);
            if (pt) {
              const spSpec = SPELL_TYPES.find(function(s) { return s.id === toolRef.current.id; });
              if (spSpec) spellPreviewRef.current.material.color.setHex(spSpec.color);
              spellPreviewRef.current.position.set(pt.x, 0.08, pt.z);
              spellPreviewRef.current.visible = true;
            }
          } else if (spellPreviewRef.current) {
            spellPreviewRef.current.visible = false;
          }
        };

        const onDown = function(e) {
          SoundFX.unlock();
          dragDist = 0;
          prevX = e.clientX || 0;
          prevY = e.clientY || 0;
          if (e.target && e.target.setPointerCapture && e.pointerId !== undefined) {
            try { e.target.setPointerCapture(e.pointerId); } catch (err) {}
          }
          if (modeRef.current === 'village' && placementRef.current && placementRef.current.kind === 'wall') {
            isPaintingWall = true;
            lastPaintCell = null;
            const pt = getGroundPoint(prevX, prevY);
            if (pt) {
              const cell = worldToCell(pt.x, pt.z);
              paintWallLineTo(cell[0], cell[1]);
            }
            return;
          }
          isDragging = true;
          updatePreviewPos(prevX, prevY);
        };

        const onMove = function(e) {
          const cx = e.clientX || 0;
          const cy = e.clientY || 0;
          if (isPaintingWall) {
            const pt = getGroundPoint(cx, cy);
            if (pt) {
              const cell = worldToCell(pt.x, pt.z);
              paintWallLineTo(cell[0], cell[1]);
            }
            return;
          }
          updatePreviewPos(cx, cy);
          if (!isDragging) return;
          const dx = cx - prevX;
          const dy = cy - prevY;
          dragDist += Math.abs(dx) + Math.abs(dy);
          panX = Math.max(-14, Math.min(14, panX - (dx + dy) * 0.022));
          panZ = Math.max(-14, Math.min(14, panZ - (dy - dx) * 0.022));
          prevX = cx; prevY = cy;
        };

        const onCancel = function() {
          isDragging = false;
          isPaintingWall = false;
          lastPaintCell = null;
        };

        const onUp = function(e) {
          if (isPaintingWall) {
            isPaintingWall = false;
            lastPaintCell = null;
            return;
          }
          if (!isDragging) return;
          isDragging = false;
          if (dragDist > 8) return;

          const cx = e.clientX || 0;
          const cy = e.clientY || 0;
          const rect = renderer.domElement.getBoundingClientRect();
          mouse.x = ((cx - rect.left) / rect.width) * 2 - 1;
          mouse.y = -((cy - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(mouse, camera);

          if (modeRef.current === 'village') {
            const curPm = placementRef.current;
            if (curPm && curPm.kind === 'building') {
              const hitsG = raycaster.intersectObject(ground);
              if (hitsG.length > 0) {
                const pt = hitsG[0].point;
                const sx = snapCoordForType(curPm.item.type, pt.x);
                const sz = snapCoordForType(curPm.item.type, pt.z);
                const ok = isPlacementValid(curPm.item.type, sx, sz, stateRef.current.buildings);
                SoundFX.click();
                setPlacementMode(Object.assign({}, curPm, { x: sx, z: sz, valid: ok }));
              }
              return;
            }
            const hits = raycaster.intersectObjects(villageGroup.children, true);
            let foundId = null;
            let hitCounselor = false;
            for (let i = 0; i < hits.length; i++) {
              let obj = hits[i].object;
              while (obj && !obj.userData.buildingId && !obj.userData.isCounselor) obj = obj.parent;
              if (obj && obj.userData.isCounselor) { hitCounselor = true; break; }
              if (obj && obj.userData.buildingId) { foundId = obj.userData.buildingId; break; }
            }
            if (hitCounselor) {
              SoundFX.click();
              setSelectedBuildingId(null);
              showToast(tRef.current('counselor.tapTip'));
              return;
            }
            if (foundId) { SoundFX.click(); setSheetExpanded(false); setCompareHold(false); }
            setSelectedBuildingId(foundId);
          } else if (modeRef.current === 'battle') {
            const planeHits = raycaster.intersectObject(ground);
            if (planeHits.length > 0) {
              const pt = planeHits[0].point;
              window.dispatchEvent(new CustomEvent('bw-battle-tap', { detail: { x: pt.x, z: pt.z } }));
            }
          }
        };

        const onKeyDown = function(e) {
          const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
          keysHeld[e.code] = true;
          if (e.code === 'Escape') {
            setModal(null);
            setSelectedBuildingId(null);
            setPlacementMode(null);
            setResetStep(0);
          } else if (e.code === 'KeyM' && keyHandlersRef.current.toggleMute) {
            keyHandlersRef.current.toggleMute();
          } else if (e.code === 'KeyF' && keyHandlersRef.current.toggleFullscreen) {
            keyHandlersRef.current.toggleFullscreen();
          } else if (e.code === 'KeyH' && modeRef.current === 'battle' && keyHandlersRef.current.triggerHeroPower) {
            keyHandlersRef.current.triggerHeroPower();
          } else if (modeRef.current === 'battle' && /^Digit[1-9]$/.test(e.code) && keyHandlersRef.current.selectSlot) {
            keyHandlersRef.current.selectSlot(parseInt(e.code.replace('Digit', ''), 10) - 1);
          }
        };
        const onKeyUp = function(e) { keysHeld[e.code] = false; };

        const dom = renderer.domElement;
        dom.addEventListener('pointerdown', onDown);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onCancel);
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        const onResize = function() {
          if (!container) return;
          const w = Math.max(1, container.clientWidth);
          const h = Math.max(1, container.clientHeight);
          const a = w / h;
          camera.left = -d * a; camera.right = d * a;
          camera.top = d; camera.bottom = -d;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);
        let resizeObs = null;
        if (window.ResizeObserver) {
          resizeObs = new ResizeObserver(onResize);
          resizeObs.observe(container);
        }

        const skyDay = new THREE.Color(0x38bdf8);
        const skyDawn = new THREE.Color(0xfb923c);
        const skyNight = new THREE.Color(0x0b1120);
        const sunDay = new THREE.Color(0xfff4d6);
        const sunDawn = new THREE.Color(0xfdba74);
        const sunNight = new THREE.Color(0x60a5fa);
        const tmpColor = new THREE.Color();
        const tmpSun = new THREE.Color();
        const tmpMat = new THREE.Matrix4();
        let lastPhaseReport = '';
        let fpsFrames = 0;
        let fpsLast = performance.now();
        let lastStatPush = performance.now();
        let timerAccum = 0;

        let rafId = 0;
        let isDisposed = false;
        let isCtxLostLocal = false;
        let lastTime = performance.now();

        const animate = function(now) {
          if (isDisposed || document.hidden || isCtxLostLocal) { rafId = 0; return; }
          rafId = requestAnimationFrame(animate);
          const dt = Math.min((now - lastTime) / 1000, 0.05);
          lastTime = now;
          const tSec = now * 0.001;
          const wallNow = Date.now();
          fpsFrames++;

          const kSpeed = 12 * dt;
          if (keysHeld['KeyW'] || keysHeld['ArrowUp']) { panX -= kSpeed; panZ -= kSpeed; }
          if (keysHeld['KeyS'] || keysHeld['ArrowDown']) { panX += kSpeed; panZ += kSpeed; }
          if (keysHeld['KeyA'] || keysHeld['ArrowLeft']) { panX -= kSpeed; panZ += kSpeed; }
          if (keysHeld['KeyD'] || keysHeld['ArrowRight']) { panX += kSpeed; panZ -= kSpeed; }
          panX = Math.max(-14, Math.min(14, panX));
          panZ = Math.max(-14, Math.min(14, panZ));

          // 3-Minute Day/Night Cycle (preserves custom biome atmosphere during missions)
          const cycle = (wallNow % DAY_CYCLE_MS) / DAY_CYCLE_MS;
          const sunAngle = cycle * Math.PI * 2;
          const sunHeight = Math.sin(sunAngle);
          dirLight.position.set(Math.cos(sunAngle) * 24, Math.max(8, sunHeight * 28 + 12), 16);

          const curBiomeId = modeRef.current === 'battle' ? (activeBiomeRef.current || 'meadow') : 'meadow';
          const curBiomeCfg = BIOME_CONFIGS[curBiomeId] || BIOME_CONFIGS.meadow;
          let phaseName = 'phase.day';
          if (sunHeight > 0.25) {
            phaseName = 'phase.day';
            tmpColor.copy(skyDawn).lerp(skyDay, Math.min(1, (sunHeight - 0.25) / 0.55));
            tmpSun.copy(sunDawn).lerp(sunDay, Math.min(1, (sunHeight - 0.25) / 0.55));
            dirLight.intensity = 1.15 + sunHeight * 0.55; hemi.intensity = 0.72 + sunHeight * 0.28;
          } else if (sunHeight > -0.2) {
            phaseName = Math.cos(sunAngle) >= 0 ? 'phase.dawn' : 'phase.dusk';
            const f = (sunHeight + 0.2) / 0.45;
            tmpColor.copy(skyNight).lerp(skyDawn, f); tmpSun.copy(sunNight).lerp(sunDawn, f);
            dirLight.intensity = 0.55 + f * 0.6; hemi.intensity = 0.42 + f * 0.3;
          } else {
            phaseName = 'phase.night';
            tmpColor.copy(skyNight); tmpSun.copy(sunNight);
            dirLight.intensity = 0.48; hemi.intensity = 0.36;
          }
          if (curBiomeId !== 'meadow') {
            scene.background.setHex(curBiomeCfg.skyHex);
            scene.fog.color.setHex(curBiomeCfg.fogHex);
            hemi.intensity = curBiomeCfg.hemiInt;
          } else {
            scene.background.copy(tmpColor);
            scene.fog.color.copy(tmpColor);
          }
          dirLight.color.copy(tmpSun);
          if (phaseName !== lastPhaseReport) { lastPhaseReport = phaseName; setDayPhaseKey(phaseName); }

          particlePool.update(dt, curBiomeCfg.weatherType, curBiomeCfg.weatherColor);

          let sx = 0; let sy = 0;
          if (shakeRef.current > 0) {
            sx = (Math.random() - 0.5) * shakeRef.current;
            sy = (Math.random() - 0.5) * shakeRef.current;
            shakeRef.current = Math.max(0, shakeRef.current - dt * 2.5);
          }
          camera.position.set(24 + panX + sx, 26 + sy, 24 + panZ);
          camera.lookAt(panX, 0, panZ);

          villageGroup.visible = modeRef.current === 'village';
          battleGroup.visible = modeRef.current === 'battle';
          gridHelper.visible = modeRef.current === 'village' && Boolean(placementRef.current);

          // Update Placement Preview Meshes
          const pm = modeRef.current === 'village' ? placementRef.current : null;
          if (pm && pm.kind === 'building') {
            const sz = BUILDING_SIZES[pm.item.type] || 2;
            bPrevMesh.visible = true;
            bPrevMesh.scale.set(sz, 1, sz);
            bPrevMesh.position.set(pm.x, 0.2, pm.z);
            bPrevMesh.material.color.setHex(pm.valid ? 0x22c55e : 0xef4444);
            wallPrevMesh.count = 0;
          } else if (pm && pm.kind === 'wall') {
            bPrevMesh.visible = false;
            const keys = Object.keys(pm.cells);
            let idx = 0;
            const cCol = new THREE.Color();
            for (let i = 0; i < keys.length && idx < 128; i++) {
              const c = pm.cells[keys[i]];
              tmpMat.makeTranslation(c.x, 0.45, c.z);
              wallPrevMesh.setMatrixAt(idx, tmpMat);
              cCol.setHex(pm.erase ? (c.valid ? 0xf59e0b : 0x64748b) : (c.valid ? 0x22c55e : 0xef4444));
              wallPrevMesh.setColorAt(idx, cCol);
              idx++;
            }
            wallPrevMesh.count = idx;
            wallPrevMesh.instanceMatrix.needsUpdate = true;
            if (wallPrevMesh.instanceColor) wallPrevMesh.instanceColor.needsUpdate = true;
          } else {
            bPrevMesh.visible = false;
            wallPrevMesh.count = 0;
          }

          if (villageGroup.visible) {
            const flags = animatedFlagsRef.current;
            for (let i = 0; i < flags.length; i++) flags[i].rotation.y = Math.sin(tSec * 4) * 0.16;
            const valves = animatedValvesRef.current;
            for (let i = 0; i < valves.length; i++) valves[i].rotation.x = tSec * 2.2;
            if (patrolHeroRef.current) {
              patrolHeroRef.current.position.x = Math.cos(tSec * 0.45) * 3.5;
              patrolHeroRef.current.position.z = Math.sin(tSec * 0.45) * 3.5 + 2.2;
              patrolHeroRef.current.position.y = Math.abs(Math.sin(tSec * 5.0)) * 0.1;
              patrolHeroRef.current.rotation.y = -tSec * 0.45;
            }
            if (counselorRef.current) {
              counselorRef.current.position.y = Math.sin(tSec * 2.2) * 0.035;
              counselorRef.current.rotation.y = Math.sin(tSec * 0.75) * 0.28;
            }
            // Animate visible Army Camp garrison soldiers idle/patrol via InstancedMesh
            const cUnits = campUnitsRef.current;
            for (let c = 0; c < cUnits.length; c++) {
              const cu = cUnits[c];
              const ang = tSec * 0.55 + cu.phase;
              cu.x = cu.cx + Math.cos(ang) * 0.45;
              cu.z = cu.cz + Math.sin(ang) * 0.45;
              cu.rotY = -ang;
              cu.moving = true;
            }
            campInstancer.sync(tSec, wallNow);
          }

          // Battle simulation update (supports x1 / x2 speed & A* pathing)
          if (modeRef.current === 'battle' && !battleFinishedRef.current) {
            const simDt = dt * battleSpeedRef.current;
            const units = battleUnitsRef.current;
            const targets = enemyBuildingsRef.current;
            const spells = activeSpellsRef.current;
            const projectiles = projectilesRef.current;
            const astar = astarRef.current;
            const grid = navGridRef.current;
            if (astar) astar.beginFrame();

            // Countdown raid clock
            timerAccum += simDt;
            if (timerAccum >= 1) {
              const ticks = Math.floor(timerAccum);
              timerAccum -= ticks;
              battleTimerRef.current = Math.max(0, battleTimerRef.current - ticks);
              if (battleTimerRef.current <= 0) {
                window.dispatchEvent(new CustomEvent('bw-battle-timeout'));
              }
            }

            for (let s = spells.length - 1; s >= 0; s--) {
              const sp = spells[s];
              if (wallNow >= sp.endsAt) {
                battleGroup.remove(sp.mesh); disposeObject3D(sp.mesh); spells.splice(s, 1); continue;
              }
              if (sp.id === 'heal' && !sp.healedApplied) {
                sp.healedApplied = true;
                for (let uIdx = 0; uIdx < units.length; uIdx++) {
                  const fu = units[uIdx];
                  if (fu.hp <= 0) continue;
                  const ux = fu.mesh ? fu.mesh.position.x : fu.x;
                  const uz = fu.mesh ? fu.mesh.position.z : fu.z;
                  if (Math.hypot(ux - sp.x, uz - sp.z) <= sp.radius) {
                    const gain = Math.round(fu.maxHp * 0.4);
                    fu.hp = Math.min(fu.maxHp, fu.hp + gain);
                    window.dispatchEvent(new CustomEvent('bw-float-dmg', { detail: { x: ux, z: uz, text: '+' + gain, color: '#4ade80' } }));
                  }
                }
              }
              if (sp.id === 'freeze' && !sp.freezeApplied) {
                sp.freezeApplied = true;
                for (let bIdx = 0; bIdx < targets.length; bIdx++) {
                  const eb = targets[bIdx];
                  if (eb.hp > 0 && Math.hypot(eb.x - sp.x, eb.z - sp.z) <= sp.radius) {
                    eb.frozenUntil = wallNow + 5000;
                  }
                }
              }
            }

            // Friendly units A* pathing, wall breaching, & attacks
            for (let i = units.length - 1; i >= 0; i--) {
              const u = units[i];
              if (u.hp <= 0) continue;
              const ux = u.mesh ? u.mesh.position.x : u.x;
              const uz = u.mesh ? u.mesh.position.z : u.z;

              let dmgMult = 1.0;
              for (let s = 0; s < spells.length; s++) {
                if (spells[s].id === 'rage' && Math.hypot(ux - spells[s].x, uz - spells[s].z) <= spells[s].radius) {
                  dmgMult = 1.5; u.rageUntil = wallNow + 250; break;
                }
              }

              if (u.isHero && u.moveTarget && u.mesh) {
                const mdx = u.moveTarget.x - ux;
                const mdz = u.moveTarget.z - uz;
                const mDist = Math.hypot(mdx, mdz);
                if (mDist > 0.45) {
                  u.mesh.rotation.y = Math.atan2(mdx, mdz);
                  u.mesh.position.x += (mdx / mDist) * u.speed * simDt;
                  u.mesh.position.z += (mdz / mDist) * u.speed * simDt;
                  u.mesh.position.y = Math.abs(Math.sin(tSec * 9)) * 0.16;
                  continue;
                } else {
                  u.moveTarget = null;
                }
              }

              // Prefer non-wall buildings as main objective
              let best = null;
              let bestDist = Infinity;
              for (let j = 0; j < targets.length; j++) {
                const tb = targets[j];
                if (tb.hp <= 0 || tb.type === 'wall') continue;
                const dist = Math.hypot(tb.x - ux, tb.z - uz);
                if (dist < bestDist) { bestDist = dist; best = tb; }
              }
              if (!best) {
                for (let j = 0; j < targets.length; j++) {
                  const tb = targets[j];
                  if (tb.hp <= 0) continue;
                  const dist = Math.hypot(tb.x - ux, tb.z - uz);
                  if (dist < bestDist) { bestDist = dist; best = tb; }
                }
              }

              if (best) {
                const isFlying = u.id === 'dragon';
                let activeTarget = best;
                let stepX = best.x;
                let stepZ = best.z;
                let blockedByWall = false;

                if (!isFlying && bestDist > u.range && astar) {
                  const wallCost = (u.id === 'giant' || u.id === 'catapult') ? 3 : 14;
                  const needRecalc = !u.path || u.pathGridVer !== grid.version || (u.pathAge || 0) <= 0;
                  if (needRecalc) {
                    const p = astar.findPath(ux, uz, best.x, best.z, wallCost, true);
                    if (p) { u.path = p; u.pathIdx = 0; u.pathGridVer = grid.version; u.pathAge = 0.8 + (i % 5) * 0.1; }
                  } else {
                    u.pathAge -= simDt;
                  }
                  if (u.path && u.pathIdx < u.path.length) {
                    const wp = u.path[u.pathIdx];
                    if (wp.isWall && wp.wallId) {
                      const wallObj = targets.find(function(b) { return b.id === wp.wallId && b.hp > 0; });
                      if (wallObj) {
                        blockedByWall = true;
                        activeTarget = wallObj;
                        stepX = wallObj.x; stepZ = wallObj.z;
                      } else {
                        u.pathIdx++;
                      }
                    } else {
                      stepX = wp.x; stepZ = wp.z;
                      if (Math.hypot(wp.x - ux, wp.z - uz) < 0.35) u.pathIdx++;
                    }
                  }
                }

                const tDist = Math.hypot(activeTarget.x - ux, activeTarget.z - uz);
                const effRange = blockedByWall ? Math.min(u.range, 1.8) : u.range;
                const sdx = stepX - ux;
                const sdz = stepZ - uz;
                const sDist = Math.hypot(sdx, sdz) || 1;
                const yaw = Math.atan2(activeTarget.x - ux, activeTarget.z - uz);

                if (tDist > effRange) {
                  u.moving = true;
                  u.rotY = Math.atan2(sdx, sdz);
                  const nx = ux + (sdx / sDist) * u.speed * simDt;
                  const nz = uz + (sdz / sDist) * u.speed * simDt;
                  if (u.mesh) {
                    u.mesh.position.x = nx; u.mesh.position.z = nz;
                    u.mesh.rotation.y = u.rotY;
                    u.mesh.position.y = Math.abs(Math.sin(tSec * 9)) * 0.16;
                  } else {
                    u.x = nx; u.z = nz;
                  }
                } else {
                  u.moving = false;
                  u.rotY = yaw;
                  if (u.mesh) u.mesh.rotation.y = yaw;
                  u.cooldown -= simDt;
                  if (u.cooldown <= 0) {
                    u.cooldown = u.id === 'catapult' ? 2.0 : 0.95;
                    const finalDmg = Math.round(u.dmg * dmgMult * (blockedByWall && (u.id === 'giant' || u.id === 'catapult') ? 2.2 : 1));
                    if (u.id === 'catapult' || u.id === 'archer' || u.id === 'dragon') {
                      const pooled = acquireProjectile(
                        u.id === 'catapult',
                        'projFriend_' + u.id,
                        { color: u.id === 'dragon' ? 0xf97316 : 0xfef08a, emissive: 0xd97706, emissiveIntensity: 0.9 }
                      );
                      pooled.mesh.position.set(ux, 1.4, uz);
                      projectiles.push({
                        poolEntry: pooled, mesh: pooled.mesh, fromFriendly: true,
                        targetBuilding: activeTarget, speed: u.id === 'catapult' ? 11 : 16, dmg: finalDmg,
                      });
                      if (u.id === 'archer') SoundFX.arrow(); else SoundFX.sword();
                    } else {
                      activeTarget.hp -= finalDmg;
                      SoundFX.sword();
                      shakeRef.current = Math.min(0.32, shakeRef.current + 0.05);
                      window.dispatchEvent(new CustomEvent('bw-hit-building', {
                        detail: { x: activeTarget.x, z: activeTarget.z, dmg: finalDmg, destroyed: activeTarget.hp <= 0, type: activeTarget.type }
                      }));
                      if (activeTarget.hp <= 0 && activeTarget.mesh) {
                        battleGroup.remove(activeTarget.mesh); disposeObject3D(activeTarget.mesh); activeTarget.mesh = null;
                        grid.removeBuilding(activeTarget);
                        if (activeTarget.type === 'wall') SoundFX.wallBreak(); else SoundFX.explosion();
                        shakeRef.current = 0.5;
                      }
                    }
                  }
                }
              }
            }

            // Enemy Defenses fire at units (with Cannon Turret aiming, exponential recoil & muzzle bursts)
            for (let b = 0; b < targets.length; b++) {
              const defB = targets[b];
              if (defB.hp <= 0 || (defB.type !== 'cannon' && defB.type !== 'archer_tower')) continue;
              if (defB.type === 'cannon' && defB.recoilOffset > 0.002 && defB.mesh) {
                defB.recoilOffset *= Math.exp(-10 * simDt);
                if (defB.recoilOffset < 0.004) defB.recoilOffset = 0;
                const turret = defB.mesh.getObjectByName('cannonTurret');
                if (turret) {
                  turret.position.set((defB.recoilDirX || 0) * defB.recoilOffset, 0, (defB.recoilDirZ || 0) * defB.recoilOffset);
                } else {
                  defB.mesh.position.set(defB.x + (defB.recoilDirX || 0) * defB.recoilOffset * 0.55, 0, defB.z + (defB.recoilDirZ || 0) * defB.recoilOffset * 0.55);
                }
              }
              if (defB.frozenUntil && wallNow < defB.frozenUntil) continue;
              const defRange = defB.type === 'archer_tower' ? 10.5 : 8.5;
              const rawDmg = (defB.type === 'cannon' ? 42 : 24) + (defB.level - 1) * 5;
              const defDmg = Math.max(4, Math.round(rawDmg * (defB.dmgScale !== undefined ? defB.dmgScale : 1)));
              const fireInterval = defB.type === 'cannon' ? 1.55 : 0.95;
              defB.fireCd = (defB.fireCd || 0) - simDt;
              if (defB.fireCd > 0) continue;

              let nearestUnit = null;
              let nearestX = 0;
              let nearestZ = 0;
              let minU = Infinity;
              for (let uIdx = 0; uIdx < units.length; uIdx++) {
                const cand = units[uIdx];
                if (cand.hp <= 0) continue;
                const cx = cand.mesh ? cand.mesh.position.x : cand.x;
                const cz = cand.mesh ? cand.mesh.position.z : cand.z;
                const dU = Math.hypot(cx - defB.x, cz - defB.z);
                if (dU <= defRange && dU < minU) { minU = dU; nearestUnit = cand; nearestX = cx; nearestZ = cz; }
              }
              if (nearestUnit) {
                defB.fireCd = fireInterval;
                const aimYaw = Math.atan2(nearestX - defB.x, nearestZ - defB.z);
                if (defB.type === 'cannon' && defB.mesh) {
                  const turret = defB.mesh.getObjectByName('cannonTurret');
                  if (turret) turret.rotation.y = aimYaw;
                  else defB.mesh.rotation.y = aimYaw;
                  defB.recoilOffset = 0.42;
                  defB.recoilDirX = -Math.sin(aimYaw);
                  defB.recoilDirZ = -Math.cos(aimYaw);
                  const mX = defB.x + Math.sin(aimYaw) * 1.15;
                  const mZ = defB.z + Math.cos(aimYaw) * 1.15;
                  particlePool.emitBurst(mX, 1.75, mZ, 8, 0xf97316, 4.2, 2.5, 0.24, 0.35);
                  particlePool.emitBurst(mX, 1.85, mZ, 6, 0x64748b, 2.1, -0.8, 0.28, 0.65);
                  shakeRef.current = Math.min(0.42, shakeRef.current + 0.12);
                }
                const pooledE = acquireProjectile(
                  defB.type === 'cannon', 'projEnemy_' + defB.type,
                  { color: defB.type === 'cannon' ? 0xef4444 : 0x38bdf8, emissive: 0x991b1b, emissiveIntensity: 1.1 }
                );
                pooledE.mesh.position.set(defB.x, defB.type === 'archer_tower' ? 4.4 : 1.55, defB.z);
                projectiles.push({
                  poolEntry: pooledE, mesh: pooledE.mesh, fromFriendly: false,
                  targetUnit: nearestUnit, speed: defB.type === 'cannon' ? 12 : 17, dmg: defDmg,
                });
                if (defB.type === 'cannon') SoundFX.cannon(); else SoundFX.arrow();
              }
            }

            // Projectiles
            for (let p = projectiles.length - 1; p >= 0; p--) {
              const pr = projectiles[p];
              let tx = 0; let ty = 1.0; let tz = 0; let valid = true;
              if (pr.fromFriendly) {
                if (!pr.targetBuilding || pr.targetBuilding.hp <= 0) valid = false;
                else { tx = pr.targetBuilding.x; ty = 1.1; tz = pr.targetBuilding.z; }
              } else {
                if (!pr.targetUnit || pr.targetUnit.hp <= 0) valid = false;
                else {
                  tx = pr.targetUnit.mesh ? pr.targetUnit.mesh.position.x : pr.targetUnit.x;
                  ty = 1.0;
                  tz = pr.targetUnit.mesh ? pr.targetUnit.mesh.position.z : pr.targetUnit.z;
                }
              }
              if (!valid) { releaseProjectile(pr.poolEntry); projectiles.splice(p, 1); continue; }
              const dx = tx - pr.mesh.position.x; const dy = ty - pr.mesh.position.y; const dz = tz - pr.mesh.position.z;
              const dist = Math.hypot(dx, dy, dz);
              if (dist < 0.6) {
                if (pr.fromFriendly) {
                  const tb = pr.targetBuilding;
                  tb.hp -= pr.dmg;
                  window.dispatchEvent(new CustomEvent('bw-hit-building', {
                    detail: { x: tb.x, z: tb.z, dmg: pr.dmg, destroyed: tb.hp <= 0, type: tb.type }
                  }));
                  if (tb.hp <= 0 && tb.mesh) {
                    battleGroup.remove(tb.mesh); disposeObject3D(tb.mesh); tb.mesh = null;
                    grid.removeBuilding(tb);
                    if (tb.type === 'wall') SoundFX.wallBreak(); else SoundFX.explosion();
                    shakeRef.current = 0.5;
                  }
                } else {
                  const tu = pr.targetUnit;
                  tu.hp -= pr.dmg;
                  tu.hitFlashUntil = wallNow + 140;
                  window.dispatchEvent(new CustomEvent('bw-float-dmg', { detail: { x: tx, z: tz, text: '-' + pr.dmg, color: '#f87171' } }));
                  if (tu.hp <= 0) {
                    if (tu.mesh) { battleGroup.remove(tu.mesh); disposeObject3D(tu.mesh); tu.mesh = null; }
                    else troopInstancer.remove(tu);
                    SoundFX.explosion();
                    window.dispatchEvent(new CustomEvent('bw-unit-died', { detail: { id: tu.id, isHero: tu.isHero } }));
                  }
                }
                releaseProjectile(pr.poolEntry); projectiles.splice(p, 1);
              } else {
                pr.mesh.position.x += (dx / dist) * pr.speed * simDt;
                pr.mesh.position.y += (dy / dist) * pr.speed * simDt;
                pr.mesh.position.z += (dz / dist) * pr.speed * simDt;
              }
            }

            troopInstancer.sync(tSec, wallNow);
          }

          if (now - lastStatPush >= 400) {
            const elapsed = Math.max(1, now - fpsLast);
            const curFps = Math.min(120, Math.round((fpsFrames * 1000) / elapsed));
            fpsFrames = 0; fpsLast = now; lastStatPush = now;
            const liveU = modeRef.current === 'battle'
              ? battleUnitsRef.current.filter(function(u) { return u.hp > 0; }).length
              : campUnitsRef.current.length;
            if (IS_DEBUG_MODE) {
              setDebugStats(function(prev) {
                return Object.assign({}, prev, { fps: curFps, draws: renderer.info.render.calls, units: liveU });
              });
            }
          }

          renderer.render(scene, camera);
        };

        let modelsAllReady = false;

        const resumeAnimationLoop = function() {
          if (!isDisposed && !document.hidden && !isCtxLostLocal && (modelsAllReady || useProceduralFallback) && rafId === 0) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(animate);
          }
        };

        const onVisibilityChange = function() {
          if (document.hidden) {
            if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
            SoundFX.suspend();
            PlatformSDK.gameplayStop();
            if (modeRef.current === 'battle') persistBattleSnapshot();
            if (autoSyncOnHideRef.current) autoSyncOnHideRef.current();
          } else {
            SoundFX.resume();
            if (startedRef.current && !battleFinishedRef.current) PlatformSDK.gameplayStart();
            resumeAnimationLoop();
          }
        };

        const onContextLost = function(e) {
          e.preventDefault();
          isCtxLostLocal = true;
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          setContextLost(true);
        };
        const onContextRestored = function() {
          isCtxLostLocal = false; setContextLost(false); setCtxRebuildTick(function(v) { return v + 1; });
        };

        document.addEventListener('visibilitychange', onVisibilityChange);
        dom.addEventListener('webglcontextlost', onContextLost, false);
        dom.addEventListener('webglcontextrestored', onContextRestored, false);

        const finalizeModelsAndStartLoop = function() {
          if (isDisposed || modelsAllReady) return;
          modelsAllReady = true;
          if (!disposeScenery) {
            disposeScenery = createSceneryInstancedGroup(scene, activeBiomeRef.current || 'meadow');
          }
          setModelsState({ status: 'ready', loaded: ALL_GLB_URLS.length, total: ALL_GLB_URLS.length, failedUrl: '' });
          PlatformSDK.loadingStop();
          setSceneReadyTick(function(v) { return v + 1; });
          resumeAnimationLoop();
        };

        if (useProceduralFallback) {
          finalizeModelsAndStartLoop();
        } else {
          const failedUrls = [];
          setModelsState({ status: 'loading', loaded: 0, total: ALL_GLB_URLS.length, failedUrl: '' });
          PlatformSDK.loadingStart();

          createModelLoadingManager({
            onProgress: function(url, itemsLoaded, itemsTotal) {
              if (isDisposed) return;
              setModelsState(function(prev) {
                return Object.assign({}, prev, {
                  loaded: Math.min(ALL_GLB_URLS.length, itemsLoaded),
                  total: Math.max(ALL_GLB_URLS.length, itemsTotal || ALL_GLB_URLS.length),
                });
              });
            },
            onError: function(url) {
              if (failedUrls.indexOf(url) === -1) failedUrls.push(url);
            },
            onLoad: function() {
              if (isDisposed) return;
              if (failedUrls.length > 0 && !useProceduralFallback) {
                setModelsState({
                  status: 'error',
                  loaded: Math.max(0, ALL_GLB_URLS.length - failedUrls.length),
                  total: ALL_GLB_URLS.length,
                  failedUrl: failedUrls.join(', '),
                });
                return;
              }
              finalizeModelsAndStartLoop();
            },
          });

          Promise.all(ALL_GLB_URLS.map(function(url) { return loadModel(url); }))
            .then(function() {
              finalizeModelsAndStartLoop();
            })
            .catch(function(err) {
              if (isDisposed || useProceduralFallback) return;
              const bad = failedUrls.length ? failedUrls.join(', ') : (err && err.message ? err.message : ALL_GLB_URLS.join(', '));
              setModelsState({
                status: 'error',
                loaded: 0,
                total: ALL_GLB_URLS.length,
                failedUrl: bad,
              });
            });
        }

        return function() {
          isDisposed = true;
          if (rafId) cancelAnimationFrame(rafId);
          document.removeEventListener('visibilitychange', onVisibilityChange);
          dom.removeEventListener('webglcontextlost', onContextLost, false);
          dom.removeEventListener('webglcontextrestored', onContextRestored, false);
          dom.removeEventListener('pointerdown', onDown);
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onCancel);
          window.removeEventListener('keydown', onKeyDown);
          window.removeEventListener('keyup', onKeyUp);
          window.removeEventListener('resize', onResize);
          if (resizeObs) resizeObs.disconnect();

          animatedFlagsRef.current = []; animatedValvesRef.current = []; patrolHeroRef.current = null;
          counselorRef.current = null; particlePoolRef.current = null;
          if (typeof disposeScenery === 'function') disposeScenery();
          particlePool.dispose();
          troopInstancer.dispose();
          campInstancer.dispose();
          wallPrevGeo.dispose();
          disposeObject3D(ground); disposeObject3D(borderPlate); disposeObject3D(outerMeadow);
          disposeObject3D(villageGroup); disposeObject3D(battleGroup);
          disposeObject3D(previewGroup); disposeObject3D(debugGroup);
          projGeoSmall.dispose(); projGeoLarge.dispose();
          projPoolRef.current = { items: [], geoSmall: null, geoLarge: null };
          disposeAllSharedMaterials();
          projectilesRef.current = []; battleUnitsRef.current = [];
          enemyBuildingsRef.current = []; activeSpellsRef.current = [];
          renderer.dispose();
        };
      }, [threeReady, state.quality, ctxRebuildTick, modelRetryTick, persistBattleSnapshot]);

      // Sync Village 3D meshes + visible Army Camp garrison (via InstancedMesh)
      useEffect(function() {
        const vg = sceneObjRef.current.villageGroup;
        const campInst = campInstancerRef.current;
        if (!vg || sceneReadyTick === 0) return;
        animatedFlagsRef.current = [];
        animatedValvesRef.current = [];
        patrolHeroRef.current = null;

        for (let i = vg.children.length - 1; i >= 0; i--) {
          const ch = vg.children[i];
          if (ch.userData.isDynamic) {
            vg.remove(ch);
            disposeObject3D(ch);
          }
        }
        state.buildings.forEach(function(b) {
          const m = createBuilding3D(b.type, b.level);
          m.position.set(b.x, 0, b.z);
          m.userData.isDynamic = true;
          m.userData.buildingId = b.id;
          m.traverse(function(sub) {
            if (sub.name === 'wavingFlag') animatedFlagsRef.current.push(sub);
            if (sub.name === 'elixirValve') animatedValvesRef.current.push(sub);
          });
          vg.add(m);
        });
        populateDirtPaths(state.buildings, vg);
        const heroMesh = createHero3D(state.selectedHero);
        heroMesh.userData.isDynamic = true;
        heroMesh.position.set(2.5, 0, 2.5);
        vg.add(heroMesh);
        patrolHeroRef.current = heroMesh;

        const thBuilding = state.buildings.find(function(b) { return b.type === 'townhall'; }) || { x: 0.5, z: 0.5 };
        const counselorMesh = createCounselor();
        counselorMesh.userData.isDynamic = true;
        counselorMesh.userData.isCounselor = true;
        counselorMesh.position.set(thBuilding.x + 3.4, 0, thBuilding.z + 2.6);
        vg.add(counselorMesh);
        counselorRef.current = counselorMesh;

        if (campInst) {
          campInst.clear();
          campUnitsRef.current = [];
          const list = [];
          TROOP_TYPES.forEach(function(tr) {
            const qty = Math.min(24, state.armyCamp[tr.id] || 0);
            for (let k = 0; k < qty; k++) {
              const ang = (list.length * 0.62);
              const rad = 11.5 + (list.length % 4) * 1.1;
              const uObj = {
                cx: Math.cos(ang) * rad, cz: Math.sin(ang) * rad,
                x: Math.cos(ang) * rad, z: Math.sin(ang) * rad,
                rotY: 0, phase: list.length * 0.7, bobOffset: list.length * 0.4,
                tintHex: tr.tint, moving: true, scale: tr.id === 'giant' ? 1.15 : 0.9,
              };
              if (campInst.add(tr.id, uObj) !== -1) list.push(uObj);
            }
          });
          const catQty = Math.min(6, state.siege.catapult || 0);
          for (let c = 0; c < catQty; c++) {
            const uObj = {
              cx: -10 + c * 2.4, cz: 11.5, x: -10 + c * 2.4, z: 11.5,
              rotY: 0.4, phase: c * 0.5, bobOffset: 0, tintHex: 0x92400e, moving: false, scale: 0.85,
            };
            if (campInst.add('catapult', uObj) !== -1) list.push(uObj);
          }
          campUnitsRef.current = list;
        }
      }, [state.buildings, state.selectedHero, state.armyCamp, state.siege, sceneReadyTick]);

      // Reset scene biome back to Meadow whenever returning to Village mode
      useEffect(function() {
        if (sceneReadyTick === 0) return;
        if (mode === 'village' && sceneObjRef.current.applyBiome) {
          sceneObjRef.current.applyBiome('meadow');
          if (particlePoolRef.current) particlePoolRef.current.clear();
        }
      }, [mode, sceneReadyTick]);

      // Toggle ?debug=1 grid & NavGrid cell visualization
      useEffect(function() {
        const dg = sceneObjRef.current.debugGroup;
        if (!dg) return;
        for (let i = dg.children.length - 1; i >= 0; i--) {
          const ch = dg.children[i];
          dg.remove(ch); disposeObject3D(ch);
        }
        dg.visible = Boolean(debugStats.showGrid);
        if (!dg.visible) return;
        const helper = new THREE.GridHelper(GRID_SIZE, GRID_SIZE, 0x38bdf8, 0x1e293b);
        helper.position.y = 0.05;
        dg.add(helper);
        const boxGeo = new THREE.BoxGeometry(0.88, 0.08, 0.88);
        const wallMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.45 });
        const solidMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.35 });
        const grid = navGridRef.current;
        for (let gz = 0; gz < grid.size; gz++) {
          for (let gx = 0; gx < grid.size; gx++) {
            const v = grid.cells[gz * grid.size + gx];
            if (!v) continue;
            const wc = cellToWorld(gx, gz);
            const m = new THREE.Mesh(boxGeo, v === 2 ? wallMat : solidMat);
            m.position.set(wc[0], 0.06, wc[1]);
            m.userData.disposeMat = false;
            dg.add(m);
          }
        }
      }, [debugStats.showGrid, mode, state.buildings, sceneReadyTick]);

      const computeBattleProgress = useCallback(function() {
        const targets = enemyBuildingsRef.current.filter(function(b) { return b.type !== 'wall'; });
        if (!targets.length) return { pct: 100, stars: 3 };
        let totalHp = 0; let remHp = 0; let thDown = false; let deadCount = 0;
        targets.forEach(function(b) {
          totalHp += b.maxHp;
          remHp += Math.max(0, b.hp);
          if (b.hp <= 0) {
            deadCount++;
            if (b.type === 'townhall') thDown = true;
          }
        });
        const pct = totalHp > 0 ? Math.min(100, Math.round(((totalHp - remHp) / totalHp) * 100)) : 0;
        let stars = 0;
        if (pct >= 50) stars++;
        if (thDown) stars++;
        if (deadCount === targets.length) stars = 3;
        return { pct: pct, stars: Math.min(3, stars) };
      }, []);

      const missionIconName = function(ic) {
        if (ic === 'swords') return 'sword';
        if (ic === 'tower' || ic === 'cannon') return 'target';
        if (ic === 'flame' || ic === 'lightning') return 'zap';
        return ic || 'target';
      };

      const finishBattle = useCallback(function(outcome, pct, stars) {
        if (battleFinishedRef.current) return;
        battleFinishedRef.current = true;
        localStorage.removeItem(BATTLE_SAVE_KEY);
        const base = currentTargetBaseRef.current || { loot: { gold: 900, elixir: 700, wood: 450, gems: 0 }, trophies: 120, xpReward: 140 };
        const scale = outcome === 'victory' ? Math.max(0.45, Math.min(1, (pct / 100) * 0.7 + stars * 0.15)) : 0;
        const lootGold = outcome === 'victory' ? Math.round((base.loot.gold || 0) * scale) : 0;
        const lootElixir = outcome === 'victory' ? Math.round((base.loot.elixir || 0) * scale) : 0;
        const lootWood = outcome === 'victory' ? Math.round((base.loot.wood || 0) * scale) : 0;
        const trophyGain = outcome === 'victory' ? Math.max(8, stars * 10) : -8;
        const xpGain = outcome === 'victory' ? Math.round((base.xpReward || 140) * scale) : 25;

        let grantedGems = 0;
        if (outcome === 'victory' && base.loot && base.loot.gems > 0) {
          const stNow = stateRef.current;
          if (base.modeKind === 'campaign' && base.missionId !== undefined) {
            const prevC = stNow.campaignProgress && stNow.campaignProgress[String(base.missionId)];
            if (!prevC || !prevC.completed) grantedGems = base.loot.gems;
          } else if (base.modeKind === 'world' && base.missionId) {
            const prevW = stNow.conqueredPlaces && stNow.conqueredPlaces[String(base.missionId)];
            if (!prevW || !prevW.conquered) grantedGems = base.loot.gems;
          }
        }

        if (outcome === 'victory') {
          SoundFX.victory();
          PlatformSDK.happytime();
        } else {
          SoundFX.defeat();
        }
        setBattleResult({ outcome: outcome, stars: stars, pct: pct, gold: lootGold, elixir: lootElixir, wood: lootWood, gems: grantedGems, trophies: trophyGain, xp: xpGain });
        setState(function(prev) {
          const nextXp = prev.xp + xpGain;
          let nextCampProg = prev.campaignProgress || {};
          let nextConq = prev.conqueredPlaces || {};
          if (outcome === 'victory' && base.modeKind === 'campaign' && base.missionId !== undefined) {
            const cKey = String(base.missionId);
            const oldC = nextCampProg[cKey] || { stars: 0, completed: false, bestPct: 0 };
            nextCampProg = Object.assign({}, nextCampProg);
            nextCampProg[cKey] = {
              stars: Math.max(oldC.stars || 0, stars),
              completed: true,
              bestPct: Math.max(oldC.bestPct || 0, pct),
            };
          } else if (outcome === 'victory' && base.modeKind === 'world' && base.missionId) {
            const wKey = String(base.missionId);
            const oldW = nextConq[wKey] || { stars: 0, conquered: false };
            nextConq = Object.assign({}, nextConq);
            nextConq[wKey] = {
              stars: Math.max(oldW.stars || 0, stars),
              conquered: true,
            };
          }
          return Object.assign({}, prev, {
            xp: nextXp,
            level: Math.floor(nextXp / 250) + 1,
            trophies: Math.max(0, (prev.trophies || 0) + trophyGain),
            campaignProgress: nextCampProg,
            conqueredPlaces: nextConq,
            resources: Object.assign({}, prev.resources, {
              gold: prev.resources.gold + lootGold,
              elixir: prev.resources.elixir + lootElixir,
              wood: prev.resources.wood + lootWood,
              gems: (prev.resources.gems || 0) + grantedGems,
            }),
          });
        });
      }, []);

      // Restore interrupted battle
      useEffect(function() {
        const rawBattle = localStorage.getItem(BATTLE_SAVE_KEY);
        if (!rawBattle || sceneReadyTick === 0) return;
        const bg = sceneObjRef.current.battleGroup;
        const inst = troopInstancerRef.current;
        if (!bg || !inst) return;
        try {
          const snap = JSON.parse(rawBattle);
          if (!snap || !Array.isArray(snap.buildings)) { localStorage.removeItem(BATTLE_SAVE_KEY); return; }
          battleFinishedRef.current = false;
          battleUnitsRef.current = [];
          inst.clear();
          projectilesRef.current = [];
          activeSpellsRef.current = [];
          currentTargetBaseRef.current = snap.baseInfo || Object.assign({ modeKind: 'pvp' }, loadOpponentBase(0));
          if (sceneObjRef.current.applyBiome) {
            sceneObjRef.current.applyBiome((currentTargetBaseRef.current && currentTargetBaseRef.current.biome) || 'meadow');
          }
          battleTimerRef.current = typeof snap.secLeft === 'number' ? snap.secLeft : BATTLE_DURATION_SEC;

          enemyBuildingsRef.current = snap.buildings.map(function(eb) {
            let mesh = null;
            if (eb.hp > 0) {
              mesh = createBuilding3D(eb.type, eb.level || 1);
              mesh.position.set(eb.x, 0, eb.z);
              bg.add(mesh);
            }
            return Object.assign({}, eb, { mesh: mesh, recoilOffset: 0 });
          });
          populateDirtPaths(snap.buildings, bg);
          navGridRef.current.rebuild(enemyBuildingsRef.current);

          if (Array.isArray(snap.units)) {
            snap.units.forEach(function(u, idx) {
              if (u.hp <= 0) return;
              if (u.isHero) {
                const uMesh = createHero3D(u.heroId || stateRef.current.selectedHero);
                uMesh.position.set(u.x || 0, 0, u.z || 10);
                bg.add(uMesh);
                battleUnitsRef.current.push(Object.assign({}, u, { mesh: uMesh, cooldown: 0.3 }));
              } else {
                const spec = TROOP_TYPES.find(function(tr) { return tr.id === u.id; });
                const uObj = Object.assign({}, u, {
                  x: u.x || 0, z: u.z || 10, rotY: 0, moving: true, cooldown: 0.3,
                  bobOffset: idx * 0.5, tintHex: spec ? spec.tint : 0xd9480f, scale: u.id === 'giant' ? 1.2 : 1,
                });
                inst.add(u.id, uObj);
                battleUnitsRef.current.push(uObj);
              }
            });
          }
          const prog = computeBattleProgress();
          setBattleStats({ pct: prog.pct, stars: prog.stars, secLeft: battleTimerRef.current });
          setHeroDeployed(Boolean(snap.heroDeployed));
          setHeroPowerCd(typeof snap.heroPowerCd === 'number' ? snap.heroPowerCd : 0);
          setBattleLog(function(prev) { return prev.length > 0 ? prev : [tRef.current('battle.restoredLog')]; });
          setMode('battle');
        } catch (e) { localStorage.removeItem(BATTLE_SAVE_KEY); }
      }, [sceneReadyTick, computeBattleProgress]);

      const checkDefeatCondition = useCallback(function() {
        if (battleFinishedRef.current || modeRef.current !== 'battle') return;
        const prog = computeBattleProgress();
        if (prog.stars >= 3) return;
        const aliveUnits = battleUnitsRef.current.filter(function(u) { return u.hp > 0; }).length;
        const st = stateRef.current;
        const reserveTroops = (st.armyCamp.barbarian || 0) + (st.armyCamp.archer || 0) + (st.armyCamp.giant || 0) + (st.armyCamp.dragon || 0);
        const reserveSiege = st.siege.catapult || 0;
        const heroRemaining = heroDeployedRef.current ? 0 : 1;
        if (aliveUnits === 0 && reserveTroops === 0 && reserveSiege === 0 && heroRemaining === 0) {
          finishBattle(prog.stars > 0 ? 'victory' : 'defeat', prog.pct, prog.stars);
        }
      }, [computeBattleProgress, finishBattle]);

      const launchMissionBattle = function(missionSpec) {
        SoundFX.click();
        const bg = sceneObjRef.current.battleGroup;
        const inst = troopInstancerRef.current;
        if (!bg || !inst || !missionSpec) return;

        for (let i = bg.children.length - 1; i >= 0; i--) {
          const ch = bg.children[i];
          if (ch !== spellPreviewRef.current && !ch.userData.isPooledProj && ch.type !== 'InstancedMesh') {
            bg.remove(ch); disposeObject3D(ch);
          }
        }
        inst.clear();
        if (projPoolRef.current && projPoolRef.current.items) {
          projPoolRef.current.items.forEach(function(pItem) {
            pItem.inUse = false; if (pItem.mesh) pItem.mesh.visible = false;
          });
        }
        if (particlePoolRef.current) particlePoolRef.current.clear();

        if (sceneObjRef.current.applyBiome) {
          sceneObjRef.current.applyBiome(missionSpec.biome || 'meadow');
        }

        currentTargetBaseRef.current = missionSpec;
        battleUnitsRef.current = [];
        projectilesRef.current = [];
        activeSpellsRef.current = [];
        battleFinishedRef.current = false;
        battleTimerRef.current = BATTLE_DURATION_SEC;
        setBattleSpeed(1);
        setHeroDeployed(false);
        setHeroCommandMode(false);
        setHeroPowerCd(0);
        if (missionSpec.isRestrictedHeroes) {
          setToolKind('troop');
          setActiveBattleTool('barbarian');
          showToast(t('toast.heroRestricted'));
        }
        setBattleStats({ pct: 0, stars: 0, secLeft: BATTLE_DURATION_SEC });

        enemyBuildingsRef.current = missionSpec.buildings.map(function(eb) {
          const mesh = createBuilding3D(eb.type, eb.level || 1);
          mesh.position.set(eb.x, 0, eb.z);
          bg.add(mesh);
          return Object.assign({}, eb, { mesh: mesh, recoilOffset: 0 });
        });
        populateDirtPaths(missionSpec.buildings, bg);
        navGridRef.current.rebuild(enemyBuildingsRef.current);

        setModal(null);
        setSelectedBuildingId(null);
        setPlacementMode(null);
        const startLogs = [t('battle.startedLog')];
        if (missionSpec.isRestrictedHeroes) startLogs.push(t('toast.heroRestricted'));
        setBattleLog(startLogs);
        setBattleResult(null);
        setMode('battle');
        setTimeout(persistBattleSnapshot, 60);
      };

      const launchPvpBattle = function(baseIndex, customBase) {
        const oppBase = customBase || Object.assign({ modeKind: 'pvp' }, loadOpponentBase(baseIndex));
        launchMissionBattle(oppBase);
      };

      // Sync timer HUD every second
      useEffect(function() {
        if (mode !== 'battle' || battleFinishedRef.current) return;
        const prog = computeBattleProgress();
        setBattleStats({ pct: prog.pct, stars: prog.stars, secLeft: battleTimerRef.current });
      }, [nowTick, mode, computeBattleProgress]);

      // Battle event listeners
      useEffect(function() {
        const spawnFloat = function(wx, wz, text, color) {
          const id = Date.now() + Math.random();
          const cam = sceneObjRef.current.camera;
          const ren = sceneObjRef.current.renderer;
          if (!cam || !ren) return;
          const v = new THREE.Vector3(wx, 2.2, wz);
          v.project(cam);
          const px = (v.x * 0.5 + 0.5) * ren.domElement.clientWidth;
          const py = (-(v.y * 0.5) + 0.5) * ren.domElement.clientHeight;
          setFloatingDmgs(function(prev) {
            return prev.concat([{ id: id, x: px, y: py, val: text, color: color || '#fde047' }]).slice(-12);
          });
          setTimeout(function() {
            setFloatingDmgs(function(prev) { return prev.filter(function(f) { return f.id !== id; }); });
          }, 900);
        };

        const onBattleTap = function(ev) {
          if (modeRef.current !== 'battle' || battleFinishedRef.current) return;
          const bg = sceneObjRef.current.battleGroup;
          const inst = troopInstancerRef.current;
          if (!bg || !inst) return;
          const tr = tRef.current;
          const curTool = toolRef.current;
          const tapX = Math.max(-HALF_GRID + 1.5, Math.min(HALF_GRID - 1.5, ev.detail.x));
          const tapZ = Math.max(-HALF_GRID + 1.5, Math.min(HALF_GRID - 1.5, ev.detail.z));

          if (curTool.heroCmd) {
            const heroUnit = battleUnitsRef.current.find(function(u) { return u.isHero && u.hp > 0; });
            if (heroUnit) {
              heroUnit.moveTarget = { x: tapX, z: tapZ };
              SoundFX.click();
              spawnFloat(tapX, tapZ, '>>', '#38bdf8');
              return;
            }
            setHeroCommandMode(false);
            showToast(tr('toast.heroDead'));
            return;
          }

          if (curTool.kind === 'spell') {
            const spCount = stateRef.current.spells[curTool.id] || 0;
            if (spCount <= 0) { showToast(tr('toast.noUnitsLeft')); return; }
            const spSpec = SPELL_TYPES.find(function(s) { return s.id === curTool.id; });
            if (!spSpec) return;

            setState(function(prev) {
              const nextSp = Object.assign({}, prev.spells);
              nextSp[curTool.id] = Math.max(0, (nextSp[curTool.id] || 0) - 1);
              return Object.assign({}, prev, { spells: nextSp });
            });

            const ringGeo = new THREE.RingGeometry(spSpec.radius - 0.35, spSpec.radius, 36);
            ringGeo.rotateX(-Math.PI / 2);
            const ringMat = new THREE.MeshBasicMaterial({ color: spSpec.color, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
            const ringMesh = new THREE.Mesh(ringGeo, ringMat);
            ringMesh.position.set(tapX, 0.1, tapZ);
            ringMesh.userData.disposeMat = true;
            bg.add(ringMesh);
            activeSpellsRef.current.push({
              id: spSpec.id, x: tapX, z: tapZ, radius: spSpec.radius,
              endsAt: Date.now() + spSpec.duration, mesh: ringMesh,
            });
            SoundFX.spell(spSpec.id);
            if (particlePoolRef.current) {
              particlePoolRef.current.emitBurst(tapX, 0.4, tapZ, 18, spSpec.color, 4.5, 2.0, 0.24, 0.7);
            }
            setBattleLog(function(prev) {
              return [tr('log.spellCast', { name: tr('spellShort.' + spSpec.id) })].concat(prev).slice(0, 10);
            });
            return;
          }

          if (curTool.kind === 'hero') {
            if (currentTargetBaseRef.current && currentTargetBaseRef.current.isRestrictedHeroes) {
              showToast(tr('toast.heroRestricted'));
              return;
            }
            if (heroDeployedRef.current) { showToast(tr('toast.heroAlready')); return; }
            const heroSpec = HEROES_DATA.find(function(h) { return h.id === stateRef.current.selectedHero; }) || HEROES_DATA[0];
            const hMesh = createHero3D(heroSpec.id);
            hMesh.position.set(tapX, 0, tapZ);
            bg.add(hMesh);
            battleUnitsRef.current.push({
              id: heroSpec.id, isHero: true, heroId: heroSpec.id,
              hp: heroSpec.hp, maxHp: heroSpec.hp, dmg: Math.round(heroSpec.power * 0.45),
              speed: heroSpec.speed, range: 2.3, cooldown: 0.2, mesh: hMesh,
            });
            heroDeployedRef.current = true;
            setHeroDeployed(true);
            SoundFX.heroPower();
            if (particlePoolRef.current) {
              particlePoolRef.current.emitBurst(tapX, 0.35, tapZ, 16, heroSpec.accentHex, 4.0, 4.5, 0.22, 0.6);
            }
            showToast(tr('toast.heroDeployed'));
            setBattleLog(function(prev) {
              return [tr('log.deployed', { name: tr('hero.' + heroSpec.id + '.name') })].concat(prev).slice(0, 10);
            });
            persistBattleSnapshot();
            return;
          }

          if (curTool.kind === 'siege') {
            const sgCount = stateRef.current.siege[curTool.id] || 0;
            if (sgCount <= 0) { showToast(tr('toast.noUnitsLeft')); return; }
            const sgSpec = SIEGE_TYPES.find(function(s) { return s.id === curTool.id; });
            if (!sgSpec) return;

            setState(function(prev) {
              const nextSg = Object.assign({}, prev.siege);
              nextSg[curTool.id] = Math.max(0, (nextSg[curTool.id] || 0) - 1);
              return Object.assign({}, prev, { siege: nextSg });
            });

            const uObj = {
              id: sgSpec.id, hp: sgSpec.hp, maxHp: sgSpec.hp, dmg: sgSpec.dmg,
              speed: sgSpec.speed, range: sgSpec.range, cooldown: 0.4,
              x: tapX, z: tapZ, rotY: 0, moving: true, bobOffset: Math.random() * 4,
              tintHex: 0x92400e, scale: 1.0,
            };
            inst.add(sgSpec.id, uObj);
            battleUnitsRef.current.push(uObj);
            SoundFX.build();
            if (particlePoolRef.current) {
              particlePoolRef.current.emitBurst(tapX, 0.2, tapZ, 10, 0xd6b084, 3.0, 6.0, 0.2, 0.45);
            }
            setBattleLog(function(prev) {
              return [tr('log.deployed', { name: tr('siege.' + sgSpec.id) })].concat(prev).slice(0, 10);
            });
            persistBattleSnapshot();
            return;
          }

          const tId = curTool.id;
          const count = stateRef.current.armyCamp[tId] || 0;
          if (count <= 0) { showToast(tr('toast.noUnitsLeft')); return; }
          const tInfo = TROOP_TYPES.find(function(x) { return x.id === tId; });
          if (!tInfo) return;

          setState(function(prev) {
            const nextCamp = Object.assign({}, prev.armyCamp);
            nextCamp[tId] = Math.max(0, (nextCamp[tId] || 0) - 1);
            return Object.assign({}, prev, { armyCamp: nextCamp });
          });

          const uObj = {
            id: tInfo.id, hp: tInfo.hp, maxHp: tInfo.hp, dmg: tInfo.dmg,
            speed: tInfo.speed, range: tInfo.range, cooldown: 0.2,
            x: tapX, z: tapZ, rotY: 0, moving: true, bobOffset: Math.random() * 6,
            tintHex: tInfo.tint, scale: tInfo.id === 'giant' ? 1.2 : 1.0,
          };
          inst.add(tInfo.id, uObj);
          battleUnitsRef.current.push(uObj);
          SoundFX.click();
          if (particlePoolRef.current) {
            particlePoolRef.current.emitBurst(tapX, 0.2, tapZ, 7, tInfo.tint || 0xd6b084, 2.5, 6.5, 0.16, 0.4);
          }
          setBattleLog(function(prev) {
            return [tr('log.deployed', { name: tr('troop.' + tInfo.id) })].concat(prev).slice(0, 10);
          });
          persistBattleSnapshot();
        };

        const onHitBuilding = function(ev) {
          const tr = tRef.current;
          spawnFloat(ev.detail.x, ev.detail.z, '-' + ev.detail.dmg, '#fde047');
          if (particlePoolRef.current) {
            if (ev.detail.destroyed) {
              particlePoolRef.current.emitBurst(ev.detail.x, 1.0, ev.detail.z, 22, 0xf97316, 5.2, 7.5, 0.3, 0.85);
              particlePoolRef.current.emitBurst(ev.detail.x, 1.4, ev.detail.z, 14, 0x64748b, 2.8, -0.5, 0.34, 1.0);
            } else {
              particlePoolRef.current.emitBurst(ev.detail.x, 0.9, ev.detail.z, 5, 0xfde047, 2.8, 8.0, 0.15, 0.38);
            }
          }
          if (ev.detail.destroyed) {
            const bName = tr('building.' + ev.detail.type);
            setBattleLog(function(prev) {
              return [tr('log.buildingDestroyed', { name: bName })].concat(prev).slice(0, 10);
            });
            const prog = computeBattleProgress();
            setBattleStats({ pct: prog.pct, stars: prog.stars, secLeft: battleTimerRef.current });
            const allTargetsDead = enemyBuildingsRef.current.every(function(b) { return b.type === 'wall' || b.hp <= 0; });
            if (allTargetsDead && !battleFinishedRef.current) {
              finishBattle('victory', 100, 3);
            }
          }
        };

        const onFloatDmg = function(ev) { spawnFloat(ev.detail.x, ev.detail.z, ev.detail.text, ev.detail.color); };

        const onUnitDied = function(ev) {
          const tr = tRef.current;
          const name = ev.detail.isHero ? tr('hero.' + ev.detail.id + '.name') : (tr('troop.' + ev.detail.id) || tr('siege.' + ev.detail.id));
          setBattleLog(function(prev) {
            return [tr('log.unitDefeated', { name: name })].concat(prev).slice(0, 10);
          });
          setTimeout(checkDefeatCondition, 50);
        };

        const onTimeout = function() {
          if (battleFinishedRef.current || modeRef.current !== 'battle') return;
          const prog = computeBattleProgress();
          finishBattle(prog.stars > 0 ? 'victory' : 'defeat', prog.pct, prog.stars);
        };

        window.addEventListener('bw-battle-tap', onBattleTap);
        window.addEventListener('bw-hit-building', onHitBuilding);
        window.addEventListener('bw-float-dmg', onFloatDmg);
        window.addEventListener('bw-unit-died', onUnitDied);
        window.addEventListener('bw-battle-timeout', onTimeout);
        return function() {
          window.removeEventListener('bw-battle-tap', onBattleTap);
          window.removeEventListener('bw-hit-building', onHitBuilding);
          window.removeEventListener('bw-float-dmg', onFloatDmg);
          window.removeEventListener('bw-unit-died', onUnitDied);
          window.removeEventListener('bw-battle-timeout', onTimeout);
        };
      }, [showToast, persistBattleSnapshot, checkDefeatCondition, computeBattleProgress, finishBattle]);

      const triggerHeroPower = function() {
        if (currentTargetBaseRef.current && currentTargetBaseRef.current.isRestrictedHeroes) {
          showToast(t('toast.heroRestricted'));
          return;
        }
        if (heroPowerCd > 0 || battleFinishedRef.current) return;
        const heroSpec = HEROES_DATA.find(function(h) { return h.id === state.selectedHero; }) || HEROES_DATA[0];
        const bg = sceneObjRef.current.battleGroup;

        SoundFX.heroPower();
        shakeRef.current = 0.85;
        setHeroPowerCd(25);

        if (bg) {
          const ringGeo = new THREE.RingGeometry(0.8, 12.5, 40);
          ringGeo.rotateX(-Math.PI / 2);
          const ringMat = new THREE.MeshBasicMaterial({ color: heroSpec.accentHex, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.position.set(0, 0.2, 0);
          ringMesh.userData.disposeMat = true;
          bg.add(ringMesh);
          setTimeout(function() { bg.remove(ringMesh); disposeObject3D(ringMesh); }, 550);
        }

        enemyBuildingsRef.current.forEach(function(b) {
          if (b.hp <= 0) return;
          b.hp -= heroSpec.power;
          window.dispatchEvent(new CustomEvent('bw-hit-building', {
            detail: { x: b.x, z: b.z, dmg: heroSpec.power, destroyed: b.hp <= 0, type: b.type }
          }));
          if (b.hp <= 0 && b.mesh && bg) {
            bg.remove(b.mesh); disposeObject3D(b.mesh); b.mesh = null;
            navGridRef.current.removeBuilding(b);
            SoundFX.explosion();
          }
        });

        setBattleLog(function(prev) {
          return [t('log.heroPower', {
            name: t('hero.' + heroSpec.id + '.name'),
            ability: t('hero.' + heroSpec.id + '.ability'),
            damage: heroSpec.power,
          })].concat(prev).slice(0, 10);
        });
      };

      // Builders, Upgrades, Placement & Wall Paint Batch Mode
      const busyBuilders = state.buildTasks.length;
      const freeBuilders = Math.max(0, BUILDERS - busyBuilders);
      const selectedBuilding = state.buildings.find(function(b) { return b.id === selectedBuildingId; });
      const selectedTask = selectedBuilding ? state.buildTasks.find(function(tk) { return tk.buildingId === selectedBuilding.id; }) : null;

      const getUpgradeReason = function(b, task) {
        if (!b) return null;
        if (task) return t('reason.alreadyUpgrading');
        if (b.type === 'wall' && b.level >= WALL_MAX_LEVEL) return t('reason.maxLevel', { max: WALL_MAX_LEVEL });
        if (freeBuilders <= 0) return t('reason.noFreeBuilder', { total: BUILDERS });
        const cost = b.type === 'wall' ? b.level * 120 : b.level * 350;
        if (state.resources.gold < cost) return t('reason.needResource', { amount: formatNumber(cost - state.resources.gold, state.lang), resource: t('res.gold') });
        return null;
      };

      const upgradeSelected = function() {
        if (!selectedBuilding) return;
        const reason = getUpgradeReason(selectedBuilding, selectedTask);
        if (reason) { showToast(reason); return; }
        const cost = selectedBuilding.type === 'wall' ? selectedBuilding.level * 120 : selectedBuilding.level * 350;
        const durMs = Math.min(MAX_BUILD_MS, Math.max(8000, selectedBuilding.level * (selectedBuilding.type === 'wall' ? 5000 : 12000)));
        const now = Date.now();
        SoundFX.build();
        setState(function(prev) {
          if (prev.buildTasks.some(function(tk) { return tk.buildingId === selectedBuilding.id; })) return prev;
          return Object.assign({}, prev, {
            resources: Object.assign({}, prev.resources, { gold: prev.resources.gold - cost }),
            buildTasks: prev.buildTasks.concat([{ buildingId: selectedBuilding.id, kind: 'upgrade', startedAt: now, endsAt: now + durMs }]),
          });
        });
        showToast(t('toast.upgradeStarted', { name: t('building.' + selectedBuilding.type) }));
      };

      const startBuildingPlacement = function(item) {
        SoundFX.click();
        if (item.type === 'wall') {
          setModal(null);
          setSelectedBuildingId(null);
          setPlacementMode({ kind: 'wall', erase: false, cells: {}, goldTotal: 0 });
          return;
        }
        let px = 0; let pz = 8;
        for (let r = 5; r < 18; r += 2) {
          const cx = snapCoordForType(item.type, r);
          const cz = snapCoordForType(item.type, 5);
          if (isPlacementValid(item.type, cx, cz, state.buildings)) { px = cx; pz = cz; break; }
        }
        setModal(null);
        setSelectedBuildingId(null);
        setPlacementMode({
          kind: 'building', item: item, x: px, z: pz,
          valid: isPlacementValid(item.type, px, pz, state.buildings),
        });
      };

      const confirmBuildingPlacement = function() {
        if (!placementMode || placementMode.kind !== 'building') return;
        const item = placementMode.item;
        if (!placementMode.valid) { showToast(t('place.blocked')); return; }
        if (freeBuilders <= 0) { showToast(t('reason.noFreeBuilder', { total: BUILDERS })); return; }
        if (state.resources.gold < item.goldCost || state.resources.wood < item.woodCost) {
          showToast(t('reason.needResource', { amount: formatNumber(item.goldCost, state.lang), resource: t('res.gold') }));
          return;
        }
        const newId = 'b-' + Date.now();
        const durMs = Math.min(MAX_BUILD_MS, item.buildMs || 12000);
        const now = Date.now();
        const newB = { id: newId, type: item.type, level: 1, x: placementMode.x, z: placementMode.z, hp: item.hp, maxHp: item.hp };
        SoundFX.build();
        setState(function(prev) {
          return Object.assign({}, prev, {
            resources: Object.assign({}, prev.resources, {
              gold: prev.resources.gold - item.goldCost,
              wood: prev.resources.wood - item.woodCost,
            }),
            buildings: prev.buildings.concat([newB]),
            buildTasks: prev.buildTasks.concat([{ buildingId: newId, kind: 'construct', startedAt: now, endsAt: now + durMs }]),
          });
        });
        setPlacementMode(null);
        showToast(t('toast.buildStarted', { name: t('building.' + item.type) }));
      };

      const applyWallBatch = function() {
        if (!placementMode || placementMode.kind !== 'wall') return;
        const entries = Object.values(placementMode.cells).filter(function(c) { return c.valid; });
        if (!entries.length) { setPlacementMode(null); return; }
        if (placementMode.erase) {
          const removeIds = {};
          entries.forEach(function(e) { if (e.existingId) removeIds[e.existingId] = true; });
          const count = Object.keys(removeIds).length;
          SoundFX.wallBreak();
          setState(function(prev) {
            return Object.assign({}, prev, {
              buildings: prev.buildings.filter(function(b) { return !removeIds[b.id]; }),
            });
          });
          setPlacementMode({ kind: 'wall', erase: true, cells: {}, goldTotal: 0 });
          showToast(t('place.removedWalls', { count: count }));
          return;
        }
        const totalGold = entries.length * WALL_BUILD_GOLD;
        if (state.resources.gold < totalGold) {
          showToast(t('reason.needResource', { amount: formatNumber(totalGold - state.resources.gold, state.lang), resource: t('res.gold') }));
          return;
        }
        const now = Date.now();
        const newWalls = entries.map(function(e, idx) {
          return { id: 'wl-' + now + '-' + idx, type: 'wall', level: 1, x: e.x, z: e.z, hp: 420, maxHp: 420 };
        });
        SoundFX.build();
        setState(function(prev) {
          return Object.assign({}, prev, {
            resources: Object.assign({}, prev.resources, { gold: prev.resources.gold - totalGold }),
            buildings: prev.buildings.concat(newWalls),
          });
        });
        setPlacementMode({ kind: 'wall', erase: false, cells: {}, goldTotal: 0 });
        showToast(t('place.appliedWalls', { count: newWalls.length }));
      };

      const campInfo = getCampCapacityInfo(state);

      const enqueueTrain = function(category, spec) {
        if (category === 'troop') {
          if (campInfo.used + spec.space > campInfo.max) { showToast(t('reason.campFull')); return; }
          if (state.resources.elixir < spec.cost) {
            showToast(t('reason.needResource', { amount: formatNumber(spec.cost - state.resources.elixir, state.lang), resource: t('res.elixir') }));
            return;
          }
        } else if (category === 'spell') {
          if (state.resources.elixir < spec.cost) {
            showToast(t('reason.needResource', { amount: formatNumber(spec.cost - state.resources.elixir, state.lang), resource: t('res.elixir') }));
            return;
          }
        } else if (category === 'siege') {
          if (state.resources.gold < spec.costGold || state.resources.wood < spec.costWood) {
            showToast(t('reason.needResource', { amount: formatNumber(spec.costGold, state.lang), resource: t('res.gold') }));
            return;
          }
        }
        SoundFX.click();
        const now = Date.now();
        const item = {
          uid: 'tq-' + now + '-' + Math.random().toString(36).slice(2, 6),
          category: category, id: spec.id, durationMs: spec.trainMs || 4000,
          startedAt: now, endsAt: now + (spec.trainMs || 4000),
          costGold: category === 'siege' ? spec.costGold : 0,
          costElixir: category === 'siege' ? 0 : spec.cost,
          costWood: category === 'siege' ? spec.costWood : 0,
        };
        setState(function(prev) {
          const isHead = prev.trainQueue.length === 0;
          const queuedItem = isHead ? item : Object.assign({}, item, { startedAt: 0, endsAt: 0 });
          return Object.assign({}, prev, {
            resources: Object.assign({}, prev.resources, {
              gold: prev.resources.gold - item.costGold,
              elixir: prev.resources.elixir - item.costElixir,
              wood: prev.resources.wood - item.costWood,
            }),
            trainQueue: prev.trainQueue.concat([queuedItem]),
          });
        });
      };

      const cancelTrainItem = function(uid) {
        SoundFX.click();
        const now = Date.now();
        setState(function(prev) {
          const target = prev.trainQueue.find(function(q) { return q.uid === uid; });
          if (!target) return prev;
          const remaining = prev.trainQueue.filter(function(q) { return q.uid !== uid; });
          if (remaining.length > 0 && remaining[0].uid !== prev.trainQueue[0].uid) {
            remaining[0] = Object.assign({}, remaining[0], { startedAt: now, endsAt: now + remaining[0].durationMs });
          }
          return Object.assign({}, prev, {
            resources: Object.assign({}, prev.resources, {
              gold: prev.resources.gold + (target.costGold || 0),
              elixir: prev.resources.elixir + (target.costElixir || 0),
              wood: prev.resources.wood + (target.costWood || 0),
            }),
            trainQueue: remaining,
          });
        });
      };

      const toggleFullscreen = function() {
        SoundFX.click();
        try {
          if (!document.fullscreenElement) { document.documentElement.requestFullscreen(); setIsFullscreen(true); }
          else { document.exitFullscreen(); setIsFullscreen(false); }
        } catch (e) {}
      };

      const toggleMute = function() {
        const next = !muted;
        SoundFX.setMuted(next);
        setMuted(next);
        if (!next) SoundFX.click();
      };

      keyHandlersRef.current = {
        toggleMute: toggleMute,
        toggleFullscreen: toggleFullscreen,
        triggerHeroPower: triggerHeroPower,
        selectSlot: function(idx) {
          const slots = [
            { kind: 'troop', id: 'barbarian' }, { kind: 'troop', id: 'archer' },
            { kind: 'troop', id: 'giant' }, { kind: 'troop', id: 'dragon' },
            { kind: 'siege', id: 'catapult' }, { kind: 'hero', id: stateRef.current.selectedHero },
            { kind: 'spell', id: 'rage' }, { kind: 'spell', id: 'heal' }, { kind: 'spell', id: 'freeze' },
          ];
          const chosen = slots[idx];
          if (chosen) {
            SoundFX.click(); setHeroCommandMode(false); setToolKind(chosen.kind); setActiveBattleTool(chosen.id);
          }
        },
      };

      const tutorialSteps = [
        { title: t('tut.step1.title'), desc: t('tut.step1.desc'), icon: 'shield' },
        { title: t('tut.step2.title'), desc: t('tut.step2.desc'), icon: 'wall' },
        { title: t('tut.step3.title'), desc: t('tut.step3.desc'), icon: 'sword' },
        { title: t('tut.step4.title'), desc: t('tut.step4.desc'), icon: 'target' },
      ];

      const renderSyncBadge = function(clickable) {
        let cls = 'sync-badge';
        let iconName = 'cloud';
        let label = t('sync.localOnly');
        if (syncStatus === 'syncing') { cls += ' busy'; iconName = 'clock'; label = t('sync.syncing'); }
        else if (syncStatus === 'synced') { cls += ' ok'; iconName = 'check'; label = t('sync.synced', { time: formatClockTime(lastSyncedAt, state.lang) }); }
        else if (syncStatus === 'error') { cls += ' err'; iconName = 'warning'; label = t('sync.failedRetry'); }
        if (clickable && syncStatus === 'error') {
          return (
            <button type="button" className={cls} style={{ cursor: 'pointer' }} title={syncErrorMsg || label} onClick={handleCloudSync}>
              <Icon name={iconName} /><span>{label}</span>
            </button>
          );
        }
        return (
          <div className={cls} title={syncErrorMsg || label}>
            <Icon name={iconName} /><span>{label}</span>
          </div>
        );
      };

      const saveFbConfigFromInput = function() {
        try {
          const parsed = JSON.parse(fbConfigText);
          if (!parsed || typeof parsed !== 'object' || !parsed.apiKey || !parsed.authDomain || !parsed.projectId) {
            showToast(t('settings.fbInvalid')); return;
          }
          localStorage.setItem(FB_CONFIG_KEY, JSON.stringify(parsed));
          setFbConfigVersion(function(v) { return v + 1; });
          setShowFbCfgInSettings(false);
          if (modal === 'fb_config') setModal(null);
          SoundFX.build();
          showToast(t('settings.fbSaved'));
        } catch (e) { showToast(t('settings.fbInvalid')); }
      };

      const buildingIconName = function(bType) {
        if (bType === 'townhall') return 'crown';
        if (bType === 'gold_mine') return 'gold';
        if (bType === 'elixir_pump') return 'elixir';
        if (bType === 'archer_tower') return 'bow';
        if (bType === 'cannon') return 'target';
        if (bType === 'wall') return 'wall';
        return 'shield';
      };

      const formatMmSs = function(sec) {
        const s = Math.max(0, Math.ceil(sec));
        const m = Math.floor(s / 60);
        const r = s % 60;
        return String(m) + ':' + (r < 10 ? '0' : '') + String(r);
      };

      const todayKey = getTodayDateKey();
      const curAdStats = state.adStats && state.adStats.day === todayKey ? state.adStats : { day: todayKey, count: 0, lastAt: 0 };
      const adRemaining = Math.max(0, DAILY_AD_CAP - curAdStats.count);
      const adCdSec = Math.max(0, Math.ceil((curAdStats.lastAt + AD_COOLDOWN_SEC * 1000 - nowTick) / 1000));
      const adDisabledReason = adBusy ? t('sync.syncing') : (
        adRemaining <= 0 ? t('reason.adCapReached', { cap: DAILY_AD_CAP }) : (
          adCdSec > 0 ? t('reason.adCooldown', { sec: formatNumber(adCdSec, state.lang) }) : (
            mode === 'battle' ? t('reason.adInBattle') : null
          )
        )
      );

      const upgradeReason = getUpgradeReason(selectedBuilding, selectedTask);
      const upgradeCost = selectedBuilding ? (selectedBuilding.type === 'wall' ? selectedBuilding.level * 120 : selectedBuilding.level * 350) : 0;
      const upgradeDurSec = selectedBuilding ? Math.round(Math.min(MAX_BUILD_MS, Math.max(8000, selectedBuilding.level * (selectedBuilding.type === 'wall' ? 5000 : 12000))) / 1000) : 0;
      const upgradeGoldShort = Boolean(selectedBuilding && state.resources.gold < upgradeCost);
      const nextUpgradeLevel = selectedBuilding ? (selectedBuilding.type === 'wall' ? Math.min(WALL_MAX_LEVEL, selectedBuilding.level + 1) : selectedBuilding.level + 1) : 1;
      const nextUpgradeHp = selectedBuilding ? Math.round((selectedBuilding.maxHp || selectedBuilding.hp) * 1.22) : 0;
      const wallValidCells = placementMode && placementMode.kind === 'wall'
        ? Object.values(placementMode.cells).filter(function(c) { return c.valid; }) : [];
      const wallBatchCount = wallValidCells.length;
      const wallBatchGold = wallBatchCount * WALL_BUILD_GOLD;
      const dayPhaseIcon = dayPhaseKey === 'phase.dawn' ? 'dawn' : (dayPhaseKey === 'phase.night' ? 'moon' : 'sun');
      const heroPowerCircumference = 2 * Math.PI * 31;
      const heroCdProgress = Math.max(0, Math.min(1, heroPowerCd / 25));

      return (
        <div className="game-shell">
          <div ref={mountRef} className="canvas-layer" />
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            style={{ display: 'none' }}
            onChange={handleImportJsonFile}
          />

          {/* Physical LTR Overlay for 3D-Projected Coordinates (unaffected by document dir="rtl") */}
          <div className="proj-overlay" dir="ltr">
            {mode === 'village' && buildBadgePos.map(function(bgItem) {
              return (
                <div key={bgItem.id} className="build-timer-tag" style={{ left: bgItem.x + 'px', top: bgItem.y + 'px' }}>
                  <Icon name="clock" className="w-3.5 h-3.5" />
                  <span>{formatDuration(bgItem.remSec, state.lang)}</span>
                </div>
              );
            })}
            {floatingDmgs.map(function(fd) {
              return (
                <div key={fd.id} className="float-dmg" style={{ left: fd.x + 'px', top: fd.y + 'px', color: fd.color }}>
                  {fd.val}
                </div>
              );
            })}
          </div>

          {/* 3D GLB Models Loading / Error Overlay (Tracks LoadingManager before game loop starts) */}
          {modelsState.status === 'loading' && (
            <div className="modal-backdrop" role="status" aria-live="polite" style={{ zIndex: 85 }}>
              <div className="wood-panel modal-card" style={{ maxWidth: '420px', textAlign: 'center', alignItems: 'center' }}>
                <div className="spinner" />
                <h2 style={{ fontSize: '17px', fontWeight: 900, color: '#fbbf24' }}>
                  {t('models.loading', { loaded: formatNumber(modelsState.loaded, state.lang), total: formatNumber(modelsState.total, state.lang) })}
                </h2>
                <div className="progress-track" style={{ width: '100%' }}>
                  <div className="progress-fill" style={{ width: Math.round((modelsState.loaded / Math.max(1, modelsState.total)) * 100) + '%' }} />
                </div>
              </div>
            </div>
          )}

          {modelsState.status === 'error' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('models.errorTitle')} style={{ zIndex: 88 }}>
              <div className="wood-panel modal-card" style={{ maxWidth: '460px', textAlign: 'center', alignItems: 'center' }}>
                <Icon name="warning" className="w-10 h-10" />
                <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fca5a5' }}>{t('models.errorTitle')}</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6 }}>
                  {t('models.errorDesc', { files: modelsState.failedUrl || ALL_GLB_URLS.join(', ') })}
                </p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-base btn-primary"
                    onClick={function() {
                      SoundFX.click();
                      useProceduralFallback = false;
                      setModelRetryTick(function(v) { return v + 1; });
                    }}
                  >
                    <Icon name="refresh" /><span>{t('models.retry')}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-base btn-secondary"
                    onClick={function() {
                      SoundFX.click();
                      useProceduralFallback = true;
                      setModelRetryTick(function(v) { return v + 1; });
                    }}
                  >
                    <Icon name="shield" /><span>{t('models.fallback')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* WebGL Context Lost Recovery Overlay */}
          {contextLost && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('context.title')} style={{ zIndex: 90 }}>
              <div className="wood-panel modal-card" style={{ maxWidth: '420px', textAlign: 'center', alignItems: 'center' }}>
                <Icon name="warning" className="w-10 h-10" />
                <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fca5a5' }}>{t('context.title')}</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6 }}>{t('context.desc')}</p>
                <button
                  type="button"
                  className="btn-base btn-primary"
                  onClick={function() {
                    SoundFX.click();
                    setContextLost(false);
                    setCtxRebuildTick(function(v) { return v + 1; });
                  }}
                >
                  <Icon name="refresh" /><span>{t('context.reload')}</span>
                </button>
              </div>
            </div>
          )}

          {/* Pre-Game Title Screen (Guest Primary; Optional Google Sync) */}
          {!started && (
            <div className="title-screen">
              <div className="wood-panel" style={{ padding: '24px 26px', maxWidth: '480px', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 800, letterSpacing: '0.6px' }}>{t('title.edition')}</span>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="globe" className="w-4 h-4" />
                    <select
                      className="select-dark"
                      aria-label={t('settings.language')}
                      style={{ minHeight: '38px', width: 'auto', paddingBlock: '4px', paddingInline: '8px', fontSize: '12px' }}
                      value={state.lang}
                      onChange={function(e) { setLanguage(e.target.value); }}
                    >
                      {Object.keys(LANG_META).map(function(code) {
                        return <option key={code} value={code}>{LANG_META[code].label}</option>;
                      })}
                    </select>
                  </div>
                </div>
                <h1 className="title-logo">{t('title.name')}</h1>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', marginTop: '8px', lineHeight: 1.6 }}>{t('title.subtitle')}</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '18px' }}>
                  <button type="button" className="btn-base btn-primary cta-pulse" style={{ width: '100%', fontSize: '15px' }} onClick={handleGuestPlay}>
                    <Icon name="sword" className="w-5 h-5" /><span>{t('auth.playGuest')}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-base btn-secondary"
                    style={{ width: '100%', fontSize: '14px' }}
                    onClick={function() { handleGoogleSignIn(true); }}
                  >
                    <Icon name="google" className="w-5 h-5" /><span>{t('auth.signInGoogle')}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-base btn-secondary"
                    style={{ width: '100%', fontSize: '13px' }}
                    onClick={function() { SoundFX.click(); setResetStep(0); setModal('settings'); }}
                  >
                    <Icon name="settings" /><span>{t('nav.settings')}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main HUD */}
          {started && (
            <div className="hud-layer">
              {/* Top Resource & Control Bar */}
              <div className="hud-top">
                <div className="interactive hud-cluster">
                  <div className="resource-pill">
                    <Icon name="star-full" />
                    <span>{t('hud.levelXp', { level: formatNumber(state.level, state.lang), xp: formatNumber(state.xp, state.lang) })}</span>
                  </div>
                  <div className="resource-pill">
                    <Icon name="trophy" />
                    <span>{formatNumber(state.trophies || 0, state.lang)}</span>
                  </div>
                  <div className="resource-pill blue" title={t('hud.buildersBusy', { free: freeBuilders, total: BUILDERS, busy: busyBuilders })}>
                    <Icon name="builder" />
                    <span>{busyBuilders > 0
                      ? t('hud.buildersBusy', { free: formatNumber(freeBuilders, state.lang), total: formatNumber(BUILDERS, state.lang), busy: formatNumber(busyBuilders, state.lang) })
                      : t('hud.builders', { free: formatNumber(freeBuilders, state.lang), total: formatNumber(BUILDERS, state.lang) })}</span>
                  </div>
                  <div className={'resource-pill gold' + (upgradeGoldShort ? ' shake-anim' : '')}>
                    <Icon name="gold" />
                    <span className={upgradeGoldShort ? 'res-deficit' : ''}>{formatNumber(state.resources.gold, state.lang)}</span>
                  </div>
                  <div className="resource-pill purple">
                    <Icon name="elixir" />
                    <span>{formatNumber(state.resources.elixir, state.lang)}</span>
                  </div>
                  <div className="resource-pill">
                    <Icon name="wood" />
                    <span>{formatNumber(state.resources.wood, state.lang)}</span>
                  </div>
                  <div className="resource-pill">
                    <Icon name="gems" />
                    <span>{formatNumber(state.resources.gems, state.lang)}</span>
                  </div>
                  <div className="resource-pill">
                    <Icon name={dayPhaseIcon} />
                    <span>{t(dayPhaseKey)}</span>
                  </div>
                  {renderSyncBadge(true)}
                </div>

                <div className="interactive hud-cluster">
                  <select
                    className="select-dark"
                    aria-label={t('settings.language')}
                    style={{ minHeight: '48px', width: 'auto', paddingInline: '8px', fontSize: '12px' }}
                    value={state.lang}
                    onChange={function(e) { setLanguage(e.target.value); }}
                  >
                    {Object.keys(LANG_META).map(function(code) {
                      return <option key={code} value={code}>{code.toUpperCase()}</option>;
                    })}
                  </select>
                  <button type="button" className="btn-base btn-secondary" aria-label={muted ? t('nav.unmute') : t('nav.mute')} onClick={toggleMute}>
                    <Icon name={muted ? 'sound-off' : 'sound-on'} />
                  </button>
                  <button type="button" className="btn-base btn-secondary" aria-label={isFullscreen ? t('nav.exitFullscreen') : t('nav.fullscreen')} onClick={toggleFullscreen}>
                    <Icon name={isFullscreen ? 'exit-fullscreen' : 'fullscreen'} />
                  </button>
                  <button
                    type="button"
                    className="btn-base btn-secondary"
                    aria-label={t('nav.settings')}
                    onClick={function() { SoundFX.click(); setResetStep(0); setModal('settings'); }}
                  >
                    <Icon name="settings" />
                  </button>
                  {mode === 'battle' && (
                    <button type="button" className="btn-base btn-danger" aria-label={t('nav.retreat')} onClick={function() { SoundFX.click(); setModal('retreat'); }}>
                      <Icon name="flag" /><span>{t('nav.retreat')}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Debug FPS / Grid Overlay (?debug=1) */}
              {IS_DEBUG_MODE && (
                <div className="interactive wood-panel" style={{ alignSelf: 'flex-start', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '11px' }}>
                  <span>{t('hud.fps', { fps: debugStats.fps, draws: debugStats.draws, units: debugStats.units })}</span>
                  <button
                    type="button"
                    className="btn-base btn-secondary"
                    style={{ minHeight: '30px', padding: '2px 8px', fontSize: '11px' }}
                    onClick={function() {
                      setDebugStats(function(prev) { return Object.assign({}, prev, { showGrid: !prev.showGrid }); });
                    }}
                  >
                    {t('hud.debugGrid')}: {debugStats.showGrid ? t('nav.on') : t('nav.off')}
                  </button>
                </div>
              )}

              {/* Toast Notification */}
              {toast && (
                <div className="wood-panel" style={{ marginInline: 'auto', padding: '10px 18px', fontSize: '13px', fontWeight: 800, color: '#fde047', textAlign: 'center', maxWidth: '460px' }}>
                  {toast}
                </div>
              )}

              {/* Battle Status Bar: Timer, Speed, Stars & Destruction % */}
              {mode === 'battle' && (
                <div className="battle-hud-mid">
                  <div className="interactive wood-panel" style={{ flex: '1 1 260px', padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        {[1, 2, 3].map(function(sNum) {
                          return <Icon key={sNum} name={battleStats.stars >= sNum ? 'star-full' : 'star-empty'} className="w-5 h-5" />;
                        })}
                        <span style={{ fontSize: '13px', fontWeight: 900, marginInlineStart: '4px' }}>
                          {t('battle.destruction', { pct: formatNumber(battleStats.pct, state.lang) })}
                        </span>
                      </div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '13px', fontWeight: 900, color: battleStats.secLeft <= 20 ? '#fca5a5' : '#fef08a', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Icon name="clock" className="w-4 h-4" />{formatMmSs(battleStats.secLeft)}
                        </span>
                        <button
                          type="button"
                          className={'btn-base ' + (battleSpeed === 2 ? 'btn-primary' : 'btn-secondary')}
                          style={{ minHeight: '34px', minWidth: '48px', padding: '4px 8px', fontSize: '12px' }}
                          onClick={function() {
                            SoundFX.click();
                            setBattleSpeed(battleSpeed === 1 ? 2 : 1);
                          }}
                        >
                          <Icon name="speed" className="w-3.5 h-3.5" /><span>{t('battle.speed', { speed: battleSpeed })}</span>
                        </button>
                      </div>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: battleStats.pct + '%' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Spell Preview Tip */}
              {mode === 'battle' && toolKind === 'spell' && (
                <div className="wood-panel" style={{ marginInline: 'auto', padding: '6px 14px', fontSize: '12px', fontWeight: 700, color: '#e9d5ff' }}>
                  {t('battle.tapSpellTip')}
                </div>
              )}

              {/* Battle Log & Hero Controls */}
              {mode === 'battle' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '10px', flexWrap: 'wrap', marginTop: 'auto' }}>
                  <div className="interactive wood-panel" style={{ width: '250px', maxWidth: '100%', padding: '8px 10px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 900, color: '#fbbf24', marginBottom: '4px' }}>{t('battle.logTitle')}</div>
                    <div className="battle-log">
                      {battleLog.map(function(line, idx) {
                        return <div key={idx} style={{ color: 'var(--text-sub)' }}>{line}</div>;
                      })}
                    </div>
                  </div>

                  <div className="interactive" style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    {heroDeployed && (
                      <button
                        type="button"
                        className={'btn-base ' + (heroCommandMode ? 'btn-primary' : 'btn-secondary')}
                        onClick={function() { SoundFX.click(); setHeroCommandMode(!heroCommandMode); }}
                      >
                        <Icon name="target" />
                        <span>{heroCommandMode ? t('btn.commandHeroOn') : t('btn.commandHeroOff')}</span>
                      </button>
                    )}
                    {(function() {
                      const heroBanned = Boolean(currentTargetBaseRef.current && currentTargetBaseRef.current.isRestrictedHeroes);
                      return (
                        <button
                          type="button"
                          className={'battle-card ' + (heroPowerCd === 0 && !heroBanned ? 'active' : 'empty')}
                          disabled={heroPowerCd > 0 || heroBanned}
                          title={heroBanned ? t('toast.heroRestricted') : t('btn.heroPower')}
                          aria-label={t('btn.heroPower')}
                          onClick={triggerHeroPower}
                        >
                      <svg className="ring-svg" viewBox="0 0 72 72" aria-hidden="true">
                        <circle cx="36" cy="36" r="31" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="4" />
                        <circle
                          cx="36" cy="36" r="31" fill="none"
                          stroke={heroBanned ? '#ef4444' : (heroPowerCd === 0 ? '#fbbf24' : '#38bdf8')}
                          strokeWidth="4"
                          strokeDasharray={heroPowerCircumference}
                          strokeDashoffset={heroPowerCircumference * heroCdProgress}
                          strokeLinecap="round"
                        />
                      </svg>
                      <Icon name={heroBanned ? 'lock' : 'zap'} className="w-5 h-5" />
                      <span style={{ fontSize: '9px', fontWeight: 900 }}>{heroBanned ? t('conquest.locked') : (heroPowerCd > 0 ? heroPowerCd + 's' : t('btn.heroPower'))}</span>
                        </button>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* Building Placement or Wall Paint Batch Control Bar */}
              {mode === 'village' && placementMode && (
                <div className="interactive wood-panel bottom-sheet">
                  {placementMode.kind === 'building' ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 900, color: '#fbbf24' }}>
                            {t('place.title', { name: t('building.' + placementMode.item.type) })}
                          </div>
                          <div style={{ fontSize: '12px', color: placementMode.valid ? '#86efac' : '#fca5a5' }}>
                            {placementMode.valid ? t('place.valid') : t('place.blocked')} - {t('place.tapToMove')}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); setPlacementMode(null); }}>
                            <Icon name="close" /><span>{t('nav.cancel')}</span>
                          </button>
                          <button type="button" className="btn-base btn-green" disabled={!placementMode.valid} onClick={confirmBuildingPlacement}>
                            <Icon name="check" /><span>{t('nav.confirm')}</span>
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <Icon name="wall" /><span>{t('place.wallTitle')}</span>
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>
                            {t('place.wallSummary', {
                              count: formatNumber(wallBatchCount, state.lang),
                              gold: formatNumber(placementMode.erase ? 0 : wallBatchGold, state.lang),
                            })}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className={'btn-base ' + (!placementMode.erase ? 'btn-primary' : 'btn-secondary')}
                            onClick={function() {
                              SoundFX.click();
                              setPlacementMode({ kind: 'wall', erase: false, cells: {}, goldTotal: 0 });
                            }}
                          >
                            <Icon name="plus" /><span>{t('place.paintAdd')}</span>
                          </button>
                          <button
                            type="button"
                            className={'btn-base ' + (placementMode.erase ? 'btn-danger' : 'btn-secondary')}
                            onClick={function() {
                              SoundFX.click();
                              setPlacementMode({ kind: 'wall', erase: true, cells: {}, goldTotal: 0 });
                            }}
                          >
                            <Icon name="trash" /><span>{t('place.paintErase')}</span>
                          </button>
                          <button
                            type="button"
                            className="btn-base btn-secondary"
                            onClick={function() {
                              SoundFX.click();
                              setPlacementMode(function(pm) { return pm ? Object.assign({}, pm, { cells: {}, goldTotal: 0 }) : null; });
                            }}
                          >
                            <span>{t('place.clearMarks')}</span>
                          </button>
                          <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); setPlacementMode(null); }}>
                            <Icon name="close" /><span>{t('nav.close')}</span>
                          </button>
                          <button type="button" className="btn-base btn-green" disabled={wallBatchCount === 0} onClick={applyWallBatch}>
                            <Icon name="check" /><span>{t('place.confirmBatch', { count: formatNumber(wallBatchCount, state.lang) })}</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Selected Building Bottom-Sheet Inspector (Expandable + Long-Press Compare) */}
              {mode === 'village' && !placementMode && selectedBuilding && (
                <div className="interactive wood-panel bottom-sheet">
                  <div
                    className="sheet-handle"
                    role="button"
                    tabIndex={0}
                    aria-label={t('inspect.holdHint')}
                    onClick={function() { SoundFX.click(); setSheetExpanded(!sheetExpanded); }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div className="wood-card" style={{ padding: '8px', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon name={buildingIconName(selectedBuilding.type)} className="w-6 h-6" />
                      </div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 900, color: '#fbbf24' }}>
                          {t('building.' + selectedBuilding.type)}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-sub)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Icon name="heart" className="w-3.5 h-3.5" />
                          <span>{t('inspect.levelHp', {
                            level: formatNumber(selectedBuilding.level, state.lang),
                            hp: formatNumber(selectedBuilding.hp, state.lang),
                          })}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
                      <div className="btn-stack">
                        <button
                          type="button"
                          className="btn-base btn-primary"
                          disabled={Boolean(upgradeReason)}
                          onPointerDown={function() { setCompareHold(true); }}
                          onPointerUp={function() { setCompareHold(false); }}
                          onPointerLeave={function() { setCompareHold(false); }}
                          onPointerCancel={function() { setCompareHold(false); }}
                          onClick={upgradeSelected}
                        >
                          <Icon name={selectedTask ? 'clock' : 'upgrade'} />
                          <span>{selectedTask
                            ? t('btn.upgrading', { time: formatDuration(Math.max(0, Math.ceil((selectedTask.endsAt - nowTick) / 1000)), state.lang) })
                            : t('btn.upgrade', { cost: formatNumber(upgradeCost, state.lang), duration: formatDuration(upgradeDurSec, state.lang) })}</span>
                        </button>
                        {upgradeReason && <div className="btn-reason">{upgradeReason}</div>}
                      </div>
                      <button
                        type="button"
                        className="btn-base btn-secondary"
                        aria-label={t('inspect.compareTitle')}
                        onClick={function() { SoundFX.click(); setSheetExpanded(!sheetExpanded); }}
                      >
                        <Icon name={sheetExpanded ? 'chevron-down' : 'chevron-up'} />
                      </button>
                      <button
                        type="button"
                        className="btn-base btn-secondary"
                        aria-label={t('nav.close')}
                        onClick={function() { SoundFX.click(); setCompareHold(false); setSheetExpanded(false); setSelectedBuildingId(null); }}
                      >
                        <Icon name="close" />
                      </button>
                    </div>
                  </div>

                  {(sheetExpanded || compareHold) && (
                    <div className="wood-card" style={{ gap: '4px' }}>
                      <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('buildingDesc.' + selectedBuilding.type)}</div>
                      <div style={{ fontSize: '12px', fontWeight: 900, color: '#fde047', marginTop: '4px' }}>{t('inspect.compareTitle')}</div>
                      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '12px' }}>
                        <span>{t('inspect.levelCompare', { cur: formatNumber(selectedBuilding.level, state.lang), next: formatNumber(nextUpgradeLevel, state.lang) })}</span>
                        <span style={{ color: '#86efac' }}>{t('inspect.hpCompare', { cur: formatNumber(selectedBuilding.maxHp || selectedBuilding.hp, state.lang), next: formatNumber(nextUpgradeHp, state.lang) })}</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Dock (Village vs Battle Circular Cards) */}
              {mode === 'village' ? (
                <div className="interactive wood-panel dock-bar">
                  <button type="button" className="dock-btn" aria-label={t('nav.build')} onClick={function() { SoundFX.click(); setModal('build'); }}>
                    <Icon name="hammer" className="w-5 h-5" /><span>{t('nav.build')}</span>
                  </button>
                  <button type="button" className="dock-btn" aria-label={t('nav.army')} onClick={function() { SoundFX.click(); setModal('army'); }}>
                    {state.trainQueue.length > 0 && <span className="dock-badge">{state.trainQueue.length}</span>}
                    <Icon name="warrior" className="w-5 h-5" /><span>{t('nav.army')}</span>
                  </button>
                  <button
                    type="button"
                    className="dock-btn btn-primary"
                    aria-label={t('nav.attack')}
                    onClick={function() {
                      SoundFX.click();
                      setScoutIdx(0);
                      setModal('scout');
                      fetchCloudPvpBases();
                    }}
                  >
                    <Icon name="map" className="w-5 h-5" /><span>{t('nav.conquest')}</span>
                  </button>
                  <button type="button" className="dock-btn" aria-label={t('nav.heroes')} onClick={function() { SoundFX.click(); setModal('heroes'); }}>
                    <Icon name="crown" className="w-5 h-5" /><span>{t('nav.heroes')}</span>
                  </button>
                  <button
                    type="button"
                    className="dock-btn"
                    aria-label={t('nav.nation')}
                    onClick={function() {
                      SoundFX.click();
                      emblemHistoryRef.current = [];
                      if (state.nation) {
                        setNationNameInput(state.nation.name || '');
                        setNationTagInput(state.nation.tag || '');
                        setNationDescInput(state.nation.desc || '');
                        setEmblemPrimary(state.nation.primaryColor || '#1e3a8a');
                        setEmblemAccent(state.nation.accentColor || '#f59e0b');
                        setDraftEmblemUrl(state.nation.emblemDataUrl || '');
                      }
                      setModal('nation');
                      fetchCloudNations();
                    }}
                  >
                    {state.nation && state.nation.emblemDataUrl
                      ? <img src={state.nation.emblemDataUrl} alt={state.nation.name} className="emblem-thumb" />
                      : <Icon name="nation" className="w-5 h-5" />}
                    <span>{state.nation && state.nation.tag ? '[' + state.nation.tag + ']' : t('nav.nation')}</span>
                  </button>
                  <button
                    type="button"
                    className="dock-btn"
                    disabled={Boolean(adDisabledReason)}
                    aria-label={t('ad.watchForGold', { gold: REWARDED_AD_GOLD })}
                    title={adDisabledReason || t('ad.remaining', { left: adRemaining, cap: DAILY_AD_CAP })}
                    onClick={handleWatchRewardedAd}
                  >
                    <span className="dock-badge">{adRemaining}/{DAILY_AD_CAP}</span>
                    <Icon name="ad" className="w-5 h-5" />
                    <span>{adDisabledReason || t('ad.watchForGold', { gold: formatNumber(REWARDED_AD_GOLD, state.lang) })}</span>
                  </button>
                </div>
              ) : (
                <div className="interactive wood-panel battle-cards-dock">
                  {TROOP_TYPES.map(function(tr) {
                    const qty = state.armyCamp[tr.id] || 0;
                    const isSel = toolKind === 'troop' && activeBattleTool === tr.id;
                    return (
                      <button
                        type="button"
                        key={tr.id}
                        className={'battle-card ' + (isSel ? 'active ' : '') + (qty <= 0 ? 'empty' : '')}
                        onClick={function() { SoundFX.click(); setHeroCommandMode(false); setToolKind('troop'); setActiveBattleTool(tr.id); }}
                      >
                        {isSel && (
                          <svg className="ring-svg" viewBox="0 0 72 72" aria-hidden="true">
                            <circle cx="36" cy="36" r="32" fill="none" stroke="#fde047" strokeWidth="3" />
                          </svg>
                        )}
                        <Icon name={tr.icon} className="w-5 h-5" />
                        <span style={{ fontSize: '9px', fontWeight: 800, maxWidth: '54px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t('troop.' + tr.id)}</span>
                        <span className="battle-card-count">{formatNumber(qty, state.lang)}</span>
                      </button>
                    );
                  })}
                  {SIEGE_TYPES.map(function(sg) {
                    const qty = state.siege[sg.id] || 0;
                    const isSel = toolKind === 'siege' && activeBattleTool === sg.id;
                    return (
                      <button
                        type="button"
                        key={sg.id}
                        className={'battle-card ' + (isSel ? 'active ' : '') + (qty <= 0 ? 'empty' : '')}
                        onClick={function() { SoundFX.click(); setHeroCommandMode(false); setToolKind('siege'); setActiveBattleTool(sg.id); }}
                      >
                        {isSel && (
                          <svg className="ring-svg" viewBox="0 0 72 72" aria-hidden="true">
                            <circle cx="36" cy="36" r="32" fill="none" stroke="#fde047" strokeWidth="3" />
                          </svg>
                        )}
                        <Icon name={sg.icon} className="w-5 h-5" />
                        <span style={{ fontSize: '9px', fontWeight: 800, maxWidth: '54px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t('siege.' + sg.id)}</span>
                        <span className="battle-card-count">{formatNumber(qty, state.lang)}</span>
                      </button>
                    );
                  })}
                  {(function() {
                    const heroBanned = Boolean(currentTargetBaseRef.current && currentTargetBaseRef.current.isRestrictedHeroes);
                    return (
                      <button
                        type="button"
                        className={'battle-card ' + (toolKind === 'hero' && !heroBanned ? 'active ' : '') + ((heroDeployed || heroBanned) ? 'empty' : '')}
                        style={heroBanned ? { opacity: 0.48 } : undefined}
                        title={heroBanned ? t('toast.heroRestricted') : t('hero.' + state.selectedHero + '.name')}
                        onClick={function() {
                          if (heroBanned) { SoundFX.click(); showToast(t('toast.heroRestricted')); return; }
                          SoundFX.click(); setHeroCommandMode(false); setToolKind('hero'); setActiveBattleTool(state.selectedHero);
                        }}
                      >
                        {toolKind === 'hero' && !heroBanned && (
                          <svg className="ring-svg" viewBox="0 0 72 72" aria-hidden="true">
                            <circle cx="36" cy="36" r="32" fill="none" stroke="#38bdf8" strokeWidth="3" />
                          </svg>
                        )}
                        <Icon name={heroBanned ? 'lock' : 'hero'} className="w-5 h-5" />
                        <span style={{ fontSize: '9px', fontWeight: 800, maxWidth: '54px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {t('hero.' + state.selectedHero + '.name')}
                        </span>
                        <span className="battle-card-count">{heroBanned ? t('conquest.locked') : (heroDeployed ? '0' : '1')}</span>
                      </button>
                    );
                  })()}
                  {SPELL_TYPES.map(function(sp) {
                    const qty = state.spells[sp.id] || 0;
                    const isSel = toolKind === 'spell' && activeBattleTool === sp.id;
                    return (
                      <button
                        type="button"
                        key={sp.id}
                        className={'battle-card ' + (isSel ? 'active ' : '') + (qty <= 0 ? 'empty' : '')}
                        onClick={function() { SoundFX.click(); setHeroCommandMode(false); setToolKind('spell'); setActiveBattleTool(sp.id); }}
                      >
                        {isSel && (
                          <svg className="ring-svg" viewBox="0 0 72 72" aria-hidden="true">
                            <circle cx="36" cy="36" r="32" fill="none" stroke={sp.hex} strokeWidth="3" />
                          </svg>
                        )}
                        <Icon name={sp.icon} className="w-5 h-5" />
                        <span style={{ fontSize: '9px', fontWeight: 800 }}>{t('spellShort.' + sp.id)}</span>
                        <span className="battle-card-count">{formatNumber(qty, state.lang)}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Unified Settings Modal */}
          {modal === 'settings' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('settings.title')} onClick={function() { setResetStep(0); setModal(null); }}>
              <div className="wood-panel modal-card" onClick={function(e) { e.stopPropagation(); }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="settings" className="w-5 h-5" /><span>{t('settings.title')}</span>
                  </h2>
                  <button type="button" className="btn-base btn-secondary" onClick={function() { setResetStep(0); setModal(null); }}>
                    <Icon name="close" /><span>{t('nav.close')}</span>
                  </button>
                </div>

                <div className="setting-row">
                  <span style={{ fontSize: '13px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="globe" /><span>{t('settings.language')}</span>
                  </span>
                  <select
                    className="select-dark"
                    aria-label={t('settings.language')}
                    style={{ width: 'auto', minWidth: '170px' }}
                    value={state.lang}
                    onChange={function(e) { setLanguage(e.target.value); }}
                  >
                    {Object.keys(LANG_META).map(function(code) {
                      return <option key={code} value={code}>{LANG_META[code].label}</option>;
                    })}
                  </select>
                </div>

                <div className="setting-row">
                  <span style={{ fontSize: '13px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name={muted ? 'sound-off' : 'sound-on'} /><span>{t('settings.sound')}</span>
                  </span>
                  <button type="button" className={'btn-base ' + (muted ? 'btn-secondary' : 'btn-primary')} onClick={toggleMute}>
                    <Icon name={muted ? 'sound-off' : 'sound-on'} /><span>{muted ? t('nav.unmute') : t('nav.mute')}</span>
                  </button>
                </div>

                <div className="setting-row">
                  <span style={{ fontSize: '13px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="eye" /><span>{t('settings.quality')}</span>
                  </span>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {['low', 'medium', 'high'].map(function(qId) {
                      return (
                        <button
                          type="button"
                          key={qId}
                          className={'btn-base ' + (state.quality === qId ? 'btn-primary' : 'btn-secondary')}
                          onClick={function() {
                            SoundFX.click();
                            setState(function(p) { return Object.assign({}, p, { quality: qId }); });
                          }}
                        >
                          {t('quality.' + qId)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Account & Optional Cloud Sync */}
                <div className="wood-card" style={{ marginTop: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Icon name="cloud" /><span>{t('settings.account')}</span>
                    </span>
                    {renderSyncBadge(true)}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>
                    {authUser ? t('auth.signedInAs', { name: authUser.name }) : t('auth.guestPlayer')}
                  </div>
                  {syncErrorMsg && (
                    <div style={{ fontSize: '12px', color: '#fca5a5' }}>{syncErrorMsg}</div>
                  )}

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                    {!authUser ? (
                      <button type="button" className="btn-base btn-primary" onClick={function() { handleGoogleSignIn(false); }}>
                        <Icon name="google" /><span>{t('auth.linkGoogle')}</span>
                      </button>
                    ) : (
                      <>
                        <button type="button" className="btn-base btn-primary" onClick={handleCloudSync}>
                          <Icon name="cloud" /><span>{t('sync.now')}</span>
                        </button>
                        <button type="button" className="btn-base btn-secondary" onClick={handleSignOut}>
                          <Icon name="signout" /><span>{t('auth.signOut')}</span>
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      className="btn-base btn-secondary"
                      onClick={function() { SoundFX.click(); setShowFbCfgInSettings(!showFbCfgInSettings); }}
                    >
                      <Icon name="lock" /><span>{t('settings.fbConfig')}</span>
                    </button>
                  </div>

                  {authUser && (
                    <div className="setting-row" style={{ marginTop: '6px' }}>
                      <span style={{ fontSize: '12px' }}>{t('sync.autoSync')}</span>
                      <button
                        type="button"
                        className={'btn-base ' + (state.autoSync ? 'btn-primary' : 'btn-secondary')}
                        onClick={function() {
                          SoundFX.click();
                          setState(function(p) { return Object.assign({}, p, { autoSync: !p.autoSync }); });
                        }}
                      >
                        {state.autoSync ? t('nav.on') : t('nav.off')}
                      </button>
                    </div>
                  )}

                  {showFbCfgInSettings && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                      <p style={{ fontSize: '11px', color: 'var(--text-sub)', lineHeight: 1.5 }}>{t('settings.fbDesc')}</p>
                      <textarea
                        className="input-dark input-mono"
                        rows={4}
                        placeholder='{"apiKey":"...","authDomain":"...","projectId":"..."}'
                        value={fbConfigText}
                        onChange={function(e) { setFbConfigText(e.target.value); }}
                      />
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <button type="button" className="btn-base btn-primary" onClick={saveFbConfigFromInput}>{t('settings.fbSave')}</button>
                        <button
                          type="button"
                          className="btn-base btn-secondary"
                          onClick={function() {
                            localStorage.removeItem(FB_CONFIG_KEY);
                            setFbConfigText('');
                            setFbConfigVersion(function(v) { return v + 1; });
                            setShowFbCfgInSettings(false);
                          }}
                        >
                          {t('settings.fbClear')}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Local JSON Backup & Guide */}
                <div className="wood-card">
                  <div style={{ fontSize: '13px', fontWeight: 900, color: '#93c5fd', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="book" /><span>{t('settings.backup')}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-base btn-secondary" onClick={handleExportJson}>
                      <Icon name="download" /><span>{t('settings.export')}</span>
                    </button>
                    <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); if (importInputRef.current) importInputRef.current.click(); }}>
                      <Icon name="upload" /><span>{t('settings.import')}</span>
                    </button>
                    <button
                      type="button"
                      className="btn-base btn-secondary"
                      onClick={function() {
                        SoundFX.click();
                        setModal(null);
                        setTutStep(0);
                        setShowTut(true);
                      }}
                    >
                      <Icon name="book" /><span>{t('settings.replayGuide')}</span>
                    </button>
                  </div>
                </div>

                {/* Danger Zone: Double-Confirmation Reset */}
                <div className="wood-card" style={{ borderColor: 'rgba(239,68,68,0.45)' }}>
                  <div style={{ fontSize: '13px', fontWeight: 900, color: '#fca5a5', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Icon name="warning" /><span>{t('settings.danger')}</span>
                  </div>
                  {resetStep === 1 && <div style={{ fontSize: '12px', color: '#fde047' }}>{t('settings.resetStep1')}</div>}
                  {resetStep === 2 && <div style={{ fontSize: '12px', color: '#fca5a5', fontWeight: 800 }}>{t('settings.resetStep2')}</div>}
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button type="button" className="btn-base btn-danger" onClick={handleConfirmResetAll}>
                      <Icon name="trash" />
                      <span>{resetStep === 0 ? t('settings.resetBtn') : (resetStep === 1 ? t('settings.resetStep1') : t('settings.resetStep2'))}</span>
                    </button>
                    {resetStep > 0 && (
                      <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); setResetStep(0); }}>
                        {t('nav.cancel')}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cloud vs Local Save Conflict Decision Modal */}
          {pendingConflict && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('conflict.title')} style={{ zIndex: 85 }}>
              <div className="wood-panel modal-card" style={{ maxWidth: '540px' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <Icon name="warning" className="w-5 h-5" /><span>{t('conflict.title')}</span>
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6 }}>{t('conflict.desc')}</p>
                <div className="grid-2">
                  <div className="wood-card">
                    <div style={{ fontWeight: 900, color: '#93c5fd' }}>{t('conflict.local')}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-main)' }}>
                      {t('conflict.meta', {
                        level: formatNumber(pendingConflict.local.level, state.lang),
                        gold: formatNumber(pendingConflict.local.resources.gold, state.lang),
                        count: formatNumber(pendingConflict.local.buildings.length, state.lang),
                        time: formatClockTime(pendingConflict.local.updatedAt, state.lang),
                      })}
                    </div>
                  </div>
                  <div className="wood-card" style={{ borderColor: 'rgba(251,191,36,0.55)' }}>
                    <div style={{ fontWeight: 900, color: '#fbbf24' }}>{t('conflict.cloud')}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-main)' }}>
                      {t('conflict.meta', {
                        level: formatNumber(pendingConflict.cloud.level, state.lang),
                        gold: formatNumber(pendingConflict.cloud.resources.gold, state.lang),
                        count: formatNumber(pendingConflict.cloud.buildings.length, state.lang),
                        time: formatClockTime(pendingConflict.cloud.updatedAt, state.lang),
                      })}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
                  <button type="button" className="btn-base btn-primary" onClick={resolveUseCloud}>{t('conflict.useCloud')}</button>
                  <button type="button" className="btn-base btn-secondary" onClick={resolveKeepDevice}>{t('conflict.keepDevice')}</button>
                  <button type="button" className="btn-base btn-secondary" onClick={resolveKeepBoth}>{t('conflict.keepBoth')}</button>
                </div>
              </div>
            </div>
          )}

          {/* Tabbed Build Shop Modal */}
          {modal === 'build' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('shop.title')} onClick={function() { setModal(null); }}>
              <div className="wood-panel modal-card" onClick={function(e) { e.stopPropagation(); }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="hammer" className="w-5 h-5" /><span>{t('shop.title')}</span>
                  </h2>
                  <button type="button" className="btn-base btn-secondary" onClick={function() { setModal(null); }}>
                    <Icon name="close" /><span>{t('nav.close')}</span>
                  </button>
                </div>

                <div className="tabs-row">
                  {[
                    { id: 'economy', label: t('shop.tabEconomy') },
                    { id: 'defense', label: t('shop.tabDefense') },
                    { id: 'walls', label: t('shop.tabWalls') },
                  ].map(function(tab) {
                    return (
                      <button
                        type="button"
                        key={tab.id}
                        className={'btn-base ' + (shopTab === tab.id ? 'btn-primary' : 'btn-secondary')}
                        onClick={function() { SoundFX.click(); setShopTab(tab.id); }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid-2">
                  {BUILD_CATALOG.filter(function(item) {
                    if (shopTab === 'economy') return item.type === 'gold_mine' || item.type === 'elixir_pump';
                    if (shopTab === 'defense') return item.type === 'archer_tower' || item.type === 'cannon';
                    return item.type === 'wall';
                  }).map(function(item) {
                    const isWall = item.type === 'wall';
                    const blockReason = isWall
                      ? (state.resources.gold < item.goldCost ? t('reason.needResource', { amount: formatNumber(item.goldCost - state.resources.gold, state.lang), resource: t('res.gold') }) : null)
                      : (freeBuilders <= 0
                        ? t('reason.noFreeBuilder', { total: BUILDERS })
                        : (state.resources.gold < item.goldCost
                          ? t('reason.needResource', { amount: formatNumber(item.goldCost - state.resources.gold, state.lang), resource: t('res.gold') })
                          : (state.resources.wood < item.woodCost
                            ? t('reason.needResource', { amount: formatNumber(item.woodCost - state.resources.wood, state.lang), resource: t('res.wood') })
                            : null)));
                    return (
                      <div key={item.type} className="wood-card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 900, fontSize: '14px' }}>
                          <Icon name={buildingIconName(item.type)} className="w-5 h-5" />
                          <span>{t('building.' + item.type)}</span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('buildingDesc.' + item.type)}</div>
                        <div style={{ fontSize: '12px', color: '#fde047', fontWeight: 700 }}>
                          {isWall
                            ? t('shop.wallCostLine', { gold: formatNumber(item.goldCost, state.lang) })
                            : t('shop.costLine', {
                              gold: formatNumber(item.goldCost, state.lang),
                              wood: formatNumber(item.woodCost, state.lang),
                              duration: formatDuration(Math.round(item.buildMs / 1000), state.lang),
                            })}
                        </div>
                        <div className="btn-stack">
                          <button type="button" className="btn-base btn-primary" disabled={Boolean(blockReason)} onClick={function() { startBuildingPlacement(item); }}>
                            <Icon name={isWall ? 'wall' : 'hammer'} />
                            <span>{isWall ? t('btn.paintWalls') : t('btn.construct')}</span>
                          </button>
                          {blockReason && <div className="btn-reason">{blockReason}</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Tabbed Army Camp, Spells, Siege & Compare Modal */}
          {modal === 'army' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('camp.title')} onClick={function() { setModal(null); }}>
              <div className="wood-panel modal-card" onClick={function(e) { e.stopPropagation(); }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="warrior" className="w-5 h-5" /><span>{t('camp.title')}</span>
                  </h2>
                  <button type="button" className="btn-base btn-secondary" onClick={function() { setModal(null); }}>
                    <Icon name="close" /><span>{t('nav.close')}</span>
                  </button>
                </div>

                {/* Capacity Bar */}
                <div className="wood-card" style={{ gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 800 }}>
                    <span>{t('camp.capacity', { used: formatNumber(campInfo.used, state.lang), max: formatNumber(campInfo.max, state.lang) })}</span>
                    <span>{translatePlural('unit.troops', campInfo.used, {}, state.lang)}</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: Math.min(100, Math.round((campInfo.used / Math.max(1, campInfo.max)) * 100)) + '%' }} />
                  </div>
                </div>

                {/* Live Training Queue */}
                {state.trainQueue.length > 0 && (
                  <div className="wood-card" style={{ gap: '6px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 900, color: '#7dd3fc' }}>
                      {t('camp.queueTitle', { count: formatNumber(state.trainQueue.length, state.lang) })}
                    </div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {state.trainQueue.map(function(q, qIdx) {
                        const qName = q.category === 'troop'
                          ? t('troop.' + q.id)
                          : (q.category === 'spell' ? t('spellShort.' + q.id) : t('siege.' + q.id));
                        const qRem = qIdx === 0 && q.endsAt > 0
                          ? ' (' + formatDuration(Math.max(0, Math.ceil((q.endsAt - nowTick) / 1000)), state.lang) + ')'
                          : '';
                        return (
                          <button
                            type="button"
                            key={q.uid}
                            className="btn-base btn-secondary"
                            style={{ minHeight: '38px', padding: '4px 10px', fontSize: '11px' }}
                            title={t('nav.cancel')}
                            onClick={function() { cancelTrainItem(q.uid); }}
                          >
                            <span>{qName}{qRem}</span>
                            <Icon name="close" className="w-3.5 h-3.5" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="tabs-row">
                  {[
                    { id: 'troops', label: t('camp.tabTroops') },
                    { id: 'spells', label: t('camp.tabSpells') },
                    { id: 'siege', label: t('camp.tabSiege') },
                    { id: 'compare', label: t('camp.tabCompare') },
                  ].map(function(tab) {
                    return (
                      <button
                        type="button"
                        key={tab.id}
                        className={'btn-base ' + (armyTab === tab.id ? 'btn-primary' : 'btn-secondary')}
                        onClick={function() { SoundFX.click(); setArmyTab(tab.id); }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {armyTab === 'troops' && (
                  <div className="grid-2">
                    {TROOP_TYPES.map(function(tr) {
                      const full = campInfo.used + tr.space > campInfo.max;
                      const noElixir = state.resources.elixir < tr.cost;
                      const reason = full
                        ? t('reason.campFull')
                        : (noElixir ? t('reason.needResource', { amount: formatNumber(tr.cost - state.resources.elixir, state.lang), resource: t('res.elixir') }) : null);
                      return (
                        <div key={tr.id} className="wood-card">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 900, fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                              <Icon name={tr.icon} className="w-5 h-5" /><span>{t('troop.' + tr.id)}</span>
                            </span>
                            <span style={{ fontSize: '12px', color: '#fde047', fontWeight: 800 }}>{t('camp.ready', { count: formatNumber(state.armyCamp[tr.id] || 0, state.lang) })}</span>
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('troopDesc.' + tr.id)}</div>
                          <div style={{ fontSize: '11px', color: '#cbd5e1' }}>
                            {t('camp.statHp')}: {tr.hp} | {t('camp.statDps')}: {tr.dmg} | {t('camp.statSpace')}: {tr.space}
                          </div>
                          <div className="btn-stack">
                            <button type="button" className="btn-base btn-primary" disabled={Boolean(reason)} onClick={function() { enqueueTrain('troop', tr); }}>
                              {t('camp.trainCost', { cost: formatNumber(tr.cost, state.lang), res: t('res.elixir') })}
                            </button>
                            {reason && <div className="btn-reason">{reason}</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {armyTab === 'spells' && (
                  <div className="grid-2">
                    {SPELL_TYPES.map(function(sp) {
                      const noElixir = state.resources.elixir < sp.cost;
                      const reason = noElixir ? t('reason.needResource', { amount: formatNumber(sp.cost - state.resources.elixir, state.lang), resource: t('res.elixir') }) : null;
                      return (
                        <div key={sp.id} className="wood-card">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 900, fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                              <Icon name={sp.icon} className="w-5 h-5" /><span>{t('spell.' + sp.id)}</span>
                            </span>
                          </div>
                          <div style={{ fontSize: '12px', color: '#fde047', fontWeight: 800 }}>
                            {t('camp.ready', { count: formatNumber(state.spells[sp.id] || 0, state.lang) })}
                          </div>
                          <div className="btn-stack">
                            <button type="button" className="btn-base btn-purple" disabled={Boolean(reason)} onClick={function() { enqueueTrain('spell', sp); }}>
                              {t('camp.trainCost', { cost: formatNumber(sp.cost, state.lang), res: t('res.elixir') })}
                            </button>
                            {reason && <div className="btn-reason">{reason}</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {armyTab === 'siege' && (
                  <div className="grid-2">
                    {SIEGE_TYPES.map(function(sg) {
                      const reason = state.resources.gold < sg.costGold
                        ? t('reason.needResource', { amount: formatNumber(sg.costGold - state.resources.gold, state.lang), resource: t('res.gold') })
                        : (state.resources.wood < sg.costWood
                          ? t('reason.needResource', { amount: formatNumber(sg.costWood - state.resources.wood, state.lang), resource: t('res.wood') })
                          : null);
                      return (
                        <div key={sg.id} className="wood-card">
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: 900, fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                              <Icon name={sg.icon} className="w-5 h-5" /><span>{t('siege.' + sg.id)}</span>
                            </span>
                            <span style={{ fontSize: '12px', color: '#fde047', fontWeight: 800 }}>{t('camp.ready', { count: formatNumber(state.siege[sg.id] || 0, state.lang) })}</span>
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('siegeDesc.' + sg.id)}</div>
                          <div className="btn-stack">
                            <button type="button" className="btn-base btn-primary" disabled={Boolean(reason)} onClick={function() { enqueueTrain('siege', sg); }}>
                              {t('camp.trainSiegeCost', { gold: formatNumber(sg.costGold, state.lang), wood: formatNumber(sg.costWood, state.lang) })}
                            </button>
                            {reason && <div className="btn-reason">{reason}</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {armyTab === 'compare' && (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'start' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid var(--metal-border)', color: '#fbbf24' }}>
                          <th style={{ padding: '8px 6px' }}>{t('camp.tabTroops')}</th>
                          <th style={{ padding: '8px 6px' }}>{t('camp.statHp')}</th>
                          <th style={{ padding: '8px 6px' }}>{t('camp.statDps')}</th>
                          <th style={{ padding: '8px 6px' }}>{t('camp.statRange')}</th>
                          <th style={{ padding: '8px 6px' }}>{t('camp.statSpeed')}</th>
                          <th style={{ padding: '8px 6px' }}>{t('camp.statSpace')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {TROOP_TYPES.concat(SIEGE_TYPES.map(function(s) {
                          return Object.assign({}, s, { space: 0, role: 'breacher', isSiege: true });
                        })).map(function(unit) {
                          const roleText = unit.role === 'flying'
                            ? t('camp.roleFlying')
                            : (unit.role === 'breacher' ? t('camp.roleBreacher') : t('camp.roleNormal'));
                          return (
                            <tr key={unit.id} style={{ borderBottom: '1px solid rgba(154,116,66,0.28)' }}>
                              <td style={{ padding: '8px 6px', fontWeight: 800 }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                  <Icon name={unit.icon} /><span>{unit.isSiege ? t('siege.' + unit.id) : t('troop.' + unit.id)}</span>
                                </div>
                                <div style={{ fontSize: '10px', color: 'var(--text-sub)', fontWeight: 600 }}>{roleText}</div>
                              </td>
                              <td style={{ padding: '8px 6px' }}>{formatNumber(unit.hp, state.lang)}</td>
                              <td style={{ padding: '8px 6px' }}>{formatNumber(unit.dmg, state.lang)}</td>
                              <td style={{ padding: '8px 6px' }}>{unit.range}</td>
                              <td style={{ padding: '8px 6px' }}>{unit.speed}</td>
                              <td style={{ padding: '8px 6px' }}>{unit.space || '-'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Conquest & Battle Command Modal: World Map (25), Campaign (10), Async PvP */}
          {modal === 'scout' && (function() {
            const playerTh = state.buildings.find(function(b) { return b.type === 'townhall'; });
            const playerThLevel = playerTh ? (playerTh.level || 1) : 1;
            const totalCampStars = CAMPAIGN_DATA.reduce(function(acc, c) {
              const p = state.campaignProgress && state.campaignProgress[String(c.id)];
              return acc + (p ? (p.stars || 0) : 0);
            }, 0);
            const filteredPlaces = worldFilter === 'all'
              ? WORLD_PLACES
              : WORLD_PLACES.filter(function(pl) { return pl.category === worldFilter; });
            const pvpPool = cloudPvpBases.concat(GHOST_BASES.map(function(g, idx) {
              return Object.assign({ modeKind: 'pvp', isCloudPvp: false }, loadOpponentBase(idx));
            }));
            const safePvpIdx = ((scoutIdx % pvpPool.length) + pvpPool.length) % pvpPool.length;
            const scoutBase = pvpPool[safePvpIdx] || loadOpponentBase(0);
            const scoutTh = scoutBase.buildings.find(function(b) { return b.type === 'townhall'; });
            const scoutThLevel = scoutTh ? scoutTh.level : 1;

            return (
              <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('conquest.title')} onClick={function() { setModal(null); }}>
                <div className="wood-panel modal-card" style={{ maxWidth: '680px' }} onClick={function(e) { e.stopPropagation(); }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Icon name="map" className="w-5 h-5" /><span>{t('conquest.title')}</span>
                    </h2>
                    <button type="button" className="btn-base btn-secondary" onClick={function() { setModal(null); }}>
                      <Icon name="close" /><span>{t('nav.close')}</span>
                    </button>
                  </div>

                  <div className="tab-row">
                    <button type="button" className={'btn-base ' + (scoutTab === 'world' ? 'btn-primary' : 'btn-secondary')} onClick={function() { SoundFX.click(); setScoutTab('world'); }}>
                      <Icon name="map" /><span>{t('conquest.tabWorld')}</span>
                    </button>
                    <button type="button" className={'btn-base ' + (scoutTab === 'campaign' ? 'btn-primary' : 'btn-secondary')} onClick={function() { SoundFX.click(); setScoutTab('campaign'); }}>
                      <Icon name="camp" /><span>{t('conquest.tabCampaign')}</span>
                    </button>
                    <button type="button" className={'btn-base ' + (scoutTab === 'pvp' ? 'btn-primary' : 'btn-secondary')} onClick={function() { SoundFX.click(); setScoutTab('pvp'); fetchCloudPvpBases(); }}>
                      <Icon name="target" /><span>{t('conquest.tabPvp')}</span>
                    </button>
                  </div>

                  {scoutTab === 'world' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div className="tab-row">
                        {[
                          { id: 'all', label: t('conquest.filterAll') },
                          { id: 'village', label: t('conquest.filterVillage') },
                          { id: 'battlefield', label: t('conquest.filterBattlefield') },
                          { id: 'special', label: t('conquest.filterSpecial') },
                        ].map(function(flt) {
                          return (
                            <button
                              key={flt.id}
                              type="button"
                              className={'btn-base ' + (worldFilter === flt.id ? 'btn-primary' : 'btn-secondary')}
                              style={{ minHeight: '34px', padding: '4px 10px', fontSize: '11px' }}
                              onClick={function() { SoundFX.click(); setWorldFilter(flt.id); }}
                            >
                              {flt.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="conquest-list">
                        {filteredPlaces.map(function(place) {
                          const unlocked = playerThLevel >= place.unlockedAtTh;
                          const conqInfo = state.conqueredPlaces && state.conqueredPlaces[place.id];
                          const earnedStars = conqInfo ? (conqInfo.stars || 0) : 0;
                          const rewardParts = [];
                          if (place.lootReward.gold) rewardParts.push(t('res.gold') + ' ' + formatNumber(place.lootReward.gold, state.lang));
                          if (place.lootReward.elixir) rewardParts.push(t('res.elixir') + ' ' + formatNumber(place.lootReward.elixir, state.lang));
                          if (place.lootReward.wood) rewardParts.push(t('res.wood') + ' ' + formatNumber(place.lootReward.wood, state.lang));
                          if (place.lootReward.gems) rewardParts.push(t('res.gems') + ' ' + formatNumber(place.lootReward.gems, state.lang));
                          return (
                            <div key={place.id} className="wood-card" style={{ opacity: unlocked ? 1 : 0.72, gap: '6px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                                  <Icon name={missionIconName(place.icon)} className="w-4 h-4" />
                                  <span style={{ fontSize: '14px', fontWeight: 900, color: '#fde047' }}>{pickLocalized(place.name, state.lang)}</span>
                                </div>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                  <span className="biome-pill">
                                    <Icon name={place.biome} className="w-3.5 h-3.5" />
                                    <span>{t('biome.' + place.biome)}</span>
                                  </span>
                                  <span className="biome-pill" style={{ color: unlocked ? '#86efac' : '#fca5a5' }}>
                                    {t('conquest.thReq', { lv: formatNumber(place.unlockedAtTh, state.lang) })}
                                  </span>
                                  <span className="biome-pill" style={{ color: '#93c5fd' }}>
                                    {t('conquest.recPower', { p: formatNumber(place.recommendedPower, state.lang) })}
                                  </span>
                                </div>
                              </div>

                              <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{pickLocalized(place.desc, state.lang)}</div>
                              <div style={{ fontSize: '11px', color: '#7dd3fc', fontWeight: 700 }}>{pickLocalized(place.perk, state.lang)}</div>

                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '2px' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                  <span style={{ fontSize: '11px', color: '#86efac', fontWeight: 800 }}>{rewardParts.join(' | ')}</span>
                                  {conqInfo && conqInfo.conquered && (
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', color: '#fbbf24', fontSize: '11px', fontWeight: 900 }}>
                                      {[1, 2, 3].map(function(sn) {
                                        return <Icon key={sn} name={earnedStars >= sn ? 'star-full' : 'star-empty'} className="w-3.5 h-3.5" />;
                                      })}
                                      <span style={{ marginInlineStart: '3px' }}>{t('conquest.conquered')}</span>
                                    </span>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  className={'btn-base ' + (unlocked ? 'btn-primary' : 'btn-secondary')}
                                  style={{ minHeight: '38px', padding: '6px 12px', fontSize: '12px' }}
                                  onClick={function() {
                                    if (!unlocked) {
                                      SoundFX.click();
                                      showToast(t('toast.thTooLow', { lv: formatNumber(place.unlockedAtTh, state.lang) }));
                                      return;
                                    }
                                    const mission = generateMissionBase({
                                      id: place.id,
                                      modeKind: 'world',
                                      thLevel: clampNum(place.unlockedAtTh + 1, 1, 14),
                                      biome: place.biome,
                                      loot: place.lootReward,
                                      titleMap: place.name,
                                    });
                                    launchMissionBattle(mission);
                                  }}
                                >
                                  <Icon name={unlocked ? 'sword' : 'lock'} className="w-4 h-4" />
                                  <span>{unlocked ? t('conquest.launchAttack') : t('conquest.locked')}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {scoutTab === 'campaign' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('conquest.campaignIntro')}</span>
                        <span className="biome-pill" style={{ color: '#fde047' }}>
                          <Icon name="star-full" className="w-3.5 h-3.5" />
                          <span>{t('conquest.starsEarned', { earned: formatNumber(totalCampStars, state.lang), total: formatNumber(30, state.lang) })}</span>
                        </span>
                      </div>

                      <div className="conquest-list">
                        {CAMPAIGN_DATA.map(function(st) {
                          const prevDone = st.id === 1 || Boolean(state.campaignProgress && state.campaignProgress[String(st.id - 1)] && state.campaignProgress[String(st.id - 1)].completed);
                          const stProg = state.campaignProgress && state.campaignProgress[String(st.id)];
                          const stStars = stProg ? (stProg.stars || 0) : 0;
                          const rw = st.rewards || {};
                          return (
                            <div key={st.id} className="wood-card" style={{ opacity: prevDone ? 1 : 0.68, gap: '6px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                                  <Icon name={missionIconName(st.icon)} className="w-4 h-4" />
                                  <span style={{ fontSize: '14px', fontWeight: 900, color: '#fde047' }}>{pickLocalized(st.title, state.lang)}</span>
                                </div>
                                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                  <span className="biome-pill">
                                    <Icon name={st.biome} className="w-3.5 h-3.5" />
                                    <span>{t('biome.' + st.biome)}</span>
                                  </span>
                                  <span className="biome-pill">{t('conquest.thReq', { lv: formatNumber(st.enemyThLevel, state.lang) })}</span>
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                                    {[1, 2, 3].map(function(sn) {
                                      return <Icon key={sn} name={stStars >= sn ? 'star-full' : 'star-empty'} className="w-3.5 h-3.5" />;
                                    })}
                                  </span>
                                </div>
                              </div>

                              <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{pickLocalized(st.story, state.lang)}</div>
                              {st.earlyBalance && (
                                <div style={{ fontSize: '11px', color: '#86efac', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                  <Icon name="shield" className="w-3.5 h-3.5" /><span>{t('conquest.earlyBalance')}</span>
                                </div>
                              )}
                              {st.isRestrictedHeroes && (
                                <div style={{ fontSize: '11px', color: '#fca5a5', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                                  <Icon name="warning" className="w-3.5 h-3.5" /><span>{t('conquest.heroRestrictedAlert')}</span>
                                </div>
                              )}

                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '11px', color: '#fde047', fontWeight: 800 }}>
                                  {t('res.gold')} {formatNumber(rw.gold || 0, state.lang)} | {t('res.elixir')} {formatNumber(rw.elixir || 0, state.lang)} | {t('res.gems')} {formatNumber(rw.gems || 0, state.lang)}
                                </span>
                                <button
                                  type="button"
                                  className={'btn-base ' + (prevDone ? 'btn-primary' : 'btn-secondary')}
                                  style={{ minHeight: '38px', padding: '6px 12px', fontSize: '12px' }}
                                  onClick={function() {
                                    if (!prevDone) {
                                      SoundFX.click();
                                      showToast(t('toast.stageLocked'));
                                      return;
                                    }
                                    const mission = generateMissionBase({
                                      id: st.id,
                                      modeKind: 'campaign',
                                      thLevel: st.enemyThLevel,
                                      biome: st.biome,
                                      earlyBalance: st.earlyBalance,
                                      isRestrictedHeroes: st.isRestrictedHeroes,
                                      loot: st.rewards,
                                      titleMap: st.title,
                                    });
                                    launchMissionBattle(mission);
                                  }}
                                >
                                  <Icon name={prevDone ? 'sword' : 'lock'} className="w-4 h-4" />
                                  <span>{prevDone ? t('conquest.launchAttack') : t('conquest.locked')}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {scoutTab === 'pvp' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {cloudPvpBases.length === 0 && !pvpLoading && (
                        <div style={{ fontSize: '11px', color: 'var(--text-sub)' }}>{t('conquest.noPvpFound')}</div>
                      )}
                      <div className="wood-card" style={{ gap: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '16px', fontWeight: 900, color: '#fde047' }}>
                              {scoutBase.isCloudPvp
                                ? ((scoutBase.nationTag ? '[' + scoutBase.nationTag + '] ' : '') + scoutBase.ownerName)
                                : t(scoutBase.nameKey)}
                            </span>
                            <span className="biome-pill" style={{ color: scoutBase.isCloudPvp ? '#86efac' : '#cbd5e1' }}>
                              {scoutBase.isCloudPvp ? t('conquest.pvpRealBadge') : t('conquest.pvpGhostBadge')}
                            </span>
                          </div>
                          <span style={{ fontSize: '12px', color: '#7dd3fc', fontWeight: 800 }}>
                            {t('scout.townHall', { level: formatNumber(scoutThLevel, state.lang) })} | {t('scout.trophies', { count: formatNumber(scoutBase.trophies, state.lang) })}
                          </span>
                        </div>

                        <svg className="scout-map" viewBox="-22 -22 44 44" aria-hidden="true">
                          <rect x="-22" y="-22" width="44" height="44" fill="none" stroke="#8a6a3f" strokeWidth="0.4" />
                          {scoutBase.buildings.map(function(b) {
                            const sz = BUILDING_SIZES[b.type] || 2;
                            let fillCol = '#94a3b8';
                            if (b.type === 'townhall') fillCol = '#ef4444';
                            else if (b.type === 'cannon') fillCol = '#f97316';
                            else if (b.type === 'archer_tower') fillCol = '#38bdf8';
                            else if (b.type === 'gold_mine') fillCol = '#fbbf24';
                            else if (b.type === 'elixir_pump') fillCol = '#a855f7';
                            else if (b.type === 'wall') fillCol = '#64748b';
                            return (
                              <rect
                                key={b.id}
                                x={b.x - sz / 2 + 0.08}
                                y={b.z - sz / 2 + 0.08}
                                width={sz - 0.16}
                                height={sz - 0.16}
                                rx={b.type === 'wall' ? 0.1 : 0.35}
                                fill={fillCol}
                                stroke="#0f172a"
                                strokeWidth="0.14"
                              />
                            );
                          })}
                        </svg>

                        <div style={{ fontSize: '12px', color: '#86efac', fontWeight: 800 }}>
                          {t('scout.loot', {
                            gold: formatNumber(scoutBase.loot.gold || 0, state.lang),
                            elixir: formatNumber(scoutBase.loot.elixir || 0, state.lang),
                            wood: formatNumber(scoutBase.loot.wood || 0, state.lang),
                          })}
                        </div>
                        {!scoutBase.isCloudPvp && scoutBase.noteKey && (
                          <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>
                            {t('scout.designNote', { note: t(scoutBase.noteKey) })}
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className="btn-base btn-secondary"
                            onClick={function() { SoundFX.click(); setScoutIdx(function(v) { return (v + 1) % pvpPool.length; }); }}
                          >
                            <Icon name="refresh" /><span>{t('scout.next')}</span>
                          </button>
                          <button
                            type="button"
                            className="btn-base btn-secondary"
                            disabled={pvpLoading}
                            onClick={function() { SoundFX.click(); fetchCloudPvpBases(); }}
                          >
                            <Icon name="cloud" /><span>{t('conquest.refreshPvp')}</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          className="btn-base btn-primary"
                          onClick={function() { launchPvpBattle(safePvpIdx, scoutBase); }}
                        >
                          <Icon name="sword" /><span>{t('scout.attack')}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* 10 Male Heroes Modal */}
          {modal === 'heroes' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('nav.heroes')} onClick={function() { setModal(null); }}>
              <div className="wood-panel modal-card" onClick={function(e) { e.stopPropagation(); }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="crown" className="w-5 h-5" /><span>{t('nav.heroes')}</span>
                  </h2>
                  <button type="button" className="btn-base btn-secondary" onClick={function() { setModal(null); }}>
                    <Icon name="close" /><span>{t('nav.close')}</span>
                  </button>
                </div>
                <div className="grid-2">
                  {HEROES_DATA.map(function(hero) {
                    const active = state.selectedHero === hero.id;
                    const hName = t('hero.' + hero.id + '.name');
                    const hTitle = t('hero.' + hero.id + '.title');
                    const hAbility = t('hero.' + hero.id + '.ability');
                    return (
                      <div key={hero.id} className={'wood-card ' + (active ? 'active' : '')} style={{ borderColor: active ? hero.effectColor : undefined }}>
                        <div style={{ fontWeight: 900, fontSize: '14px', color: hero.effectColor }}>{hName}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-sub)' }}>{hTitle} | {hAbility}</div>
                        <div style={{ fontSize: '11px', color: '#cbd5e1' }}>
                          {t('camp.statDps')}: {formatNumber(hero.power, state.lang)} | {t('camp.statHp')}: {formatNumber(hero.hp, state.lang)}
                        </div>
                        <button
                          type="button"
                          className={'btn-base ' + (active ? 'btn-secondary' : 'btn-primary')}
                          onClick={function() {
                            SoundFX.click();
                            setState(function(p) { return Object.assign({}, p, { selectedHero: hero.id }); });
                            showToast(t('toast.assignedHero', { name: hName }));
                          }}
                        >
                          {active && <Icon name="check" />}
                          <span>{active ? t('btn.currentHero') : t('btn.selectHero')}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Nation & Interactive Canvas Emblem Studio Modal */}
          {modal === 'nation' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('nation.title')} onClick={function() { setModal(null); }}>
              <div className="wood-panel modal-card" style={{ maxWidth: '640px' }} onClick={function(e) { e.stopPropagation(); }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Icon name="nation" className="w-5 h-5" /><span>{t('nation.title')}</span>
                  </h2>
                  <button type="button" className="btn-base btn-secondary" onClick={function() { setModal(null); }}>
                    <Icon name="close" /><span>{t('nav.close')}</span>
                  </button>
                </div>

                <div className="tab-row">
                  <button type="button" className={'btn-base ' + (nationTab === 'my' ? 'btn-primary' : 'btn-secondary')} onClick={function() { SoundFX.click(); setNationTab('my'); }}>
                    <Icon name="nation" /><span>{t('nation.tabMy')}</span>
                  </button>
                  <button type="button" className={'btn-base ' + (nationTab === 'emblem' ? 'btn-primary' : 'btn-secondary')} onClick={function() { SoundFX.click(); emblemHistoryRef.current = []; setNationTab('emblem'); }}>
                    <Icon name="brush" /><span>{t('nation.tabEmblem')}</span>
                  </button>
                  <button type="button" className={'btn-base ' + (nationTab === 'browse' ? 'btn-primary' : 'btn-secondary')} onClick={function() { SoundFX.click(); setNationTab('browse'); fetchCloudNations(); }}>
                    <Icon name="globe" /><span>{t('nation.tabBrowse')}</span>
                  </button>
                </div>

                {nationTab === 'my' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {state.nation ? (
                      <div className="wood-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                          {state.nation.emblemDataUrl ? (
                            <img src={state.nation.emblemDataUrl} alt={state.nation.name} style={{ width: '56px', height: '56px', borderRadius: '10px', border: '2px solid #f59e0b', objectFit: 'contain', background: '#0b1020' }} />
                          ) : (
                            <Icon name="nation" className="w-10 h-10" />
                          )}
                          <div>
                            <div style={{ fontSize: '16px', fontWeight: 900, color: '#fde047' }}>[{state.nation.tag}] {state.nation.name}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{state.nation.desc || t('nation.noneDesc')}</div>
                            <div style={{ fontSize: '11px', color: '#7dd3fc', fontWeight: 800, marginTop: '2px' }}>
                              {t('nation.membersCount', { n: formatNumber(state.nation.membersCount || 1, state.lang) })}
                            </div>
                          </div>
                        </div>
                        <button type="button" className="btn-base btn-danger" style={{ minHeight: '38px', padding: '6px 12px', fontSize: '12px' }} onClick={handleLeaveNation}>
                          <span>{t('nation.leaveBtn')}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="wood-card" style={{ gap: '4px' }}>
                        <div style={{ fontSize: '15px', fontWeight: 900, color: '#fde047' }}>{t('nation.noneTitle')}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('nation.noneDesc')}</div>
                      </div>
                    )}

                    <div className="wood-card" style={{ gap: '8px' }}>
                      <label style={{ fontSize: '12px', fontWeight: 800, color: '#fde047' }}>{t('nation.nameLabel')}</label>
                      <input
                        type="text"
                        className="input-dark"
                        maxLength={32}
                        value={nationNameInput}
                        onChange={function(e) { setNationNameInput(e.target.value); }}
                      />
                      <label style={{ fontSize: '12px', fontWeight: 800, color: '#fde047' }}>{t('nation.tagLabel')}</label>
                      <input
                        type="text"
                        className="input-dark"
                        maxLength={5}
                        value={nationTagInput}
                        onChange={function(e) { setNationTagInput(e.target.value.toUpperCase()); }}
                      />
                      <label style={{ fontSize: '12px', fontWeight: 800, color: '#fde047' }}>{t('nation.descLabel')}</label>
                      <input
                        type="text"
                        className="input-dark"
                        maxLength={120}
                        value={nationDescInput}
                        onChange={function(e) { setNationDescInput(e.target.value); }}
                      />
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                        <button type="button" className="btn-base btn-primary" onClick={handleCreateOrSaveNation}>
                          <Icon name="check" /><span>{state.nation ? t('nation.saveBtn') : t('nation.createBtn')}</span>
                        </button>
                        <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); emblemHistoryRef.current = []; setNationTab('emblem'); }}>
                          <Icon name="brush" /><span>{t('nation.tabEmblem')}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {nationTab === 'emblem' && (
                  <div className="wood-card" style={{ gap: '10px' }}>
                    <div style={{ fontSize: '14px', fontWeight: 900, color: '#fde047', textAlign: 'center' }}>{t('nation.emblemTitle')}</div>

                    <div className="emblem-canvas-wrap">
                      <canvas
                        ref={nationCanvasRef}
                        width={160}
                        height={160}
                        className="emblem-canvas"
                        onPointerDown={onEmblemPointerDown}
                        onPointerMove={onEmblemPointerMove}
                        onPointerUp={onEmblemPointerUp}
                        onPointerCancel={onEmblemPointerUp}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-sub)' }}>{t('nation.shieldShape')}</div>
                      <div className="tab-row">
                        {['heater', 'kite', 'round', 'banner'].map(function(sh) {
                          return (
                            <button
                              key={sh}
                              type="button"
                              className={'btn-base ' + (emblemShape === sh ? 'btn-primary' : 'btn-secondary')}
                              style={{ minHeight: '34px', padding: '4px 10px', fontSize: '11px', textTransform: 'uppercase' }}
                              onClick={function() {
                                SoundFX.click();
                                setEmblemShape(sh);
                                renderEmblemBase(nationCanvasRef.current, sh, emblemPrimary, emblemAccent, false);
                              }}
                            >
                              {sh}
                            </button>
                          );
                        })}
                      </div>

                      <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-sub)' }}>{t('nation.primaryColor')}</div>
                      <div className="swatch-row">
                        {EMBLEM_SWATCHES.slice(0, 7).map(function(hex) {
                          return (
                            <button
                              key={'p-' + hex}
                              type="button"
                              aria-label={hex}
                              className={'swatch-btn ' + (emblemPrimary === hex ? 'active' : '')}
                              style={{ background: hex }}
                              onClick={function() {
                                SoundFX.click();
                                setEmblemPrimary(hex);
                                renderEmblemBase(nationCanvasRef.current, emblemShape, hex, emblemAccent, false);
                              }}
                            />
                          );
                        })}
                      </div>

                      <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-sub)' }}>{t('nation.accentColor')} &amp; {t('nation.brushColor')}</div>
                      <div className="swatch-row">
                        {EMBLEM_SWATCHES.map(function(hex) {
                          return (
                            <button
                              key={'b-' + hex}
                              type="button"
                              aria-label={hex}
                              className={'swatch-btn ' + (emblemBrushColor === hex ? 'active' : '')}
                              style={{ background: hex }}
                              onClick={function() {
                                SoundFX.click();
                                setEmblemBrushColor(hex);
                                setEmblemAccent(hex);
                              }}
                            />
                          );
                        })}
                      </div>

                      <div style={{ fontSize: '11px', fontWeight: 800, color: 'var(--text-sub)' }}>{t('nation.stamps')}</div>
                      <div className="tab-row">
                        {[
                          { id: 'crown', ico: 'crown' },
                          { id: 'sword', ico: 'sword' },
                          { id: 'star', ico: 'star-full' },
                          { id: 'flame', ico: 'zap' },
                        ].map(function(stItem) {
                          return (
                            <button
                              key={stItem.id}
                              type="button"
                              className="btn-base btn-secondary"
                              style={{ minHeight: '36px', padding: '5px 10px' }}
                              onClick={function() { drawEmblemStamp(stItem.id); }}
                            >
                              <Icon name={stItem.ico} className="w-4 h-4" />
                            </button>
                          );
                        })}
                        <button type="button" className="btn-base btn-secondary" style={{ minHeight: '36px', padding: '5px 10px', fontSize: '11px' }} onClick={undoEmblemStep}>
                          <Icon name="undo" className="w-4 h-4" /><span>{t('nation.undo')}</span>
                        </button>
                        <button
                          type="button"
                          className="btn-base btn-secondary"
                          style={{ minHeight: '36px', padding: '5px 10px', fontSize: '11px' }}
                          onClick={function() { SoundFX.click(); renderEmblemBase(nationCanvasRef.current, emblemShape, emblemPrimary, emblemAccent, false); }}
                        >
                          <Icon name="trash" className="w-4 h-4" /><span>{t('nation.clear')}</span>
                        </button>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                        <button type="button" className="btn-base btn-green" onClick={applyEmblemToNation}>
                          <Icon name="check" /><span>{t('nation.applyEmblem')}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {nationTab === 'browse' && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button type="button" className="btn-base btn-secondary" disabled={nationsLoading} onClick={function() { SoundFX.click(); fetchCloudNations(); }}>
                        <Icon name="refresh" /><span>{t('nation.refreshBrowse')}</span>
                      </button>
                    </div>
                    <div className="conquest-list">
                      {cloudNations.length === 0 && (
                        <div className="wood-card" style={{ fontSize: '12px', color: 'var(--text-sub)' }}>{t('nation.emptyBrowse')}</div>
                      )}
                      {cloudNations.map(function(nat) {
                        const isMine = state.nation && state.nation.id === nat.id;
                        return (
                          <div key={nat.id} className="wood-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                              {nat.emblemDataUrl
                                ? <img src={nat.emblemDataUrl} alt={nat.name} style={{ width: '40px', height: '40px', borderRadius: '8px', border: '1px solid #f59e0b', objectFit: 'contain', background: '#0b1020' }} />
                                : <Icon name="nation" className="w-7 h-7" />}
                              <div>
                                <div style={{ fontSize: '14px', fontWeight: 900, color: '#fde047' }}>[{nat.tag}] {nat.name}</div>
                                <div style={{ fontSize: '11px', color: 'var(--text-sub)' }}>{nat.desc || t('nation.membersCount', { n: formatNumber(nat.membersCount || 1, state.lang) })}</div>
                              </div>
                            </div>
                            <button
                              type="button"
                              className={'btn-base ' + (isMine ? 'btn-secondary' : 'btn-primary')}
                              disabled={Boolean(isMine)}
                              style={{ minHeight: '36px', padding: '6px 12px', fontSize: '12px' }}
                              onClick={function() { handleJoinNation(nat); }}
                            >
                              <span>{isMine ? t('btn.currentHero') : t('nation.joinBtn')}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Retreat Modal */}
          {modal === 'retreat' && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('battle.retreatTitle')} onClick={function() { setModal(null); }}>
              <div className="wood-panel modal-card" style={{ maxWidth: '420px', textAlign: 'center', alignItems: 'center' }} onClick={function(e) { e.stopPropagation(); }}>
                <Icon name="flag" className="w-8 h-8" />
                <h3 style={{ fontSize: '17px', fontWeight: 900, color: '#fca5a5' }}>{t('battle.retreatTitle')}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6 }}>{t('battle.retreatDesc')}</p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-base btn-danger"
                    onClick={function() {
                      SoundFX.click();
                      battleFinishedRef.current = true;
                      if (spellPreviewRef.current) spellPreviewRef.current.visible = false;
                      localStorage.removeItem(BATTLE_SAVE_KEY);
                      setModal(null);
                      setHeroCommandMode(false);
                      setMode('village');
                      maybeTriggerMidgameAd();
                    }}
                  >
                    {t('battle.retreatConfirm')}
                  </button>
                  <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); setModal(null); }}>
                    {t('battle.continue')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 4-Step Interactive Onboarding Guide */}
          {started && showTut && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={tutorialSteps[tutStep].title}>
              <div className="wood-panel modal-card" style={{ maxWidth: '450px', textAlign: 'center', alignItems: 'center' }}>
                <Icon name={tutorialSteps[tutStep].icon} className="w-10 h-10" />
                <h2 style={{ fontSize: '18px', fontWeight: 900, color: '#fbbf24' }}>{tutorialSteps[tutStep].title}</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6 }}>{tutorialSteps[tutStep].desc}</p>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '6px' }}>
                  <button
                    type="button"
                    className="btn-base btn-secondary"
                    onClick={function() {
                      SoundFX.click();
                      setShowTut(false);
                      setState(function(p) { return Object.assign({}, p, { tutorialDone: true }); });
                    }}
                  >
                    {t('tut.skip')}
                  </button>
                  {tutStep > 0 && (
                    <button type="button" className="btn-base btn-secondary" onClick={function() { SoundFX.click(); setTutStep(tutStep - 1); }}>
                      {t('tut.back')}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn-base btn-primary"
                    onClick={function() {
                      SoundFX.click();
                      if (tutStep < tutorialSteps.length - 1) {
                        setTutStep(tutStep + 1);
                      } else {
                        setShowTut(false);
                        setState(function(p) { return Object.assign({}, p, { tutorialDone: true }); });
                      }
                    }}
                  >
                    {tutStep < tutorialSteps.length - 1 ? t('tut.next') : t('tut.finish')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Victory / Defeat Result Modal */}
          {battleResult && (
            <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t('battle.returnVillage')}>
              <div className="wood-panel modal-card" style={{ maxWidth: '440px', textAlign: 'center', alignItems: 'center' }}>
                <div style={{ display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
                  {[1, 2, 3].map(function(sNum) {
                    return <Icon key={sNum} name={battleResult.stars >= sNum ? 'star-full' : 'star-empty'} className="w-8 h-8" />;
                  })}
                </div>
                <h2 style={{ fontSize: '22px', fontWeight: 900, color: battleResult.outcome === 'victory' ? '#fbbf24' : '#f87171' }}>
                  {battleResult.outcome === 'victory'
                    ? t('battle.victoryTitle', { stars: formatNumber(battleResult.stars, state.lang) })
                    : t('battle.defeatTitle')}
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--text-sub)', lineHeight: 1.6 }}>
                  {battleResult.outcome === 'victory'
                    ? t('battle.victoryDesc', {
                      pct: formatNumber(battleResult.pct, state.lang),
                      gold: formatNumber(battleResult.gold, state.lang),
                      elixir: formatNumber(battleResult.elixir, state.lang),
                      wood: formatNumber(battleResult.wood, state.lang),
                      trophies: formatNumber(battleResult.trophies, state.lang),
                      xp: formatNumber(battleResult.xp, state.lang),
                    })
                    : t('battle.defeatDesc', { pct: formatNumber(battleResult.pct, state.lang) })}
                </p>
                {battleResult.gems > 0 && (
                  <div className="biome-pill" style={{ color: '#86efac', borderColor: 'rgba(34,197,94,0.6)' }}>
                    <Icon name="gems" className="w-4 h-4" />
                    <span>+{formatNumber(battleResult.gems, state.lang)} {t('res.gems')}</span>
                  </div>
                )}
                <button
                  type="button"
                  className="btn-base btn-primary"
                  onClick={function() {
                    SoundFX.click();
                    setBattleResult(null);
                    setMode('village');
                    maybeTriggerMidgameAd();
                  }}
                >
                  <Icon name="shield" /><span>{t('battle.returnVillage')}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<BrigadeWarsApp />);
  </script>
</body>
</html>`;
};

export const ExportModal: React.FC<ExportModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(getStandaloneHtmlCode());
    setCopied(true);
    sounds.playCollect();
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const code = getStandaloneHtmlCode();
    const blob = new Blob([code], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    sounds.playVictory();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85" dir="rtl">
      <div className="w-full max-w-2xl game-panel rounded-3xl p-6 flex flex-col gap-4 border-amber-500/40 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <FileCode size={22} />
            </div>
            <div>
              <h2 className="text-base font-bold text-amber-200">تصدير اللعبة كملف مستقل (index.html)</h2>
              <p className="text-xs text-slate-400">ملف واحد كامل يضم React 18.3.1 + Babel + Three.js r160 + GLTFLoader + CrazyGames SDK v3 + Firebase جاهز للتشغيل</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          يتضمن الملف المستقل المحدّث تحميل النماذج ثلاثية الأبعاد عبر GLTFLoader وLoadingManager لملفات townhall.glb وtower.glb وcannon.glb وwall.glb وtree.glb مع ضبط الحجم والظلال تلقائياً، إضافةً إلى 5 لغات (EN/AR/ES/PT-BR/TR) وشبكة A* وحفظ المعركة.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={handleDownload}
            className="py-3 px-4 rounded-xl btn-gold text-slate-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg"
          >
            <Download size={18} />
            <span>تحميل ملف index.html مباشرة</span>
          </button>

          <button
            onClick={handleCopy}
            className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
            <span>{copied ? 'تم النسخ إلى الحافظة بنجاح!' : 'نسخ الكود الكامل للحافظة'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};


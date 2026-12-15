import type { App } from '../app';
import { generateLyrics, LYRIC_GENRES, LYRIC_LANGUAGES, type LyricComposition, type LyricGenre, type LyricLanguage } from '../core/lyrics';
import { $, escapeHtml, on } from './dom';
import { icon } from './icons';

const STORAGE = 'loopforge.teleprompter';
const HIDDEN = 'loopforge.teleprompter.hidden';

/**
 * Slim news-ticker strip above the status bar. It never blocks the loop
 * controls: one line, fixed height, pause on hover, and the generation is
 * seeded so the same lyric can be recalled.
 */
export class Teleprompter {
  el: HTMLElement;
  private track!: HTMLElement;
  private tag!: HTMLElement;
  private current: LyricComposition | null = null;
  private hidden = false;

  constructor(private app: App) {
    this.el = $('#teleprompter');
    if (!this.el) {
      this.el = document.createElement('div');
      this.el.id = 'teleprompter';
      document.body.appendChild(this.el);
    }
    this.build();
    this.hidden = localStorage.getItem(HIDDEN) === '1';
    this.el.classList.toggle('hidden', this.hidden);
    const saved = this.restore();
    if (saved) this.show(saved, false);
    else this.generate({}, false);
  }

  private build() {
    this.el.className = 'teleprompter';
    this.el.innerHTML = `
      <button class="tp-tag" id="tp-open" title="Abrir o caderno de composição">
        <span class="tp-live"></span>
        <span>TELEPROMPTER</span>
      </button>
      <div class="tp-viewport" id="tp-viewport">
        <div class="tp-track" id="tp-track"></div>
      </div>
      <div class="tp-actions">
        <button class="tp-btn" id="tp-new" title="Gerar outra letra">${icon('refresh', 13)}</button>
        <button class="tp-btn" id="tp-hide" title="Recolher o teleprompter">${icon('chevronDown', 13)}</button>
      </div>
    `;
    this.track = $('#tp-track', this.el);
    this.tag = $('#tp-open', this.el);
    on(this.tag, 'click', () => this.app.setView('algo'));
    on($('#tp-new', this.el), 'click', () => this.generate({}, true));
    on($('#tp-hide', this.el), 'click', () => this.setVisible(false));
  }

  private restore(): LyricComposition | null {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.sections)) return null;
      return parsed as LyricComposition;
    } catch {
      return null;
    }
  }

  generate(
    options: { genre?: string; language?: string; theme?: string; seed?: number } = {},
    announce = true,
  ): LyricComposition {
    const saved = this.readSavedOptions();
    const genre = (options.genre || saved.genre || this.randomGenre()) as LyricGenre;
    const language = (options.language || saved.language || 'pt') as LyricLanguage;
    const validGenre = LYRIC_GENRES.some((item) => item.id === genre) ? genre : 'rap';
    const validLanguage = LYRIC_LANGUAGES.some((item) => item.id === language) ? language : 'pt';
    const composition = generateLyrics({
      genre: validGenre,
      language: validLanguage,
      theme: options.theme ?? saved.theme ?? undefined,
      seed: options.seed,
    });
    this.show(composition, false);
    if (announce) {
      this.app.toast('Teleprompter', `“${composition.title}” · ${composition.genreLabel} · semente ${composition.seed}`, 'info');
    }
    return composition;
  }

  show(composition: LyricComposition, persist = true) {
    this.current = composition;
    if (persist) {
      try {
        localStorage.setItem(STORAGE, JSON.stringify(composition));
      } catch {
        /* storage can be full; the ticker still works */
      }
    }
    const lines = composition.sections.flatMap((section) => section.lines);
    const text = `${composition.title.toUpperCase()} · ${composition.genreLabel} — ${lines.join('   •   ')} — LOOPFORGE`;
    const copy = `<span class="tp-copy">${escapeHtml(text)}</span>`;
    this.track.innerHTML = `${copy}${copy}`;
    const seconds = Math.min(240, Math.max(38, Math.round(text.length / 7)));
    this.track.style.animationDuration = `${seconds}s`;
    this.el.dataset.seed = String(composition.seed);
    this.el.dataset.genre = composition.genre;
    if (!this.hidden) this.el.classList.remove('hidden');
  }

  setVisible(visible: boolean) {
    this.hidden = !visible;
    this.el.classList.toggle('hidden', this.hidden);
    localStorage.setItem(HIDDEN, this.hidden ? '1' : '0');
    if (visible && !this.current) this.generate({}, false);
    this.app.updateChrome();
  }

  toggle() {
    this.setVisible(this.hidden);
  }

  get visible() {
    return !this.hidden;
  }

  get composition() {
    return this.current;
  }

  private readSavedOptions(): { genre?: string; language?: string; theme?: string } {
    try {
      const raw = localStorage.getItem('loopforge.lyrics.options');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  private randomGenre() {
    return LYRIC_GENRES[Math.floor(Math.random() * LYRIC_GENRES.length)].id;
  }
}

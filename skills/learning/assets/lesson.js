// 선택 기능만 연결한다. 이 파일은 한 페이지에 한 번 불러온다.
(() => {
  'use strict';
  function init(page) {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new WeakMap();
    function later(element, callback, delay) {
      clearTimeout(timers.get(element));
      timers.set(element, setTimeout(callback, delay));
    }
    function target(id) {
      const el = document.getElementById(id);
      return el && page.contains(el) ? el : null;
    }
    function notify(button, message) {
      const host = button.closest('dialog') || page;
      let toast = host.querySelector(':scope > .edu-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'edu-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        host.append(toast);
      }
      toast.hidden = false;
      toast.textContent = message;
      later(toast, () => { toast.hidden = true; toast.textContent = ''; }, 2600);
    }
    async function copy(button) {
      const source = target(button.dataset.eduCopy);
      if (!source) return;
      try {
        await navigator.clipboard.writeText(source.textContent);
      } catch {
        delete button.dataset.state;
        window.getSelection()?.selectAllChildren(source);
        notify(button, '선택한 글을 직접 복사하세요.');
        return;
      }
      button.dataset.state = 'done';
      notify(button, '복사했습니다.');
      later(button, () => { delete button.dataset.state; }, 2000);
    }

    function updateRange(input) {
      const min = input.min === '' ? 0 : Number(input.min);
      const max = input.max === '' ? 100 : Number(input.max);
      const value = max > min ? (input.valueAsNumber - min) / (max - min) : 0;
      input.style.setProperty('--fill', Math.min(1, Math.max(0, value)) * 100 + '%');
      if (input.id) {
        page.querySelectorAll('output[data-edu-value]').forEach(output => {
          if (output.dataset.eduValue === input.id) output.value = input.value;
        });
      }
    }
    function refreshRanges() {
      page.querySelectorAll('input[type="range"]').forEach(updateRange);
    }
    refreshRanges();
    page.addEventListener('input', event => {
      if (event.target.matches('input[type="range"]')) updateRange(event.target);
    });
    page.addEventListener('reset', () => queueMicrotask(refreshRanges));

    function playback(button, playing) {
      const img = button.closest('.edu-media')?.querySelector('img[data-gif][data-still]');
      if (!img) return;
      img.src = playing ? img.dataset.gif : img.dataset.still;
      const label = playing ? 'GIF 정지' : 'GIF 재생';
      const path = playing ? 'M4 3h5v18H4zM15 3h5v18h-5z' : 'M5 3v18l15-9z';
      button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="' + path + '"/></svg>';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.dataset.playing = String(playing);
      button.hidden = false;
    }
    function initMedia() {
      page.querySelectorAll('.edu-media button[data-edu-play]').forEach(button => playback(button, !motion.matches));
    }
    initMedia();
    motion.addEventListener('change', initMedia);

    page.addEventListener('click', event => {
      const button = event.target.closest('button[data-edu-copy],button[data-edu-open],[data-edu-close],button[data-edu-play]');
      if (!button || !page.contains(button)) return;
      event.preventDefault();
      if (button.hasAttribute('data-edu-copy')) copy(button);
      else if (button.hasAttribute('data-edu-open')) {
        const dialog = target(button.dataset.eduOpen);
        if (dialog?.matches('dialog:not([open])')) dialog.showModal();
      } else if (button.hasAttribute('data-edu-close')) button.closest('dialog')?.close();
      else playback(button, button.dataset.playing !== 'true');
    });
  }
  function start() { document.querySelectorAll('.edu-page').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();

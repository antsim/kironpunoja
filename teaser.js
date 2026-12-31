/* KIRONPUNOJA — the teaser film.
   Opens on a click, because browsers block sound without one. When the film
   ends, or on Escape or the close button, the page fades back in. */
(function () {
  'use strict';

  var root = document.documentElement;
  var call = document.querySelector('.call');
  var dialog = document.querySelector('.teaser');
  var film = document.querySelector('.teaser__film');
  if (!call || !dialog || !dialog.showModal) return;
  call.hidden = false;               // stays hidden without JS

  var FADE = 800, timer;

  function open() {
    clearTimeout(timer);
    if (!dialog.open) dialog.showModal();
    requestAnimationFrame(function () { root.classList.add('teaser-on'); });
    film.currentTime = 0;
    var playing = film.play();
    if (playing) playing.catch(function () { film.controls = true; });
  }

  function close() {
    root.classList.remove('teaser-on');
    film.pause();
    clearTimeout(timer);
    timer = setTimeout(function () { dialog.close(); }, FADE);
  }

  call.addEventListener('click', open);
  film.addEventListener('ended', close);
  film.addEventListener('click', function () {
    if (film.controls) return;
    if (film.paused) film.play(); else film.pause();
  });
  dialog.querySelector('.teaser__close').addEventListener('click', close);
  dialog.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
}());

// Click a linked image to enlarge it; click again (or press Esc) to close.
(function () {
  var links = document.querySelectorAll('a[href$=".jpg"], a[href$=".png"]');
  var box = null, opener = null;

  function close() {
    if (!box) return;
    box.remove();
    box = null;
    document.documentElement.style.overflow = '';
    opener.focus({ preventScroll: true });
  }

  function open(link) {
    var thumb = link.querySelector('img');
    box = document.createElement('button');
    box.type = 'button';
    box.className = 'zoom';
    box.setAttribute('aria-label', 'Close enlarged image');
    var img = document.createElement('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    box.appendChild(img);
    box.addEventListener('click', close);
    document.body.appendChild(box);
    document.documentElement.style.overflow = 'hidden';
    opener = link;
    box.focus({ preventScroll: true });
  }

  links.forEach(function (link) {
    if (!link.querySelector('img')) return;
    link.style.cursor = 'zoom-in';
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      open(link);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();

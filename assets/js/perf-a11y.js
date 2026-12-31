(function () {
  // iframe[data-yt] do _layouts/base.html tạo ra: hiện ảnh bìa, bấm mới tải trình phát YouTube.
  function youtubeFacades() {
    var frames = document.querySelectorAll('iframe[data-yt]');
    for (var i = 0; i < frames.length; i++) {
      var id = frames[i].getAttribute('data-yt').slice(0, 11);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'yt-facade';
      btn.setAttribute('data-id', id);
      btn.setAttribute('aria-label', 'Phát video');
      var img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = '';
      img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
      btn.appendChild(img);
      btn.addEventListener('click', playVideo);
      frames[i].parentNode.replaceChild(btn, frames[i]);
    }
  }

  function playVideo() {
    var frame = document.createElement('iframe');
    frame.className = 'yt-player';
    frame.title = 'YouTube video';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    frame.src = 'https://www.youtube.com/embed/' + this.getAttribute('data-id') + '?autoplay=1';
    this.parentNode.replaceChild(frame, this);
    frame.focus();
  }

  function enhanceImages() {
    youtubeFacades();

    var imgs = document.querySelectorAll('.blog-post img, .post-preview img');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (!img.getAttribute('loading')) img.setAttribute('loading', 'lazy');
      if (!img.getAttribute('decoding')) img.setAttribute('decoding', 'async');
    }

    var frames = document.querySelectorAll('iframe:not([loading])');
    for (var j = 0; j < frames.length; j++) {
      frames[j].setAttribute('loading', 'lazy');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceImages);
  } else {
    enhanceImages();
  }
})();

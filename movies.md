---
layout: page
title: Movies
subtitle: Tóm tắt và thứ tự xem các loạt phim
permalink: /movies/
full-width: true
---

<style>
.mv{max-width:1100px;margin:0 auto;font-family:'Open Sans',sans-serif}
.mv-note{max-width:640px;margin:0 auto 28px;text-align:center;font-family:'Lora',serif}
.mv-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:36px}
.mv-bar button{border:1px solid var(--nen-line);background:rgba(255,255,255,.7);color:#404040;border-radius:6px;padding:7px 14px;font-size:.875rem;font-weight:600;line-height:1.4}
.mv-bar button:hover{background:#fff}
.mv-bar button[aria-pressed=true]{background:#404040;border-color:#404040;color:#fff}
.mv-bar input{margin-left:auto;width:220px;border:1px solid var(--nen-line);background:rgba(255,255,255,.85);border-radius:6px;padding:7px 12px;font-size:.875rem;line-height:1.4;color:#404040}
.mv-group{margin-bottom:44px;scroll-margin-top:80px}
.mv-dau{display:flex;align-items:center;gap:8px;min-height:40px;margin-bottom:12px}
.mv-dau h2{font-size:1.375rem;margin:0 auto 0 0}
.mv-dau button{width:40px;height:40px;padding:0;border:1px solid var(--nen-line);border-radius:50%;background:rgba(255,255,255,.85);color:#404040;display:flex;align-items:center;justify-content:center}
.mv-dau button:hover:not(:disabled){background:#404040;border-color:#404040;color:#fff}
.mv-dau button:disabled{opacity:.35;cursor:default}
.mv-grid{--cot:3;--ho:24px;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - (var(--cot) - 1)*var(--ho))/var(--cot));gap:28px var(--ho);list-style:none;margin:-6px;padding:6px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:6px;scrollbar-width:none}
.mv-grid::-webkit-scrollbar{display:none}
.mv-grid li{scroll-snap-align:start}
.mv-loc .mv-grid{grid-auto-flow:row;grid-template-columns:repeat(var(--cot),1fr);overflow:visible}
.mv-grid a{display:block;color:#404040;text-decoration:none}
.mv-pic{display:block;aspect-ratio:16/9;overflow:hidden;border-radius:8px;background:var(--nen-line)}
.mv-pic img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .3s}
.mv-grid a:hover img{transform:scale(1.04)}
.mv-ten{display:block;margin-top:10px;font-weight:700;font-size:1.0625rem;line-height:1.35}
.mv-grid a:hover .mv-ten{color:#0069c2}
.mv-so{display:block;font-size:.875rem;color:#5c5c5c}
.mv-nam{white-space:nowrap}
.mv-grid a:focus-visible,.mv-dau :focus-visible,.mv-bar :focus-visible{outline:3px solid #008aff;outline-offset:2px}
.mv [hidden]{display:none!important}
.mv-trong{text-align:center}
@media (max-width:767px){
  .mv-bar{flex-wrap:nowrap;overflow-x:auto;margin:0 -15px 28px;padding:4px 15px;scrollbar-width:none}
  .mv-bar button{flex:none}
  .mv-bar input{order:-1;flex:none;width:150px;margin:0;font-size:16px}
  .mv-grid{--cot:1.35;--ho:12px}
  .mv-loc .mv-grid{--cot:2;row-gap:20px}
  .mv-ten{font-size:.9375rem}
  .mv-so{font-size:.8125rem}
}
@media (prefers-reduced-motion:reduce){.mv-pic img{transition:none}}
</style>

<div class="mv">
<p class="mv-note">Bài nào cũng kể cả đoạn kết. Phim chưa xem thì bạn chỉ nên đọc phần mở đầu và lưu ý về thứ tự xem.</p>

<div class="mv-bar">
<button type="button" data-loc="" aria-pressed="true">Tất cả</button>
{% for n in site.data.movies %}<button type="button" data-loc="{{ n.id }}" aria-pressed="false">{{ n.ten }}</button>
{% endfor %}<input type="search" id="mv-tim" placeholder="Tìm tên phim" aria-label="Tìm tên phim">
</div>

{% for n in site.data.movies %}
<section class="mv-group" id="{{ n.id }}">
<div class="mv-dau"><h2>{{ n.ten }}</h2>
<button type="button" data-di="-1" aria-label="Lùi, {{ n.ten }}" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>
<button type="button" data-di="1" aria-label="Tới, {{ n.ten }}" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div>
<ul class="mv-grid">
{% for p in n.phim %}<li data-ten="{{ p.ten | escape }} {{ p.tim }}"><a href="{{ '/blogs/' | append: p.slug | append: '/' | relative_url }}"><span class="mv-pic"><img src="{{ '/assets/img/movies/' | append: p.slug | append: '.webp' | relative_url }}" alt="" width="640" height="360"></span><span class="mv-ten">{{ p.ten | escape }}</span><span class="mv-so">{{ p.so }}{% if p.nam %} · <span class="mv-nam">{{ p.nam }}</span>{% endif %}</span></a></li>
{% endfor %}</ul>
</section>
{% endfor %}
<p class="mv-trong" role="status" hidden>Chưa có bài về phim này.</p>
</div>

<script>
(function () {
  var nut = [].slice.call(document.querySelectorAll('.mv-bar button')), o = document.getElementById('mv-tim');
  var nhom = [].slice.call(document.querySelectorAll('.mv-group')), trong = document.querySelector('.mv-trong'), loc = '';
  function gon(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function nutTruot(g) {
    var u = g.querySelector('.mv-grid'), b = g.querySelectorAll('.mv-dau button'), du = u.scrollWidth - u.clientWidth;
    b[0].hidden = b[1].hidden = du < 8;
    b[0].disabled = u.scrollLeft < 8;
    b[1].disabled = u.scrollLeft > du - 8;
  }
  nhom.forEach(function (g) {
    var u = g.querySelector('.mv-grid'), em = matchMedia('(prefers-reduced-motion: reduce)').matches;
    [].forEach.call(g.querySelectorAll('.mv-dau button'), function (b) {
      b.addEventListener('click', function () {
        u.scrollBy({ left: b.getAttribute('data-di') * u.clientWidth * 0.95, behavior: em ? 'auto' : 'smooth' });
      });
    });
    u.addEventListener('scroll', function () { nutTruot(g); }, { passive: true });
    nutTruot(g);
  });
  window.addEventListener('resize', function () { nhom.forEach(nutTruot); });

  // Tự trượt từng phim, hết hàng thì quay về đầu. Dừng khi rê chuột, focus bàn phím, hàng ngoài màn hình,
  // tab ẩn; người xem tự bấm hoặc vuốt thì hàng đó nghỉ 12 giây.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) nhom.forEach(function (g, i) {
    var u = g.querySelector('.mv-grid'), nghi = 0;
    function cham() { nghi = Date.now() + 12000; }
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(function (e) { g.addEventListener(e, cham, { passive: true }); });
    setTimeout(function () {
      setInterval(function () {
        var r = u.getBoundingClientRect(), du = u.scrollWidth - u.clientWidth;
        if (document.hidden || du < 8 || Date.now() < nghi || g.matches(':hover') || g.querySelector(':focus-visible')) return;
        if (r.bottom < 80 || r.top > innerHeight - 80) return;
        var the = u.children[1].offsetLeft - u.children[0].offsetLeft;
        u.scrollTo({ left: u.scrollLeft > du - 8 ? 0 : u.scrollLeft + the, behavior: 'smooth' });
      }, 4000);
    }, i * 700);
  });
  function ve() {
    var q = gon(o.value.trim()), con = 0;
    nhom.forEach(function (g) {
      var n = 0;
      [].forEach.call(g.querySelectorAll('li'), function (li) {
        var hien = (!loc || g.id === loc) && gon(li.getAttribute('data-ten')).indexOf(q) > -1;
        li.hidden = !hien;
        if (hien) n++;
      });
      g.hidden = !n;
      con += n;
    });
    // Đang lọc hoặc tìm thì xếp lưới cho thấy hết, không thì trượt ngang.
    document.querySelector('.mv').classList.toggle('mv-loc', !!(loc || q));
    trong.hidden = con > 0;
    nhom.forEach(nutTruot);
    nut.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-loc') === loc); });
  }
  nut.forEach(function (b) { b.addEventListener('click', function () { loc = b.getAttribute('data-loc'); ve(); }); });
  o.addEventListener('input', function () { loc = ''; ve(); });
})();
</script>

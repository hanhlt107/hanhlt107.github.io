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
.mv-group h2{font-size:1.375rem;margin:0 0 16px}
.mv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px 24px;list-style:none;margin:0;padding:0}
.mv-grid a{display:block;color:#404040;text-decoration:none}
.mv-pic{display:block;aspect-ratio:16/9;overflow:hidden;border-radius:8px;background:var(--nen-line)}
.mv-pic img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .3s}
.mv-grid a:hover img{transform:scale(1.04)}
.mv-ten{display:block;margin-top:10px;font-weight:700;font-size:1.0625rem;line-height:1.35}
.mv-grid a:hover .mv-ten{color:#0069c2}
.mv-so{display:block;font-size:.875rem;color:#5c5c5c}
.mv-nam{white-space:nowrap}
.mv-grid a:focus-visible,.mv-bar :focus-visible{outline:3px solid #008aff;outline-offset:3px;border-radius:8px}
.mv [hidden]{display:none!important}
.mv-trong{text-align:center}
@media (max-width:767px){
  .mv-bar{flex-wrap:nowrap;overflow-x:auto;margin:0 -15px 28px;padding:4px 15px;scrollbar-width:none}
  .mv-bar button{flex:none}
  .mv-bar input{order:-1;flex:none;width:150px;margin:0;font-size:16px}
  .mv-grid{grid-template-columns:1fr 1fr;gap:20px 12px}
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
<h2>{{ n.ten }}</h2>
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
    trong.hidden = con > 0;
    nut.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-loc') === loc); });
  }
  nut.forEach(function (b) { b.addEventListener('click', function () { loc = b.getAttribute('data-loc'); ve(); }); });
  o.addEventListener('input', function () { loc = ''; ve(); });
})();
</script>

(function(){
  var url = (document.querySelector('link[rel="canonical"]') || {}).href || location.href;
  var title = document.title;
  function copy(btn){
    var done = function(){ var t = btn.textContent; btn.textContent = '已複製連結'; setTimeout(function(){ btn.textContent = t; }, 1800); };
    if (navigator.clipboard) { navigator.clipboard.writeText(url).then(done, function(){ prompt('複製這個連結：', url); }); }
    else { prompt('複製這個連結：', url); }
  }
  document.querySelectorAll('[data-share]').forEach(function(box){
    var n = box.querySelector('[data-share-native]'), c = box.querySelector('[data-share-copy]'), l = box.querySelector('[data-share-line]');
    if (l) l.href = 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(url);
    if (n) n.addEventListener('click', function(){
      if (navigator.share) { navigator.share({ title: title, url: url }).catch(function(){}); } else { copy(n); }
    });
    if (c) c.addEventListener('click', function(){ copy(c); });
  });
})();

// Language: ?lang=ar|en first, then the choice made earlier in this visit, then the browser's language.
// Loaded in <head> so the page never flashes in the wrong language.
(function () {
  var h = document.documentElement;
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = sessionStorage.getItem('lang'); } catch (e) {}
  var lang = (q === 'ar' || q === 'en') ? q : (saved || (/^ar\b/i.test(navigator.language || '') ? 'ar' : 'en'));
  h.lang = lang;
  h.dir = lang === 'ar' ? 'rtl' : 'ltr';

  window.switchLang = function () {
    var ar = h.lang !== 'ar';
    h.lang = ar ? 'ar' : 'en';
    h.dir = ar ? 'rtl' : 'ltr';
    try { sessionStorage.setItem('lang', h.lang); } catch (e) {}
  };
})();

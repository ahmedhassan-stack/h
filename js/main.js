function toggleLang() {
  const html = document.documentElement;
  const body = document.body;
  if (html.lang === 'ar') {
    html.lang = 'en';
    html.dir = 'ltr';
    body.classList.add('en');
  } else {
    html.lang = 'ar';
    html.dir = 'rtl';
    body.classList.remove('en');
  }
}

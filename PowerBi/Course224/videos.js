// Session recordings only.
// Paste a OneDrive video iframe or its image-preview embed code.

const DAY_VIDEOS = {
  1: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQTqpY85pMLnRL7-26lzGNBNAQ1PHFuwmHv3Zo5mGgYKTtI" title="تسجيل اليوم الأول" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  2: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQSWDYNKHDbBQ602lNS7udOcAcuD28vPEVjoSLwJs1SNQz0" title="تسجيل اليوم الثاني" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  3: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQTpsploPbtcQpzdzm-_eYXwAZNuwU5M6m3-T3bHtWIQbzM" title="تسجيل اليوم الثالث" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  4: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQR8izOuVNWjRZxXBWAyT0rKAabcFa_LAV6azgVt9o-tdys" title="تسجيل اليوم الرابع" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  5: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQSmINwDFLsCTr9fQucaciQ-Abw-nRmalENCLrmH1HkL_lI" title="تسجيل اليوم الخامس" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  6: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQSiZdvMZM_MSqUXDQo852rWAVKTzsNydKQSWwAH1RknFJs" title="تسجيل اليوم السادس" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  7: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQTyZyYtqgETSaXGRWezMjDlAWTeYpVjzKaUYWa_06-iiVU" title="تسجيل اليوم السابع" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  8: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQTwe1rze0axRZnNd4qrCpLeARBGqpSl2bAzw_59X104qH4" title="تسجيل اليوم الثامن" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  9: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQQcGSlJD3AcT7F2FvERK-KMAWS8K5QUMx8BO-6qeuUagPU" title="تسجيل اليوم التاسع" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`,
  10: `<iframe src="https://1drv.ms/v/c/a1a27fad04d192e9/IQQwvGg6cX6pRp1LS4d42Z_UAdh8hAZVqE4iGOahF4UtjFM" title="تسجيل اليوم العاشر" width="1920" height="1080" frameborder="0" scrolling="no" allow="autoplay; fullscreen; picture-in-picture" loading="lazy" allowfullscreen></iframe>`
};

const APPROVED_RECORDING_DAYS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

function isApprovedDayVideo(dayId) {
  return APPROVED_RECORDING_DAYS.has(Number(dayId));
}

function getDayVideo(dayId) {
  const embed = DAY_VIDEOS[Number(dayId)] || ``;
  if (!embed.trim()) return ``;

  const template = document.createElement('template');
  template.innerHTML = embed.trim();
  const element = template.content.firstElementChild;
  if (element?.tagName !== 'IMG') return embed;

  // OneDrive's image-preview snippet uses the video share URL with size parameters.
  // Load the underlying share link in a player instead of displaying a still image.
  const url = new URL(element.getAttribute('src'), location.href);
  if (url.hostname !== '1drv.ms' || !url.pathname.startsWith('/v/')) return embed;
  url.searchParams.delete('width');
  url.searchParams.delete('height');

  const iframe = document.createElement('iframe');
  iframe.src = url.href;
  iframe.title = `تسجيل الجلسة ${Number(dayId)}`;
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
  iframe.setAttribute('loading', 'lazy');
  return iframe.outerHTML;
}

function hasDayVideo(dayId) {
  return Boolean(getDayVideo(dayId).trim());
}

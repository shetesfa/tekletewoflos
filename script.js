/**
 * ተክለ-ቴዎፍሎስ ሰንበት ትምህርት ቤት ይፋዊ ድረ-ገጽ
 * Client JavaScript Application - Pure, Lightweight Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
  renderEthiopianCalendar();
  initYouTubeCarousel();
  initFooterYear();
});

/**
 * Official YouTube Videos from Theophilosians Media (@tekletewoflos)
 */
const YOUTUBE_VIDEOS = [
  {
    id: 'U1ajkYrGaaY',
    title: 'ራስህን | አጭር መንፈሳዊ ፊልም | በተክለ ቴዎፍሎስ ሰንበት ት/ቤት',
    duration: 'አጭር ፊልም'
  },
  {
    id: 'NFnLlOFq7ew',
    title: 'ዐርክ | መንፈሳዊ ፊልም | በተክለ ቴዎፍሎስ ሰንበት ትምህርት ቤት',
    duration: 'መንፈሳዊ ፊልም'
  },
  {
    id: 'p8lUby_3eCY',
    title: 'የኢያሪኮ መንገድ (The Street of Jericho) | መንፈሳዊ ፊልም',
    duration: 'መንፈሳዊ ፊልም'
  },
  {
    id: 'm34g3O5ebIg',
    title: 'ጊዜ ዕረፍታ | በአያት ጣፎ መካነ ብሥራት ቅዱስ ገብርኤል ሊቃውንት ወረብ',
    duration: 'ያሬዳዊ ወረብ'
  },
  {
    id: 'NqzpxcEZ_OM',
    title: 'ኦ ማርያም | የግንቦት ልደታ ወረብ እና ቸብቸቦ | ዲ/ን አቤንኤዘር ኃይለ ልዑል',
    duration: 'ወረብ'
  },
  {
    id: '5aV1bXOmIVs',
    title: 'እግዚኡ ረሰዮ | የኅዳር 12 መዝሙር | በተክለ ቴዎፍሎስ ሰንበት ትምህርት ቤት',
    duration: 'መዝሙር'
  },
  {
    id: 'td4WOdHxPE0',
    title: 'መሠረተ ዜማ | የግንቦት 11 መዝሙር | በተክለ ቴዎፍሎስ ሰንበት ት/ቤት',
    duration: 'መዝሙር'
  },
  {
    id: '1YWetbYV1j8',
    title: 'ቀዳማዊ ቴዎፍሎስ ፓትርያርክ ዘኢትዮጵያ ዐረፉ | ልዩ ዝግጅት',
    duration: 'ልዩ ዝግጅት'
  }
];

/**
 * Advanced Side-Scrolling and Auto-Rotating YouTube Carousel
 */
function initYouTubeCarousel() {
  const track = document.getElementById('yt-carousel-track');
  const dotsContainer = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('yt-prev-btn');
  const nextBtn = document.getElementById('yt-next-btn');

  if (!track) return;

  // Render video cards
  track.innerHTML = YOUTUBE_VIDEOS.map((v) => `
    <a href="https://youtu.be/${v.id}" target="_blank" rel="noopener noreferrer" class="yt-video-card" aria-label="${v.title}">
      <div class="yt-thumb-wrap">
        <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" class="yt-thumb-img" loading="lazy">
        <div class="yt-play-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
        </div>
        <span class="yt-duration-badge">${v.duration}</span>
      </div>
      <div class="yt-card-info">
        <h4 class="yt-card-title">${v.title}</h4>
        <span class="yt-card-sub">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42c-.87.23-1.54.9-1.76 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.87.9 1.54 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42c.87-.23 1.54-.9 1.76-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z"/></svg>
          ይመልከቱ
        </span>
      </div>
    </a>
  `).join('');

  const progress = document.getElementById('yt-progress');

  const cardWidth = () => {
    const card = track.querySelector('.yt-video-card');
    return card ? card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0) : 280;
  };

  const updateProgress = () => {
    if (!progress) return;
    const seen = (track.scrollLeft + track.clientWidth) / track.scrollWidth;
    progress.style.width = `${Math.min(seen, 1) * 100}%`;
  };

  track.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Navigation Buttons
  prevBtn?.addEventListener('click', () => {
    stopAutoRotate();
    track.scrollBy({ left: -cardWidth(), behavior: 'smooth' });
    setTimeout(startAutoRotate, 5000);
  });

  nextBtn?.addEventListener('click', () => {
    stopAutoRotate();
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (track.scrollLeft >= maxScroll - 10) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: cardWidth(), behavior: 'smooth' });
    }
    setTimeout(startAutoRotate, 5000);
  });

  // Auto-Rotating Side Animation every 4.5 seconds
  let autoRotateTimer = null;
  function startAutoRotate() {
    stopAutoRotate();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoRotateTimer = setInterval(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 15) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: cardWidth(), behavior: 'smooth' });
      }
    }, 4500);
  }

  function stopAutoRotate() {
    if (autoRotateTimer) {
      clearInterval(autoRotateTimer);
      autoRotateTimer = null;
    }
  }

  // Pause on hover or touch
  track.addEventListener('mouseenter', stopAutoRotate);
  track.addEventListener('mouseleave', startAutoRotate);
  track.addEventListener('touchstart', stopAutoRotate, { passive: true });
  track.addEventListener('touchend', () => setTimeout(startAutoRotate, 2500));

  startAutoRotate();
}

/**
 * Accurately calculates Ethiopian Date from current Gregorian Date.
 * No external heavy libraries required.
 */
function renderEthiopianCalendar() {
  const ethDateEl = document.getElementById('ethiopian-date');
  const gregDateEl = document.getElementById('gregorian-date');
  const dayNameEl = document.getElementById('day-name');
  const wengelawiEl = document.getElementById('wengelawi-name');

  if (!ethDateEl) return;

  const now = new Date();
  
  // Ethiopian Day of Week
  const daysOfWeek = ['እሁድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'ዓርብ', 'ቅዳሜ'];
  const dayOfWeekAmharic = daysOfWeek[now.getDay()];

  // Ethiopian Month Names
  const ethMonths = [
    'መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ',
    'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ',
    'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን'
  ];

  // Evangelists (ወንጌላውያን)
  const evangelists = ['ዮሐንስ', 'ማቴዎስ', 'ማርቆስ', 'ሉቃስ'];

  const { year, month, date } = getEthiopianDate(now);
  const wengelawi = evangelists[year % 4];

  const dayNumberEl = document.getElementById('eth-day');
  if (dayNumberEl) dayNumberEl.textContent = date;
  if (dayNameEl) dayNameEl.textContent = dayOfWeekAmharic;
  if (ethDateEl) ethDateEl.textContent = `${ethMonths[month - 1]} ${date} ቀን ${year}\u00a0ዓ.ም`;
  if (wengelawiEl) wengelawiEl.textContent = `ዘመነ ${wengelawi}`;

  if (gregDateEl) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    gregDateEl.textContent = now.toLocaleDateString('en-US', options);
  }
}

/**
 * Gregorian to Ethiopian Date Algorithm
 * Counts whole days from 1 Meskerem 2000 E.C. (12 September 2007).
 * Date.UTC keeps daylight saving time from shifting the result.
 */
function getEthiopianDate(date) {
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.round((today - Date.UTC(2007, 8, 12)) / 86400000);

  // Every 4 Ethiopian years = 1461 days; the leap day closes years 2003, 2007, ...
  const cycle = Math.floor(days / 1461);
  const rest = days - cycle * 1461;
  const yearInCycle = Math.min(Math.floor(rest / 365), 3);
  const dayOfYear = rest - yearInCycle * 365;

  // Cycle starts at 2000; year index 3 (2003) is the 366-day year.
  return {
    year: 2000 + cycle * 4 + yearInCycle,
    month: Math.floor(dayOfYear / 30) + 1,
    date: (dayOfYear % 30) + 1
  };
}

/**
 * Update Copyright Year in footer
 */
function initFooterYear() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

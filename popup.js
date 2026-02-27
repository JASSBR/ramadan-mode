/* ========================================
   RAMADAN MODE - Chrome Extension
   Main Application Logic
   ======================================== */

// ==================== State ====================
let state = {
  lang: 'fr',
  city: 'Paris',
  country: 'FR',
  latitude: 48.8566,
  longitude: 2.3522,
  method: 5,
  theme: 'midnight',
  notifications: true,
  adhanVolume: 0.8,
  prayerTimes: null,
  dhikrCount: 0,
  dhikrTarget: 33,
  currentDhikr: 'سبحان الله'
};

// ==================== Constants ====================
const PRAYER_KEYS = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

const PRAYER_NAMES = {
  Fajr: { fr: 'Fajr', ar: 'الفجر' },
  Sunrise: { fr: 'Lever du soleil', ar: 'الشروق' },
  Dhuhr: { fr: 'Dhuhr', ar: 'الظهر' },
  Asr: { fr: 'Asr', ar: 'العصر' },
  Maghrib: { fr: 'Maghrib', ar: 'المغرب' },
  Isha: { fr: 'Isha', ar: 'العشاء' }
};

const DUAS = [
  {
    ar: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    fr: 'Ô Allah, Tu es Celui qui pardonne, Tu aimes le pardon, alors pardonne-moi.'
  },
  {
    ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    fr: 'Notre Seigneur, donne-nous une bonne chose dans ce monde et une bonne chose dans l\'au-delà, et protège-nous du châtiment du Feu.'
  },
  {
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    fr: 'Ô Allah, je Te demande la guidée, la piété, la chasteté et la suffisance.'
  },
  {
    ar: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    fr: 'Seigneur, ouvre-moi ma poitrine et facilite-moi ma tâche.'
  },
  {
    ar: 'اللَّهُمَّ بَلِّغْنَا رَمَضَانَ',
    fr: 'Ô Allah, fais-nous parvenir au Ramadan.'
  },
  {
    ar: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    fr: 'Ô Allah, aide-moi à T\'invoquer, à Te remercier, et à T\'adorer de la meilleure manière.'
  }
];

const MORNING_AZKAR = [
  {
    ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    fr: 'Nous voilà au matin et le royaume appartient à Allah. Louange à Allah. Nul ne mérite d\'être adoré sauf Allah, Seul, sans associé.',
    count: 1
  },
  {
    ar: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ',
    fr: 'Ô Allah, par Toi nous nous réveillons, par Toi nous vivons et par Toi nous mourons. Et vers Toi est la résurrection.',
    count: 1
  },
  {
    ar: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
    fr: 'Gloire et louange à Allah.',
    count: 100
  },
  {
    ar: 'لَا إِلَٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    fr: 'Nul ne mérite d\'être adoré sauf Allah, Seul sans associé. A Lui la royauté, à Lui la louange et Il est capable de toute chose.',
    count: 10
  },
  {
    ar: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    fr: 'Je cherche refuge dans les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
    count: 3
  },
  {
    ar: 'بِسْمِ اللهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    fr: 'Au nom d\'Allah, avec le nom de Qui rien ne peut nuire sur terre ni au ciel, et Il est l\'Audient, l\'Omniscient.',
    count: 3
  }
];

const EVENING_AZKAR = [
  {
    ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    fr: 'Nous voilà au soir et le royaume appartient à Allah. Louange à Allah. Nul ne mérite d\'être adoré sauf Allah, Seul, sans associé.',
    count: 1
  },
  {
    ar: 'اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ',
    fr: 'Ô Allah, par Toi nous entrons dans la soirée, par Toi nous vivons, par Toi nous mourons et vers Toi est le retour.',
    count: 1
  },
  {
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    fr: 'Ô Allah, je Te demande le pardon et la santé dans ce monde et dans l\'au-delà.',
    count: 1
  },
  {
    ar: 'سُبْحَانَ اللهِ وَبِحَمْدِهِ',
    fr: 'Gloire et louange à Allah.',
    count: 100
  },
  {
    ar: 'أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    fr: 'Je cherche refuge dans les paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
    count: 3
  },
  {
    ar: 'بِسْمِ اللهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    fr: 'Au nom d\'Allah, avec le nom de Qui rien ne peut nuire sur terre ni au ciel, et Il est l\'Audient, l\'Omniscient.',
    count: 3
  },
  {
    ar: 'اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ',
    fr: 'Ô Allah, Connaisseur de l\'invisible et du visible, Créateur des cieux et de la terre, Seigneur de toute chose, je cherche refuge auprès de Toi contre le mal de mon âme et contre le mal du diable.',
    count: 1
  }
];

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  initParticles();
  initTabs();
  initLanguageToggle();
  initThemeSelector();
  initDhikrCounter();
  initAzkar();

  await fetchPrayerTimes();
  loadRandomAyah();
  loadRandomHadith();
  loadDua();
  loadSurahList();
  startCountdown();
  updateRamadanInfo();
  checkAdhanState();
});

// Check if adhan is currently playing (popup opened during adhan)
async function checkAdhanState() {
  try {
    const data = await chrome.storage.local.get('adhanPlaying');
    if (data.adhanPlaying) {
      const { prayer, time, startedAt } = data.adhanPlaying;
      // Only show if started less than 5 minutes ago (adhan duration)
      if (Date.now() - startedAt < 5 * 60 * 1000) {
        showAdhanOverlay(prayer, time);
      } else {
        // Stale state, clean up
        chrome.storage.local.remove('adhanPlaying');
      }
    }
  } catch {}
}

// ==================== Settings ====================
async function loadSettings() {
  try {
    const data = await chrome.storage.local.get('ramadanSettings');
    if (data.ramadanSettings) {
      Object.assign(state, data.ramadanSettings);
    }
  } catch {
    // Not in extension context, use defaults
  }
  applyLanguage();
  applyTheme();

  // Auto-detect location if not already saved
  if (!state.locationDetected) {
    await detectLocation();
  } else {
    updateCityDisplay();
  }
}

async function detectLocation() {
  try {
    const res = await fetch('http://ip-api.com/json/?fields=city,country,countryCode,lat,lon,timezone');
    const data = await res.json();

    if (data && data.city) {
      state.city = data.city;
      state.country = data.countryCode;
      state.latitude = data.lat;
      state.longitude = data.lon;
      state.locationDetected = true;

      updateCityDisplay();

      try { await chrome.storage.local.set({ ramadanSettings: getSettingsToSave() }); } catch {}
    }
  } catch (err) {
    console.error('Geolocation API error:', err);
  }
}

function updateCityDisplay() {
  const el = document.getElementById('cityDisplay');
  if (el) {
    el.textContent = `${state.city}, ${state.country}`;
  }
}

function getSettingsToSave() {
  // Only persist user preferences, not runtime API data
  const { prayerTimes, hijriDate, dhikrCount, dhikrTarget, currentDhikr, ...settings } = state;
  return settings;
}

async function saveSettings() {
  state.method = parseInt(document.getElementById('calcMethod').value);
  state.notifications = document.getElementById('notifToggle').checked;
  state.adhanVolume = parseInt(document.getElementById('adhanVolume').value) / 100;

  try {
    await chrome.storage.local.set({ ramadanSettings: getSettingsToSave() });
  } catch {
    // Not in extension context
  }

  await fetchPrayerTimes();
  showToast(state.lang === 'ar' ? 'تم الحفظ ✓' : 'Sauvegardé ✓');
}

// ==================== Particles ====================
function initParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = (Math.random() * 4 + 1) + 'px';
    particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(particle);
  }
}

// ==================== Tabs ====================
function initTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });
}

// ==================== Language ====================
function initLanguageToggle() {
  document.getElementById('langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'fr' ? 'ar' : 'fr';
    applyLanguage();
    try { chrome.storage.local.set({ ramadanSettings: getSettingsToSave() }); } catch {}
  });
}

function applyLanguage() {
  const isAr = state.lang === 'ar';
  document.documentElement.lang = isAr ? 'ar' : 'fr';
  document.body.dir = isAr ? 'rtl' : 'ltr';
  document.getElementById('langText').textContent = isAr ? 'Français' : 'عربي';

  document.querySelectorAll('[data-fr][data-ar]').forEach(el => {
    el.textContent = isAr ? el.dataset.ar : el.dataset.fr;
  });

  // Update prayer names in the list
  if (state.prayerTimes) {
    updatePrayerDisplay();
  }
}

// ==================== Theme ====================
function initThemeSelector() {
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.theme = btn.dataset.theme;
      applyTheme();
    });
  });
}

function applyTheme() {
  document.body.setAttribute('data-theme', state.theme);
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === state.theme);
  });
}

// ==================== Prayer Times (Aladhan API) ====================
async function fetchPrayerTimes() {
  try {
    const today = new Date();
    const dd = today.getDate();
    const mm = today.getMonth() + 1;
    const yyyy = today.getFullYear();

    let url;
    if (state.latitude && state.longitude) {
      url = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${state.latitude}&longitude=${state.longitude}&method=${state.method}`;
    } else {
      url = `https://api.aladhan.com/v1/timingsByCity/${dd}-${mm}-${yyyy}?city=${encodeURIComponent(state.city)}&country=${state.country}&method=${state.method}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    if (data.code === 200) {
      state.prayerTimes = data.data.timings;
      state.hijriDate = data.data.date.hijri;
      updatePrayerDisplay();
      updateHijriDate();
    }
  } catch (err) {
    console.error('Prayer times error:', err);
  }
}

function updatePrayerDisplay() {
  if (!state.prayerTimes) return;

  const timings = state.prayerTimes;
  const isAr = state.lang === 'ar';

  // Update individual prayer times
  document.getElementById('fajrTime').textContent = formatTime(timings.Fajr);
  document.getElementById('sunriseTime').textContent = formatTime(timings.Sunrise);
  document.getElementById('dhuhrTime').textContent = formatTime(timings.Dhuhr);
  document.getElementById('asrTime').textContent = formatTime(timings.Asr);
  document.getElementById('maghribTime').textContent = formatTime(timings.Maghrib);
  document.getElementById('ishaTime').textContent = formatTime(timings.Isha);

  // Suhoor & Iftar
  document.getElementById('suhoorTime').textContent = formatTime(timings.Fajr);
  document.getElementById('iftarTime').textContent = formatTime(timings.Maghrib);

  // Find next prayer
  const now = new Date();
  let nextPrayer = null;
  let nextPrayerKey = null;

  for (const key of PRAYER_KEYS) {
    const [h, m] = timings[key].split(':').map(Number);
    const prayerDate = new Date(now);
    prayerDate.setHours(h, m, 0, 0);

    if (prayerDate > now) {
      nextPrayer = prayerDate;
      nextPrayerKey = key;
      break;
    }
  }

  // If no next prayer today, first prayer tomorrow
  if (!nextPrayer) {
    nextPrayerKey = 'Fajr';
    const [h, m] = timings.Fajr.split(':').map(Number);
    nextPrayer = new Date(now);
    nextPrayer.setDate(nextPrayer.getDate() + 1);
    nextPrayer.setHours(h, m, 0, 0);
  }

  // Update next prayer card
  const prayerName = PRAYER_NAMES[nextPrayerKey];
  document.getElementById('nextPrayerName').textContent = isAr ? prayerName.ar : prayerName.fr;
  document.getElementById('nextPrayerTime').textContent = formatTime(timings[nextPrayerKey]);

  // Highlight active/passed prayers
  document.querySelectorAll('.prayer-item').forEach(item => {
    const key = item.dataset.prayer;
    const [h, m] = timings[key].split(':').map(Number);
    const prayerDate = new Date(now);
    prayerDate.setHours(h, m, 0, 0);

    item.classList.remove('active', 'passed');
    if (key === nextPrayerKey) {
      item.classList.add('active');
    } else if (prayerDate < now) {
      item.classList.add('passed');
    }
  });
}

function updateHijriDate() {
  if (!state.hijriDate) return;
  const h = state.hijriDate;
  const isAr = state.lang === 'ar';

  if (isAr) {
    document.getElementById('hijriDate').textContent =
      `${h.day} ${h.month.ar} ${h.year} هـ`;
  } else {
    document.getElementById('hijriDate').textContent =
      `${h.day} ${h.month.en} ${h.year} H`;
  }
}

function updateRamadanInfo() {
  const counter = document.getElementById('ramadanCounter');
  if (state.hijriDate) {
    const month = state.hijriDate.month.number;
    const day = parseInt(state.hijriDate.day);

    if (month === 9) {
      // Currently Ramadan
      const isAr = state.lang === 'ar';
      counter.textContent = isAr
        ? `🌙 اليوم ${day} من رمضان`
        : `🌙 Jour ${day} de Ramadan`;
    } else if (month === 8) {
      // Sha'ban - countdown to Ramadan
      const daysLeft = 30 - day;
      const isAr = state.lang === 'ar';
      counter.textContent = isAr
        ? `${daysLeft} يوم حتى رمضان`
        : `${daysLeft} jours avant Ramadan`;
    } else {
      counter.textContent = state.lang === 'ar' ? 'بارك الله فيكم' : 'Qu\'Allah vous bénisse';
    }
  }
}

// ==================== Countdown ====================
function startCountdown() {
  setInterval(() => {
    if (!state.prayerTimes) return;

    const now = new Date();
    let nextPrayerTime = null;

    for (const key of PRAYER_KEYS) {
      const [h, m] = state.prayerTimes[key].split(':').map(Number);
      const prayerDate = new Date(now);
      prayerDate.setHours(h, m, 0, 0);

      if (prayerDate > now) {
        nextPrayerTime = prayerDate;
        break;
      }
    }

    if (!nextPrayerTime) {
      const [h, m] = state.prayerTimes.Fajr.split(':').map(Number);
      nextPrayerTime = new Date(now);
      nextPrayerTime.setDate(nextPrayerTime.getDate() + 1);
      nextPrayerTime.setHours(h, m, 0, 0);
    }

    const diff = nextPrayerTime - now;
    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const isAr = state.lang === 'ar';
    const timeStr = `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
    document.getElementById('countdown').textContent = isAr
      ? `⏳ ${timeStr} متبقي`
      : `⏳ ${timeStr} restant`;
  }, 1000);
}

// ==================== Quran (Al-Quran Cloud API) ====================
async function loadRandomAyah() {
  try {
    const ayahNum = Math.floor(Math.random() * 6236) + 1;

    // Fetch Arabic + French translation in parallel
    const [arRes, frRes] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/ayah/${ayahNum}/ar.alafasy`),
      fetch(`https://api.alquran.cloud/v1/ayah/${ayahNum}/fr.hamidullah`)
    ]);

    const arData = await arRes.json();
    const frData = await frRes.json();

    if (arData.code === 200) {
      const ayah = arData.data;
      const frAyah = frData.data;

      document.getElementById('quranArabic').textContent = ayah.text;
      document.getElementById('quranTranslation').textContent = frAyah.text;
      document.getElementById('quranRef').textContent =
        `${ayah.surah.englishName} (${ayah.surah.name}) - ${state.lang === 'ar' ? 'آية' : 'Verset'} ${ayah.numberInSurah}`;
    }
  } catch (err) {
    document.getElementById('quranArabic').textContent = 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ';
    document.getElementById('quranTranslation').textContent = 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux.';
    console.error('Quran API error:', err);
  }
}

// ==================== Quran Player State ====================
let playerState = {
  ayahs: [],
  currentIndex: 0,
  isPlaying: false,
  surahName: ''
};

async function loadSurahList() {
  try {
    const res = await fetch('https://api.alquran.cloud/v1/surah');
    const data = await res.json();

    if (data.code === 200) {
      const select = document.getElementById('surahSelect');
      data.data.forEach(surah => {
        const option = document.createElement('option');
        option.value = surah.number;
        option.textContent = `${surah.number}. ${surah.englishName} - ${surah.name}`;
        select.appendChild(option);
      });

      select.addEventListener('change', async () => {
        if (select.value) {
          await loadSurahAudio(parseInt(select.value));
        }
      });
    }
  } catch (err) {
    console.error('Surah list error:', err);
  }

  // Init player controls
  initQuranPlayer();
}

async function loadSurahAudio(surahNum) {
  const container = document.getElementById('playerContainer');
  const ayahText = document.getElementById('playerAyahText');
  const surahNameEl = document.getElementById('playerSurahName');

  container.style.display = 'block';
  ayahText.innerHTML = '<div class="loader"></div>';
  surahNameEl.textContent = '';

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/ar.alafasy`);
    const data = await res.json();

    if (data.code === 200) {
      const surah = data.data;
      playerState.ayahs = surah.ayahs.map(a => ({
        number: a.numberInSurah,
        text: a.text,
        audio: a.audio
      }));
      playerState.currentIndex = 0;
      playerState.surahName = `${surah.englishName} - ${surah.name}`;

      surahNameEl.textContent = playerState.surahName;
      updatePlayerDisplay();
    }
  } catch (err) {
    ayahText.textContent = state.lang === 'ar' ? 'خطأ في التحميل' : 'Erreur de chargement';
    console.error('Surah audio error:', err);
  }
}

function initQuranPlayer() {
  const audio = document.getElementById('quranAudio');
  const playBtn = document.getElementById('playerPlay');
  const prevBtn = document.getElementById('playerPrev');
  const nextBtn = document.getElementById('playerNext');
  const progressContainer = document.querySelector('.player-progress');

  playBtn.addEventListener('click', () => {
    if (playerState.ayahs.length === 0) return;

    if (playerState.isPlaying) {
      audio.pause();
      playerState.isPlaying = false;
      playBtn.textContent = '▶';
    } else {
      if (!audio.src || audio.ended) {
        playCurrentAyah();
      } else {
        audio.play();
      }
      playerState.isPlaying = true;
      playBtn.textContent = '⏸';
    }
  });

  nextBtn.addEventListener('click', () => {
    if (playerState.currentIndex < playerState.ayahs.length - 1) {
      playerState.currentIndex++;
      playCurrentAyah();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (playerState.currentIndex > 0) {
      playerState.currentIndex--;
      playCurrentAyah();
    }
  });

  // Auto-advance to next ayah when current finishes
  audio.addEventListener('ended', () => {
    if (playerState.currentIndex < playerState.ayahs.length - 1) {
      playerState.currentIndex++;
      playCurrentAyah();
    } else {
      // Surah finished
      playerState.isPlaying = false;
      playBtn.textContent = '▶';
      showToast(state.lang === 'ar' ? 'اكتملت السورة ✓' : 'Sourate terminée ✓');
    }
  });

  // Update progress bar during playback (surah-level progress)
  audio.addEventListener('timeupdate', () => {
    if (audio.duration && playerState.ayahs.length > 0) {
      const total = playerState.ayahs.length;
      const ayahFraction = audio.currentTime / audio.duration;
      const progress = ((playerState.currentIndex + ayahFraction) / total) * 100;
      document.getElementById('playerProgressBar').style.width = progress + '%';
    }
  });

  // Click on progress bar to jump to ayah
  progressContainer.addEventListener('click', (e) => {
    if (playerState.ayahs.length === 0) return;
    const rect = progressContainer.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const targetIndex = Math.floor(ratio * playerState.ayahs.length);
    playerState.currentIndex = Math.min(targetIndex, playerState.ayahs.length - 1);
    playCurrentAyah();
  });

  // Handle errors
  audio.addEventListener('error', () => {
    console.error('Audio playback error');
    // Try next ayah
    if (playerState.currentIndex < playerState.ayahs.length - 1) {
      playerState.currentIndex++;
      playCurrentAyah();
    }
  });
}

function playCurrentAyah() {
  const audio = document.getElementById('quranAudio');
  const ayah = playerState.ayahs[playerState.currentIndex];
  if (!ayah) return;

  audio.src = ayah.audio;
  audio.play().then(() => {
    playerState.isPlaying = true;
    document.getElementById('playerPlay').textContent = '⏸';
  }).catch(err => {
    console.error('Play error:', err);
  });

  updatePlayerDisplay();
}

function updatePlayerDisplay() {
  const ayah = playerState.ayahs[playerState.currentIndex];
  if (!ayah) return;

  document.getElementById('playerAyahText').textContent = ayah.text;
  document.getElementById('playerAyahNum').textContent =
    state.lang === 'ar' ? `آية ${ayah.number}` : `Verset ${ayah.number}`;
  document.getElementById('playerAyahCounter').textContent =
    `${playerState.currentIndex + 1} / ${playerState.ayahs.length}`;
  document.getElementById('playerProgressBar').style.width = '0%';
}

// ==================== Hadith ====================
async function loadRandomHadith() {
  try {
    // Use random hadith from Sahih Bukhari (1-7563)
    const hadithNum = Math.floor(Math.random() * 300) + 1;

    const res = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari/${hadithNum}.json`);
    const data = await res.json();

    if (data && data.hadiths && data.hadiths.length > 0) {
      const hadith = data.hadiths[0];
      const arabicText = hadith.text;

      document.getElementById('hadithArabic').textContent = arabicText.length > 300
        ? arabicText.substring(0, 300) + '...'
        : arabicText;

      // Try to get French translation
      try {
        const frRes = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/fra-abudawud/${hadithNum}.json`);
        const frData = await frRes.json();
        if (frData && frData.hadiths && frData.hadiths.length > 0) {
          const frText = frData.hadiths[0].text;
          document.getElementById('hadithTranslation').textContent = frText.length > 300
            ? frText.substring(0, 300) + '...'
            : frText;
        }
      } catch {
        document.getElementById('hadithTranslation').textContent = '';
      }

      document.getElementById('hadithSource').textContent = `Sahih Al-Bukhari - ${hadithNum}`;
    }
  } catch (err) {
    // Fallback hadith
    document.getElementById('hadithArabic').textContent =
      'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى';
    document.getElementById('hadithTranslation').textContent =
      'Les actes ne valent que par les intentions, et chaque homme n\'a que ce qu\'il a eu réellement l\'intention de faire.';
    document.getElementById('hadithSource').textContent = 'Sahih Al-Bukhari';
    console.error('Hadith API error:', err);
  }
}

// ==================== Dua ====================
function loadDua() {
  const dua = DUAS[Math.floor(Math.random() * DUAS.length)];
  document.getElementById('duaArabic').textContent = dua.ar;
  document.getElementById('duaTranslation').textContent = dua.fr;
}

// ==================== Dhikr Counter ====================
function initDhikrCounter() {
  const btn = document.getElementById('dhikrBtn');
  const display = document.getElementById('dhikrCount');
  const targetDisplay = document.getElementById('dhikrTarget');

  btn.addEventListener('click', (e) => {
    state.dhikrCount++;
    display.textContent = state.dhikrCount;

    // Visual feedback
    display.style.transform = 'scale(1.2)';
    setTimeout(() => display.style.transform = 'scale(1)', 150);

    // Vibration ripple
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    const rect = btn.getBoundingClientRect();
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);

    // Check if target reached
    if (state.dhikrCount >= state.dhikrTarget) {
      showToast(state.lang === 'ar' ? 'ما شاء الله! أكملت ✓' : 'MashaAllah! Complété ✓');
      display.style.color = 'var(--success)';
      setTimeout(() => display.style.color = '', 2000);
    }

    // Save count
    try { chrome.storage.local.set({ dhikrCount: state.dhikrCount }); } catch {}
  });

  // Dhikr type selection
  document.querySelectorAll('.dhikr-type').forEach(typeBtn => {
    typeBtn.addEventListener('click', () => {
      document.querySelectorAll('.dhikr-type').forEach(b => b.classList.remove('active'));
      typeBtn.classList.add('active');
      state.currentDhikr = typeBtn.dataset.dhikr;
      state.dhikrTarget = parseInt(typeBtn.dataset.target);
      state.dhikrCount = 0;
      display.textContent = '0';
      targetDisplay.textContent = `/ ${state.dhikrTarget}`;
      document.querySelector('.dhikr-btn-text').textContent = state.currentDhikr;
    });
  });

  // Reset
  document.getElementById('resetDhikr').addEventListener('click', () => {
    state.dhikrCount = 0;
    display.textContent = '0';
  });
}

// ==================== Azkar ====================
let currentAzkarType = 'morning';

function initAzkar() {
  renderAzkar(MORNING_AZKAR);

  document.getElementById('morningAzkarTab')?.addEventListener('click', () => {
    currentAzkarType = 'morning';
    document.getElementById('morningAzkarTab').classList.add('active');
    document.getElementById('eveningAzkarTab').classList.remove('active');
    renderAzkar(MORNING_AZKAR);
  });

  document.getElementById('eveningAzkarTab')?.addEventListener('click', () => {
    currentAzkarType = 'evening';
    document.getElementById('eveningAzkarTab').classList.add('active');
    document.getElementById('morningAzkarTab').classList.remove('active');
    renderAzkar(EVENING_AZKAR);
  });
}

function renderAzkar(azkarList) {
  const container = document.getElementById('azkarList');
  container.innerHTML = '';

  azkarList.forEach((dhikr) => {
    const item = document.createElement('div');
    item.className = 'azkar-item';
    item.dataset.remaining = dhikr.count;
    item.innerHTML = `
      <div class="azkar-arabic">${dhikr.ar}</div>
      <div class="azkar-french">${dhikr.fr}</div>
      <div class="azkar-count">${state.lang === 'ar' ? 'التكرار' : 'Répétitions'}: <span class="remaining">${dhikr.count}</span>/${dhikr.count}</div>
    `;

    item.addEventListener('click', () => {
      let remaining = parseInt(item.dataset.remaining);
      if (remaining > 0) {
        remaining--;
        item.dataset.remaining = remaining;
        item.querySelector('.remaining').textContent = remaining;

        if (remaining === 0) {
          item.classList.add('done');
          showToast('✓');
        }
      }
    });

    container.appendChild(item);
  });
}

// ==================== Event Listeners ====================
document.getElementById('newAyah')?.addEventListener('click', loadRandomAyah);
document.getElementById('newHadith')?.addEventListener('click', loadRandomHadith);

// Share/copy buttons
document.getElementById('shareAyah')?.addEventListener('click', () => {
  const arabic = document.getElementById('quranArabic').textContent;
  const translation = document.getElementById('quranTranslation').textContent;
  const ref = document.getElementById('quranRef').textContent;
  const text = `${arabic}\n\n${translation}\n\n— ${ref}\n\n🌙 Ramadan Mode`;
  copyToClipboard(text, 'shareAyah');
});

document.getElementById('shareHadith')?.addEventListener('click', () => {
  const arabic = document.getElementById('hadithArabic').textContent;
  const translation = document.getElementById('hadithTranslation').textContent;
  const source = document.getElementById('hadithSource').textContent;
  const text = `${arabic}\n\n${translation}\n\n— ${source}\n\n🌙 Ramadan Mode`;
  copyToClipboard(text, 'shareHadith');
});

function copyToClipboard(text, btnId) {
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById(btnId);
    btn.classList.add('copied');
    const isAr = state.lang === 'ar';
    btn.innerHTML = `<span>✓</span> ${isAr ? 'تم النسخ' : 'Copié!'}`;
    showToast(isAr ? 'تم النسخ ✓' : 'Copié dans le presse-papier ✓');
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = `<span>📋</span> ${isAr ? 'نسخ' : 'Copier'}`;
    }, 2000);
  }).catch(() => {
    showToast(state.lang === 'ar' ? 'خطأ في النسخ' : 'Erreur de copie');
  });
}
document.getElementById('saveSettings')?.addEventListener('click', saveSettings);

document.getElementById('refreshLocation')?.addEventListener('click', async () => {
  document.getElementById('cityDisplay').textContent = '...';
  state.locationDetected = false;
  await detectLocation();
  await fetchPrayerTimes();
  showToast(state.lang === 'ar' ? 'تم تحديد الموقع ✓' : 'Position détectée ✓');
});

// Volume slider
document.getElementById('adhanVolume')?.addEventListener('input', (e) => {
  document.getElementById('volumeValue').textContent = e.target.value + '%';
});

// Test adhan button
let testAudio = null;
document.getElementById('testAdhan')?.addEventListener('click', () => {
  const btn = document.getElementById('testAdhan');
  const isAr = state.lang === 'ar';

  if (testAudio && !testAudio.paused) {
    testAudio.pause();
    testAudio.currentTime = 0;
    testAudio = null;
    btn.classList.remove('playing');
    btn.textContent = isAr ? '▶ استمع' : '▶ Écouter';
    hideAdhanOverlay();
    return;
  }

  const volume = parseInt(document.getElementById('adhanVolume').value) / 100;
  testAudio = new Audio('https://cdn.aladhan.com/audio/adhans/a1.mp3');
  testAudio.volume = volume;

  // Fallback sources
  let testSourceIndex = 0;
  const testSources = [
    'https://cdn.aladhan.com/audio/adhans/a1.mp3',
    'https://cdn.aladhan.com/audio/adhans/a9.mp3',
    'https://www.islamcan.com/audio/adhan/azan1.mp3'
  ];
  testAudio.addEventListener('error', () => {
    testSourceIndex++;
    if (testSourceIndex < testSources.length) {
      testAudio.src = testSources[testSourceIndex];
      testAudio.play().catch(() => {});
    }
  });

  testAudio.play().then(() => {
    btn.classList.add('playing');
    btn.textContent = isAr ? '⏹ إيقاف' : '⏹ Arrêter';
    // Show the adhan overlay for testing
    showAdhanOverlay('Maghrib', formatTime(state.prayerTimes?.Maghrib) || '18:30');
  }).catch(() => {
    showToast(isAr ? 'خطأ في التشغيل' : 'Erreur audio');
  });

  testAudio.addEventListener('ended', () => {
    btn.classList.remove('playing');
    btn.textContent = isAr ? '▶ استمع' : '▶ Écouter';
    testAudio = null;
    hideAdhanOverlay();
  });
});

// ==================== City Search (Nominatim/OpenStreetMap) ====================
let searchTimeout = null;

document.getElementById('citySearchBtn')?.addEventListener('click', () => {
  searchCity(document.getElementById('citySearch').value);
});

document.getElementById('citySearch')?.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  const query = e.target.value.trim();
  if (query.length >= 2) {
    searchTimeout = setTimeout(() => searchCity(query), 400);
  } else {
    document.getElementById('cityResults').innerHTML = '';
  }
});

async function searchCity(query) {
  if (!query || query.length < 2) return;
  const results = document.getElementById('cityResults');
  results.innerHTML = '<div class="city-result-item" style="color:var(--text-secondary)">...</div>';

  try {
    const cities = await fetchCitySuggestions(query);
    results.innerHTML = '';

    if (cities.length === 0) {
      results.innerHTML = `<div class="city-result-item" style="color:var(--text-secondary)">${state.lang === 'ar' ? 'لا نتائج' : 'Aucun résultat'}</div>`;
      return;
    }

    cities.forEach(city => {
      const item = document.createElement('div');
      item.className = 'city-result-item';
      const nameText = document.createTextNode(city.name + ' ');
      const countrySpan = document.createElement('span');
      countrySpan.className = 'city-result-country';
      countrySpan.textContent = city.country;
      item.appendChild(nameText);
      item.appendChild(countrySpan);
      item.addEventListener('click', async () => {
        state.city = city.name;
        state.country = city.countryCode;
        state.latitude = city.lat;
        state.longitude = city.lng;
        state.locationDetected = true;

        updateCityDisplay();
        results.innerHTML = '';
        document.getElementById('citySearch').value = '';

        try { await chrome.storage.local.set({ ramadanSettings: getSettingsToSave() }); } catch {}
        await fetchPrayerTimes();
        showToast(state.lang === 'ar' ? `${city.name} ✓` : `${city.name} ✓`);
      });
      results.appendChild(item);
    });
  } catch (err) {
    results.innerHTML = '';
    console.error('City search error:', err);
  }
}

async function fetchCitySuggestions(query) {
  // Use Nominatim (OpenStreetMap) free geocoding API
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`);
    const data = await res.json();
    return data.map(item => ({
      name: item.address.city || item.address.town || item.address.village || item.name,
      country: item.address.country || '',
      countryCode: item.address.country_code?.toUpperCase() || '',
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon)
    })).filter(c => c.name);
  } catch {
    return [];
  }
}

// ==================== Adhan Overlay ====================
function showAdhanOverlay(prayerKey, prayerTime) {
  const overlay = document.getElementById('adhanOverlay');
  const isAr = state.lang === 'ar';

  const prayerNamesAr = { Fajr: 'الفجر', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
  const prayerNamesFr = { Fajr: 'Fajr', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha' };
  const duas = {
    Fajr: { ar: 'الصلاة خير من النوم', fr: 'La prière est meilleure que le sommeil' },
    Dhuhr: { ar: 'حي على الصلاة', fr: 'Venez à la prière' },
    Asr: { ar: 'حي على الصلاة', fr: 'Venez à la prière' },
    Maghrib: { ar: 'اللهم إني لك صمت وعلى رزقك أفطرت', fr: 'Ô Allah, j\'ai jeûné pour Toi et je romps avec Ta subsistance' },
    Isha: { ar: 'حي على الفلاح', fr: 'Venez au succès' }
  };

  document.getElementById('adhanTitle').textContent = 'الله أكبر';
  document.getElementById('adhanPrayerName').textContent = isAr ? prayerNamesAr[prayerKey] : prayerNamesFr[prayerKey];
  document.getElementById('adhanPrayerTime').textContent = prayerTime || '--:--';
  document.getElementById('adhanDua').textContent = isAr ? duas[prayerKey]?.ar : duas[prayerKey]?.fr;

  // Generate particles
  const particlesContainer = document.getElementById('adhanParticles');
  particlesContainer.innerHTML = '';
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'adhan-particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDelay = (Math.random() * 4) + 's';
    p.style.animationDuration = (3 + Math.random() * 3) + 's';
    particlesContainer.appendChild(p);
  }

  overlay.classList.add('active');
}

function hideAdhanOverlay() {
  document.getElementById('adhanOverlay').classList.remove('active');
}

// Stop button
document.getElementById('adhanStopBtn')?.addEventListener('click', () => {
  // Stop the test audio if playing
  if (testAudio && !testAudio.paused) {
    testAudio.pause();
    testAudio.currentTime = 0;
    testAudio = null;
    const btn = document.getElementById('testAdhan');
    if (btn) {
      btn.classList.remove('playing');
      btn.textContent = state.lang === 'ar' ? '▶ استمع' : '▶ Écouter';
    }
  }

  // Tell background to stop adhan audio + clear notifications
  try {
    chrome.runtime.sendMessage({ action: 'stopAdhanFromPopup' });
    chrome.storage.local.remove('adhanPlaying');
  } catch {}

  hideAdhanOverlay();
  showToast(state.lang === 'ar' ? 'تم إيقاف الأذان' : 'Adhan arrêté');
});

// Listen for adhan trigger from background
try {
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === 'adhanStarted') {
      showAdhanOverlay(msg.prayer, msg.time);
    }
    if (msg.action === 'adhanStopped') {
      hideAdhanOverlay();
    }
  });
} catch {}

// ==================== Helpers ====================
function formatTime(timeStr) {
  if (!timeStr) return '--:--';
  return timeStr.split(' ')[0].substring(0, 5);
}

function pad(n) {
  return n.toString().padStart(2, '0');
}

function showToast(msg) {
  // Remove existing toast
  document.querySelector('.toast')?.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 2000);
}

// Populate settings on load
setTimeout(() => {
  document.getElementById('calcMethod').value = state.method;
  document.getElementById('notifToggle').checked = state.notifications;
  document.getElementById('adhanVolume').value = Math.round(state.adhanVolume * 100);
  document.getElementById('volumeValue').textContent = Math.round(state.adhanVolume * 100) + '%';
  updateCityDisplay();
}, 100);

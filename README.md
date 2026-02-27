# ☪ Ramadan Mode - وضع رمضان

**The most complete free Islamic Chrome extension.**

Prayer times, automatic Adhan, Quran player, Hadiths, Dhikr counter & more — all free, no ads, no tracking.

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install%20Free-brightgreen?style=for-the-badge&logo=googlechrome)](https://chromewebstore.google.com/detail/ioaidcegmnabgilkdgcbhpaibhbijamo)
[![License](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](LICENSE)
[![Languages](https://img.shields.io/badge/Languages-FR%20%7C%20AR-blue?style=for-the-badge)]()

---

## Features

| Feature | Description |
|---------|-------------|
| 🕌 **Prayer Times** | Real-time prayer schedule with automatic location detection & countdown |
| 📢 **Auto Adhan** | Automatic Adhan at every prayer time with notifications & adjustable volume |
| 📖 **Quran Player** | All 114 surahs with Mishary Alafasy recitation, ayah-by-ayah |
| 📜 **Daily Hadith** | Random hadith from Sahih Al-Bukhari (Arabic + French translation) |
| 📿 **Dhikr Counter** | Interactive counter for SubhanAllah, Alhamdulillah, AllahuAkbar |
| 🤲 **Azkar** | Morning & evening adhkar with repetition tracker |
| 🌙 **Ramadan Mode** | Day counter, Suhoor & Iftar times, Hijri date |
| 🎨 **4 Themes** | Midnight, Ocean, Desert, Emerald |
| 🌐 **Bilingual** | Full Arabic & French support with RTL |

## Screenshots

### Prayer Times & Adhan
Automatic prayer schedule based on your location with real-time countdown to the next prayer.

### Quran Player
Listen to all 114 surahs with Alafasy recitation. Ayah-by-ayah display with progress tracking.

### Dhikr & Azkar
Interactive dhikr counter and morning/evening azkar with completion tracking.

## Tech Stack

- **Chrome Manifest V3** — Modern extension architecture
- **Vanilla JavaScript** — Zero dependencies, zero build tools
- **Service Worker** — Background notifications & badge updates
- **Offscreen API** — Audio playback (Manifest V3 compliant)

## APIs Used (all free & open)

| API | Purpose |
|-----|---------|
| [Aladhan](https://aladhan.com/prayer-times-api) | Prayer times & Hijri calendar |
| [Al-Quran Cloud](https://alquran.cloud/api) | Quran text & audio recitations |
| [Hadith API](https://github.com/fawazahmed0/hadith-api) | Sahih Al-Bukhari hadiths |
| [IP-API](http://ip-api.com/) | Automatic geolocation |
| [Nominatim](https://nominatim.openstreetmap.org/) | City search (OpenStreetMap) |

## Installation

### From Chrome Web Store (recommended)
[**Install Ramadan Mode — Free**](https://chromewebstore.google.com/detail/ioaidcegmnabgilkdgcbhpaibhbijamo)

### From source
```bash
git clone https://github.com/JASSBR/ramadan-mode.git
```
1. Open `chrome://extensions/` in Chrome
2. Enable "Developer mode"
3. Click "Load unpacked" and select the cloned folder

## Prayer Calculation Methods

| Method | Region |
|--------|--------|
| ISNA | North America |
| Muslim World League | Global |
| Umm Al-Qura | Saudi Arabia |
| Egyptian General Authority | Egypt & Africa |
| University of Karachi | Pakistan |
| UOIF | France |
| MIWFT | Morocco |

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## License

MIT License — Free to use, modify, and distribute.

---

<p align="center">
  <strong>تقبل الله منا ومنكم</strong><br>
  May Allah accept our good deeds<br><br>
  Made with ❤️ for the Ummah<br>
  <a href="https://adhan.jassbr.me">adhan.jassbr.me</a>
</p>

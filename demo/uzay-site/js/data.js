/* KEŞİF · evren simülatörü veri kataloğu.
   Fizik birimleri: AU, güneş kütlesi (M☉), yıl → G = 4π² ile Kepler III tam çıkar.
   Kaynak: NASA/ESA arşivleri (yuvarlanmış); görsel yarıçaplar (visR) logaritmik sıkıştırılmıştır.
   "yaklaşık" etiketli değerler literatür aralıklarının orta noktalarıdır. */

export const G = 4 * Math.PI * Math.PI; // AU³ / (M☉ · yıl²)
export const EARTH_M = 3.003e-6;        // M☉ cinsinden Dünya kütlesi
export const FOOT = 'Veriler NASA/ESA arşivlerinden yuvarlanmıştır; görsel ölçekler logaritmiktir. "≈" işaretli değerler yaklaşıktır.';

const P = (days) => days / 365.25;

export const VIEWS = {
  solar: {
    label: 'Güneş Sistemi', unit: 'yıl', speedRange: [0.02, 20], speed0: 1,
    camZ: 78, bodies: [
      { name: 'Güneş', type: 'star', mass: 1, visR: 1.5, a: 0, colA: 0xffd9a0, colB: 0xff9a3c, temp: '5 778 K', km: 696340, note: 'G2V ana kol yıldızı; sistemin kütlesinin %99,86’sı.' },
      { name: 'Merkür', type: 'rock', mass: 1.66e-7, visR: 0.22, a: 0.387, colA: 0xb0a08c, colB: 0x6e5f4e, temp: '167 °C', km: 2440, note: 'Yıl 88 gün; gündüz 430 °C, gece −180 °C.' },
      { name: 'Venüs', type: 'rock', mass: 2.44e-6, visR: 0.34, a: 0.723, colA: 0xf0d9a0, colB: 0xc9a25e, temp: '464 °C', km: 6052, note: 'Koşan seragözümü etkisi; bir gün, bir yıldan uzun.' },
      { name: 'Dünya', type: 'rock', mass: EARTH_M, visR: 0.36, a: 1.0, colA: 0x3f7fd4, colB: 0x3ba55d, temp: '15 °C', km: 6371, note: 'Sıvı su okyanusları ve bilinen tek yaşam dünyası.' },
      { name: 'Mars', type: 'rock', mass: 3.227e-7, visR: 0.28, a: 1.524, colA: 0xe07a4f, colB: 0x8f3a22, temp: '−65 °C', km: 3390, note: 'Güneş sistemi’nin en yüksek volkanı: Olympus Mons (≈22 km).' },
      { name: 'Jüpiter', type: 'gas', mass: 9.543e-4, visR: 0.8, a: 5.203, colA: 0xe3c49b, colB: 0x8a5a34, temp: '−110 °C', km: 69911, note: 'Büyük Kırmızı Leke: 350 yıldır süren, Dünya’dan geniş fırtına.' },
      { name: 'Satürn', type: 'gas', mass: 2.858e-4, visR: 0.7, a: 9.537, colA: 0xecd9a8, colB: 0xc2a468, ring: true, temp: '−140 °C', km: 58232, note: 'Yoğunluğu suyun yarısından az; halka sistemi ≈280.000 km.' },
      { name: 'Uranüs', type: 'ice', mass: 4.366e-5, visR: 0.5, a: 19.19, colA: 0x9fe3e0, colB: 0x4fa8a4, temp: '−195 °C', km: 25362, note: 'Yan yatar döner (eksen eğimi 98°).' },
      { name: 'Neptün', type: 'ice', mass: 5.151e-5, visR: 0.48, a: 30.07, colA: 0x4a74e8, colB: 0x24409e, temp: '−200 °C', km: 24622, note: 'Süpersonik rüzgârlar 2.100 km/sa.’a ulaşır.' }
    ]
  },
  trappist: {
    label: 'TRAPPIST-1', unit: 'gün', speedRange: [0.1, 20], speed0: 2,
    camZ: 0.24, bodies: [
      { name: 'TRAPPIST-1', type: 'star', mass: 0.0898, visR: 0.05, a: 0, colA: 0xffb08a, colB: 0xd4562e, temp: '2 566 K', km: 84000, note: 'Aşırı soğuk cüce; 40 ışık yılı; yedi Dünya boyutunda gezegen.' },
      { name: 'b', type: 'rock', mass: 0.37 * EARTH_M, visR: 0.004, a: 0.0115, colA: 0xc98d6a, colB: 0x7a4a30, temp: '≈127 °C', km: 4970, note: 'En içte; muhtemelen kütleçekim-kilitli.' },
      { name: 'c', type: 'rock', mass: 1.30 * EARTH_M, visR: 0.0045, a: 0.0158, colA: 0xd9a878, colB: 0x8a5a3a, temp: '≈40 °C', km: 7008, note: '≈Venus boyutu; kalın atmosfer adayı.' },
      { name: 'd', type: 'ice', mass: 0.31 * EARTH_M, visR: 0.004, a: 0.0223, colA: 0xa8d8d0, colB: 0x4a8a84, temp: '≈−40 °C', km: 4970, note: '≈Dünya boyu; buz kapaklı yüzey.' },
      { name: 'e', type: 'rock', mass: 0.69 * EARTH_M, visR: 0.0045, a: 0.0293, colA: 0x5f9fd4, colB: 0x3b7a5d, temp: '≈−22 °C', km: 5861, note: 'Sıvı su için en umut vadeli aday.' },
      { name: 'f', type: 'ice', mass: 1.04 * EARTH_M, visR: 0.005, a: 0.0385, colA: 0x8fc4e8, colB: 0x3f6f9e, temp: '≈−54 °C', km: 6689, note: 'Okyanus kabuğu altında buz okyanusu adayı.' },
      { name: 'g', type: 'ice', mass: 1.32 * EARTH_M, visR: 0.005, a: 0.0469, colA: 0x7fb4d9, colB: 0x35608c, temp: '≈−85 °C', km: 7200, note: 'Dış buzullar; kalın atmosfer senaryosu.' },
      { name: 'h', type: 'rock', mass: 0.33 * EARTH_M, visR: 0.004, a: 0.0619, colA: 0xb0a898, colB: 0x6a6258, temp: '≈−110 °C', km: 4842, note: 'En dışta; yıl 18,8 gün.' }
    ]
  },
  proxima: {
    label: 'Proxima Centauri', unit: 'gün', speedRange: [0.1, 10], speed0: 1,
    camZ: 3.4, bodies: [
      { name: 'Proxima', type: 'star', mass: 0.122, visR: 0.09, a: 0, colA: 0xff8f6a, colB: 0xc23a1e, temp: '3 042 K', km: 107000, note: 'Güneş’e en yakın yıldız; 4,24 ışık yılı; silkmannvari patlamalar.' },
      { name: 'Proxima b', type: 'rock', mass: 1.07 * EARTH_M, visR: 0.018, a: 0.0485, colA: 0xc98d6a, colB: 0x6e4a30, temp: '≈−39 °C', km: 6560, note: 'Yaşanabilir bölgede; 2016’da bulundu; ≈11,2 gün.' },
      { name: 'Proxima c', type: 'ice', mass: 7 * EARTH_M, visR: 0.045, a: 1.5, colA: 0x9fc8e8, colB: 0x3f6f9e, temp: '≈−230 °C', km: 14000, note: 'Süper-Dünya adayı; ≈5,3 yıl yörünge.' },
      { name: 'Proxima d', type: 'rock', mass: 0.26 * EARTH_M, visR: 0.014, a: 0.029, colA: 0xd9a878, colB: 0x8a5a3a, temp: '≈−10 °C', km: 5300, note: 'En hafif candidate (≈0,26 M⊕); 2022’de bulundu.' }
    ]
  },
  galaxy: {
    label: 'Samanyolu', unit: 'milyon yıl', speedRange: [0.2, 20], speed0: 2,
    camZ: 110, galaxy: {
      radius: 50, arms: 4, particles: 7000, vFlat: 0.734, // kly/Myr
      sunR: 26, coreBH: 4.15e6
    }
  },
  free: {
    label: 'Serbest', unit: 'yıl', speedRange: [0.05, 10], speed0: 1,
    camZ: 14, bodies: [
      { name: 'Yıldız', type: 'star', mass: 1, visR: 1.1, a: 0, colA: 0xffd9a0, colB: 0xff9a3c, temp: '—', km: 0, note: 'Serbest oyun alanının merkez yıldızı.' },
      { name: 'Gezegen A', type: 'rock', mass: 4 * EARTH_M, visR: 0.35, a: 3.2, colA: 0xc98d6a, colB: 0x6e4a30, temp: '—', km: 0, note: 'Dairesel yörünge örneği.' },
      { name: 'Gezegen B', type: 'gas', mass: 0.002, visR: 0.6, a: 6.5, colA: 0x9fc8e8, colB: 0x3f6f9e, temp: '—', km: 0, note: 'Dış yörünge örneği.' }
    ]
  }
};

/* Spawn paleti — "bilinen + teori" cisimleri */
export const SPAWNS = {
  rock: { label: 'Kayaç', type: 'rock', mass: 3 * EARTH_M, visR: 0.3, colA: 0xc98d6a, colB: 0x6e4a30, temp: '—', km: 0, note: 'Kullanıcı gezegeni.' },
  gas: { label: 'Gaz devi', type: 'gas', mass: 9.5e-4, visR: 0.7, colA: 0xe3c49b, colB: 0x8a5a34, temp: '—', km: 0, note: 'Halka adayı gaz devi.' },
  ice: { label: 'Buz devi', type: 'ice', mass: 1.2e-5, visR: 0.45, colA: 0x8fc4e8, colB: 0x35608c, temp: '—', km: 0, note: 'Buz-okyanus adayı.' },
  star: { label: 'Yıldız', type: 'star', mass: 1, visR: 1.2, colA: 0xffd9a0, colB: 0xff9a3c, temp: '—', km: 0, note: 'Ana kol yıldızı.' },
  bigstar: { label: 'Ağır yıldız', type: 'star', mass: 12, visR: 1.7, colA: 0xbfd4ff, colB: 0x5a7fd4, temp: '≈20 000 K', km: 0, note: '8+ M☉: süpernova adayı (patlatılabilir).', theory: false },
  bh: { label: 'Kara delik', type: 'bh', mass: 8, visR: 0.5, colA: 0x000000, colB: 0xfbbf24, temp: '—', km: 0, note: 'Olay ufkundan kaçış yok; yakın cisimleri yutar.', real: true },
  ns: { label: 'Nötron yıldızı', type: 'ns', mass: 1.6, visR: 0.16, colA: 0xcfe8ff, colB: 0x67e8f9, temp: '≈10⁶ K', km: 12, note: 'Çay kaşığı ≈1 milyar ton; manyetik alanı 10¹⁵ gauss.', real: true },
  comet: { label: 'Kuyrukluyıldız', type: 'comet', mass: 1e-8, visR: 0.12, colA: 0xd8f4ff, colB: 0x8fd4e8, temp: '—', km: 0, note: 'Yüksek eksantriklikli yörünge; kuyruğu güneşe döner.', real: true },
  wormhole: { label: 'Solucuk (teori)', type: 'wormhole', mass: 0, visR: 0.4, colA: 0xa78bfa, colB: 0x67e8f9, temp: '—', km: 0, note: 'TEORİ: iki uçlu geçit; cisimler bir uçtan diğerine atlar.', theory: true }
};

export const THEORY = {
  darkMatter: { label: 'Karanlık madde (teori)', note: 'TEORİ: görünmez halo kütlesi; galaksi dönüş eğrisini hızlandırır.' }
};
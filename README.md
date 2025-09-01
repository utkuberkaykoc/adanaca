# 📚 Adana Lehçesi Sözlüğü

Adana'nın zengin kültür mirasını yansıtan yerel kelimeleri keşfetmenizi sağlayan interaktif sözlük uygulaması. Next.js ve modern web teknolojileri ile geliştirilmiş kapsamlı bir kültür projesi.

> **Staj Projesi**: Bu proje, 2024-2025 yaz stajı kapsamında geliştirilmiştir.

> **Demo Websitesi**: Projeyi incelemek için [adanaca.berkaykoc.net](https://adanaca.berkaykoc.net) adresini ziyaret edebilirsiniz.

## 📚 Proje Hakkında

Adana Lehçesi Sözlüğü, Adana'nın zengin kültür mirasını dijital ortamda yaşatmayı amaçlayan interaktif bir sözlük uygulamasıdır. 150'den fazla Adana lehçesi kelimesini içeren bu proje, yerel kültürün korunması ve yaygınlaştırılması için geliştirilmiştir.

## ✨ Özellikler

### 📚 Sözlük Özellikleri
- **150+ Adana Lehçesi Kelimesi**: Adana'nın yerel kelimelerini içeren kapsamlı sözlük
- **Ses Desteği**: Her kelimenin telaffuzunu dinleyebilme
- **Arama Fonksiyonu**: Kelime veya anlam arama özelliği
- **Detaylı Sayfalar**: Her kelime için özel detay sayfası

### 🎨 Kullanıcı Deneyimi
- **Modern Tasarım**: Responsive ve kullanıcı dostu arayüz
- **Türkçe Arayüz**: Tamamen Türkçe kullanıcı deneyimi
- **Responsive Tasarım**: Tüm cihazlarda mükemmel görünüm
- **Hızlı Arama**: Gerçek zamanlı filtreleme

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Adım Adım Kurulum

1. **Projeyi klonlayın**
```bash
git clone https://github.com/utkuberkaykoc/adanaca.git
cd adanaca
```

2. **Bağımlılıkları yükleyin**
```bash
npm install
```

3. **Geliştirme sunucusunu başlatın**
```bash
npm run dev
```

4. **Tarayıcıda açın**
```
http://localhost:3000
```

## 📁 Proje Yapısı

```
adanaca/
├── app/                    # Next.js App Router
│   ├── components/         # React bileşenleri
│   │   ├── AudioPlayer.tsx    # Ses oynatıcı
│   │   ├── SearchBar.tsx      # Arama çubuğu
│   │   └── WordCard.tsx       # Kelime kartı
│   ├── sozluk/[slug]/      # Dinamik kelime sayfaları
│   ├── types/              # TypeScript tip tanımları
│   ├── utils/              # Yardımcı fonksiyonlar
│   └── page.tsx            # Ana sayfa
├── data/                   # Sözlük verileri
│   └── sozluk.json        # Kelime veritabanı
└── public/audio/          # Ses dosyaları
```

## 📚 Kullanım

### Arama Yapma
- **Kelime Arama**: Üst kısımdaki arama çubuğuna kelime yazın
- **Anlam Arama**: Türkçe karşılığını yazarak arama yapın
- **Gerçek Zamanlı**: Yazdıkça sonuçlar filtrelenir

### Kelime Detayları
- **Kelime Kartı**: Ana sayfada kelime kartlarına tıklayın
- **Ses Dinleme**: Her kelime için telaffuz sesini dinleyin
- **Örnek Cümle**: Kelimenin kullanımını örnek cümlelerde görün

### Navigasyon
- **Ana Sayfa**: Tüm kelimeleri görüntüleyin
- **Detay Sayfası**: Her kelime için özel sayfa
- **Responsive**: Mobil ve masaüstünde uyumlu

## 🛠️ Teknolojiler

### Frontend
- **Next.js 15.4.5**: React tabanlı full-stack framework
- **React 19.1.0**: Kullanıcı arayüzü kütüphanesi
- **TypeScript**: Tip güvenliği ve geliştirici deneyimi
- **Tailwind CSS**: Modern CSS framework

### Geliştirme Araçları
- **ESLint**: Kod kalitesi kontrolü
- **Prettier**: Kod formatı
- **PostCSS**: CSS işleme



## 📱 Responsive Tasarım

### Ekran Boyutları
- **Desktop**: 3 sütunlu grid layout
- **Tablet**: 2 sütunlu layout
- **Mobile**: Tek sütunlu layout

### Özellikler
- **Sticky Header**: Üst kısım sabit kalır
- **Fixed Controls**: Alt butonlar sabit
- **Adaptive Grid**: Ekran boyutuna göre uyarlanır

## 🔧 Geliştirme

### Yeni Kelime Ekleme
1. `data/sozluk.json` dosyasına yeni kelime ekleyin
2. `public/audio/` klasörüne ses dosyası ekleyin
3. Kelime kartı bileşenini güncelleyin

### Örnek JSON Yapısı
```json
{
  "slug": "yeni-kelime",
  "kelime": "Yeni Kelime",
  "turkce": "Türkçe Karşılığı",
  "cumle": "Örnek cümle içinde kullanımı",
  "ses": "/audio/yeni-kelime.mp3"
}
```

### Stil Özelleştirme
- Ana stiller: `app/globals.css`
- Tailwind CSS: `tailwind.config.js`
- Responsive tasarım: Media query'ler

## 🚀 Production Build

### Build Alma
```bash
npm run build
```

### Production Sunucusu
```bash
npm start
```

## 🚀 Deployment

### Platform Seçenekleri
- **Vercel**: Next.js için optimize edilmiş platform
- **Netlify**: Statik site hosting
- **GitHub Pages**: Ücretsiz hosting
- **AWS Amplify**: AWS tabanlı hosting

### Deployment Adımları
```bash
# Build alın
npm run build

# Production sunucusunu başlatın
npm start
```

## 📊 Performans

### Optimizasyonlar
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Otomatik chunk bölme
- **Lazy Loading**: Görsel yükleme optimizasyonu
- **Bundle Analysis**: Webpack bundle analyzer

### Lighthouse Skorları
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

## 🎨 Tasarım Sistemi

### Renk Paleti
- **Primary**: #1e40af (Mavi)
- **Secondary**: #f59e0b (Turuncu)
- **Background**: #f8fafc (Açık gri)
- **Text**: #1e293b (Koyu gri)

### Tipografi
- **Font**: Inter (Google Fonts)
- **Responsive**: clamp() fonksiyonu ile
- **Hierarchy**: Başlık, alt başlık, metin

### Animasyonlar
- **Fade In**: Giriş animasyonları
- **Hover**: Kart hover efektleri
- **Transition**: Smooth geçişler

## 🤝 Katkıda Bulunma

### Geliştirme Süreci
1. Bu repository'yi fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

### Kod Standartları
- **TypeScript**: Strict mode
- **ESLint**: Kod kalitesi kontrolü
- **Prettier**: Kod formatı
- **Conventional Commits**: Commit mesajları

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için `LICENSE` dosyasına bakın.

## 📞 İletişim

- **Proje Sahibi**: Berkay Koç
- **Email**: iletisim@berkaykoc.net
- **GitHub**: github.com/utkuberkaykoc

## 🙏 Teşekkürler

Adana'nın zengin kültür mirasını dijital ortamda yaşatmak için bu projeyi geliştirdik. Tüm katkıda bulunanlara teşekkürler!

---

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

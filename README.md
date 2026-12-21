# 🍬 Karımın Boş Vakitlerinde Oynayacağı Oyun

Karımın boş vakitlerinde oynayacağı, Candy Crush tarzı bir **match-3** oyunu.

▶️ **Hemen oyna (oyun menüsü):** [https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/)

## 🎮 Oyunlar

| Oyun | Link | Tür |
|---|---|---|
| 🍬 Şeker Patlatma | [Oyna](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/seker-patlat.html) | Match-3 (Candy Crush tarzı) |
| 🐦 İsmetcan Kuş Uçurtma | [Oyna](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/kus-ucur.html) | Flappy Bird tarzı |
| 🏰 Prensesi Kurtarma: Unutulmuş Savaşçı | [Oyna](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/prenses-fw.html) | Aksiyon-RPG (Forgotten Warrior tarzı) |

*(İndirmek isterseniz herhangi bir `html` dosyasını çift tıklayıp tarayıcıda da açabilirsiniz.)*

## 🏰 Prensesi Kurtarma: Unutulmuş Savaşçı Hakkında

- **Forgotten Warrior tarzı** aksiyon-RPG (`prenses-fw.html`): Kötü büyücü **Abigor**, **Prenses Beyza**'yı kaçırdı! Prens İsmetcan kılıcıyla canavarları devirip üç diyarı aşar: **Yeşil Orman → Lanetli Bataklık → Abigor'un Kalesi**
- ⚔️ Kılıç: `X` / `J` / `K` (telefonda kırmızı ⚔ butonu) — kılıç yayı, hasar sayıları, düşman ateşini savuşturma; `← →` / `A D` koş, `Boşluk` / `↑` zıpla
- 👾 9 canavar türü (balçık, goblin, yarasa, kurt, zombi, iskelet, bataklık cadısı, karanlık şövalye, iblis) + boss **Abigor** (balta, yer sarsma dalgaları, öfkelenince hücum)
- 🎁 Ödüller: altın, yıldız (XP), kalp, Öfke İksiri (6 sn 2 kat hasar), hazine sandıkları, elmaslar — seviye atlayınca kılıç evrimleşir: Tahta → Demir → Altın → Alev Kılıcı
- 💜 Final: Abigor yenilince prenses kule tepesinden iner, prense koşar; "Prenses kurtarıldı!" ekranı ve toplam altın kaydı
- 🔊 Sesler: `ses/` klasöründeki kayıtlar ("canavarları öldürdüm" her 3 canavarda, "canım yandı" can azalınca, "paralar" sandıkta, "prensesi kurtarma zamanı" çıkış kapısında, seviye/oyunsonu) + sentez sesler; HUD'dan sessize alma
- 👑 Prens İsmetcan'ın başı `prens.png` görselinden kesilmiş `prens-kafa.png`; gövdesi, kılıcı, koşu ve saldırı animasyonları kodla çizilir
- 📱 Telefonda tam ekran, ◀ ▶ ⬆ ⚔ butonları, zoom engelleme ve otomatik güncelleme (Service Worker)
- 🗂️ Eski platform oyunu `prenses-kurtar.html` olarak duruyor

## 🐦 İsmetcan Kuş Uçurtma Hakkında

- Kuşa tıklayarak (ya da boşluk tuşuyla) kanat çırpın, boruların arasından geçin
- Her **5 boruda** seviye atlarsınız ve oyun hızlanır, boru aralıkları daralır
- Skor, seviye ve rekor HUD'da görünür; rekor tarayıcıda saklanır
- Boruya ya da yere değmek oyunu bitirir — tek tıkla yeniden deneyin
- 🖼️ Arka plan resmi: `seker-patlat/arkaplan.jpg` (ya da `.jpeg` / `.png` / `.webp`) klasöre koyulursa gökyüzünde o resim görünür; hafif bulutlar önünden süzülüp geçer, ufukta karlı dağlar yükselir. Resim yoksa mor-pembe gradyan + bulutlar + dağlar çizilir

## Oynanış

- 8×8 tahtada 6 çeşit şeker var: 🍓 🍋 🍇 🍊 🍏 🍭
- Bir şekere tıklayıp **yanındaki** şekere tıklayarak (veya sürükleyerek) yerlerini değiştirin
- Aynı şekildeki **3 veya daha fazla** şeker yan yana ya da alt alta gelirse patlar
- Patlayan şekerlerin yerine yenileri düşer — zincirleme eşleşmeler **kombo bonusu** kazandırır (İYİ! → HARİKA! → MUHTEŞEM! → EFSANE! → İNANILMAZ!)
- Geçersiz hamleler geri alınır

## Özellikler

- ⏱️ 60 saniyelik süre yarışı
- 🏆 Rekor skoru tarayıcıda saklanır (localStorage)
- 🔄 Hamle kalmadığında tahta otomatik karıştırılır
- 🔊 Web Audio API ile ses efektleri (komboda ses tonu yükselir) + sessize alma
- 📱 Dokunmatik destekli, mobil uyumlu (otomatik ölçekleme)
- ✨ Tamamen CSS animasyonlu akış, yükseliş ve patlama efektleri
- 🔌 Tek dosya — sunucu, kütüphane veya kurulum gerektirmez

## Teknolojiler

Saf **HTML + CSS + JavaScript** (vanilla, tek dosya ~14 KB).

---

*Sevgiyle yapıldı 💜*

# 🍬 Karımın Boş Vakitlerinde Oynayacağı Oyun

Karımın boş vakitlerinde oynayacağı, Candy Crush tarzı bir **match-3** oyunu.

▶️ **Hemen oyna (oyun menüsü):** [https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/)

## 🎮 Oyunlar

| Oyun | Link | Tür |
|---|---|---|
| 🍬 Şeker Patlatma | [Oyna](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/seker-patlat.html) | Match-3 (Candy Crush tarzı) |
| 🐦 İsmetcan Kuş Uçurtma | [Oyna](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/kus-ucur.html) | Flappy Bird tarzı |
| 🏰 Prensesi Kurtarma | [Oyna](https://cisko-lab.github.io/karimin-bos-vakitlerinde-oynayacagi-oyun/prenses-kurtar.html) | Platform oyunu |

*(İndirmek isterseniz herhangi bir `html` dosyasını çift tıklayıp tarayıcıda da açabilirsiniz.)*

## 🏰 Prensesi Kurtarma Hakkında

- Kötü cadı **Prenses Beyza**'yı kuleye kapatmış! Prens İsmetcan'ı koşturup zıplatarak 5 bölümü aş; kalenin önüne varınca prenses kule tepesinden aşağı iner ve onu kurtarırsın
- Ok tuşları / A-D ile koş, Boşluk / Yukarı ok ile zıpla; telefonda ekrandaki ◀ ▶ ve ⬆ butonları (oyun alanına dokunmak da zıplatır)
- Dikenlere, yaratıklara ve çukurlara dikkat — 3 kalbin var; yaratıkların üstüne basarak ezebilirsin
- 💎 Elmasları topla, kalenin önüne varınca prenses kule tepesinden aşağı iner ve bölüm tamamlanır; ilerlemen tarayıcıda saklanır
- 👑 Prens İsmetcan'ın başı `prens.png` görselinden kesilmiş `prens-kafa.png`; gövdesi, koşarken sallanan kolları ve zıplama pozları kodla çizilir
- 🔊 Ses efektleri Web Audio ile çalınır (bölüm sonu ve ölümde `ses/` klasöründeki kayıtlar, diğerlerinde sentez ses) + HUD'dan sessize alma
- 📱 Telefonda tam ekran, zoom engelleme ve otomatik güncelleme (Service Worker)

## 🐦 İsmetcan Kuş Uçurtma Hakkında

- Kuşa tıklayarak (ya da boşluk tuşuyla) kanat çırpın, boruların arasından geçin
- Her **5 boruda** seviye atlarsınız ve oyun hızlanır, boru aralıkları daralır
- Skor, seviye ve rekor HUD'da görünür; rekor tarayıcıda saklanır
- Boruya ya da yere değmek oyunu bitirir — tek tıkla yeniden deneyin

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

# AcroWeb Studio

PDF sayfaları ve metinleri üzerinde çalışmak için tarayıcı arayüzü.

[![Browser tests](https://github.com/jeepo03/acro-web-studio/actions/workflows/tests.yml/badge.svg)](https://github.com/jeepo03/acro-web-studio/actions/workflows/tests.yml)

[Canlı demo](https://jeepo03.github.io/acro-web-studio/) · [Tanıtım videosu](./demo/tanitim.mp4) · [English](#english)

![AcroWeb Studio arayüzü](./screenshots/preview.png)

## Kullanım

1. PDF Dosyası Aç ile bir belge seçin veya Örnek PDF Oluştur düğmesini kullanın.
2. Sayfa küçük resimleri ve ileri/geri düğmeleriyle sayfalar arasında geçin.
3. Metin ve sayfa araçlarını kullanın. PDF İndir ile çıktıyı alın.

### Örnek senaryo

Örnek PDF oluşturun, ikinci sayfaya geçin ve yakınlaştırma düğmelerini deneyin.

### Yerelde çalıştırma

`index.html` dosyasını tarayıcıda açın. Yerel sunucu için Node.js 22 ile aşağıdaki komutları kullanabilirsiniz.

```bash
npm ci
npm start
```

Ardından `http://127.0.0.1:4173` adresini açın. Bazı harici kütüphaneler için internet bağlantısı gerekebilir.

### Testler

```bash
npx playwright install chromium
npm test
```

Test kapsamı İki sayfalı örnek belgenin açılması ve sayfa geçişleri; yakınlaştırma düzeyinin değişmesi. Testler Chromium üzerinde çalışır. Mevcut Chrome kurulumu için isteğe bağlı `CHROME_PATH` ortam değişkenini kullanabilirsiniz. GitHub Actions testleri her push ve pull request sırasında çalıştırır.

### Değişiklik geçmişi

[CHANGELOG.md](./CHANGELOG.md)

## English

A browser interface for working with PDF pages and text. Open `index.html` in a browser, or run `npm ci` followed by `npm start` and visit `http://127.0.0.1:4173`. Some external libraries may require an internet connection.

Install Chromium with `npx playwright install chromium` and run `npm test` for the browser tests. The repository includes a silent [demo video](./demo/tanitim.mp4) and [changelog](./CHANGELOG.md).

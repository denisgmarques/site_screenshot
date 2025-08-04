const puppeteerExtra = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const express = require('express');

puppeteerExtra.use(StealthPlugin());

const app = express();
const port = 3000;

app.get('/screenshot', async (req, res) => {
  const url = req.query.url;
  if (!url) {
    return res.status(400).send('Missing url parameter');
  }

  let browser;
  try {
    browser = await puppeteerExtra.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    
    const context = browser.defaultBrowserContext();
    await context.overridePermissions('https://www.windy.com', ['geolocation']);

    const page = await browser.newPage();
    await page.setGeolocation({ latitude: -26.207, longitude: -48.610 });
    await page.emulateTimezone('America/Sao_Paulo');

    // Define user agent para navegador comum
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
    );

    // Navega para a URL
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });

    // Espera o seletor que indica o carregamento dos dados de vento (exemplo)
    await page.waitForSelector('.wind-widget', { timeout: 10000 }).catch(() => {
      // Caso não ache o seletor, continua mesmo assim
    });

    // Espera um tempo extra para garantir dados atualizados
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Tira screenshot
    const screenshotBuffer = await page.screenshot({ type: 'png' });

    // Fecha browser
    await browser.close();

    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': 'inline; filename="screenshot.png"',
    });

    res.send(screenshotBuffer);

    // Converte para base64 e retorna JSON
    // const base64Image = screenshotBuffer.toString('base64');
    // res.json({ screenshot: `data:image/png;base64,${base64Image}` });

  } catch (error) {
    if (browser) await browser.close();
    console.error('Error taking screenshot:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Screenshot service running at http://localhost:${port}`);
});

const express = require('express');
const puppeteer = require('puppeteer');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/screenshot', async (req, res) => {
  const targetUrl = req.query.url;

  if (!targetUrl) {
    return res.status(400).json({ error: 'Missing "url" query parameter' });
  }

  try {
    const browser = await puppeteer.launch({
      headless: 'new', // Use true se estiver em ambiente de produção
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 30000 });

    const screenshotBuffer = await page.screenshot({ type: 'png' });

    await browser.close();

    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': 'inline; filename="screenshot.png"',
    });
    res.send(screenshotBuffer);
  } catch (err) {
    console.error('Error taking screenshot:', err);
    res.status(500).json({ error: 'Failed to capture screenshot' });
  }
});

app.listen(PORT, () => {
  console.log(`Screenshot service running on http://localhost:${PORT}`);
});

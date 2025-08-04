import puppeteerExtra from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { IScreenshotService, ScreenshotOptions } from './screenshot-service.interface';

puppeteerExtra.use(StealthPlugin());

export class PuppeteerScreenshotService implements IScreenshotService {
  public async takeScreenshot(options: ScreenshotOptions): Promise<Buffer> {
    let browser;
    try {
      browser = await puppeteerExtra.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });

      const context = browser.defaultBrowserContext();
      await context.overridePermissions(options.url, ['geolocation']);

      const page = await browser.newPage();
      await page.setGeolocation({ latitude: -26.207, longitude: -48.610 });
      await page.emulateTimezone('America/Sao_Paulo');

      await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
      );

      await page.goto(options.url, { waitUntil: 'networkidle2', timeout: 30000 });

      await page.waitForSelector('.wind-widget', { timeout: 10000 }).catch(() => {
        // Continue even if the selector is not found
      });

      await new Promise(resolve => setTimeout(resolve, 1000));

      const screenshotBuffer = await page.screenshot({ type: 'png' }) as Buffer;

      await browser.close();

      return screenshotBuffer;
    } catch (error) {
      if (browser) await browser.close();
      throw error;
    }
  }
}

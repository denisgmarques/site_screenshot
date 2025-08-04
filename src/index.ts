import express from 'express';
import { createScreenshotController } from './screenshot-controller';
import { PuppeteerScreenshotService } from './screenshot-service';

const app = express();
const port = 3000;

const screenshotService = new PuppeteerScreenshotService();
const screenshotController = createScreenshotController(screenshotService);

app.get('/screenshot', screenshotController);

app.listen(port, () => {
  console.log(`Screenshot service running at http://localhost:${port}`);
});

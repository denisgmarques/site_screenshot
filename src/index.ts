import express from 'express';
import { screenshotController } from './screenshot-controller';

const app = express();
const port = 3000;

app.get('/screenshot', screenshotController);

app.listen(port, () => {
  console.log(`Screenshot service running at http://localhost:${port}`);
});

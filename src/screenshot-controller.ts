import { Request, Response } from 'express';
import { takeScreenshot } from './screenshot-service';

export const screenshotController = async (req: Request, res: Response) => {
  const url = req.query.url as string;
  if (!url) {
    return res.status(400).send('Missing url parameter');
  }

  try {
    const screenshotBuffer = await takeScreenshot(url);

    res.set({
      'Content-Type': 'image/png',
      'Content-Disposition': 'inline; filename="screenshot.png"',
    });

    res.send(screenshotBuffer);
  } catch (error) {
    console.error('Error taking screenshot:', error);
    res.status(500).json({ error: (error as Error).message });
  }
};

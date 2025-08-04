export interface ScreenshotOptions {
  url: string;
}

export interface IScreenshotService {
  takeScreenshot(options: ScreenshotOptions): Promise<Buffer>;
}

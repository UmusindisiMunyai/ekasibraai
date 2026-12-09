
export class NeighbourhoodScene {
  private canvas: HTMLCanvasElement;
  private context: CanvasRenderingContext2D;

  private backgroundImage: HTMLImageElement | null = null;
  private foregroundImage: HTMLImageElement | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;

    const context = canvas.getContext('2d');

    if (!context) {
      throw new Error('Could not initialise the game canvas.');
    }

    this.context = context;

    this.resize();
    window.addEventListener('resize', this.resize);
  }

  private resize = (): void => {
    const { width, height } = this.canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;

    this.canvas.width = width * pixelRatio;
    this.canvas.height = height * pixelRatio;

    this.context.setTransform(
      pixelRatio,
      0,
      0,
      pixelRatio,
      0,
      0
    );

    this.drawScene();
  };

  private async loadImage(imagePath: string): Promise<HTMLImageElement> {
    const image = new Image();

    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();

      image.onerror = () => {
        reject(new Error(`Could not load image: ${imagePath}`));
      };

      image.src = imagePath;
    });

    return image;
  }

  async loadBackground(imagePath: string): Promise<void> {
    this.backgroundImage = await this.loadImage(imagePath);
    this.drawScene();
  }

  async loadForeground(imagePath: string): Promise<void> {
    this.foregroundImage = await this.loadImage(imagePath);
    this.drawScene();
  }

  private drawScene(): void {
    const { width, height } = this.canvas.getBoundingClientRect();

    this.context.clearRect(0, 0, width, height);

    if (this.backgroundImage) {
      this.drawImageCover(this.backgroundImage, width, height);
    }

    if (this.foregroundImage) {
      this.drawImageCover(this.foregroundImage, width, height);
    }
  }

  private drawImageCover(
    image: HTMLImageElement,
    width: number,
    height: number
  ): void {
    const scale = Math.max(
      width / image.width,
      height / image.height
    );

    const drawWidth = image.width * scale;
    const drawHeight = image.height * scale;

    const x = (width - drawWidth) / 2;
    const y = (height - drawHeight) / 2;

    this.context.drawImage(image, x, y, drawWidth, drawHeight);
  }
}
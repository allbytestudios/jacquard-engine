/** A picture as SVG markup (which must have a width and height) or a URL. */
export type ImageSource = { svg: string } | { url: string };
/** Mono audio samples from -1 to 1, or an encoded file such as MP3 or WAV. */
export type SoundSource = { samples: Float32Array; sampleRate: number } | { file: ArrayBuffer };

export interface AssetManifest {
  images: Record<string, ImageSource>;
  sounds: Record<string, SoundSource>;
}

/** Looks up a game's graphics and sounds by name, so replacements can slot in without changing the game. */
export class AssetLibrary {
  private readonly images = new Map<string, HTMLCanvasElement>();

  private constructor(private readonly manifest: AssetManifest) {}

  /** `scale` draws the pictures larger than their stated size, to stay sharp on high-density screens. It can differ for each picture. */
  static async load(manifest: AssetManifest, scale: number | ((name: string) => number) = 2): Promise<AssetLibrary> {
    const library = new AssetLibrary(manifest);
    await Promise.all(
      Object.entries(manifest.images).map(async ([name, source]) => {
        library.images.set(name, await decodeImage(name, source, typeof scale === "number" ? scale : scale(name)));
      }),
    );
    return library;
  }

  image(name: string): HTMLCanvasElement {
    const image = this.images.get(name);
    if (!image) throw new Error(`No image named "${name}"`);
    return image;
  }

  get sounds(): Readonly<Record<string, SoundSource>> {
    return this.manifest.sounds;
  }
}

async function decodeImage(name: string, source: ImageSource, scale: number): Promise<HTMLCanvasElement> {
  const image = new Image();
  image.src = "svg" in source ? `data:image/svg+xml,${encodeURIComponent(source.svg)}` : source.url;
  try {
    await image.decode();
  } catch (cause) {
    throw new Error(`Could not load image "${name}"`, { cause });
  }
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth * scale;
  canvas.height = image.naturalHeight * scale;
  canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

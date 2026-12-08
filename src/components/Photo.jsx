import photos from '../photos.json';

/* Photo: an <img> that lets the browser pick a file sized for its slot.
   `src` is the original, as asset('img/name.jpg') gives it. scripts/images.mjs makes the
   smaller WebP copies, and src/photos.json says which widths exist.
   `sizes` tells the browser how wide the photo is shown, for example "(max-width: 700px) 100vw, 50vw".
   Photos load lazily unless told otherwise; pass loading="eager" for one at the top of a page. */
export function Photo({ src, sizes = '(max-width: 700px) 100vw, 50vw', loading = 'lazy', alt = '', ...rest }) {
  const at = src.lastIndexOf('assets/');
  const key = src.slice(at + 'assets/'.length);
  const info = photos[key];
  if (at < 0 || !info || !info.widths.length) return <img src={src} alt={alt} loading={loading} decoding="async" {...rest} />;
  const stem = `${src.slice(0, at)}assets/img/r/${key.slice('img/'.length).replace(/\.\w+$/, '')}`;
  const srcSet = [...info.widths.map((w) => `${stem}-${w}.webp ${w}w`), `${src} ${info.width}w`].join(', ');
  return <img src={src} srcSet={srcSet} sizes={sizes} alt={alt} loading={loading} decoding="async" {...rest} />;
}

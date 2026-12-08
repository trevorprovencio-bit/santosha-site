import { useEffect, useRef, useState } from 'react';
import { Photo } from './Photo.jsx';
import { cx } from './util.js';

/* Hero: page opener. layout split (text beside photo) | overlay (text on a scrimmed photo). */
export function Hero({ layout = 'split', eyebrow, title, titleAs: Title = 'h1', titleStyle = 'display-xl', lead, actions, children,
  image, imageAlt = '', video, videoPoster, videoLabel, credit, className }) {
  const vref = useRef(null);
  // Don't start (or download) the video for visitors who asked for less motion or less data.
  // They see the poster and can press Play.
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    || !!(navigator.connection && navigator.connection.saveData);
  const [paused, setPaused] = useState(reduce);

  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    v.muted = true;
    if (!reduce) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => setPaused(true)); }
  }, [video]);

  function togglePause() {
    const v = vref.current;
    if (!v) return;
    if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); }
  }

  const text = (
    <div className="sn-hero__text">
      {eyebrow ? <p className="sn-hero__eyebrow eyebrow">{eyebrow}</p> : null}
      <Title className={cx('sn-hero__title', titleStyle)}>{title}</Title>
      {lead ? <p className="sn-hero__lead lead">{lead}</p> : null}
      {actions || children ? <div className="sn-hero__actions">{actions || children}</div> : null}
    </div>
  );
  const img = video
    ? <video ref={vref} className="sn-hero__img" src={video} poster={videoPoster || image} muted loop playsInline autoPlay={!reduce} preload={reduce ? 'none' : 'auto'} aria-hidden="true" tabIndex={-1} />
    : (image ? <Photo className="sn-hero__img" src={image} alt={imageAlt} sizes="(max-width: 860px) 100vw, 50vw" loading="eager" fetchPriority="high" /> : null);
  const pause = video ? (
    <button type="button" className="sn-hero__pause label" onClick={togglePause} aria-label={paused ? 'Play background video' : 'Pause background video'}>
      {paused ? 'Play' : 'Pause'}
    </button>
  ) : null;

  return (
    <section className={cx('sn-hero', `sn-hero--${layout}`, video && 'sn-hero--video', layout === 'overlay' && 'sn-onband', className)}
      aria-label={video && videoLabel ? videoLabel : undefined}>
      {layout === 'overlay' ? (
        <>
          {img && <div className="sn-hero__media">{img}</div>}
          <div className="sn-hero__inner">{text}</div>
          {credit ? <p className="sn-hero__credit caption">{credit}</p> : null}
          {pause}
        </>
      ) : (
        <>
          <div className="sn-hero__inner">{text}</div>
          <figure className="sn-hero__media">
            {img}
            {credit ? <figcaption className="caption">{credit}</figcaption> : null}
            {pause}
          </figure>
        </>
      )}
    </section>
  );
}

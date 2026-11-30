import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';

const timing = {
  watch: [900, 950, 1450, 900, 850, 1650, 1550],
  search: [850, 1450, 2000],
  seek: [1150, 850, 2000],
  brightness: [900, 650, 1600],
  wifi: [700, 650, 800, 1400],
  dmg: [800, 650, 1400],
  brew: [800, 650, 1400],
  update: [800, 650, 1400],
};

type Playback = 'ready' | 'playing' | 'paused' | 'static';

const DemoMedia = createContext(false);

export function DemoImage({ src, ...props }: ComponentProps<'img'>) {
  const requested = useContext(DemoMedia);
  return <img {...props} src={requested ? src : undefined} />;
}

const watchActions = [
  '리모컨으로 살펴보기', '오른쪽으로 이동', 'YouTube 열기',
  '영상 고르기', '영상이 열렸어요', '재생', '음량 올리기',
];

interface DemoProps {
  name: keyof typeof timing;
  title: string;
  description: string;
  caption: string;
  className?: string;
  children: ReactNode;
}

export function Demo({ name, title, description, caption, className = '', children }: DemoProps) {
  const frames = timing[name];
  const stage = useRef<HTMLDivElement>(null);
  const toggle = useRef(() => {});
  const immediateMedia = name === 'watch';
  const [mediaRequested, setMediaRequested] = useState(immediateMedia);
  const [mediaReady, setMediaReady] = useState(immediateMedia);
  const [frame, setFrame] = useState<{ step: number; playback: Playback; paused: boolean }>(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return { step: reduceMotion ? frames.length - 1 : 0, playback: reduceMotion ? 'static' : 'ready', paused: false };
  });

  useEffect(() => {
    const element = stage.current;
    if (!element || mediaRequested) return;
    if (!('IntersectionObserver' in window)) {
      setMediaRequested(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setMediaRequested(true);
      observer.disconnect();
    }, { rootMargin: '180px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [mediaRequested]);

  useEffect(() => {
    const element = stage.current;
    if (immediateMedia || !mediaRequested || !element) return;
    let active = true;
    const images = Array.from(element.querySelectorAll<HTMLImageElement>('img[src]'));
    // Start the demonstration once its deferred frames are ready to display.
    void Promise.allSettled(images.map(image => image.decode())).then(() => {
      if (active) setMediaReady(true);
    });
    return () => { active = false; };
  }, [immediateMedia, mediaRequested]);

  useEffect(() => {
    const element = stage.current;
    if (!element || !mediaReady) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let paused = false;
    let entering = false;
    let timer = 0;
    let step = 0;
    let remaining = frames[0];
    let deadline = 0;
    let playback: Playback = 'ready';
    let observer: IntersectionObserver | undefined;
    let previousOffset: number | undefined;

    function show(state: Playback) {
      playback = state;
      setFrame({ step, playback, paused });
    }

    function stopTimer() {
      window.clearTimeout(timer);
      timer = 0;
      entering = false;
    }

    function sync() {
      if (motion.matches) return;
      if (!visible || document.hidden) {
        stopTimer();
        step = 0;
        remaining = frames[0];
        show(paused ? 'paused' : 'ready');
        return;
      }
      if (paused) {
        if (timer && !entering) remaining = Math.max(0, deadline - performance.now());
        stopTimer();
        show('paused');
        return;
      }
      if (timer) return;
      if (playback === 'ready') {
        // A brief wait prevents playback while scrolling past the demo.
        entering = true;
        timer = window.setTimeout(() => {
          timer = 0;
          entering = false;
          show('playing');
          sync();
        }, 220);
        return;
      }
      show('playing');
      deadline = performance.now() + remaining;
      timer = window.setTimeout(() => {
        timer = 0;
        step = (step + 1) % frames.length;
        remaining = frames[step];
        sync();
      }, remaining);
    }

    function reset() {
      stopTimer();
      paused = false;
      step = motion.matches ? frames.length - 1 : 0;
      remaining = frames[step];
      show(motion.matches ? 'static' : 'ready');
      sync();
    }

    function observe() {
      if (!element || !('IntersectionObserver' in window)) return;
      const header = document.querySelector<HTMLElement>('.header');
      const offset = header && getComputedStyle(header).position === 'sticky' ? header.offsetHeight : 0;
      if (offset === previousOffset) return;
      previousOffset = offset;
      observer?.disconnect();
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.55;
        sync();
      }, { rootMargin: '-' + offset + 'px 0px 0px', threshold: [0, 0.55] });
      observer.observe(element);
    }

    toggle.current = () => {
      paused = !paused;
      sync();
    };
    reset();
    observe();
    window.addEventListener('resize', observe);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', reset);
    return () => {
      stopTimer();
      observer?.disconnect();
      window.removeEventListener('resize', observe);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', reset);
    };
  }, [frames, mediaReady]);

  useEffect(() => {
    const video = stage.current?.querySelector('video');
    if (!video) return;
    if (frame.playback === 'playing' && frame.step >= 5) {
      if (video.paused) void video.play().catch(() => {});
    } else {
      video.pause();
      if (frame.step === 0 && video.currentTime) video.currentTime = 0;
    }
  }, [frame.playback, frame.step]);

  const staticMode = frame.playback === 'static';
  const stageClass = 'demo-stage demo-' + name;
  const action = frame.paused ? '계속 재생' : '일시 정지';
  const stageContents = (step: number) => (
    <DemoMedia.Provider value={mediaRequested}>
      {children}
      {name === 'watch' && <p className="watch-action" key={step} aria-hidden="true">{watchActions[step]}</p>}
    </DemoMedia.Provider>
  );
  return (
    <figure className={['demo', className, staticMode && 'demo-static'].filter(Boolean).join(' ')}
      data-demo={name} data-playback={frame.playback}>
      {staticMode && <div className={stageClass + ' demo-start'} data-step={0} aria-hidden="true">{stageContents(0)}</div>}
      <div ref={stage} className={stageClass} data-step={frame.step} role="img" aria-label={description}>
        {stageContents(frame.step)}
      </div>
      <figcaption className="demo-caption">
        <span>{staticMode ? '시작과 결과' : caption}</span>
        <button className="demo-control" type="button" hidden={staticMode} disabled={!mediaReady}
          aria-label={title + ' 데모 ' + action} onClick={() => toggle.current()}>{action}</button>
      </figcaption>
    </figure>
  );
}

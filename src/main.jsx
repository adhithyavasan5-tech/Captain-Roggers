import React, { useEffect, useId, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const MEDIA = `${import.meta.env.BASE_URL}media/`;
const LINKS = {
  instagram: 'https://www.instagram.com/hht__adhithya__18?gwpx=emR0and4ZXB3cWY0',
  linkedin: 'https://www.linkedin.com/in/adhithyavasan-r?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  portfolio: 'https://profectional-portfolio-two.vercel.app/'
};
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Shield({ small = false }) {
  const id = useId().replace(/:/g, '');
  const gradient = (name) => `${id}-${name}`;
  return <svg className={small ? 'shield-svg small' : 'shield-svg'} viewBox="0 0 200 200" aria-hidden="true">
    <defs>
      <linearGradient id={gradient('rim')} x1=".15" y1=".05" x2=".88" y2=".95"><stop stopColor="#f5fbff"/><stop offset=".16" stopColor="#8996a4"/><stop offset=".32" stopColor="#e9f1f8"/><stop offset=".58" stopColor="#586675"/><stop offset=".8" stopColor="#dbe5ee"/><stop offset="1" stopColor="#3c4856"/></linearGradient>
      <linearGradient id={gradient('steel')} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fff"/><stop offset=".28" stopColor="#c6d0da"/><stop offset=".58" stopColor="#728092"/><stop offset=".78" stopColor="#e6edf3"/><stop offset="1" stopColor="#697583"/></linearGradient>
      <radialGradient id={gradient('red')} cx="34%" cy="24%" r="82%"><stop stopColor="#ff9690"/><stop offset=".28" stopColor="#d52f3b"/><stop offset=".72" stopColor="#a51525"/><stop offset="1" stopColor="#490912"/></radialGradient>
      <radialGradient id={gradient('blue')} cx="32%" cy="24%" r="88%"><stop stopColor="#70c8ff"/><stop offset=".27" stopColor="#1766a7"/><stop offset=".68" stopColor="#07376d"/><stop offset="1" stopColor="#03182f"/></radialGradient>
      <linearGradient id={gradient('gloss')} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" stopOpacity=".62"/><stop offset=".48" stopColor="#e8f6ff" stopOpacity=".1"/><stop offset="1" stopColor="#000" stopOpacity=".28"/></linearGradient>
      <linearGradient id={gradient('star')} x1=".15" y1="0" x2=".85" y2="1"><stop stopColor="#fff"/><stop offset=".45" stopColor="#eff6fc"/><stop offset="1" stopColor="#83909f"/></linearGradient>
      <clipPath id={gradient('face')}><circle cx="100" cy="100" r="87"/></clipPath>
      <filter id={gradient('shadow')} x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/><feOffset dy="3" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".55"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter={`url(#${gradient('shadow')})`}>
      <circle cx="100" cy="100" r="96" fill={`url(#${gradient('rim')})`} stroke="#202a35" strokeWidth="2"/>
      <circle cx="100" cy="100" r="88" fill="#6c111b" stroke="#f5f8fb" strokeOpacity=".72" strokeWidth="1.5"/>
      <circle cx="100" cy="100" r="82" fill={`url(#${gradient('red')})`} stroke="#4a1018" strokeWidth="2"/>
      <circle cx="100" cy="100" r="65" fill={`url(#${gradient('steel')})`} stroke="#4d5966" strokeWidth="2"/>
      <circle cx="100" cy="100" r="53" fill="#747f8d" stroke="#f4f7fa" strokeOpacity=".8" strokeWidth="1.5"/>
      <circle cx="100" cy="100" r="48" fill={`url(#${gradient('blue')})`} stroke="#10283d" strokeWidth="2"/>
      <path d="m100 59 10.7 28.1 29.9.8-23.5 18.5 8.7 29.1-25.8-17.2-25.8 17.2 8.7-29.1-23.5-18.5 29.9-.8L100 59Z" fill={`url(#${gradient('star')})`} stroke="#fff" strokeOpacity=".88" strokeWidth="1.8" strokeLinejoin="round"/>
      <path d="M100 62 105 89 100 96 95 89Z" fill="#fff" fillOpacity=".66"/>
      <g clipPath={`url(#${gradient('face')})`} pointerEvents="none">
        <path d="M14 85C39 39 80 19 130 27c24 4 44 18 58 37-40-25-95-26-174 21Z" fill="#fff" fillOpacity=".17"/>
        <ellipse cx="71" cy="37" rx="56" ry="14" transform="rotate(-28 71 37)" fill="#fff" fillOpacity=".1"/>
        <circle cx="100" cy="100" r="86" fill={`url(#${gradient('gloss')})`} opacity=".48"/>
      </g>
      <circle cx="100" cy="100" r="92" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1"/>
      <circle cx="100" cy="100" r="78" fill="none" stroke="#ffb2ad" strokeOpacity=".22" strokeWidth="1"/>
      <circle cx="100" cy="100" r="59" fill="none" stroke="#fff" strokeOpacity=".58" strokeWidth="1"/>
      <circle cx="100" cy="100" r="45" fill="none" stroke="#a5d7ff" strokeOpacity=".32" strokeWidth="1"/>
    </g>
  </svg>;
}

function SocialIcon({ name }) {
  if (name === 'instagram') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.7" r=".8" className="icon-fill"/></svg>;
  if (name === 'linkedin') return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M5.2 8.6H2.3V21h2.9V8.6ZM3.75 2.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM21.7 13.9c0-3.7-2-5.5-4.7-5.5a4.1 4.1 0 0 0-3.7 2v-1.8h-2.9V21h2.9v-6.1c0-1.6.3-3.2 2.3-3.2s2.1 1.9 2.1 3.3V21h2.9l1.1-7.1Z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
}

function Backdrop({ src, className = '' }) {
  return <div className={`scene-bg image-bg ${className}`} style={{ backgroundImage: `url("${MEDIA}${src}")` }} aria-hidden="true" />;
}

function SceneText({ title, children, className = '' }) {
  return <div className={`scene-copy ${className}`}>
    <h2>{title}</h2>{children}
  </div>;
}

function App() {
  const [teaserDone, setTeaserDone] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [shieldLaunched, setShieldLaunched] = useState(false);
  const audioRef = useRef(null);
  const loadingVideo = useRef(null);
  const serumVideo = useRef(null);
  const endgameVideo = useRef(null);
  const returnVideo = useRef(null);
  const audioMode = useRef(false);
  const shieldTimer = useRef(null);

  const enableSound = () => {
    if (activeVideo === 'endgame') return;
    setSoundEnabled(true);
    const video = activeVideo === 'return' ? returnVideo.current : activeVideo === 'serum' ? serumVideo.current : activeVideo === 'endgame' ? endgameVideo.current : (!teaserDone ? loadingVideo.current : null);
    if ((video === loadingVideo.current || video === returnVideo.current) && video) {
      video.muted = false;
      video.volume = 0.72;
      video.play().catch(() => {});
      return;
    }
    const audio = audioRef.current;
    if (!video || !audio) return;
    const source = video.currentSrc || video.src;
    audio.pause();
    if (audio.src !== source) {
      audio.src = source;
      audio.addEventListener('loadedmetadata', () => {
        audio.currentTime = video.currentTime;
        audio.volume = 0.72;
        audio.play().catch(() => {});
      }, { once: true });
      audio.load();
    } else {
      if (Math.abs(audio.currentTime - video.currentTime) > 0.15) audio.currentTime = video.currentTime;
      audio.volume = 0.72;
      audio.play().catch(() => {});
    }
  };

  const finishIntro = () => {
    loadingVideo.current?.pause();
    setTeaserDone(true);
  };

  useEffect(() => {
    audioMode.current = soundEnabled;
    if (loadingVideo.current && !teaserDone) loadingVideo.current.muted = !soundEnabled;
    if (returnVideo.current) {
      returnVideo.current.muted = !soundEnabled;
      returnVideo.current.volume = soundEnabled ? 0.72 : 0;
    }
    if (!soundEnabled && audioRef.current) {
      gsap.to(audioRef.current, { volume: 0, duration: 0.12, overwrite: true, onComplete: () => audioRef.current?.pause() });
    }
  }, [soundEnabled, teaserDone]);

  useEffect(() => {
    if (teaserDone) {
      const timeout = window.setTimeout(() => document.querySelector('#opening')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }), 1600);
      return () => window.clearTimeout(timeout);
    }
  }, [teaserDone]);

  useEffect(() => {
    const video = returnVideo.current;
    if (!video) return;
    let started = false;
    const mobilePlayback = window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return;
      started = true;
      setActiveVideo('return');
      if (audioRef.current) {
        gsap.to(audioRef.current, { volume: 0, duration: 0.18, overwrite: true, onComplete: () => audioRef.current?.pause() });
      }
      if (mobilePlayback) {
        video.muted = !audioMode.current;
        video.volume = audioMode.current ? 0.72 : 0;
        video.play().catch(() => {
          video.muted = true;
          video.volume = 0;
          video.play().catch(() => {});
          if (audioMode.current) setSoundEnabled(false);
        });
        observer.disconnect();
        return;
      }
      video.muted = false;
      video.volume = 0.72;
      video.play().then(() => {
        if (!video.muted) setSoundEnabled(true);
      }).catch(() => {
        video.muted = true;
        video.volume = 0;
        video.play().catch(() => {});
      });
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const useNativeScroll = window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches;
    const lenis = useNativeScroll ? null : new Lenis({ duration: 1.25, smoothWheel: true, wheelMultiplier: 0.85, touchMultiplier: 1.15 });
    let raf;
    const tick = (time) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    if (lenis) {
      raf = requestAnimationFrame(tick);
      lenis.on('scroll', ScrollTrigger.update);
    }
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.cinema-section').forEach((section) => {
        const bg = section.querySelector('.scene-bg, .scene-video');
        const copy = section.querySelector('.scene-copy');
        if (bg && !section.querySelector('.scene-video')) gsap.fromTo(bg, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.2 } });
        if (copy) gsap.fromTo(copy, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none reverse' } });
      });
      gsap.to('.chapter-progress span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.floating-shield', { y: -18, rotate: 7, ease: 'sine.inOut', repeat: -1, yoyo: true, duration: 3.2 });
    });
    return () => { ctx.revert(); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  useEffect(() => {
    const cleanups = [];
    const configureVideo = (video) => {
      if (!video) return;
      const section = video.closest('.video-scene');
      const cues = [...section.querySelectorAll('[data-video-cue]')];
      let trigger;
      let pendingTime = null;
      let disposed = false;
      let previousProgress = null;
      let previousStamp = 0;
      let audioDirection = 0;
      let desiredAudioTime = 0;
      let idleTimer = null;
      const kind = video.dataset.sceneVideo;
      const audio = audioRef.current;
      const blurredCanvas = section.querySelector('.video-blur-bg');
      const drawBlurredFrame = () => {
        if (!blurredCanvas || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
        const rect = section.getBoundingClientRect();
        const ratio = window.devicePixelRatio || 1;
        const width = Math.max(1, Math.round(rect.width * ratio));
        const height = Math.max(1, Math.round(rect.height * ratio));
        if (blurredCanvas.width !== width || blurredCanvas.height !== height) { blurredCanvas.width = width; blurredCanvas.height = height; }
        const context = blurredCanvas.getContext('2d');
        const scale = Math.max(width / video.videoWidth, height / video.videoHeight);
        const drawWidth = video.videoWidth * scale;
        const drawHeight = video.videoHeight * scale;
        context.drawImage(video, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
      };
      const resizeObserver = new ResizeObserver(drawBlurredFrame);
      resizeObserver.observe(section);

      const showCue = (progress) => {
        const active = kind === 'serum'
          ? (progress < 0.54 ? 'promise' : 'warning')
          : (progress < 0.24 ? 'worthy' : progress < 0.5 ? 'hammer' : progress < 0.76 ? 'thanos' : 'legacy');
        cues.forEach((cue) => cue.classList.toggle('is-active', cue.dataset.videoCue === active));
      };
      const seekTo = (time) => {
        if (disposed || !Number.isFinite(time)) return;
        const target = Math.max(0, Math.min(video.duration || 0, time));
        if (video.seeking) { pendingTime = target; return; }
        if (Math.abs(video.currentTime - target) < 0.045) return;
        pendingTime = null;
        video.currentTime = target;
      };
      const onSeeked = () => {
        drawBlurredFrame();
        if (pendingTime === null || disposed) return;
        const target = pendingTime;
        pendingTime = null;
        if (Math.abs(video.currentTime - target) >= 0.045) video.currentTime = target;
      };
      const onTimeUpdate = () => {
        if (audioMode.current && Number.isFinite(video.duration) && video.duration > 0) showCue(video.currentTime / video.duration);
      };
      const startAudioPlayback = (time = video.currentTime) => {
        if (!audio || !audioMode.current || kind === 'endgame') return;
        desiredAudioTime = time;
        const source = video.currentSrc || video.src;
        const playAtPosition = () => {
          if (disposed || !audioMode.current) return;
          if (Math.abs(audio.currentTime - desiredAudioTime) > 0.15) audio.currentTime = Math.max(0, Math.min(video.duration, desiredAudioTime));
          audio.playbackRate = 1;
          audio.volume = 0;
          audio.play().then(() => gsap.to(audio, { volume: 0.72, duration: 0.22, overwrite: true })).catch(() => {});
        };
        if (audio.src !== source) {
          audio.pause();
          audio.src = source;
          audio.addEventListener('loadedmetadata', playAtPosition, { once: true });
          audio.load();
        } else playAtPosition();
      };
      const enterScene = (self) => {
        setActiveVideo(kind);
        audioDirection = 0;
        previousProgress = self.progress;
        previousStamp = performance.now();
        video.pause();
        video.muted = true;
        if (kind === 'endgame' && audio) { audio.pause(); audio.volume = 0; }
        if (Number.isFinite(video.duration)) seekTo(video.duration * self.progress);
        if (audioMode.current) startAudioPlayback(video.duration * self.progress);
        else if (audio) { audio.pause(); audio.volume = 0; }
      };
      const leaveScene = () => {
        if (!video.paused) video.pause();
        if (audio) { window.clearTimeout(idleTimer); gsap.to(audio, { volume: 0, duration: 0.16, overwrite: true, onComplete: () => audio.pause() }); }
        setActiveVideo((current) => current === kind ? null : current);
      };
      const createTrigger = () => {
        if (disposed) return;
        video.pause();
        video.muted = true;
        if (!trigger) trigger = ScrollTrigger.create({
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(window.innerHeight * 2.6, (Number.isFinite(video.duration) ? video.duration : 10) * 190)}`,
            pin: section,
            pinSpacing: true,
            scrub: false,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onEnter: enterScene,
            onEnterBack: enterScene,
            onLeave: leaveScene,
            onLeaveBack: leaveScene,
            onUpdate: (self) => {
              const progress = self.progress;
              const hasDuration = Number.isFinite(video.duration) && video.duration > 0;
              const targetTime = hasDuration ? progress * video.duration : 0;
              desiredAudioTime = targetTime;
              showCue(progress);
              if (!hasDuration) return;
              video.muted = true;
              seekTo(targetTime);
              if (kind === 'endgame') { if (audio) { audio.pause(); audio.volume = 0; } return; }
              if (!audioMode.current) return;
              if (!audio || audio.src !== (video.currentSrc || video.src)) return;
              const now = performance.now();
              const movingBackward = self.direction < 0 || (previousProgress !== null && progress < previousProgress - 0.001);
              if (movingBackward) {
                window.clearTimeout(idleTimer);
                if (audioDirection !== -1) gsap.to(audio, { volume: 0, duration: 0.12, overwrite: true, onComplete: () => audio.pause() });
                audioDirection = -1;
              } else if (previousProgress === null || audioDirection === -1 || audio.paused) {
                audio.currentTime = targetTime;
                audioDirection = 1;
                audio.volume = 0;
                audio.play().then(() => gsap.to(audio, { volume: 0.72, duration: 0.2, overwrite: true })).catch(() => {});
              } else if (previousStamp && now - previousStamp > 80) {
                const timelineRate = ((progress - previousProgress) * video.duration) / ((now - previousStamp) / 1000);
                audio.playbackRate = Math.max(0.65, Math.min(1.65, timelineRate));
                if (Math.abs(audio.currentTime - targetTime) > 0.25) {
                  audio.volume = 0;
                  audio.currentTime = targetTime;
                  gsap.to(audio, { volume: 0.72, duration: 0.18, overwrite: true });
                }
              }
              previousProgress = progress;
              previousStamp = now;
              window.clearTimeout(idleTimer);
              idleTimer = window.setTimeout(() => {
                if (Math.abs(audio.currentTime - desiredAudioTime) > 0.12) audio.currentTime = desiredAudioTime;
                audio.playbackRate = 1;
                gsap.to(audio, { volume: 0, duration: 0.18, overwrite: true, onComplete: () => audio.pause() });
              }, 160);
            }
          });
        showCue(0);
        if (Number.isFinite(video.duration) && video.duration > 0) ScrollTrigger.refresh();
      };
      const onMetadata = () => createTrigger();
      video.addEventListener('loadeddata', drawBlurredFrame);
      video.addEventListener('loadedmetadata', onMetadata);
      video.addEventListener('seeked', onSeeked);
      video.addEventListener('timeupdate', onTimeUpdate);
      createTrigger();
      video.load();
      cleanups.push(() => {
        disposed = true;
        window.clearTimeout(idleTimer);
        resizeObserver.disconnect();
        video.removeEventListener('loadeddata', drawBlurredFrame);
        video.removeEventListener('loadedmetadata', onMetadata);
        video.removeEventListener('seeked', onSeeked);
        video.removeEventListener('timeupdate', onTimeUpdate);
        trigger?.kill(true);
        video.pause();
      });
    };
    configureVideo(serumVideo.current);
    configureVideo(endgameVideo.current);
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => () => window.clearTimeout(shieldTimer.current), []);
  const launchShield = () => {
    window.clearTimeout(shieldTimer.current);
    setShieldLaunched(false);
    requestAnimationFrame(() => setShieldLaunched(true));
    shieldTimer.current = window.setTimeout(() => setShieldLaunched(false), 1700);
  };
  const enterLegacy = () => {
    document.querySelector('#serum')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return <>
    <audio className="audio-controller" ref={audioRef} preload="none" aria-hidden="true" />
    <section className={`teaser-screen ${teaserDone ? 'teaser-screen--done' : ''}`} aria-label="Opening announcement">
      <video ref={loadingVideo} className="teaser-video" src={`${MEDIA}caploading.mp4`} autoPlay muted playsInline preload="auto" onEnded={finishIntro} aria-label="Captain America cinematic loading intro" />
      <div className="teaser-video-shade" aria-hidden="true" />
      <div className="teaser-controls"><button className="teaser-control" onClick={soundEnabled ? () => setSoundEnabled(false) : enableSound}>{soundEnabled ? 'Mute audio' : 'Enable audio'}</button><button className="teaser-control teaser-skip" onClick={finishIntro}>Skip intro <span aria-hidden="true">↓</span></button></div>
    </section>
    <div className="chapter-progress"><span /></div>
    <header className="topbar"><a className="brand" href="#opening"><span className="brand-mark">A</span><span>The First Avenger<small>A fan tribute</small></span></a><div className="top-actions"><span className="sound-state">{activeVideo === 'endgame' ? 'Endgame clip · silent' : activeVideo === 'return' ? soundEnabled ? 'Return video · original audio' : 'Return video · muted' : soundEnabled ? 'Original audio · playback mode' : 'Scroll scrub · muted'}</span><button className="sound-btn" disabled={activeVideo === 'endgame'} onClick={soundEnabled ? () => setSoundEnabled(false) : enableSound} aria-label={activeVideo === 'endgame' ? 'Endgame video has no audio' : soundEnabled ? 'Mute original video audio' : 'Play original video audio'}>{soundEnabled ? 'Ⅱ' : '♫'}</button></div></header>

    <section className="opening cinema-section" id="opening">
      <Backdrop src="young-steve.webp" className="opening-bg"/><div className="opening-shade" />
      <div className="opening-copy scene-copy"><h1>Steve<br/><em>Rogers</em></h1><p className="opening-sub">Brooklyn taught him to stand up before the world knew his name</p><button className="enter-btn" onClick={enterLegacy}><span>Enter the legacy</span><b>↓</b></button></div>
      
    </section>

    <section className="serum-section video-scene cinema-section" id="serum">
      <canvas className="video-blur-bg" aria-hidden="true"/><video ref={serumVideo} data-scene-video="serum" className="scene-video" src={`${MEDIA}serum-video.mp4`} muted playsInline preload="metadata" aria-label="Super-soldier serum transformation scene" />
      <div className="video-shade"/><div className="video-grain" />
      <div className="video-heading"><h2>The super soldier<br/><em>serum</em></h2></div>
      <div className="video-story" aria-live="polite">
        <article className="video-cue is-active" data-video-cue="promise"><h3>Good becomes best</h3><p>The serum could strengthen a body; it could not manufacture a conscience. Before Steve entered the chamber, he had already chosen to stand between cruelty and the people it threatened.</p></article>
        <article className="video-cue" data-video-cue="warning"><h3>Bad becomes worst</h3><p>Power magnifies what is already there. In Steve, it met humility, discipline and an instinct to protect. The transformation changed his reach, never the reason he reached out.</p></article>
      </div>
      
    </section>

    <section className="after-serum cinema-section">
      <Backdrop src="serum-after.webp"/><div className="image-vignette"/>
      <SceneText title={<>The body<br/>changed<br/><em>The heart didn't</em></>} className="after-copy">
        <p className="body-copy">The serum amplified what was already within Steve. It gave him the strength to stand against armies, but his courage had shown itself in Brooklyn alleyways, in enlistment offices and in the quiet decision to help someone smaller than himself.</p><p className="body-copy">The world saw a super soldier. The people beside him still saw the same man: thoughtful, loyal, and unwilling to accept that doing the right thing was someone else's job.</p>
      </SceneText>
    </section>

    <section className="avengers-section cinema-section">
      <Backdrop src="avengers-team.webp"/><div className="image-vignette heavy"/>
      <SceneText title={<>The captain<br/>of the <em>Avengers</em></>} className="avengers-copy">
        <p className="body-copy">Steve brought gods, inventors and fighters together by trusting their strengths and giving them a reason to stand as one. In impossible battles, his calm resolve made courage feel shared.</p><p className="body-copy">He led from the front and accepted the cost himself. That is why he became the Avengers' heart.</p><div className="signature">Avengers assemble.</div>
      </SceneText>
    </section>

    <section className="civil-section cinema-section">
      <Backdrop src="civil-war.webp"/><div className="image-vignette heavy"/>
      <div className="civil-copy scene-copy"><h2>The world<br/>asked him to<br/><em>choose a side</em></h2>
        <article className="civil-part"><span>Steve / conscience</span><p>Steve feared that distant oversight could turn protection into control. His faith in personal responsibility came from seeing institutions fail and conceal the truth.</p></article>
        <article className="civil-part"><span>Tony / accountability</span><p>Tony had seen the cost of unchecked power and believed the Avengers needed limits. Neither man was careless; they disagreed about who should decide when action was necessary.</p></article>
        <article className="civil-part"><span>The cost / friendship</span><p>When Bucky's past forced Steve to choose, loyalty and principle collided with his friendship with Tony. Steve saved his friend, but the team fractured and there was no clean victory.</p></article>
        <div className="civil-statement"><span>Not every victory</span><strong>looks like winning</strong></div>
      </div>
    </section>

    <section className="endgame-section video-scene cinema-section">
      <canvas className="video-blur-bg" aria-hidden="true"/><video ref={endgameVideo} data-scene-video="endgame" className="scene-video" src={`${MEDIA}endgame-video.mp4`} muted playsInline preload="metadata" aria-label="Captain America and Mjolnir in Avengers: Endgame" />
      <div className="video-shade endgame-shade"/><div className="video-grain"/>
      <div className="video-heading"><h2>Worthy<br/><em>At last</em></h2></div>
      <div className="video-story endgame-story" aria-live="polite">
        <article className="video-cue is-active" data-video-cue="worthy"><span>01 / the sign</span><h3>The hammer shifts</h3><p>For one suspended instant, the battlefield and everyone on it seem to wait.</p></article>
        <article className="video-cue" data-video-cue="hammer"><span>02 / the answer</span><h3>Mjolnir chooses</h3><p>The hammer flies into Steve's hand. Thor's surprise says what the moment means: the quality Steve carried all along is finally visible to everyone.</p></article>
        <article className="video-cue" data-video-cue="thanos"><span>03 / the stand</span><h3>One last stand</h3><p>Facing Thanos alone, battered but unbroken, Steve hears the call of his friends and answers. His choice to keep standing is the heart of the moment.</p></article>
        <article className="video-cue" data-video-cue="legacy"><span>04 / a legacy revealed</span><h3>Worthy, always</h3><p>The weapon is astonishing. The lifetime of courage and care that made him worthy is what gives the moment its weight.</p></article>
      </div>
      
    </section>
    <section className="endgame-after cinema-section">
      <div className="endgame-after-backdrop"/><div className="scene-copy endgame-after-copy"><h2>He was<br/>always <em>worthy</em></h2><p className="body-copy">Some moments do not need a crown. They need a lifetime of choices that lead to them: every time Steve stood up, made room for another person, and kept faith with the people beside him.</p></div>
    </section>

    <section className="return-scene cinema-section" aria-label="Steve Rogers returns">
      <video ref={returnVideo} className="return-video" src={`${MEDIA}return.mp4`} playsInline preload="auto" aria-label="Captain America: Steve Rogers will return" />
      <div className="return-video-shade" aria-hidden="true" />
    </section>

    <section className="doomsday-section cinema-section">
      <Backdrop src="Doomcap.jpeg" className="doomsday-bg"/><div className="image-vignette heavy"/>
      <SceneText title={<>The captain<br/><em>returns</em></>} className="doomsday-copy">
        <p className="body-copy">Steve Rogers is officially part of Avengers: Doomsday. The story of his return remains the film's to tell; this tribute leaves the unanswered questions in the dark.</p><a className="source-link" href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noreferrer">Official Avengers: Doomsday page ↗</a>
      </SceneText>
    </section>

    <section className="tribute-section cinema-section">
      <div className="tribute-backdrop"/><div className="tribute-grain"/><div className="tribute-content scene-copy"><h2>More than<br/>a <em>hero</em></h2><div className="tribute-text"><p>What stays with me is the kid from Brooklyn who refused to look away when someone was being hurt. Steve kept showing up, long before he had the strength to win a fight.</p><p>His story reminds me that courage is a choice: to stand beside someone, to do what feels right, and to keep going when it would be easier to stop.</p><strong>I can do this all day</strong></div><div className="social-links" aria-label="Adhithya's links">{Object.entries(LINKS).map(([name, href]) => <a className="social-link" key={name} href={href} target="_blank" rel="noreferrer" aria-label={name === 'linkedin' ? 'LinkedIn' : name === 'portfolio' ? 'Portfolio' : 'Instagram'} title={name === 'linkedin' ? 'LinkedIn' : name === 'portfolio' ? 'Portfolio' : 'Instagram'}><SocialIcon name={name}/></a>)}</div></div>
      <button className="deploy-btn" onClick={launchShield}><span>Deploy the shield</span><Shield small/></button><div className="floating-shield"><Shield/></div>{shieldLaunched && <div className="shield-flight" aria-hidden="true"><Shield/></div>}<footer><span>© 2026 Adhithya · All rights reserved</span><span>This is a fan-made tribute. Not affiliated with Marvel Studios.</span></footer>
    </section>
    <button className="sound-floating" disabled={activeVideo === 'endgame'} onClick={soundEnabled ? () => setSoundEnabled(false) : enableSound} aria-label={activeVideo === 'endgame' ? 'Endgame video has no audio' : soundEnabled ? 'Mute original video audio and return to scroll scrubbing' : 'Play original video audio'}>{soundEnabled ? 'Ⅱ' : '♫'}</button>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);

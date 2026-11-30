import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';

// The 3D scene (three.js + React Three Fiber) is split into its own chunk and
// only downloaded on devices that can render it well.
const HeroScene = lazy(() => import('../three/HeroScene'));

/** Decide once, on the client, whether live 3D is a good idea on this device. */
function canRender3D() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  const nav = navigator;
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory && nav.deviceMemory < 4) return false;
  if (nav.hardwareConcurrency && nav.hardwareConcurrency < 4) return false;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    return false;
  }
  return true;
}

/** If the 3D chunk or WebGL fails for any reason, keep the still image. */
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Hero visual: a still render of the scene shows immediately (and stays as the
 * fallback); the live scene fades in over it once ready.
 */
export default function Hero3D({ compact = false, className = '' }) {
  const wrapper = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  // Start loading after the page has painted, so text and buttons come first
  useEffect(() => {
    if (!canRender3D()) return;
    const start = () => setEnabled(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, []);

  // Pause rendering whenever the hero is scrolled out of view
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const disable = () => {
    setEnabled(false);
    setReady(false);
  };

  return (
    <div ref={wrapper} className={`relative ${className}`}>
      <img
        src={compact ? '/hero-3d-640.webp' : '/hero-3d-1100.webp'}
        alt=""
        aria-hidden="true"
        width={compact ? 640 : 1100}
        height={compact ? 520 : 900}
        decoding="async"
        className={`pointer-events-none absolute inset-0 h-full w-full select-none object-contain transition-opacity duration-700 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {enabled && (
        <SceneBoundary onError={disable}>
          <Suspense fallback={null}>
            <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
              <HeroScene
                compact={compact}
                active={visible}
                onReady={() => requestAnimationFrame(() => setReady(true))}
                onLowPerformance={disable}
              />
            </div>
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}

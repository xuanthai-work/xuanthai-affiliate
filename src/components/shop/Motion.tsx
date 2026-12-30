import { domMax, LazyMotion, MotionGlobalConfig } from 'motion/react';
import type { ReactNode } from 'react';

// Khách bật giảm chuyển động thì mọi animation của thư viện nhảy thẳng tới trạng thái cuối.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sync = () => {
  MotionGlobalConfig.skipAnimations = reduced.matches;
};
sync();
reduced.addEventListener('change', sync);

export const easeOut = [0.16, 1, 0.3, 1] as const;

export function Motion({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      {children}
    </LazyMotion>
  );
}

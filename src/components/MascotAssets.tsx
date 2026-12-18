import splashCatHeadPeek from '../assets/splash-cat-head-peek.svg';
import miniLogoDoor from '../assets/mini-logo-door.svg';
import miniLogoHead from '../assets/mini-logo-head.svg';
import authCatBody from '../assets/auth-cat-body.svg';
import authCatHead from '../assets/auth-cat-head.svg';
import emptyCatBody from '../assets/empty-cat-body.svg';
import emptyCatHead from '../assets/empty-cat-head.svg';
import emptyCatBall from '../assets/empty-cat-ball.svg';

export type SplashPhase = 'closed' | 'open' | 'peek';

export function SplashDoorMascot({ phase }: { phase: SplashPhase }) {
  const isDoorOpen = phase === 'open' || phase === 'peek';
  const isKittyVisible = phase === 'peek';

  return (
    <div className="relative h-[146px] flex items-center justify-center select-none">
      {/* Doorway Cavity */}
      <div className="relative w-[77px] h-[126px] overflow-hidden">
        {/* Dark interior revealed cleanly as door swings open */}
        <div
          className={`absolute inset-0 bg-[#18364d] transition-opacity duration-150 ${
            isDoorOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Kitty head peeking from inside right edge with spring bounce */}
        <img
          src={splashCatHeadPeek}
          alt="Kucing Getaroom mengintip"
          style={{
            transform: isKittyVisible
              ? 'translateX(0px) translateY(0px) rotate(-43deg)'
              : 'translateX(38px) translateY(8px) rotate(-15deg)',
            opacity: isKittyVisible ? 1 : 0,
            transition:
              'transform 560ms cubic-bezier(0.34, 1.48, 0.64, 1), opacity 320ms ease-out',
          }}
          className="absolute z-10 right-[-7px] top-[44px] w-[42px] h-[36.3px] pointer-events-none"
        />

        {/* 3D Perspective Swinging Door Leaf */}
        <div
          style={{ perspective: '205px' }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          <div
            style={{
              transformOrigin: 'left center',
              transform: isDoorOpen ? 'rotateY(59deg)' : 'rotateY(0deg)',
              transition: 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`relative w-full h-full bg-[#dfedfa] transition-shadow duration-500 ${
              isDoorOpen ? 'border-r border-[#c8ddf1] shadow-[2px_0_8px_rgba(24,54,77,0.18)]' : ''
            }`}
          >
            {/* Doorknob dot */}
            <span className="absolute right-[8px] top-1/2 -translate-y-1/2 w-[5px] h-[5px] rounded-full bg-[#18364d]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MiniBrandLogo() {
  return (
    <div className="inline-flex items-center gap-2 select-none">
      <div className="relative w-[13px] h-[21px] bg-[#18364d] overflow-hidden rounded-[1px] shrink-0">
        <img
          src={miniLogoHead}
          alt=""
          className="absolute right-[-1px] top-[7px] w-[7.2px] h-[6.2px] -rotate-[42deg] pointer-events-none"
        />
        <img
          src={miniLogoDoor}
          alt=""
          className="relative z-10 w-full h-full object-contain pointer-events-none"
        />
      </div>
      <span className="font-display font-extrabold text-[24px] leading-none text-[#18364d] tracking-tight">
        Getaroom
      </span>
    </div>
  );
}

export function AuthCatMascot() {
  return (
    <div className="relative w-[62px] h-[76px] mx-auto select-none">
      <img
        src={authCatBody}
        alt=""
        className="absolute left-[11px] top-[31px] w-[48.2px] h-[38.4px] pointer-events-none"
      />
      <img
        src={authCatHead}
        alt="Maskot kucing Getaroom"
        className="absolute left-[4px] top-[0px] w-[54.4px] h-[47.1px] pointer-events-none"
      />
    </div>
  );
}

export function EmptyReportCat() {
  return (
    <div className="relative w-[170px] h-[150px] mx-auto select-none animate-float-slow">
      <img
        src={emptyCatBody}
        alt=""
        className="absolute left-[2px] top-[34px] w-[129px] h-[112px] pointer-events-none"
      />
      <img
        src={emptyCatHead}
        alt="Maskot kucing bermain benang"
        className="absolute left-[12px] top-[2px] w-[103px] h-[85px] -rotate-[8deg] pointer-events-none"
      />
      <img
        src={emptyCatBall}
        alt=""
        className="absolute right-[0px] top-[0px] w-[66.5px] h-[54.5px] pointer-events-none"
      />
    </div>
  );
}

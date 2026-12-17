import { businessConfig } from '../config/business';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ size = 'md' }: LogoProps) {
  const iconDimensions =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="flex items-center gap-3 select-none">
      {businessConfig.logoUrl ? (
        <img
          src={businessConfig.logoUrl}
          alt={`${businessConfig.name} logo`}
          className={`${iconDimensions} rounded-lg object-cover border border-red-600/40`}
        />
      ) : (
        <div
          className={`${iconDimensions} relative flex items-center justify-center rounded-lg bg-[#141414] border border-red-600/60 shadow-[0_0_18px_-4px_rgba(220,38,38,0.6)]`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 48 48"
            className="h-7 w-7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 14L14 6H42L34 14H15L11 18V30L15 34H34L42 42H14L6 34V14Z"
              fill="#FFFFFF"
            />
            <path
              d="M27 16H39L35 28C33.8 31.6 30.8 33.5 26.5 33.5H19L22.5 27.5H27.2C28.8 27.5 29.8 26.6 30.3 25L31.4 21.5H23.8L27 16Z"
              fill="#DC2626"
            />
          </svg>
        </div>
      )}
      <div className="leading-none">
        <span
          className={`font-display ${titleSize} font-extrabold uppercase tracking-wider text-white block`}
        >
          {businessConfig.name}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-red-500 block mt-0.5">
          Rental Cars • Goa
        </span>
      </div>
    </div>
  );
}

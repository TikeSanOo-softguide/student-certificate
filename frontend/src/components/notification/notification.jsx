// toastHelper.js
import { toast } from '@/hooks/use-toast';

/**
 * --------------------------------
 * TOAST HELPERS (React)
 * --------------------------------
 * Liquid UI style toast notifications
 * Based on emerald color theme with fluid effects
 *
 * Usage:
 *   import { toastSuccess, toastError } from '@/helpers/toastHelper';
 *   toastSuccess("အောင်မြင်ပြီး", "အသုံးပြုသူကို အောင်မြင်စွာ ဖျက်လိုက်ပါပြီ။");
 *   toastError("အမှား", "အသုံးပြုသူကို ဖျက်ခြင်း မအောင်မြင်ပါ။");
 */

// Success toast (Liquid Emerald UI)
export const toastSuccess = (title, description) => {
  toast({
    title,
    description,
    className: `
      bg-gradient-to-br from-emerald-900/40 via-emerald-800/30 to-teal-900/40
      backdrop-blur-2xl
      border border-emerald-500/50
      text-white
      shadow-xl
      shadow-emerald-500/20
      rounded-2xl
      relative
      overflow-hidden
    `,
    style: {
      position: 'relative',
    },
    children: (
      <div className="relative">
        {/* Liquid effect overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-cyan-500/10 opacity-60"
          style={{ zIndex: -1 }}
        />

        {/* Animated liquid effect */}
        <div className="absolute inset-0 overflow-hidden" style={{ zIndex: -1 }}>
          <div className="absolute -left-10 -top-10 h-20 w-20 animate-pulse rounded-full bg-emerald-500/20 blur-xl"></div>
          <div className="absolute -bottom-10 -right-10 h-20 w-20 animate-pulse rounded-full bg-teal-500/20 blur-xl delay-300"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-start gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/30">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div className="bg-gradient-to-r from-emerald-100 to-emerald-50 bg-clip-text text-sm font-semibold text-transparent text-white">
                {title}
              </div>
              {description && <div className="mt-1.5 text-xs text-emerald-200">{description}</div>}
            </div>
          </div>
        </div>
      </div>
    ),
  });
};

// Error toast (Liquid Red-Orange UI)
export const toastError = (title, description) => {
  toast({
    title,
    description,
    className: `
      bg-gradient-to-br from-rose-900/40 via-rose-800/30 to-red-900/40
      backdrop-blur-2xl
      border border-rose-500/50
      text-white
      shadow-xl
      shadow-rose-500/20
      rounded-2xl
      relative
      overflow-hidden
    `,
    style: {
      position: 'relative',
    },
    children: (
      <div className="relative">
        {/* Liquid effect overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-500/10 via-red-500/5 to-orange-500/10 opacity-60"
          style={{ zIndex: -1 }}
        />

        {/* Animated liquid effect */}
        <div className="absolute inset-0 overflow-hidden" style={{ zIndex: -1 }}>
          <div className="absolute -left-10 -top-10 h-20 w-20 animate-pulse rounded-full bg-rose-500/20 blur-xl"></div>
          <div className="absolute -bottom-10 -right-10 h-20 w-20 animate-pulse rounded-full bg-red-500/20 blur-xl delay-300"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-start gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-600 shadow-lg shadow-rose-500/30">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div className="bg-gradient-to-r from-rose-100 to-rose-50 bg-clip-text text-sm font-semibold text-transparent text-white">
                {title}
              </div>
              {description && <div className="mt-1.5 text-xs text-rose-200">{description}</div>}
            </div>
          </div>
        </div>
      </div>
    ),
  });
};

import { lp } from "@/content/victoria-localbusiness-lp";
import { s } from "./styles";

export default function LpFooter() {
  return (
    <footer>
      <div className={s.in}>
        <svg className={s.wm} viewBox="10 -670 3577 681" role="img" aria-label="Webleta">
          <defs>
            <linearGradient id="wmg" gradientUnits="userSpaceOnUse" x1="0" y1="-670" x2="0" y2="11">
              <stop offset=".45" stopColor="#EEF7F6" />
              <stop offset="1" stopColor="#1D343C" />
            </linearGradient>
          </defs>
          <path fill="url(#wmg)" d="M364 0H171L10 -670H175L246 -304L271 -101L306 -288L393 -670H582L668 -288L702 -101L728 -304L800 -670H964L802 0H609L523 -351L487 -568L451 -351ZM1181 10Q1065 10 997.5 -60.0Q930 -130 930 -245Q930 -359 995.5 -429.5Q1061 -500 1169 -500Q1281 -500 1342.0 -434.5Q1403 -369 1403 -268Q1403 -226 1398 -208H1064Q1071 -158 1102.5 -132.0Q1134 -106 1183 -106Q1276 -106 1307 -178L1394 -91Q1323 10 1181 10ZM1170 -390Q1075 -390 1064 -290H1274Q1266 -390 1170 -390ZM1615 0H1472V-670H1615V-350Q1642 -500 1771 -500Q1858 -500 1909.0 -432.5Q1960 -365 1960 -245Q1960 -124 1908.0 -56.5Q1856 11 1765 11Q1695 11 1660.5 -29.5Q1626 -70 1615 -138ZM1615 -218Q1615 -101 1708 -101Q1758 -101 1786.0 -138.5Q1814 -176 1814.0 -245.0Q1814 -314 1785.5 -351.5Q1757 -389 1708 -389Q1615 -389 1615 -271ZM2171 0H2028V-670H2171ZM2488 10Q2372 10 2304.5 -60.0Q2237 -130 2237 -245Q2237 -359 2302.5 -429.5Q2368 -500 2476 -500Q2588 -500 2649.0 -434.5Q2710 -369 2710 -268Q2710 -226 2705 -208H2371Q2378 -158 2409.5 -132.0Q2441 -106 2490 -106Q2583 -106 2614 -178L2701 -91Q2630 10 2488 10ZM2477 -390Q2382 -390 2371 -290H2581Q2573 -390 2477 -390ZM2961 10Q2883 10 2842.5 -32.0Q2802 -74 2802 -145V-381H2729V-490H2802V-548L2945 -623V-490H3081V-381H2945V-171Q2945 -117 2993 -117Q3037 -117 3066 -169L3107 -52Q3088 -28 3050.0 -9.0Q3012 10 2961 10ZM3243 11Q3184 11 3149.0 -20.0Q3114 -51 3114 -109Q3114 -163 3148.0 -198.0Q3182 -233 3254 -258L3404 -314Q3400 -346 3382.5 -362.0Q3365 -378 3326 -378Q3281 -378 3240.0 -355.0Q3199 -332 3173 -294L3101 -398Q3195 -500 3336 -500Q3430 -500 3481.0 -451.5Q3532 -403 3532 -311V-143Q3532 -114 3558 -114H3587V0H3503Q3459 0 3430.5 -22.5Q3402 -45 3402 -94V-127Q3388 -69 3349.5 -29.0Q3311 11 3243 11ZM3246 -130Q3246 -94 3296 -94Q3347 -94 3374.5 -118.5Q3402 -143 3402 -188V-222L3298 -179Q3246 -158 3246 -130Z" />
        </svg>
        <div className={s.cols}>
          <div>
            <p className={s.about}>Website design, development and digital marketing for businesses worldwide, and white-label support for agencies.</p>
          </div>
          <div className={s.ct}>
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${lp.email}`}>{lp.email}</a></li>
            </ul>
            <p className={s.soc}><a href="https://www.facebook.com/webleta" target="_blank" rel="noopener noreferrer" aria-label="Webleta on Facebook (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg></a><a href="https://www.instagram.com/webleta" target="_blank" rel="noopener noreferrer" aria-label="Webleta on Instagram (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width={18} height={18} rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" /></svg></a></p>
          </div>
        </div>
        <div className={s.btm}>
          <p>© 2026 Webleta <a href="/privacy/" target="_blank" rel="noopener">Privacy Policy<span className="sr-only"> (opens in a new tab)</span></a></p>
          <a className={s.top} href="#main">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

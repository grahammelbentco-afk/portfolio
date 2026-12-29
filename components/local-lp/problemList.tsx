import type { ReactNode } from "react";
import { Phone } from "./icons";
import { cx, s } from "./styles";

/** The four problems, their fixes, icons (filled shapes on a 40px grid: back, front, paper, mark;
 * bodies have 5-unit corners, anything inside or in front of them 2.5) and pictures. Used by Problems. */
export const PROBLEMS: { title: string; icon: ReactNode; fix: string; before: ReactNode; after: ReactNode }[] = [
  {
    title: "Looks outdated",
    // An old television set, rabbit ears and all, showing a web page.
    icon: (
      <>
        <path className={s.gBackLine} d="M20 9L12.5 2.5M20 9l7.5-6.5" />
        <path className={s.gBackLine} d="M12 33l-1.5 3.5M28 33l1.5 3.5" />
        <rect className={s.gFront} x="3" y="8.5" width="34" height="24" rx="5" />
        <rect className={s.gPaper} x="7" y="12.5" width="20" height="16" rx="2.5" />
        <path className={s.gFrontLine} d="M10.5 17h13M10.5 21h8M10.5 25h10" />
        <path className={s.gMark} d="M32 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM32 21a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
      </>
    ),
    fix: "We redesign it to look as good as the work you do.",
    before: (
      <div className={cx("rv r1")} role="img" aria-label="Example of the made-up Kettle and Tide plumbing website as a mid 2010s flat template on a desktop screen. Note: Dated template look">
        <div className={s.lap} aria-hidden="true">
          <div className={s.scr}>
            <div className={s.web}>
              <div className={s.br}><i /><i /><i /><em>www.kettleandtide.com.au</em></div>
              <div className={s.top}>Welcome to Kettle & Tide Plumbing | Call us: 0491 570 156</div>
              <div className={s.hd}><b>KETTLE & TIDE<small>PLUMBING & GAS</small></b><span>Smell gas? Call us now<br />0491 570 156</span></div>
              <div className={s.nv}><span>Home</span><span>About Us</span><span>Services</span><span>Book a Plumber</span><span>Testimonials</span><span>Links</span><span>Contact Us</span></div>
              <div className={s.bn}>
                <img src="/images/local-lp/example-old-640.webp" alt="" style={{ objectFit: "cover", objectPosition: "50% 38%" }} loading="lazy" decoding="async" />
                <p>No Job Too Big or Too Small!</p>
                <i>‹</i>
                <i>›</i>
                <u><s /><s /><s /></u>
              </div>
              <div className={s.bd}>
                <div className={s.tx}>
                  <h6>Welcome to our website!</h6>
                  <p>We are your one stop shop for all your plumbing needs! Kettle & Tide offers hot water, leak and drain solutions to homes around the bay.</p>
                  <p>For further information please do not hesitate to give us a call today! <u>Click here</u></p>
                </div>
                <div className={s.sv}>
                  <h6>Our Services</h6>
                  <p>» Hot Water Repairs<br />» Hot Water Replacement<br />» Leak Repairs<br />» Blocked Drains</p>
                </div>
              </div>
              <div className={s.bx}>
                <div>
                  <b>Hot Water</b>
                  <p>For all your hot water needs!</p>
                  <u>Read more »</u>
                </div>
                <div>
                  <b>Leaks</b>
                  <p>We fix all types of leaks!</p>
                  <u>Read more »</u>
                </div>
                <div>
                  <b>Drains</b>
                  <p>Blocked drain? No problem!</p>
                  <u>Read more »</u>
                </div>
              </div>
              <div className={s.ft}>Copyright © 2015 Kettle & Tide. All rights reserved.</div>
            </div>
          </div>
        </div>
        <div className={cx("an a1")} aria-hidden="true"><i /><s /><b>Dated template look</b></div>
      </div>
    ),
    after: (
      <div className={cx("rv r1 fix")} role="img" aria-label="Example of a modern website for a made-up plumbing brand, with a large headline beside a copper hot water cylinder on a blue plaster wall. Note: Modern design">
        <div className={s.lap} aria-hidden="true">
          <div className={s.scr}>
            <div className={cx("web new pl")}>
              <div className={s.br}><i /><i /><i /><em>kettleandtide.com.au</em></div>
              <div className={s.plp}>
                <img src="/images/local-lp/example-new-640.webp" alt="" style={{ display: "block", width: "100%", height: "100%", maxWidth: "none", objectFit: "fill" }} loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </div>
        <div className={cx("an a1")} aria-hidden="true"><i /><s /><b>Modern design</b></div>
      </div>
    ),
  },
  {
    title: "Slow on phones",
    // A phone kept waiting: an hourglass in front of it.
    icon: (
      <>
        <rect className={s.gBack} x="5" y="2" width="21" height="36" rx="5" />
        <rect className={s.gPaper} x="8" y="7" width="15" height="25" rx="2.5" />
        <path className={cx("gFront gCut")} d="M19.5 14.5h13A2.5 2.5 0 0 1 35 17c0 4.5-3 7-6 9.25 3 2.25 6 4.75 6 9.25a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5c0-4.5 3-7 6-9.25-3-2.25-6-4.75-6-9.25a2.5 2.5 0 0 1 2.5-2.5z" />
        <path className={s.gPaper} d="M21.6 19h8.8c.6 0 1 .6.6 1.1-1 1.5-2.7 2.8-5 4.4-2.3-1.6-4-2.9-5-4.4-.4-.5 0-1.1.6-1.1z" />
        <path className={s.gMark} d="M21.6 34.8h8.8c.6 0 1-.6.6-1.1-1-1.5-2.7-2.6-5-3.9-2.3 1.3-4 2.4-5 3.9-.4.5 0 1.1.6 1.1z" />
      </>
    ),
    fix: "We build fast pages, made for phones first.",
    before: (
      <div className={cx("rv r2")} role="img" aria-label="Example of a phone page still loading its main picture. Note: Photo still loading">
        <div className={s.ui} aria-hidden="true">
          <div className={s.mob}>
            <i className={s.isl} />
            <div className={s.st}><b>9:41</b><span><i /><i /><i /><u /></span></div>
            <div className={s.url}>yourbusiness.com.au</div>
            <i className={s.pg} />
            <div className={s.sh}><b>Your Business</b><span>☰</span></div>
            <div className={s.im}><i /></div>
            <h5>Plumbing & gas fitting</h5>
            <p>Fast, friendly service across</p>
          </div>
        </div>
        <div className={cx("an a2")} aria-hidden="true"><i /><s /><b>Photo still loading</b></div>
      </div>
    ),
    after: (
      <div className={cx("rv r2 fix")} role="img" aria-label="Example of a phone page with its picture loaded. Note: Loaded in 1.2 seconds">
        <div className={s.ui} aria-hidden="true">
          <div className={s.mob}>
            <i className={s.isl} />
            <div className={s.st}><b>9:41</b><span><i /><i /><i /><u /></span></div>
            <div className={s.url}>yourbusiness.com.au</div>
            <div className={s.sh}><b>Your Business</b><span>☰</span></div>
            <div className={s.pic}>
              <img src="/images/local-lp/example-bathroom-380.webp" alt="" loading="lazy" decoding="async" />
            </div>
            <h5>Plumbing & gas fitting</h5>
            <span className={s.ln2}>Fast, friendly service across your area.</span>
            <span className={s.cta}>Get a free quote</span>
          </div>
        </div>
        <div className={cx("an a2")} aria-hidden="true"><i /><s /><b><svg className={s.bolt} viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>Loaded in 1.2s</b></div>
      </div>
    ),
  },
  {
    title: "Hard to find on Google",
    // A page of results, and a magnifying glass that finds only a question mark.
    icon: (
      <>
        <rect className={s.gBack} x="3" y="3" width="26" height="32" rx="5" />
        <path className={s.gPaperLine} d="M8.5 10h15M8.5 16h6M8.5 22h4M8.5 28h5" />
        <path className={cx("gFrontLine gCutLine")} d="M30.5 29.5l5.5 6" />
        <circle className={cx("gFront gCut")} cx="24" cy="22" r="10.5" />
        <circle className={s.gLens} cx="24" cy="22" r="7" />
        <path className={s.gMarkLine} d="M21.8 20.2a2.3 2.3 0 1 1 3.4 2c-.8.4-1.2.9-1.2 1.6M24 26.2h.01" />
      </>
    ),
    fix: "We set up local SEO so nearby customers can find you.",
    before: (
      <div className={cx("rv r3")} role="img" aria-label="Example search results page two, with your business listed below other businesses. Note: Stuck on page 2">
        <div className={s.ui} aria-hidden="true">
          <i className={s.cam} />
          <div className={s.scr}>
            <div className={s.sb}><span>9:41 Tue 18 Oct</span><span className={s.ic}><svg viewBox="0 0 16 12"><path d="M8 11.5L5.6 8.8a3.6 3.6 0 014.8 0zM3.5 6.5a6.8 6.8 0 019 0l-1.4 1.6a4.7 4.7 0 00-6.2 0zM1.2 3.9a10.3 10.3 0 0113.6 0l-1.4 1.6a8.2 8.2 0 00-10.8 0z" /></svg><i /></span></div>
            <div className={s.nav}><span>‹ ›</span><em>google.com</em><span>+</span></div>
            <div className={s.q}>plumber near me</div>
            <div className={s.rs}><small>rapidflowplumbing.com.au</small><b>Rapid Flow Plumbing | 24/7</b></div>
            <div className={s.rs}><small>bluepipeco.com.au</small><b>Blue Pipe Co. Local Plumbers</b></div>
            <div className={cx("rs me")}><small>yourbusiness.com.au</small><b>Your Business | Plumbing & Gas</b></div>
            <div className={s.pn}>‹ <b>1</b>{" "}<span>2</span> 3 ›</div>
            <i className={s.hbar} />
          </div>
        </div>
        <div className={cx("an a3")} aria-hidden="true"><i /><s /><b>Stuck on page 2</b></div>
      </div>
    ),
    after: (
      <div className={cx("rv r3 fix")} role="img" aria-label="Example search results page one with your business listed first. Note: On page 1">
        <div className={s.ui} aria-hidden="true">
          <i className={s.cam} />
          <div className={s.scr}>
            <div className={s.sb}><span>9:41 Tue 18 Oct</span><span className={s.ic}><svg viewBox="0 0 16 12"><path d="M8 11.5L5.6 8.8a3.6 3.6 0 014.8 0zM3.5 6.5a6.8 6.8 0 019 0l-1.4 1.6a4.7 4.7 0 00-6.2 0zM1.2 3.9a10.3 10.3 0 0113.6 0l-1.4 1.6a8.2 8.2 0 00-10.8 0z" /></svg><i /></span></div>
            <div className={s.nav}><span>‹ ›</span><em>google.com</em><span>+</span></div>
            <div className={s.q}>plumber near me</div>
            <div className={cx("rs me")}><small>yourbusiness.com.au</small><b>Your Business | Plumbing & Gas</b></div>
            <div className={s.rs}><small>rapidflowplumbing.com.au</small><b>Rapid Flow Plumbing | 24/7</b></div>
            <div className={s.rs}><small>bluepipeco.com.au</small><b>Blue Pipe Co. Local Plumbers</b></div>
            <div className={s.pn}><span>1</span>{" "}<b>2</b> 3 ›</div>
            <i className={s.hbar} />
          </div>
        </div>
        <div className={cx("an a3")} aria-hidden="true"><i /><s /><b>On page 1</b></div>
      </div>
    ),
  },
  {
    title: "Visitors don't call",
    // A handset and an empty reply: a speech bubble with a cross.
    icon: (
      <>
        <path className={s.gBack} d="M22.5 2.5h10a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-5L23.6 23.2a.7.7 0 0 1-1.1-.5v-3.2a5 5 0 0 1-5-5v-7a5 5 0 0 1 5-5z" />
        <path className={s.gMarkLine} d="M24.5 8l6 6M30.5 8l-6 6" />
        <path className={cx("gFront gCut")} d="M10.6 8.6l4.1 7.3c.4.7.2 1.5-.4 2l-2.6 2.2a18 18 0 0 0 8.2 8.2l2.2-2.6c.5-.6 1.3-.8 2-.4l7.3 4.1c.7.4 1 1.2.8 1.9l-1.1 4.2a3 3 0 0 1-3.1 2.2A26.5 26.5 0 0 1 2.3 12a3 3 0 0 1 2.2-3.1l4.2-1.1c.8-.2 1.5.1 1.9.8z" />
      </>
    ),
    fix: "We make it one tap to call, book or get a quote.",
    before: (
      <div className={cx("rv r4")} role="img" aria-label="Example of a phone page full of text with a tiny phone number and no call button. Note: No tap-to-call">
        <div className={s.ui} aria-hidden="true">
          <div className={s.mob}>
            <i className={s.isl} />
            <div className={s.st}><b>9:41</b><span><i /><i /><i /><u /></span></div>
            <div className={s.url}>yourbusiness.com.au</div>
            <div className={s.sh}><b>Your Business</b><span>☰</span></div>
            <h5>About our company</h5>
            <p>We are a family owned business providing a wide range of plumbing and gas services to residential and commercial customers. Our team has many years of experience and takes pride in quality work.</p>
            <p>For all enquiries please see our contact page or call during office hours.</p>
            <small>ph. 0491 570 156</small>
          </div>
        </div>
        <div className={cx("an a4")} aria-hidden="true"><i /><s /><b>No tap-to-call</b></div>
      </div>
    ),
    after: (
      <div className={cx("rv r4 fix")} role="img" aria-label="Example of the same phone page, now with a large call button. Note: Tap to call">
        <div className={s.ui} aria-hidden="true">
          <div className={s.mob}>
            <i className={s.isl} />
            <div className={s.st}><b>9:41</b><span><i /><i /><i /><u /></span></div>
            <div className={s.url}>yourbusiness.com.au</div>
            <div className={s.sh}><b>Your Business</b><span>☰</span></div>
            <h5>About our company</h5>
            <p>We are a family owned business providing a wide range of plumbing and gas services to residential and commercial customers. Our team has many years of experience and takes pride in quality work.</p>
            <span className={s.ln2}>Need a plumber? Talk to us today.</span>
            <span className={cx("cta big")}><Phone />Call 0491 570 156</span>
          </div>
        </div>
        <div className={cx("an a4")} aria-hidden="true"><i /><s /><b>Tap to call</b></div>
      </div>
    ),
  },
];

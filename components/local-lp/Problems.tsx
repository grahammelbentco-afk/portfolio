import Compare from "./Compare";
import { Down, Spark } from "./icons";
import { cx, s } from "./styles";

export default function Problems() {
  return (
    <section className={cx("sec tint")}>
      <div className={s.in}>
        <div className={s.ctr}>
          <p className={s.eyebrow}><Spark />Sound familiar?</p>
          <h2>Is your website <span className={s.otl}>costing you customers?</span></h2>
          <p className={s.body}>These are the problems we fix most for local businesses.</p>
        </div>
        <ul className={s.probs}>
          <li>
            <h3>Looks outdated</h3>
            <Compare label="Looks outdated">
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
              <span className={s.arr} aria-hidden="true">
                <Down />
              </span>
              <p>A modern redesign that looks as good as the work you do.</p>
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
            </Compare>
          </li>
          <li>
            <h3>Slow on phones</h3>
            <Compare label="Slow on phones">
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
              <span className={s.arr} aria-hidden="true">
                <Down />
              </span>
              <p>Fast, mobile-first pages for the phones your customers use.</p>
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
            </Compare>
          </li>
          <li>
            <h3>Hard to find on Google</h3>
            <Compare label="Hard to find on Google">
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
              <span className={s.arr} aria-hidden="true">
                <Down />
              </span>
              <p>Local SEO so nearby customers find you first.</p>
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
            </Compare>
          </li>
          <li>
            <h3>Visitors don&apos;t call</h3>
            <Compare label="Visitors don't call">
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
              <span className={s.arr} aria-hidden="true">
                <Down />
              </span>
              <p>Clear calls to action: call, book or quote in one tap.</p>
              <div className={cx("rv r4 fix")} role="img" aria-label="Example of a phone page with a large call button. Note: Tap to call">
                <div className={s.ui} aria-hidden="true">
                  <div className={s.mob}>
                    <i className={s.isl} />
                    <div className={s.st}><b>9:41</b><span><i /><i /><i /><u /></span></div>
                    <div className={s.url}>yourbusiness.com.au</div>
                    <div className={s.sh}><b>Your Business</b><span>☰</span></div>
                    <div className={cx("pic sm")}>
                      <img src="/images/local-lp/example-tap-380.webp" alt="" loading="lazy" decoding="async" />
                    </div>
                    <h5>Need a plumber?</h5>
                    <span className={s.ln2}>Talk to us today.</span>
                    <span className={cx("cta big")}>Call 0491 570 156</span>
                    <span className={cx("cta alt")}>Book online</span>
                  </div>
                </div>
                <div className={cx("an a4")} aria-hidden="true"><i /><s /><b>Tap to call</b></div>
              </div>
            </Compare>
          </li>
        </ul>
      </div>
    </section>
  );
}

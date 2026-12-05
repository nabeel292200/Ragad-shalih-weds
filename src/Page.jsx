// Markup of the invitation (converted from the original page).
// The countdown, "Wedding Details" and location map need the nikkah date, time and venue.
// Set those in WEDDING_CONFIG (src/legacy.js),
// and keep SHOW_EVENT_DETAILS true.
const SHOW_EVENT_DETAILS = true

export default function Page() {
  return (
    <>



<div id="opening"><video id="opening-video" playsInline preload="metadata" muted poster="assets/video-poster.jpg"><source src="opening-video.mp4?v=3" type="video/mp4" /></video><div id="tap-hint"><div className="tap-ring"><svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 4L20 12L6 20V4Z" fill="rgba(212,175,55,0.92)"></path></svg></div><span className="tap-label">Tap to Open</span></div></div>



<div id="petal-layer"></div>



<button id="music-control" aria-label="Toggle music"><svg className="disc" id="discIcon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="#D4AF37" strokeWidth="1.3"></circle><circle cx="12" cy="12" r="2.4" fill="#D4AF37"></circle></svg></button>



<div id="site"><section id="hero" className="banner-section"><img className="banner-img" src="assets/hero-invitation.jpg?v=3" alt="" aria-hidden="true" />
<div className="cover">
  <p className="cv-bismillah" lang="ar" dir="rtl" data-fade="">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
  <svg className="inv-divider" viewBox="0 0 300 20" aria-hidden="true" data-fade=""><path d="M10 10H125M175 10H290" stroke="#b48a45" strokeWidth="1"/><path d="M150 2L158 10L150 18L142 10Z" fill="none" stroke="#b48a45" strokeWidth="1.2"/><circle cx="132" cy="10" r="2" fill="#b48a45"/><circle cx="168" cy="10" r="2" fill="#b48a45"/></svg>
  <p className="cv-name" data-fade="">Fathima Ragad</p>
  <p className="cv-amp" data-fade="">&amp;</p>
  <p className="cv-name" data-fade="">Mohammed Shalih</p>
  <svg className="inv-divider" viewBox="0 0 300 20" aria-hidden="true" data-fade=""><path d="M10 10H125M175 10H290" stroke="#b48a45" strokeWidth="1"/><path d="M150 2L158 10L150 18L142 10Z" fill="none" stroke="#b48a45" strokeWidth="1.2"/><circle cx="132" cy="10" r="2" fill="#b48a45"/><circle cx="168" cy="10" r="2" fill="#b48a45"/></svg>
  <h1 className="cv-event" data-fade="">Nikkah Ceremony</h1>
  <p className="cv-date" data-fade="">Sunday, 3 January 2027</p>
  <p className="cv-time" data-fade="">6:00 PM onwards</p>
</div>
<div className="scroll-cue"><span>Scroll</span><span className="line"></span></div></section>
<section id="invitation" className="banner-section section"><img className="banner-img" src="assets/hero-invitation.jpg?v=3" alt="" aria-hidden="true" />
<div className="invite">
  <p className="inv-opening" data-fade="">In the name of Allah, The Most Gracious and The Most Merciful</p>
  <svg className="inv-divider" viewBox="0 0 300 20" aria-hidden="true" data-fade=""><path d="M10 10H125M175 10H290" stroke="#b48a45" strokeWidth="1"/><path d="M150 2L158 10L150 18L142 10Z" fill="none" stroke="#b48a45" strokeWidth="1.2"/><circle cx="132" cy="10" r="2" fill="#b48a45"/><circle cx="168" cy="10" r="2" fill="#b48a45"/></svg>
  <p className="inv-parents" data-fade="">Mr. Thappy Abdulla Kutty &amp; Mrs. Safiya Manarikkal</p>
  <p className="inv-address" data-fade="">Thappy (H), Palathingal, Parappanangadi</p>
  <p className="inv-message" data-fade="">Request the honor of your presence to grace the auspicious occasion of the nikkah ceremony of our daughter</p>
  <h1 className="inv-name" data-fade="">Fathima Ragad</h1>
  <p className="inv-lineage" data-fade=""><span className="inv-lineage-lead">Grand D/O</span><span className="inv-lineage-names">Thappy Aboobacker Haji (Late) &amp; Fathima</span></p>
  <svg className="inv-heart" viewBox="0 0 300 30" aria-hidden="true" data-fade=""><path d="M10 15C60 15 90 5 120 15M180 15C210 5 240 15 290 15" stroke="#b48a45" strokeWidth="1" fill="none"/><path d="M150 25C138 17 132 11 132 7C132 3 136 1 140 3C145 5 150 9 150 9C150 9 155 5 160 3C164 1 168 3 168 7C168 11 162 17 150 25Z" fill="none" stroke="#b48a45" strokeWidth="1.3"/></svg>
  <h2 className="inv-name" data-fade="">Mohammed Shalih</h2>
  <p className="inv-family" data-fade="">S/O Mr. Sharafudheen VM &amp; Mrs. Suneera</p>
  <p className="inv-family" data-fade="">Grand S/O Ibrahim Haji (Late) &amp; Zainaba</p>
  <p className="inv-address" data-fade="">Vattamannil (Al raiqa), Athavanad Para</p>
</div>
<div className="banner-overlay-card hero-overlay-card" data-fade="" hidden={!SHOW_EVENT_DETAILS}><div className="hero-countdown"><div className="hc-unit"><div className="hc-num" id="hc-days">--</div><div className="hc-label">Days</div></div><div className="hc-sep">:</div><div className="hc-unit"><div className="hc-num" id="hc-hours">--</div><div className="hc-label">Hours</div></div><div className="hc-sep">:</div><div className="hc-unit"><div className="hc-num" id="hc-mins">--</div><div className="hc-label">Mins</div></div><div className="hc-sep">:</div><div className="hc-unit"><div className="hc-num" id="hc-secs">--</div><div className="hc-label">Secs</div></div></div></div></section><section className="section paper-texture" id="details" hidden={!SHOW_EVENT_DETAILS}><div className="container"><div className="section-head"><div className="eyebrow">Join Us</div><h2 className="section-title">Wedding Details</h2><div className="detail-divider"></div></div><div className="details-grid"><div className="detail-card" data-fade=""><div className="detail-icon"><svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="#D4AF37" strokeWidth="1.3"></rect><path d="M3 10H21" stroke="#D4AF37" strokeWidth="1.3"></path><path d="M8 3V7M16 3V7" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round"></path></svg></div><div className="detail-label">Date</div><div className="detail-main" id="detailDate"></div><div className="detail-sub" id="detailDateSub"></div></div><div className="detail-card" data-fade=""><div className="detail-icon"><svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#D4AF37" strokeWidth="1.3"></circle><path d="M12 7V12L15.5 14" stroke="#D4AF37" strokeWidth="1.3" strokeLinecap="round"></path></svg></div><div className="detail-label">Time</div><div className="detail-main" id="detailTime"></div><div className="detail-sub">Onwards</div></div><div className="detail-card" data-fade=""><div className="detail-icon"><svg viewBox="0 0 24 24" fill="none"><path d="M12 22C12 22 19 14.6 19 9.5C19 5.36 15.64 2 12 2C8.36 2 5 5.36 5 9.5C5 14.6 12 22 12 22Z" stroke="#D4AF37" strokeWidth="1.3"></path><circle cx="12" cy="9.5" r="2.5" stroke="#D4AF37" strokeWidth="1.3"></circle></svg></div><div className="detail-label">Venue</div><div className="detail-main" id="detailVenue"></div><div className="detail-sub" id="detailVenueSub"></div></div></div><div className="map-cta" data-fade=""><a className="gold-btn" id="mapLink" href="#" target="_blank" rel="noopener"><span>View Location</span></a></div></div></section><section className="banner-section" id="location" hidden={!SHOW_EVENT_DETAILS}><img className="banner-img" src="assets/map.jpg?v=3" alt="Thappy House, Palathingal, Parappanangadi location map" /><div className="banner-overlay-card map-overlay-card" data-fade=""><a className="gold-btn" id="mapLink2" href="#" target="_blank" rel="noopener"><span>View Location in Maps</span></a></div></section></div>



<section id="sponsors"><div className="sp-inner">
<div className="sp-eyebrow">With Best Compliments</div>
<h2 className="sp-title">Sharing Happiness</h2>
<div className="sp-rule" aria-hidden="true"></div>
<div className="sp-main">
  <div className="sp-brand"><img src="assets/sponsor-thappys.png" alt="Thappys Group" /></div>
  <div className="sp-vline" aria-hidden="true"></div>
  <div className="sp-brand"><img src="assets/sponsor-raiqa.png" alt="Al Raiqa United Group" /></div>
</div>
<div className="sp-sub">
  <img src="assets/sponsor-vitamin.png" alt="Vitamin Palace" />
  <img src="assets/sponsor-juiceco.png" alt="Juiceco" />
  <img src="assets/sponsor-protech.png" alt="Protech Engineering" />
  <img src="assets/sponsor-taasco.png" alt="Taasco" />
</div>
</div></section>

<footer id="footer" className="banner-section"><img className="banner-img" src="assets/footer.jpg?v=3" alt="Thank you for celebrating with us" /></footer>

<audio id="bgMusic" src="assets/wedding-song.mp3?v=2" loop preload="auto"></audio>





    </>
  )
}

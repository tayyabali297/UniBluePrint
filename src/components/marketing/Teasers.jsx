import './teasers.css'

// Marketing teasers for the Lifestyle, Wellbeing and Elevation pages.
// Every business and coach here is made up. Nothing real is shown, so no permission is needed.
// The look follows the app: rose for Lifestyle, purple for Elevation, bank card shaped cards.

export function LifestylePhone({ tilt = 'rotate(-1.5deg)', className = '' }) {
  return (
    <div className={`tz-root ${className}`} aria-hidden="true">
          <div className="tz-phone" style={{ transform: tilt }}><div className="tz-screen tz-life">
            <div className="tz-sb"><span>9:41</span><span>●●●</span></div>
            <p className="tz-ttl">Lifestyle</p>
            <div className="tz-srch">Search partners</div>
            <div className="tz-chipsrow"><span className="tz-on">All</span><span>Food</span><span>Fitness</span><span>Beauty</span></div>

            <div className="tz-card tz-ubp">
              <div className="tz-ring"></div><div className="tz-ring tz-b"></div>
              <div className="tz-tile" style={{ width: '30px', height: '30px', left: '10px', top: '10px', background: '#1E3A5F', fontSize: '11px' }}>UBP</div>
              <div className="tz-nm" style={{ left: '48px', fontSize: '14px' }}>UniBlueprint Pro</div>
              <div className="tz-pill" style={{ left: '48px', top: '28px', border: '0', padding: '0', fontSize: '7px', letterSpacing: '1.3px', opacity: '.7' }}>THE STANDARD</div>
              <div className="tz-mk">UBP</div>
              <div className="tz-big">MEMBER NO.</div><div className="tz-n0">0000</div>
              <div className="tz-free">Free until 31 Jan</div>
              <div className="tz-tg">Pro is free for everyone for now.</div><div className="tz-go">›</div>
            </div>

            <div className="tz-stack" style={{ marginTop: '14px' }}>
              <div className="tz-card" style={{ background: 'linear-gradient(135deg,#9C6B47,#6E4529)', '--fg': '#FFF6EC' }}><div className="tz-wm">HC</div><div className="tz-tile">HC</div><div className="tz-nm">Harbour Coffee</div><div className="tz-pill">10% off all drinks</div><div className="tz-sl">Coffee and fresh bakes near campus.</div><div className="tz-mk">UBP</div><div className="tz-heart">♡</div></div>
              <div className="tz-card" style={{ background: 'linear-gradient(135deg,#43A56F,#2A7A4F)', '--fg': '#F2FFF7' }}><div className="tz-wm">NG</div><div className="tz-tile">NG</div><div className="tz-nm">Northside Gym</div><div className="tz-pill">50% off joining</div><div className="tz-sl">Full gym access at a student rate.</div><div className="tz-mk">UBP</div><div className="tz-heart">♡</div></div>
              <div className="tz-card" style={{ background: 'linear-gradient(135deg,#D44B9E,#A52A78)', '--fg': '#FFF0F8' }}><div className="tz-wm">GS</div><div className="tz-tile">GS</div><div className="tz-nm">Glow Studio</div><div className="tz-pill">20% off first visit</div><div className="tz-sl">Lashes, brows and nails.</div><div className="tz-mk">UBP</div><div className="tz-heart">♡</div><div className="tz-ab">Book a slot, then show your code at the desk.</div><div className="tz-code">MEMBER CODE</div><div className="tz-num">UBP 4821</div><div className="tz-chips"><span>Galway</span><span>Nails</span></div></div>
            </div>
            <div className="tz-hint">See the offer and your code. Open the app.</div>
          </div></div>

    </div>
  )
}

export function WellbeingPhone({ tilt = 'rotate(-1deg)', className = '' }) {
  return (
    <div className={`tz-root ${className}`} aria-hidden="true">
          <div className="tz-phone" style={{ transform: tilt }}><div className="tz-screen tz-well">
            <div className="tz-sb"><span>9:41</span><span>●●●</span></div>
            <p className="tz-ttl">Wellbeing</p>
            <div className="tz-crisis"><div className="tz-ic">✆</div><div><b>Need to talk? Samaritans 116 123</b><small>Free, 24 hours a day</small></div></div>
            <div className="tz-cats"><span className="tz-on">Crisis</span><span>Counselling</span><span>Students</span><span>More</span></div>
            <div className="tz-hl">
              <div className="tz-it"><div className="tz-t"><b>Samaritans</b><small>24/7, free to call</small></div><div className="tz-num">116 123</div><div className="tz-call">✆</div></div>
              <div className="tz-it"><div className="tz-t"><b>Pieta</b><small>24/7, free to call</small></div><div className="tz-num">1800 247 247</div><div className="tz-call">✆</div></div>
              <div className="tz-it"><div className="tz-t"><b>Text About It</b><small>24/7, free to text</small></div><div className="tz-num">HELLO to 50808</div><div className="tz-call">✉</div></div>
              <div className="tz-it"><div className="tz-t"><b>Niteline</b><small>Term nights, late</small></div><div className="tz-num">1800 793 793</div><div className="tz-call">✆</div></div>
              <div className="tz-it"><div className="tz-t"><b>Jigsaw</b><small>Free support, ages 12 to 25</small></div><div className="tz-num">jigsaw.ie</div><div className="tz-call">↗</div></div>
            </div>
            <div className="tz-more">Browse all support groups</div>
            <div className="tz-disc">Not medical advice. In an emergency call 999 or 112.</div>
          </div></div>
    </div>
  )
}

export function ElevationPhone({ tilt = 'rotate(1.5deg)', className = '' }) {
  return (
    <div className={`tz-root ${className}`} aria-hidden="true">
          <div className="tz-phone" style={{ transform: tilt }}><div className="tz-screen tz-elev">
            <div className="tz-sb"><span>9:41</span><span>●●●</span></div>
            <p className="tz-kick">Elevation Blueprint</p>
            <p className="tz-ttl" style={{ marginTop: '3px' }}>Meet your coach</p>
            <div className="tz-srch">Search coaches</div>
            <div className="tz-chipsrow"><span className="tz-on">Fitness</span><span>Career</span><span>Creative</span></div>
            <div className="tz-coaches">
              <div className="tz-coach" style={{ left: '46px', top: '14px', transform: 'rotate(6deg)', opacity: '.85' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#7B5EA7,#2D1F4A)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-cn">Conor Walsh</div><div className="tz-cc">Career Coaching</div></div></div>
              <div className="tz-coach" style={{ left: '2px', top: '0', transform: 'rotate(-2deg)' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#3A6EA5,#1B2F4B)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-tags"><span>Taking clients</span><span>Dublin</span></div><div className="tz-cn">Aoife Brennan</div><div className="tz-cc">Personal Training</div><p className="tz-bio">Strength coach for people who feel lost in the gym.</p><div className="tz-cx"><span>Strength</span><span>Fat loss</span><span>Home workouts</span></div></div></div>
            </div>
            <div className="tz-dots"><i className="tz-on"></i><i></i><i></i><i></i></div>
            <div className="tz-hint tz-solid">Swipe to meet them</div>
          </div></div>
    </div>
  )
}

// The same coach screen, flat and smaller, for the homepage phone that cycles between screens.
export function ElevationCompact() {
  return (
    <div className="tz-root" aria-hidden="true">
          <div className="tz-screen tz-elev tz-flat">
            <div className="tz-sb"><span>9:41</span><span>●●●</span></div>
            <p className="tz-kick">Elevation Blueprint</p>
            <p className="tz-ttl" style={{ marginTop: '3px' }}>Meet your coach</p>
            <div className="tz-srch">Search coaches</div>
            <div className="tz-chipsrow"><span className="tz-on">Fitness</span><span>Career</span><span>Creative</span></div>
            <div className="tz-coaches">
              <div className="tz-coach" style={{ left: '46px', top: '14px', transform: 'rotate(6deg)', opacity: '.85' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#7B5EA7,#2D1F4A)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-cn">Conor Walsh</div><div className="tz-cc">Career Coaching</div></div></div>
              <div className="tz-coach" style={{ left: '2px', top: '0', transform: 'rotate(-2deg)' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#3A6EA5,#1B2F4B)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-tags"><span>Taking clients</span><span>Dublin</span></div><div className="tz-cn">Aoife Brennan</div><div className="tz-cc">Personal Training</div><p className="tz-bio">Strength coach for people who feel lost in the gym.</p><div className="tz-cx"><span>Strength</span><span>Fat loss</span><span>Home workouts</span></div></div></div>
            </div>
            <div className="tz-dots"><i className="tz-on"></i><i></i><i></i><i></i></div>
            <div className="tz-hint tz-solid">Swipe to meet them</div>
          </div>
    </div>
  )
}

export function BusinessCards({ className = '' }) {
  return (
    <div className={`tz-root ${className}`} aria-hidden="true">
          <div className="tz-row">
            <div className="tz-card" style={{ background: 'linear-gradient(135deg,#9C6B47,#6E4529)', '--fg': '#FFF6EC' }}><div className="tz-wm">HC</div><div className="tz-tile">HC</div><div className="tz-nm">Harbour Coffee</div><div className="tz-pill">10% off all drinks</div><div className="tz-sl">Coffee and fresh bakes near campus.</div><div className="tz-mk">UBP</div><div className="tz-heart">♡</div><div className="tz-ab">Show your code at the counter. Valid Monday to Friday.</div><div className="tz-hr">OPEN TODAY 8AM TO 6PM</div><div className="tz-code">MEMBER CODE</div><div className="tz-num">UBP 0000</div><div className="tz-chips"><span>Dublin</span><span>Coffee</span><span>Bakes</span></div></div>
            <div className="tz-card" style={{ background: 'linear-gradient(135deg,#43A56F,#2A7A4F)', '--fg': '#F2FFF7' }}><div className="tz-wm">NG</div><div className="tz-tile">NG</div><div className="tz-nm">Northside Gym</div><div className="tz-pill">50% off joining</div><div className="tz-sl">Full gym access at a student rate.</div><div className="tz-mk">UBP</div><div className="tz-heart">♡</div><div className="tz-ab">Classes, weights and a quiet study hour on Sundays.</div><div className="tz-hr">OPEN TODAY 6AM TO 10PM</div><div className="tz-code">MEMBER CODE</div><div className="tz-num">UBP 0000</div><div className="tz-chips"><span>Cork</span><span>Gym</span><span>Classes</span></div></div>
            <div className="tz-card" style={{ background: 'linear-gradient(135deg,#3C63D6,#2748A0)', '--fg': '#F1F5FF' }}><div className="tz-wm">PC</div><div className="tz-tile">PC</div><div className="tz-nm">Pixel and Co</div><div className="tz-pill">15% off first project</div><div className="tz-sl">Logos, websites and social content.</div><div className="tz-mk">UBP</div><div className="tz-heart">♡</div><div className="tz-ab">Small studio for societies, side projects and new brands.</div><div className="tz-hr">REPLIES WITHIN A DAY</div><div className="tz-code">MEMBER CODE</div><div className="tz-num">UBP 0000</div><div className="tz-chips"><span>Limerick</span><span>Logos</span><span>Web</span></div></div>
          </div>
    </div>
  )
}

export function CoachCards({ className = '' }) {
  return (
    <div className={`tz-root ${className}`} aria-hidden="true">
          <div className="tz-crow">
            <div className="tz-coach" style={{ background: '#222' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#3A6EA5,#1B2F4B)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-tags"><span>Taking clients</span><span>Dublin</span></div><div className="tz-cn">Aoife Brennan</div><div className="tz-cc">Personal Training</div><p className="tz-bio">Strength coach for people who feel lost in the gym.</p><div className="tz-cx"><span>Strength</span><span>Fat loss</span><span>In person</span></div></div></div>
            <div className="tz-coach" style={{ background: '#222' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#7B5EA7,#2D1F4A)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-tags"><span>Taking clients</span><span>Online</span></div><div className="tz-cn">Conor Walsh</div><div className="tz-cc">Career Coaching</div><p className="tz-bio">Helps final years get from application to offer.</p><div className="tz-cx"><span>CVs</span><span>Interviews</span><span>Graduate jobs</span></div></div></div>
            <div className="tz-coach" style={{ background: '#222' }}><div className="tz-ph" style={{ background: 'linear-gradient(160deg,#C0577A,#4A1F33)' }}></div><div className="tz-shade"></div><div className="tz-info"><div className="tz-tags"><span>Taking clients</span><span>Galway</span></div><div className="tz-cn">Niamh Doyle</div><div className="tz-cc">Creative Mentorship</div><p className="tz-bio">Build a portfolio you are proud to send out.</p><div className="tz-cx"><span>Photography</span><span>Branding</span><span>Portfolios</span></div></div></div>
          </div>
    </div>
  )
}

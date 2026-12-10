import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Award, BadgePercent, Building2, HandHeart, Landmark, MapPin, Menu, Presentation, Sparkles, Star, Sun, Moon, UsersRound, X } from 'lucide-react';
import { achievements, localEvents, paymentMethods, schoolPhotos, schoolProfile } from './data/schoolData';

const sitePath = (path = '') => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
const currentRoute = () => {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
  const pathname = window.location.pathname;
  return (basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname).replace(/\/$/, '') || '/';
};

const stats = [
  { label: 'Students', value: schoolProfile.totalStudents, detail: 'Across Nursery to Eight', icon: UsersRound },
  { label: 'Free education', value: schoolProfile.freeStudents, detail: 'Students studying free', icon: HandHeart },
  { label: 'Fee concession', value: schoolProfile.concessionStudents, detail: 'Students receiving concession', icon: BadgePercent },
  { label: 'Teachers', value: schoolProfile.teachers, detail: 'Teaching staff', icon: Presentation },
];

function Header({ gallery = false, theme = 'dark', onToggleTheme, onContact }){
  const [open, setOpen] = useState(false);
  const root = gallery ? sitePath() : '';
  const links = [
    { label: 'Our story', href: `${root}#story` }, { label: 'At a glance', href: `${root}#numbers` },
    { label: 'School life', href: `${root}#academics` }, { label: 'Events', href: `${root}#events` },
    { label: 'Gallery', href: sitePath('gallery') }, { label: 'Contact us', href: '#contact', contact: true }, { label: 'Support', href: `${root}#support` },
  ];
  return <header className="site-header">
    <a className="brand" href={gallery ? sitePath() : '#top'} aria-label="Ghazali Public School home">
      <span className="brand-mark"><img src={sitePath('logo.png')} alt="" /></span>
      <span><strong>Ghazali Public School</strong><small>Mona Syedan</small></span>
    </a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} onClick={() => setOpen(false)}>
      {links.map((link) => link.contact
        ? <button className="contact-nav-trigger" type="button" key={link.label} aria-haspopup="dialog" onClick={() => { setOpen(false); onContact?.(); }}>{link.label}</button>
        : <a className={gallery && link.label === 'Gallery' ? 'is-current' : ''} key={link.label} href={link.href}>{link.label}</a>)}
    </nav>
    <div className="header-actions"><button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>
  </header>;
}

function StatCard({ item }) {
  const Icon = item.icon;
  const [count, setCount] = useState(0);
  useEffect(() => {
    const node = document.getElementById(`stat-${item.label}`);
    if (!node) return undefined;
    let frame;
    let observer;
    const start = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) { setCount(item.value); return; }
      const began = performance.now();
      const duration = 1100;
      const tick = (now) => {
        const progress = Math.min((now - began) / duration, 1);
        setCount(Math.round(item.value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { start(); observer.disconnect(); }
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => { observer?.disconnect(); cancelAnimationFrame(frame); };
  }, [item]);
  return <article className="stat-card" id={`stat-${item.label}`}><span className="stat-icon"><Icon size={19} /></span><strong className="stat-number">{count}</strong><span className="stat-label">{item.label}</span><span className="stat-detail">{item.detail}</span></article>;
}

function PhotoGallery({ standalone = false }) {
  const [selected, setSelected] = useState(-1);
  const visiblePhotos = standalone ? schoolPhotos : [schoolPhotos[24], schoolPhotos[19], schoolPhotos[29], schoolPhotos[9], schoolPhotos[22], schoolPhotos[38]];
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') setSelected(-1);
      if (selected >= 0 && e.key === 'ArrowRight') setSelected((i) => (i + 1) % schoolPhotos.length);
      if (selected >= 0 && e.key === 'ArrowLeft') setSelected((i) => (i - 1 + schoolPhotos.length) % schoolPhotos.length);
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = selected >= 0 ? 'hidden' : '';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [selected]);
  return <section className={standalone ? 'gallery-section gallery-page' : 'gallery-section'} id="gallery">
    <div className="section-inner gallery-inner">
      <div className={`section-heading ${standalone ? '' : 'gallery-overview-heading'}`}><div><span className="eyebrow">{standalone ? 'A little of school life' : 'School photographs'}</span><h2>{standalone ? 'The school, in pictures' : 'Life at Ghazali'}</h2><p>Scenes from classrooms, activities and school life in Mona Syedan.</p></div>{!standalone && null}</div>
      <div className="photo-grid">{visiblePhotos.map((photo, i) => <button className="photo-tile" key={photo.src} onClick={() => setSelected(standalone ? i : schoolPhotos.indexOf(photo))} aria-label={`View school photograph ${i + 1}`}><img src={sitePath(photo.src)} alt={photo.alt} loading="lazy" /></button>)}</div>
    </div>
    {selected >= 0 && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={() => setSelected(-1)}>
      <button className="lightbox-close" onClick={() => setSelected(-1)} aria-label="Close"><X /></button>
      <button className="lightbox-arrow prev" onClick={(e) => { e.stopPropagation(); setSelected((selected - 1 + schoolPhotos.length) % schoolPhotos.length); }} aria-label="Previous photo"><ArrowLeft /></button>
      <img src={sitePath(schoolPhotos[selected].src)} alt={schoolPhotos[selected].alt} onClick={(e) => e.stopPropagation()} />
      <button className="lightbox-arrow next" onClick={(e) => { e.stopPropagation(); setSelected((selected + 1) % schoolPhotos.length); }} aria-label="Next photo"><ArrowRight /></button>
      <span className="lightbox-count">{selected + 1} / {schoolPhotos.length}</span>
    </div>}
  </section>;
}

function Support() {
  return <section className="support-section" id="support"><div className="section-inner split-grid support-inner">
    <div className="support-copy"><span className="eyebrow">Help keep learning within reach</span><h2>Support a child’s education</h2><p>Affordable fees help make schooling accessible to village families. Students who cannot afford fees can study free, with fee concessions available to others.</p><p>Choose a contribution method to see the available account options.</p><button className="hero-cta" onClick={() => window.dispatchEvent(new Event('open-contribution-options'))}>Explore ways to contribute <ArrowRight size={17}/></button></div>
    <div className="support-action-card"><span className="bank-icon"><HandHeart size={25} /></span><strong>Every contribution helps</strong><p>Support affordable learning for children in Mona Syedan.</p><a className="text-link" href="#numbers">See the school at a glance <ArrowRight size={17}/></a></div>
  </div></section>;
}

function Footer({ gallery = false, onContact }) {
  const link = (id) => gallery ? `${sitePath()}#${id}` : `#${id}`;
  return <footer className="site-footer"><div className="footer-image" /><div className="footer-inner">
    <a className="brand footer-brand" href={gallery ? sitePath() : '#top'}><span className="brand-mark"><img src={sitePath('logo.png')} alt="" /></span><span><strong>Ghazali Public School</strong><small>Mona Syedan</small></span></a>
    <nav className="footer-links" aria-label="Footer navigation"><a href={link('story')}>Our story</a><a href={link('academics')}>Academics</a><a href={link('facilities')}>Facilities</a><a href={link('achievements')}>Achievements</a><a href={link('events')}>Local events</a><a href={sitePath('gallery')}>Gallery</a><a href={link('support')}>Support</a><a href={link('visit')}>Find us</a><button className="contact-footer-trigger" type="button" aria-haspopup="dialog" onClick={onContact}>Contact us</button><a href={sitePath('privacy')}>Privacy policy</a></nav>
    <span className="footer-note">Affordable learning. A village’s shared future.</span><span className="copyright">© {new Date().getFullYear()} Ghazali Public School</span>
  </div></footer>;
}


function ContributionModal({ onClose }) {
  const methods=[{name:'EasyPaisa',logo:sitePath('images/epaisa.png'),className:'easypaisa',number:'03XX XXXXXXX'},{name:'JazzCash',logo:sitePath('images/jc.jpg'),className:'jazzcash',number:'03XX XXXXXXX'},{name:'Deutsche Bank',logo:sitePath('images/db.png'),className:'deutsche',number:'IBAN: XXXX XXXX XXXX'}];
  return <div className="contribution-backdrop" role="dialog" aria-modal="true" aria-labelledby="contribution-title" onClick={onClose}><div className="contribution-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={onClose} aria-label="Close"><X/></button><span className="eyebrow">Ways to contribute</span><h2 id="contribution-title">Support a child’s education</h2><p>Replace the sample details with the school’s confirmed account information.</p>{methods.map(m=><div className="contribution-row" key={m.name}><span className={`provider-mark ${m.className}`}><img src={m.logo} alt=""/></span><div className="contribution-details"><strong>{m.number}</strong><span>Account title: Ghazali Public School</span></div><b>{m.name}</b></div>)}</div></div>;
}

function SchoolPage({ theme, onToggleTheme, onContact, showContact, onCloseContact }) {
  const heroSlides = [
    { src: sitePath('Pics/hero.jpg'), alt: 'Ghazali Public School building in Mona Syedan' },
    { src: sitePath('Pics/class.jpg'), alt: 'A Ghazali Public School classroom' },
    { src: sitePath('Pics/tour7.jpg'), alt: 'Students on a school field trip' },
  ];
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [showContribution, setShowContribution] = useState(false);
  useEffect(() => { const open=()=>setShowContribution(true); window.addEventListener('open-contribution-options',open); return ()=>window.removeEventListener('open-contribution-options',open); }, []);
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (heroPaused || motionPreference.matches) return undefined;
    const interval = window.setInterval(() => setHeroSlide((current) => (current + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(interval);
  }, [heroPaused]);
  return <div className="site-shell" id="top"><Header theme={theme} onToggleTheme={onToggleTheme} onContact={onContact} /><main>
    <section className="hero-section" onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)} onFocus={() => setHeroPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeroPaused(false); }}>
      <div className="hero-media" aria-hidden="true"><div className="hero-track" style={{ transform: `translateX(-${(heroSlide * 100) / heroSlides.length}%)` }}>{heroSlides.map((slide) => <img className="hero-photo" key={slide.src} src={slide.src} alt="" style={{ objectPosition: window.matchMedia('(max-width: 560px)').matches ? (slide.src.includes('tour7') ? 'center 22%' : 'center 25%') : 'center center' }} />)}</div></div>
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-content"><span className="eyebrow hero-eyebrow">A village school · Since {schoolProfile.startingYear}</span><h1>A good education,<br /><em>within reach.</em></h1><p>Ghazali Public School makes education affordable for children in Mona Syedan, with free education for students who cannot afford the fees.</p><a className="hero-cta" href="#story">Discover our school <ArrowDown size={17} /></a><span className="hero-location"><MapPin size={15} /> Mona Syedan, Punjab, Pakistan</span></div>
      <div className="hero-caption"><span>Ghazali Public School</span><span>Mona Syedan</span></div>
    </section>

    <section className="stats-section lattice-background" id="numbers"><div className="section-inner"><div className="stats-heading"><span className="eyebrow">School at a glance</span><h2>Learning, made possible<br /><em>for more children.</em></h2></div><div className="stats-grid">{stats.map((item) => <StatCard item={item} key={item.label} />)}</div></div></section>

    <Support />

    <section className="achievement-section lattice-background" id="achievements"><Star className="achievement-star star-left" size={28} fill="currentColor" /><Star className="achievement-star star-right" size={19} fill="currentColor" /><div className="section-inner achievement-inner"><div className="achievement-copy"><span className="eyebrow">Proud school milestones</span><h2>Top positions<br /><em>in the district.</em></h2><p className="achievement-intro">Recognition earned by Ghazali Public School students through strong results and dedicated teaching.</p></div><div className="achievement-cards">{achievements.map((item) => <article className="achievement-card" key={item.year}><span className="achievement-icon"><Award size={23} /></span><span className="achievement-year">{item.year}</span><strong>{item.className}</strong><span>{item.note}</span></article>)}</div></div></section>

    <section className="story-section surface-crinkle" id="story"><div className="section-inner split-grid">
      <div className="editorial-photo story-photo"><img src={sitePath('Pics/c.png')} alt="Ghazali Public School campus courtyard" loading="lazy" /><span className="image-caption">Ghazali Public School · Mona Syedan</span></div>
      <div className="story-copy"><span className="eyebrow">A school rooted in its village</span><h2>Learning should be<br /><em>within reach.</em></h2><p>Founded in 2015 by Sajjad Naqvi, Ghazali Public School provides affordable education to children in Mona Syedan. Students whose families cannot afford the fees can study free, while fee concessions help make education accessible to more families.</p><p>The school is a branch of <strong>The Ghazalian Group of Colleges</strong>, serving students from Nursery to Eight.</p><a className="text-link" href="#academics">Explore the school <ArrowRight size={17} /></a></div>
    </div></section>

    <section className="academics-section surface-mottle" id="academics"><div className="section-inner split-grid academics-grid">
      <div className="story-copy"><span className="eyebrow">Classrooms and curriculum</span><h2>A strong foundation,<br /><em>steady progress.</em></h2><p>Learning follows the school’s chosen curriculum, with teachers supporting students throughout their years at Ghazali.</p>
        <div className="grade-timeline" aria-label="Classes from Nursery to Eight"><div className="grade-track" /><div className="grade-stop"><span className="grade-dot" /><strong>Nursery</strong></div><div className="grade-stop grade-stop-end"><span className="grade-dot" /><strong>Eight</strong></div></div>
        <div className="curriculum-card"><span className="mini-label">Curriculum</span><div className="curriculum-pills"><span className="curriculum-logo-pill"><img src="https://afaq.edu.pk/wp-content/uploads/2022/07/AFAQ-Logo-PNG-.png" alt=""/>Afaq Sunseries</span><span className="curriculum-logo-pill"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjVk61FH6fRjVcVaIbmpfxCunZVIIyWUbq2H2vLQ63WbOCxB9V5BYLcdE&s=10" alt=""/>PCTB</span></div></div>
        <div className="teacher-card"><span className="teacher-emblem"><Presentation size={21} /></span><div className="teacher-count"><small>Teaching staff</small><strong>{schoolProfile.teachers} teachers</strong></div><div className="teacher-quals"><small>Qualifications</small><div>{schoolProfile.teacherQualifications.map((qualification) => <span key={qualification}>{qualification}</span>)}</div></div></div>
      </div>
      <div className="editorial-photo academics-photo"><img src={sitePath('Pics/class.jpg')} alt="A classroom at Ghazali Public School" loading="lazy" /><span className="image-caption">Classroom learning</span></div>
    </div></section>

    <section className="facilities-section surface-crinkle" id="facilities"><div className="section-inner split-grid">
      <div className="story-copy"><span className="eyebrow">A welcoming place to learn</span><h2>Space to learn<br /><em>and play.</em></h2><p>The school building has nine rooms, two washrooms and an office. Its facilities include:</p><div className="facility-list">{schoolProfile.facilities.map((facility) => <span key={facility}><Sparkles size={15} />{facility}</span>)}</div></div>
      <div className="facility-visual"><img className="facility-main" src={sitePath('Pics/class.jpg')} alt="Student desks in a school classroom" loading="lazy" /><img className="facility-inset" src={sitePath('Pics/writing.jpg')} alt="A student writing in class" loading="lazy" /><div className="facility-note"><Building2 size={19} /><span><strong>9 rooms</strong><small>plus 2 washrooms and an office</small></span></div></div>
    </div></section>

    <section className="events-section" id="events"><div className="section-inner"><div className="section-heading"><div><span className="eyebrow">Local events</span><h2>Life at Ghazali</h2><p>Functions and celebrations at Ghazali Public School.</p></div><a className="text-link" href={sitePath('gallery')}>View all photographs <ArrowRight size={17}/></a></div><div className="events-grid">{localEvents.map((event) => <article className={`event-card ${event.image ? 'has-photo' : 'event-art-card'}`} key={event.title}>{event.image ? <div className="event-image"><img src={sitePath(`/Pics/${encodeURIComponent(event.image)}`)} alt={`A school photo from around ${event.title.toLowerCase()}`} loading="lazy" /></div> : <div className="event-art"><span className="event-art-ring"/><Sparkles size={27}/><span className="event-art-caption">Ghazali · Mona Syedan</span></div>}<div className="event-copy"><h3>{event.title}</h3><p>{event.detail}</p></div></article>)}</div></div></section>

    <section className="visit-section surface-mottle" id="visit"><div className="section-inner split-grid visit-inner"><a className="map-card" href="https://www.google.com/maps?q=32.4541667,73.1338056" target="_blank" rel="noreferrer" aria-label="Open Ghazali Public School location in Google Maps"><iframe title="Map showing Ghazali Public School in Mona Syedan" src="https://maps.google.com/maps?q=32.4541667,73.1338056&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></a><div className="visit-copy"><span className="eyebrow">Find us</span><h2>Ghazali Public School<br /><em>Mona Syedan</em></h2><p>Village Mona Syedan, Punjab, Pakistan</p><a className="text-link" href="https://www.google.com/maps?q=32.4541667,73.1338056" target="_blank" rel="noreferrer">Open location in Google Maps <ArrowRight size={17} /></a></div></div></section>
  </main><Footer onContact={onContact} /><PrivacyPolicyModal showContribution={showContribution} onClose={()=>setShowContribution(false)} />{showContact && <ContactModal onClose={onCloseContact} />}</div>;
}


function ContactModal({ onClose }) {
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') onClose(); };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);
  const message = "Hello, I’d like to know more about Ghazali Public School.";
  const whatsapp = `https://wa.me/491759348573?text=${encodeURIComponent(message)}`;
  const email = `mailto:abc@gmail.com?subject=${encodeURIComponent('Enquiry about Ghazali Public School')}&body=${encodeURIComponent(message)}`;
  return <div className="contribution-backdrop contact-backdrop" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={onClose}>
    <div className="contribution-modal contact-modal" onClick={(event) => event.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close contact options"><X /></button>
      <span className="eyebrow">Get in touch</span>
      <h2 id="contact-title">Contact Ghazali Public School</h2>
      <p>Choose how you’d like to contact the school.</p>
      <div className="contact-options">
        <a className="contact-option" href={email}><img className="contact-provider-logo" src={sitePath('images/gmail.jpeg')} alt="" /><span><strong>Email</strong><small>abc@gmail.com</small></span><ArrowRight size={17} /></a>
        <a className="contact-option" href={whatsapp} target="_blank" rel="noreferrer"><img className="contact-provider-logo" src={sitePath('images/whats.jpeg')} alt="" /><span><strong>WhatsApp</strong><small>Send a prefilled message</small></span><ArrowRight size={17} /></a>
      </div>
    </div>
  </div>;
}

function PrivacyPolicyModal({ showContribution, onClose }) {
 const path=window.location.pathname.replace(/\/$/,'');
 if(currentRoute()==='/privacy') return <main className="privacy-page"><a className="text-link" href={sitePath()}><ArrowLeft size={16} /> Back to school website</a><h1>Privacy policy</h1><p className="privacy-lead">Your privacy matters.</p><p>This website does not collect or store personal information. If you choose to contact the school through WhatsApp, your message is handled by WhatsApp and the school according to their own practices.</p></main>;
 return showContribution ? <ContributionModal onClose={onClose}/> : null;
}

export default function App() {
  const [theme,setTheme]=useState(()=>localStorage.getItem('ghazali-theme')||'dark');
  const [showContact,setShowContact]=useState(false);
  const openContact=()=>setShowContact(true);
  const closeContact=()=>setShowContact(false);
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('ghazali-theme',theme)},[theme]);
  const toggleTheme=()=>setTheme(t=>t==='dark'?'light':'dark');
  if(currentRoute()==='/privacy') return <div className="site-shell"><Header gallery theme={theme} onToggleTheme={toggleTheme} onContact={openContact}/><PrivacyPolicyModal/><Footer gallery onContact={openContact}/>{showContact && <ContactModal onClose={closeContact}/>}</div>;
  const gallery = currentRoute() === '/gallery';
  if (gallery) return <div className="site-shell"><Header gallery theme={theme} onToggleTheme={toggleTheme} onContact={openContact} /><main><div className="gallery-intro"><a className="text-link gallery-back" href={sitePath()}><ArrowLeft size={16} /> Back to school website</a><span className="eyebrow">Ghazali Public School · Mona Syedan</span><h1>Everyday moments.<br /><em>Real school life.</em></h1></div><PhotoGallery standalone /></main><Footer gallery onContact={openContact} />{showContact && <ContactModal onClose={closeContact}/>}</div>;
  return <SchoolPage theme={theme} onToggleTheme={toggleTheme} onContact={openContact} showContact={showContact} onCloseContact={closeContact} />;
}

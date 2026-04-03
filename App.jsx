import React, { useState, useEffect, useRef } from 'react'
import {
  Brain, Menu, X, MapPin, Calendar, Clock, Users,
  Phone, Mail, ChevronRight, ArrowRight, Star,
  GraduationCap, Heart, Briefcase, CheckCircle,
  Sparkles, Shield, Zap, Globe, BookOpen, Award,
  Building, Home, School, Landmark, MessageSquare,
  Twitter, Facebook, Linkedin, Instagram, Youtube,
  Navigation, Coffee, Lightbulb, Target, HandHeart,
  PhoneCall
} from 'lucide-react'

// ── Contact / Booking stub ──────────────────────────────────────────────────
const handleBookSession = (type) => {
  alert(`Booking Request: "${type}"\n\nIntegration: Connect this button to your booking form, Calendly link, or contact form to schedule an in-person session.`)
}
const handleContact = () => {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

// ── useInView hook ──────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView]
}

// ── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Who I Teach', href: '#programs' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Locations', href: '#locations' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(255,250,240,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      boxShadow: scrolled ? '0 1px 0 rgba(180,120,40,0.12)' : 'none',
      padding: scrolled ? '0.7rem 0' : '1.2rem 0',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: 'linear-gradient(135deg, #C2410C, #EA580C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 3px 10px rgba(194,65,12,0.35)'
          }}>
            <Brain size={21} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', color: '#1C1208', fontSize: '1rem', fontWeight: 700, lineHeight: 1.1 }}>Lachapelle's</div>
            <div style={{ fontFamily: 'Lato, sans-serif', color: '#C2410C', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>AI Learning</div>
          </div>
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2.2rem' }} className="nav-desktop">
          {links.map(l => (
            <a key={l.label} href={l.href} style={{
              fontFamily: 'Lato, sans-serif', fontWeight: 600, fontSize: '0.88rem',
              color: '#3D2B1A', textDecoration: 'none', letterSpacing: '0.01em', transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = '#C2410C'}
              onMouseLeave={e => e.target.style.color = '#3D2B1A'}
            >{l.label}</a>
          ))}
        </div>

        <button onClick={() => handleBookSession('Initial Inquiry')} className="nav-desktop"
          style={{
            background: 'linear-gradient(135deg, #C2410C, #EA580C)', color: 'white', border: 'none',
            borderRadius: 10, padding: '0.6rem 1.4rem',
            fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '0.88rem',
            cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: '0 3px 12px rgba(194,65,12,0.35)', letterSpacing: '0.01em'
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 18px rgba(194,65,12,0.45)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 3px 12px rgba(194,65,12,0.35)' }}
        >Book a Session →</button>

        <button onClick={() => setOpen(!open)} className="nav-mobile" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#1C1208' }}>
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div style={{ background: '#FFFAF0', borderTop: '1px solid rgba(194,65,12,0.12)', padding: '1.5rem' }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', fontFamily: 'Lato, sans-serif', fontWeight: 600,
              color: '#3D2B1A', textDecoration: 'none', fontSize: '1.05rem',
              padding: '0.7rem 0', borderBottom: '1px solid rgba(60,43,26,0.07)'
            }}>{l.label}</a>
          ))}
          <button onClick={() => handleBookSession('Initial Inquiry')} style={{
            marginTop: '1.1rem', width: '100%',
            background: 'linear-gradient(135deg, #C2410C, #EA580C)', color: 'white', border: 'none',
            borderRadius: 10, padding: '0.85rem', fontFamily: 'Lato, sans-serif', fontWeight: 700,
            fontSize: '1rem', cursor: 'pointer'
          }}>Book a Session</button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .nav-desktop { display: none !important; } }
        @media (min-width: 769px) { .nav-mobile { display: none !important; } }
      `}</style>
    </nav>
  )
}

// ── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #FFFAF0 0%, #FFF7ED 40%, #FFEDD5 100%)',
      display: 'flex', alignItems: 'center',
      paddingTop: 100, paddingBottom: 60,
      position: 'relative', overflow: 'hidden'
    }}>
      <div style={{ position: 'absolute', top: '-10%', right: '-8%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(234,88,12,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-5%', left: '-6%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(194,65,12,0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.4, backgroundImage: 'radial-gradient(circle, rgba(194,65,12,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1 }}
        className="hero-grid">
        <div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 100,
            padding: '0.4rem 1rem', marginBottom: '1.5rem'
          }}>
            <MapPin size={13} color="#B45309" />
            <span style={{ fontFamily: 'Lato, sans-serif', color: '#92400E', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.13em', textTransform: 'uppercase' }}>In-Person AI Workshops</span>
          </div>

          <h1 style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(2.6rem, 5.5vw, 4.4rem)',
            color: '#1C1208', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1.4rem'
          }}>
            Real Teaching.<br />
            <span style={{ color: '#C2410C' }}>Real People.</span><br />
            Right Where<br />You Are.
          </h1>

          <p style={{
            fontFamily: 'Lato, sans-serif', fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
            color: '#5C3D1E', lineHeight: 1.75, marginBottom: '2rem', maxWidth: 480
          }}>
            I come directly to your school, senior center, community hall, or workplace and teach AI in a hands-on, face-to-face setting — no screen fatigue, no confusing tech setups, just real learning that sticks.
          </p>

          <div style={{ display: 'flex', gap: '0.9rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <button onClick={() => handleBookSession('Book a Workshop')} style={{
              background: 'linear-gradient(135deg, #C2410C, #EA580C)', color: 'white',
              border: 'none', borderRadius: 12, padding: '1rem 2rem',
              fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '1.02rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              boxShadow: '0 6px 24px rgba(194,65,12,0.4)', transition: 'all 0.25s'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(194,65,12,0.5)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(194,65,12,0.4)' }}
            ><Calendar size={17} /> Book a Workshop</button>
            <button onClick={handleContact} style={{
              background: 'white', color: '#3D2B1A', border: '2px solid rgba(60,43,26,0.18)',
              borderRadius: 12, padding: '1rem 1.75rem',
              fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '1.02rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
              transition: 'all 0.25s', boxShadow: '0 2px 10px rgba(60,43,26,0.08)'
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#C2410C'; e.currentTarget.style.color = '#C2410C' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(60,43,26,0.18)'; e.currentTarget.style.color = '#3D2B1A' }}
            ><Phone size={16} /> Get in Touch</button>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[{ icon: MapPin, label: 'We Come to You' }, { icon: Users, label: 'Groups & 1-on-1' }, { icon: Shield, label: 'All Skill Levels' }].map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Icon size={14} color="#C2410C" />
                <span style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.82rem', fontWeight: 700, color: '#7C4A1E' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero card */}
        <div style={{ position: 'relative', height: 460 }} className="hero-visual">
          <div style={{
            position: 'absolute', top: '5%', left: '5%', right: '5%',
            background: 'white', borderRadius: 24,
            boxShadow: '0 20px 60px rgba(60,43,26,0.15)',
            padding: '2rem', border: '1px solid rgba(194,65,12,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #FEF3C7, #FDE68A)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar size={20} color="#B45309" />
              </div>
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#1C1208', fontSize: '1rem' }}>Next Available Session</div>
                <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.78rem', color: '#9A6A3A' }}>Book your spot today</div>
              </div>
            </div>
            {[
              { type: 'Youth Workshop', venue: 'Local School / Library', icon: School, color: '#1D4ED8' },
              { type: 'Senior Class', venue: 'Community Center', icon: Heart, color: '#16A34A' },
              { type: 'Business Training', venue: 'Your Office / Co-working', icon: Briefcase, color: '#C2410C' },
            ].map(({ type, venue, icon: Icon, color }) => (
              <div key={type} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', padding: '0.85rem 0', borderBottom: '1px solid #F5EFE6' }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={17} color={color} />
                </div>
                <div>
                  <div style={{ fontFamily: 'Lato, sans-serif', fontWeight: 700, color: '#2D1B0E', fontSize: '0.88rem' }}>{type}</div>
                  <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.75rem', color: '#9A6A3A', display: 'flex', alignItems: 'center', gap: 3 }}>
                    <MapPin size={10} /> {venue}
                  </div>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                  <div style={{ background: '#DCFCE7', color: '#16A34A', borderRadius: 100, padding: '0.2rem 0.6rem', fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '0.68rem' }}>Open</div>
                </div>
              </div>
            ))}
            <button onClick={() => handleBookSession('View All Sessions')} style={{
              width: '100%', marginTop: '1.1rem', background: '#FFF7ED',
              border: '1.5px solid rgba(194,65,12,0.2)', borderRadius: 10,
              padding: '0.75rem', fontFamily: 'Lato, sans-serif', fontWeight: 700,
              fontSize: '0.88rem', color: '#C2410C', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', transition: 'all 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#FFEDD5'}
              onMouseLeave={e => e.currentTarget.style.background = '#FFF7ED'}
            >View All Sessions <ChevronRight size={15} /></button>
          </div>
          <div style={{
            position: 'absolute', bottom: '4%', right: '-2%',
            background: 'white', borderRadius: 14, padding: '0.75rem 1.1rem',
            boxShadow: '0 8px 28px rgba(60,43,26,0.14)',
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            border: '1px solid rgba(194,65,12,0.1)'
          }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={13} color="#F59E0B" style={{ fill: '#F59E0B' }} />)}
            </div>
            <div>
              <div style={{ fontFamily: 'Playfair Display, serif', color: '#1C1208', fontSize: '0.95rem', fontWeight: 700, lineHeight: 1 }}>4.9 / 5.0</div>
              <div style={{ fontFamily: 'Lato, sans-serif', color: '#9A6A3A', fontSize: '0.68rem' }}>from 200+ attendees</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) { .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } .hero-visual { height: 380px !important; } }
      `}</style>
    </section>
  )
}

// ── How It Works ────────────────────────────────────────────────────────────
function HowItWorks() {
  const [ref, inView] = useInView()
  const steps = [
    { num: '01', icon: PhoneCall, title: 'Reach Out', desc: "Get in touch via phone, email, or the form below. Tell me who your group is, where you're located, and what you'd like to learn." },
    { num: '02', icon: Calendar, title: 'We Schedule', desc: "I'll confirm availability and we'll pick a date, time, and location that works for your group — whether that's a school gym, library meeting room, or your boardroom." },
    { num: '03', icon: MapPin, title: 'I Come to You', desc: "I arrive with all materials prepared — handouts, demos, and exercises tailored to your group's age and goals. No tech setup required on your end." },
    { num: '04', icon: Sparkles, title: 'Everyone Learns', desc: "We spend the session hands-on together. Questions are welcome, pace is relaxed, and everyone leaves with practical skills they can use right away." },
  ]
  return (
    <section id="how-it-works" style={{ padding: '6rem 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 100, padding: '0.35rem 1rem', marginBottom: '1.1rem' }}>
            <Lightbulb size={13} color="#B45309" />
            <span style={{ fontFamily: 'Lato, sans-serif', color: '#92400E', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>The Process</span>
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.9rem, 4vw, 3rem)', color: '#1C1208', marginBottom: '0.75rem', lineHeight: 1.15 }}>How it works</h2>
          <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1.05rem', color: '#5C3D1E', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>Booking an in-person AI workshop is straightforward. Here's exactly what to expect.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '2rem' }}>
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={i} style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)', transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '3.5rem', color: 'rgba(194,65,12,0.12)', fontWeight: 700, lineHeight: 1, flexShrink: 0, minWidth: 60 }}>{step.num}</div>
                  <div style={{ paddingTop: '0.5rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: 11, marginBottom: '0.85rem', background: 'linear-gradient(135deg, #FEF3C7, #FDE68A)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={19} color="#B45309" />
                    </div>
                    <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', color: '#1C1208', marginBottom: '0.5rem' }}>{step.title}</h3>
                    <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.92rem', color: '#5C3D1E', lineHeight: 1.7 }}>{step.desc}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// ── Programs ────────────────────────────────────────────────────────────────
function Programs() {
  const [ref, inView] = useInView()
  const programs = [
    {
      id: 'youth', icon: GraduationCap, tag: 'Youth · Ages 8–17', tagColor: '#1D4ED8', tagBg: '#EFF6FF',
      title: 'AI Fundamentals for Young Learners', subtitle: 'Schools, Libraries & After-School Programs',
      description: "I bring engaging, age-appropriate AI workshops directly to classrooms and after-school programs. Students learn what AI actually is, how to use it safely and creatively, and why it matters for their future.",
      venues: ['K–12 classrooms', 'Public libraries', 'After-school clubs', 'Summer camps'],
      features: ["What AI is (and isn't) — busting myths", 'Safe & responsible AI use', 'Hands-on creative AI projects', 'Critical thinking about AI outputs', 'Age-appropriate, fun & interactive'],
      accent: '#1D4ED8', bg: '#EFF6FF', duration: '1–2 hour sessions',
    },
    {
      id: 'seniors', icon: Heart, tag: 'Seniors · All Paces Welcome', tagColor: '#16A34A', tagBg: '#F0FDF4',
      title: 'AI for Everyday Life', subtitle: 'Senior Centers, Libraries & Community Halls',
      description: "Patient, jargon-free workshops designed specifically for older adults. I sit with your group in a comfortable, familiar space and walk through real tools that make daily life easier — at whatever pace works for everyone.",
      venues: ['Senior centers', 'Community halls', 'Faith centers', 'Assisted living'],
      features: ['Voice assistants (Siri, Alexa, Google)', 'Video calling family & friends', 'Spotting scams & staying safe online', 'Simplifying everyday tasks with AI', 'Large text, slow pace, lots of Q&A'],
      accent: '#16A34A', bg: '#F0FDF4', duration: '2-hour sessions with breaks',
    },
    {
      id: 'business', icon: Briefcase, tag: 'Adults & Professionals', tagColor: '#C2410C', tagBg: '#FFF7ED',
      title: 'AI for Business & Productivity', subtitle: 'Offices, Co-working Spaces & Corporate Teams',
      description: "Hands-on workplace training that goes beyond theory. I come to your office or team space and teach your staff to use AI tools that actually save time, reduce repetitive work, and improve their daily output.",
      venues: ['Corporate offices', 'Small businesses', 'Co-working spaces', 'Non-profits'],
      features: ['AI writing, drafting & editing tools', 'Automating repetitive workflows', 'AI for research & summarizing', 'Team-specific AI tool recommendations', 'Practical exercises using real work tasks'],
      accent: '#C2410C', bg: '#FFF7ED', duration: 'Half-day or full-day workshops',
    },
  ]
  return (
    <section id="programs" style={{ padding: '6rem 1.5rem', background: '#FFFAF0' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 100, padding: '0.35rem 1rem', marginBottom: '1.1rem' }}>
            <Users size={13} color="#B45309" />
            <span style={{ fontFamily: 'Lato, sans-serif', color: '#92400E', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Who I Teach</span>
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.9rem, 4vw, 3rem)', color: '#1C1208', marginBottom: '0.75rem', lineHeight: 1.15 }}>
            A program tailored to<br /><em>your</em> community.
          </h2>
          <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1.05rem', color: '#5C3D1E', maxWidth: 540, margin: '0 auto', lineHeight: 1.7 }}>Every group is different. I adapt the content, pace, and style to fit the specific people in the room.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {programs.map((prog, i) => {
            const Icon = prog.icon
            const isEven = i % 2 === 1
            return (
              <div key={prog.id} id={prog.id} style={{
                display: 'grid', gridTemplateColumns: isEven ? '1fr 1.2fr' : '1.2fr 1fr', gap: '3rem', alignItems: 'center',
                opacity: inView ? 1 : 0, transform: inView ? 'none' : `translateX(${isEven ? 40 : -40}px)`,
                transition: `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s`
              }} className="program-row">
                <div style={{ order: isEven ? 2 : 1 }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: prog.tagBg, border: `1px solid ${prog.accent}30`, borderRadius: 100, padding: '0.3rem 0.85rem', marginBottom: '1rem' }}>
                    <Icon size={12} color={prog.accent} />
                    <span style={{ fontFamily: 'Lato, sans-serif', color: prog.accent, fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{prog.tag}</span>
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#1C1208', marginBottom: '0.35rem', lineHeight: 1.2 }}>{prog.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: '1rem' }}>
                    <MapPin size={13} color={prog.accent} />
                    <span style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.85rem', color: '#7C4A1E', fontWeight: 600 }}>{prog.subtitle}</span>
                  </div>
                  <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1rem', color: '#5C3D1E', lineHeight: 1.75, marginBottom: '1.25rem' }}>{prog.description}</p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                    {prog.venues.map(v => (
                      <span key={v} style={{ background: prog.tagBg, border: `1px solid ${prog.accent}25`, borderRadius: 100, padding: '0.25rem 0.7rem', fontFamily: 'Lato, sans-serif', fontSize: '0.75rem', fontWeight: 700, color: prog.accent }}>{v}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: '1.5rem' }}>
                    <Clock size={14} color={prog.accent} />
                    <span style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.85rem', fontWeight: 700, color: '#5C3D1E' }}>{prog.duration}</span>
                  </div>
                  <button onClick={() => handleBookSession(prog.title)} style={{
                    background: `linear-gradient(135deg, ${prog.accent}, ${prog.accent}cc)`, color: 'white', border: 'none', borderRadius: 11,
                    padding: '0.85rem 1.75rem', fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '0.95rem',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
                    transition: 'all 0.25s', boxShadow: `0 4px 16px ${prog.accent}40`
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${prog.accent}55` }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 4px 16px ${prog.accent}40` }}
                  >Book This Program <ArrowRight size={15} /></button>
                </div>
                <div style={{ order: isEven ? 1 : 2 }}>
                  <div style={{ background: 'white', borderRadius: 20, boxShadow: '0 8px 40px rgba(60,43,26,0.10)', border: `1px solid ${prog.accent}18`, overflow: 'hidden' }}>
                    <div style={{ background: `linear-gradient(135deg, ${prog.bg}, ${prog.tagBg})`, padding: '1.75rem 2rem', borderBottom: `1px solid ${prog.accent}15` }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: 48, height: 48, borderRadius: 13, background: `${prog.accent}20`, border: `1px solid ${prog.accent}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Icon size={23} color={prog.accent} />
                        </div>
                        <div>
                          <div style={{ fontFamily: 'Playfair Display, serif', color: '#1C1208', fontWeight: 700, fontSize: '1.05rem' }}>What You'll Learn</div>
                          <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.78rem', color: prog.accent, fontWeight: 700 }}>{prog.tag}</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ padding: '1.5rem 2rem' }}>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                        {prog.features.map((f, fi) => (
                          <li key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <CheckCircle size={16} color={prog.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                            <span style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.92rem', color: '#3D2B1A', lineHeight: 1.55 }}>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <style>{`@media (max-width: 820px) { .program-row { grid-template-columns: 1fr !important; } .program-row > * { order: unset !important; } }`}</style>
    </section>
  )
}

// ── Locations ────────────────────────────────────────────────────────────────
function Locations() {
  const [ref, inView] = useInView()
  const venues = [
    { icon: School, title: 'Schools & Classrooms', desc: 'K–12 public and private schools, available during or after school hours.', color: '#1D4ED8' },
    { icon: Landmark, title: 'Libraries & Community Centers', desc: 'Meeting rooms, event halls, and study spaces — perfect for community workshops.', color: '#16A34A' },
    { icon: Heart, title: 'Senior & Care Centers', desc: 'Comfortable, familiar environments designed for older adults to learn without pressure.', color: '#9333EA' },
    { icon: Building, title: 'Offices & Workplaces', desc: 'Conference rooms, team spaces, or training rooms — I come to your team.', color: '#C2410C' },
    { icon: Globe, title: 'Faith & Community Organizations', desc: 'Churches, mosques, non-profits, civic groups — education for the whole community.', color: '#0891B2' },
    { icon: Home, title: 'Private & Home Groups', desc: 'Small private groups, neighborhood clubs, HOAs, or family sessions on request.', color: '#B45309' },
  ]
  return (
    <section id="locations" style={{ padding: '6rem 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 100, padding: '0.35rem 1rem', marginBottom: '1.1rem' }}>
            <Navigation size={13} color="#B45309" />
            <span style={{ fontFamily: 'Lato, sans-serif', color: '#92400E', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Where I Teach</span>
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.9rem, 4vw, 3rem)', color: '#1C1208', marginBottom: '0.75rem' }}>I come to your location.</h2>
          <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1.05rem', color: '#5C3D1E', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>You don't need a fancy venue. I work with whatever space you have — as long as there's room for the group.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
          {venues.map((v, i) => {
            const Icon = v.icon
            return (
              <div key={i} style={{
                background: '#FFFAF0', border: '1px solid rgba(194,65,12,0.1)', borderRadius: 16, padding: '1.5rem',
                opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(25px)',
                transition: `opacity 0.55s ease ${i * 0.08}s, transform 0.55s ease ${i * 0.08}s`,
                display: 'flex', gap: '1rem', alignItems: 'flex-start'
              }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, background: `${v.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={20} color={v.color} />
                </div>
                <div>
                  <h4 style={{ fontFamily: 'Playfair Display, serif', color: '#1C1208', fontSize: '1rem', marginBottom: '0.3rem' }}>{v.title}</h4>
                  <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.85rem', color: '#5C3D1E', lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div style={{ background: 'linear-gradient(135deg, #FEF3C7, #FFF7ED)', border: '1px solid #FDE68A', borderRadius: 16, padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <MapPin size={22} color="#B45309" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: '#1C1208', fontSize: '1rem', marginBottom: '0.2rem' }}>Service Area</div>
            <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.9rem', color: '#5C3D1E', margin: 0, lineHeight: 1.6 }}>
              Currently serving the greater <strong>Pacific Northwest</strong> region. Travel fees may apply for locations outside the standard service area. <a href="#contact" style={{ color: '#C2410C', fontWeight: 700 }}>Contact me</a> to confirm availability in your area.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const [ref, inView] = useInView()
  const quotes = [
    { quote: "Mr. Lachapelle came to our middle school library and had 30 kids completely engaged for 90 minutes straight. The students haven't stopped talking about it. We've already scheduled a follow-up session.", name: "Ms. Patricia R.", role: "School Librarian, Jefferson Middle School", avatar: "PR", color: "#1D4ED8" },
    { quote: "He came to our senior center and spent two full hours — no rushing, no jargon. By the end, three of our members were video calling their grandchildren on their own. I cried a little.", name: "Margaret T.", role: "Activities Director, Pines Senior Center", avatar: "MT", color: "#16A34A" },
    { quote: "Best team training we've done in years. He sat with each department and showed them AI tools specific to their actual jobs. Our staff left energized and actually started using the tools that day.", name: "Daniel K.", role: "Operations Manager, Cascadia Design Co.", avatar: "DK", color: "#C2410C" },
  ]
  return (
    <section style={{ padding: '6rem 1.5rem', background: '#2D1B0E', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, #C2410C, #F59E0B, transparent)' }} />
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.9rem, 4vw, 3rem)', color: 'white', marginBottom: '0.75rem' }}>What people are saying.</h2>
          <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1rem', color: 'rgba(255,255,255,0.55)' }}>From schools to boardrooms — real feedback from real attendees.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {quotes.map((q, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 18, padding: '2rem', backdropFilter: 'blur(8px)',
              opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(30px)',
              transition: `opacity 0.6s ease ${i * 0.14}s, transform 0.6s ease ${i * 0.14}s`
            }}>
              <div style={{ display: 'flex', gap: 3, marginBottom: '1.1rem' }}>
                {[...Array(5)].map((_, s) => <Star key={s} size={15} color="#F59E0B" style={{ fill: '#F59E0B' }} />)}
              </div>
              <p style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(255,255,255,0.82)', fontSize: '0.97rem', lineHeight: 1.8, marginBottom: '1.5rem', fontStyle: 'italic' }}>"{q.quote}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: `${q.color}30`, border: `2px solid ${q.color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Lato, sans-serif', fontWeight: 800, color: q.color, fontSize: '0.82rem' }}>{q.avatar}</div>
                <div>
                  <div style={{ fontFamily: 'Lato, sans-serif', color: 'white', fontWeight: 700, fontSize: '0.88rem' }}>{q.name}</div>
                  <div style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(255,255,255,0.45)', fontSize: '0.76rem' }}>{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Pricing ──────────────────────────────────────────────────────────────────
function Pricing() {
  const [ref, inView] = useInView()
  const plans = [
    {
      name: 'Single Session', tagline: 'One workshop for one group', price: 'From $299', per: 'per session', color: '#1D4ED8',
      features: ['Up to 20 participants', '60–90 minute workshop', 'Any audience (youth, seniors, or pros)', 'All materials provided', 'Basic Q&A included', 'Booking confirmation within 24hrs']
    },
    {
      name: 'Workshop Series', tagline: 'Multi-session learning journey', price: 'From $799', per: '3-session package', color: '#C2410C', popular: true,
      features: ['Up to 25 participants', '3 × 90-minute sessions', 'Progressive curriculum built for your group', 'Between-session resource handouts', 'Progress check-ins with organizers', 'Certificate of completion for attendees', 'Priority scheduling']
    },
    {
      name: 'Ongoing Partnership', tagline: 'Monthly or quarterly programs', price: 'Custom', per: 'tailored quote', color: '#16A34A',
      features: ['Unlimited participant size', 'Scheduled monthly or quarterly visits', 'Full curriculum development', 'Dedicated point of contact', 'Progress reporting for organizations', 'Discounted rate for nonprofits & schools', 'Community event support']
    }
  ]
  return (
    <section id="pricing" style={{ padding: '6rem 1.5rem', background: '#FFFAF0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div ref={ref} style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 100, padding: '0.35rem 1rem', marginBottom: '1.1rem' }}>
            <Award size={13} color="#B45309" />
            <span style={{ fontFamily: 'Lato, sans-serif', color: '#92400E', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Pricing</span>
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.9rem, 4vw, 3rem)', color: '#1C1208', marginBottom: '0.75rem' }}>Transparent pricing.<br />No surprises.</h2>
          <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1.05rem', color: '#5C3D1E', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>Every session includes all materials and travel within the service area. Nonprofit and school discounts available.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {plans.map((plan, i) => (
            <div key={plan.name} style={{
              background: plan.popular ? '#2D1B0E' : 'white', borderRadius: 20, overflow: 'hidden',
              border: plan.popular ? `2px solid ${plan.color}` : '1px solid rgba(60,43,26,0.1)',
              boxShadow: plan.popular ? `0 20px 50px ${plan.color}30` : '0 4px 20px rgba(60,43,26,0.08)',
              transform: plan.popular && inView ? 'scale(1.03)' : 'none',
              opacity: inView ? 1 : 0,
              transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`
            }}>
              {plan.popular && <div style={{ background: `linear-gradient(135deg, ${plan.color}, #EA580C)`, color: 'white', textAlign: 'center', padding: '0.55rem', fontFamily: 'Lato, sans-serif', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>★ Most Popular</div>}
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.55rem', color: plan.popular ? 'white' : '#1C1208', marginBottom: '0.25rem' }}>{plan.name}</h3>
                <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.85rem', color: plan.popular ? 'rgba(255,255,255,0.55)' : '#7C4A1E', marginBottom: '1.5rem' }}>{plan.tagline}</p>
                <div style={{ marginBottom: '0.2rem' }}>
                  <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: plan.popular ? 'white' : '#1C1208', fontWeight: 700 }}>{plan.price}</span>
                </div>
                <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.8rem', color: plan.popular ? 'rgba(255,255,255,0.5)' : '#9A6A3A', marginBottom: '1.5rem' }}>{plan.per}</p>
                <button onClick={() => handleBookSession(plan.name)} style={{
                  width: '100%', borderRadius: 11, padding: '0.9rem', fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '0.97rem',
                  cursor: 'pointer', border: 'none', background: `linear-gradient(135deg, ${plan.color}, ${plan.color}bb)`, color: 'white',
                  marginBottom: '1.75rem', boxShadow: `0 4px 16px ${plan.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', transition: 'all 0.25s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${plan.color}55` }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 4px 16px ${plan.color}40` }}
                ><Calendar size={15} /> Book This Plan</button>
                <div style={{ height: 1, background: plan.popular ? 'rgba(255,255,255,0.1)' : 'rgba(60,43,26,0.08)', marginBottom: '1.5rem' }} />
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {plan.features.map((f, fi) => (
                    <li key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                      <CheckCircle size={15} color={plan.color} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontFamily: 'Lato, sans-serif', color: plan.popular ? 'rgba(255,255,255,0.75)' : '#3D2B1A', fontSize: '0.88rem', lineHeight: 1.55 }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: 12, padding: '0.75rem 1.5rem' }}>
            <HandHeart size={17} color="#16A34A" />
            <span style={{ fontFamily: 'Lato, sans-serif', color: '#15803D', fontWeight: 700, fontSize: '0.9rem' }}>Discounts available for schools, nonprofits, and senior organizations. Just ask.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({ name: '', email: '', phone: '', org: '', type: '', message: '' })
  const [sent, setSent] = useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Form submitted!\n\nIntegration: Connect this form to Firebase Firestore, EmailJS, or Formspree.\n\nData: ${JSON.stringify(form, null, 2)}`)
    setSent(true)
  }
  const inputStyle = {
    width: '100%', background: 'white', border: '1.5px solid rgba(60,43,26,0.15)',
    borderRadius: 9, padding: '0.65rem 0.85rem',
    fontFamily: 'Lato, sans-serif', fontSize: '0.9rem', color: '#2D1B0E',
    outline: 'none', transition: 'border 0.2s', boxSizing: 'border-box'
  }
  return (
    <section id="contact" style={{ padding: '6rem 1.5rem', background: 'white' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '4rem', alignItems: 'start' }} className="contact-grid">
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-30px)', transition: 'all 0.7s ease' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 100, padding: '0.35rem 1rem', marginBottom: '1.25rem' }}>
              <MessageSquare size={13} color="#B45309" />
              <span style={{ fontFamily: 'Lato, sans-serif', color: '#92400E', fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Get in Touch</span>
            </div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', color: '#1C1208', marginBottom: '1rem', lineHeight: 1.2 }}>Ready to bring AI learning to your community?</h2>
            <p style={{ fontFamily: 'Lato, sans-serif', fontSize: '1rem', color: '#5C3D1E', lineHeight: 1.75, marginBottom: '2rem' }}>Whether you're a school administrator, community center coordinator, or business owner — I'd love to hear about your group and start planning a session.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { icon: Phone, label: 'Call or Text', value: '(555) 123-4567', href: 'tel:+15551234567' },
                { icon: Mail, label: 'Email', value: 'hello@lachapelleai.com', href: 'mailto:hello@lachapelleai.com' },
                { icon: MapPin, label: 'Based in', value: 'Pacific Northwest, WA/OR', href: null },
                { icon: Clock, label: 'Response time', value: 'Usually within 24 hours', href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={16} color="#B45309" />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.72rem', color: '#9A6A3A', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{label}</div>
                    {href ? <a href={href} style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.95rem', color: '#C2410C', fontWeight: 700, textDecoration: 'none' }}>{value}</a>
                      : <div style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.95rem', color: '#3D2B1A', fontWeight: 600 }}>{value}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(30px)', transition: 'all 0.7s ease 0.15s' }}>
            {sent ? (
              <div style={{ background: '#F0FDF4', border: '1px solid #86EFAC', borderRadius: 20, padding: '3rem 2rem', textAlign: 'center' }}>
                <CheckCircle size={48} color="#16A34A" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#1C1208', fontSize: '1.4rem', marginBottom: '0.5rem' }}>Message Received!</h3>
                <p style={{ fontFamily: 'Lato, sans-serif', color: '#5C3D1E', lineHeight: 1.7 }}>Thanks for reaching out. I'll get back to you within 24 hours to discuss your session.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: '#FFFAF0', borderRadius: 20, border: '1px solid rgba(194,65,12,0.12)', padding: '2rem', boxShadow: '0 4px 24px rgba(60,43,26,0.07)' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', color: '#1C1208', fontSize: '1.25rem', marginBottom: '1.5rem' }}>Book a Session or Ask a Question</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem', marginBottom: '0.9rem' }}>
                  {[
                    { name: 'name', label: 'Your Name *', placeholder: 'Jane Smith', type: 'text', required: true },
                    { name: 'email', label: 'Email *', placeholder: 'jane@example.com', type: 'email', required: true },
                    { name: 'phone', label: 'Phone Number', placeholder: '(555) 000-0000', type: 'tel', required: false },
                    { name: 'org', label: 'Organization / School', placeholder: 'Jefferson Middle School', type: 'text', required: false },
                  ].map(field => (
                    <div key={field.name}>
                      <label style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.78rem', fontWeight: 800, color: '#5C3D1E', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>{field.label}</label>
                      <input type={field.type} required={field.required} placeholder={field.placeholder}
                        value={form[field.name]} onChange={e => setForm({ ...form, [field.name]: e.target.value })}
                        style={inputStyle}
                        onFocus={e => e.target.style.borderColor = '#C2410C'}
                        onBlur={e => e.target.style.borderColor = 'rgba(60,43,26,0.15)'}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ marginBottom: '0.9rem' }}>
                  <label style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.78rem', fontWeight: 800, color: '#5C3D1E', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>Type of Session</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                    style={{ ...inputStyle, cursor: 'pointer', color: form.type ? '#2D1B0E' : '#9A6A3A' }}
                    onFocus={e => e.target.style.borderColor = '#C2410C'}
                    onBlur={e => e.target.style.borderColor = 'rgba(60,43,26,0.15)'}
                  >
                    <option value="">Select the best fit...</option>
                    <option>Youth Workshop (School / Library)</option>
                    <option>Senior / Elderly Class</option>
                    <option>Business / Team Training</option>
                    <option>Community Organization</option>
                    <option>Private Group Session</option>
                    <option>Other / Not Sure Yet</option>
                  </select>
                </div>
                <div style={{ marginBottom: '1.25rem' }}>
                  <label style={{ fontFamily: 'Lato, sans-serif', fontSize: '0.78rem', fontWeight: 800, color: '#5C3D1E', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>Message *</label>
                  <textarea required placeholder="Tell me about your group, how many people, any preferred dates, and what you'd like to learn..." rows={4}
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                    onFocus={e => e.target.style.borderColor = '#C2410C'}
                    onBlur={e => e.target.style.borderColor = 'rgba(60,43,26,0.15)'}
                  />
                </div>
                <button type="submit" style={{
                  width: '100%', background: 'linear-gradient(135deg, #C2410C, #EA580C)', color: 'white', border: 'none',
                  borderRadius: 11, padding: '1rem', fontFamily: 'Lato, sans-serif', fontWeight: 700, fontSize: '1rem',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  boxShadow: '0 4px 18px rgba(194,65,12,0.4)', transition: 'all 0.25s'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 26px rgba(194,65,12,0.5)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 18px rgba(194,65,12,0.4)' }}
                ><Calendar size={17} /> Send My Request</button>
              </form>
            )}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 760px) { .contact-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; } }`}</style>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const socials = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ]
  return (
    <footer style={{ background: '#1C1208', padding: '3.5rem 1.5rem 2rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #C2410C, #EA580C)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Brain size={18} color="white" />
              </div>
              <div>
                <div style={{ fontFamily: 'Playfair Display, serif', color: 'white', fontSize: '0.95rem', fontWeight: 700 }}>Lachapelle's AI Learning</div>
                <div style={{ fontFamily: 'Lato, sans-serif', color: '#C2410C', fontSize: '0.6rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}>In-Person Workshops</div>
              </div>
            </div>
            <p style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(255,255,255,0.4)', fontSize: '0.84rem', lineHeight: 1.7, marginBottom: '1.1rem' }}>Bringing AI education directly to your school, community, and workplace.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} style={{ width: 34, height: 34, borderRadius: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(194,65,12,0.2)'; e.currentTarget.style.borderColor = 'rgba(194,65,12,0.4)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                ><Icon size={15} color="rgba(255,255,255,0.55)" /></a>
              ))}
            </div>
          </div>
          {[
            { title: 'Programs', links: ['Youth Workshops', 'Senior Classes', 'Business Training', 'Community Events'] },
            { title: 'Info', links: ['How It Works', 'Locations & Venues', 'Pricing', 'FAQs'] },
            { title: 'Contact', links: ['Book a Session', 'Send a Message', '(555) 123-4567', 'hello@lachapelleai.com'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontFamily: 'Lato, sans-serif', color: 'white', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.13em', textTransform: 'uppercase', marginBottom: '1rem' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {col.links.map(l => (
                  <li key={l}><a href="#" style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(255,255,255,0.42)', fontSize: '0.85rem', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.42)'}>{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <p style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(255,255,255,0.28)', fontSize: '0.8rem' }}>© {new Date().getFullYear()} Lachapelle's AI Learning. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service'].map(l => (
              <a key={l} href="#" style={{ fontFamily: 'Lato, sans-serif', color: 'rgba(255,255,255,0.28)', fontSize: '0.8rem', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.28)'}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Programs />
      <Locations />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  )
}

import { useI18n } from "./i18n";
import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, ArrowUpRight, Bell, Calendar, Check, ChevronRight, ChevronDown, ClipboardList, Dna, Download, Droplets, FileText, Globe, Heart, HeartPulse, LayoutDashboard, MapPin, Menu, Microscope, Moon, Plus, Search, Settings, ShieldCheck, Stethoscope, Sun, Users, Volume2, Wifi, WifiOff, X, ZoomIn, ZoomOut, Upload, Play, Pause, Phone, LogOut, Maximize, CheckCircle2, SlidersHorizontal } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { patients as initialPatients, villages, trend, symptoms, download, demoService } from './data';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import '@fontsource/noto-sans-telugu/400.css';
import './style.css';
import './locales/locale.css';
import './community/community.css';
import {Ctx,useApp} from './appContext';
import {CommunityProvider,useCommunity} from './community/store';
import AccessibilityPage,{AccessibilityProvider,AccessibilityLauncher} from './community/Accessibility';
import {CommunityNavigation,communityNav,LoadingModule} from './community/shared';
import {PainHistoryEmbed} from './community/PainMap';
const LifeMapDashboard=React.lazy(()=>import('./community/LifeMap'));
const HealthCardPage=React.lazy(()=>import('./community/HealthCard'));
const PainMapPage=React.lazy(()=>import('./community/PainMap'));
const HealthKiosk=React.lazy(()=>import('./community/Kiosk'));

import Brand from './Brand';
import { LocaleProvider, LanguageSelect } from './i18n';
import '@fontsource/noto-sans-telugu/500.css';
import '@fontsource/noto-sans-telugu/600.css';
import '@fontsource/noto-sans-telugu/700.css';
import { AuthProvider, useAuth, LoginEntry, RoleLogin, AccessGate, RoleDashboard, SessionDetails, canAccess, publicPaths } from './auth';
import { motion, MotionConfig } from 'framer-motion';
import { saveDraft, loadDraft, clearDraft } from './offline';
const CellLab = React.lazy(() => import('./CellLab'));
const RegionalMap = React.lazy(() => import('./RegionalMap'));
const nav = [['Overview', '/dashboard', LayoutDashboard], ['Patient Registration', '/registration', Users], ['Sickle Cell Screening', '/screening', HeartPulse], ['AI Blood Cell Analysis', '/analysis', Microscope], ['Laboratory Reports', '/reports', FileText], ['Genetic Counselling', '/genetics', Dna], ['Village Health Map', '/map', MapPin], ['Patient Monitoring', '/monitoring', Activity], ['Medical Camps', '/camps', Calendar], ['Emergency Assistance', '/emergency', Heart], ['Awareness Centre', '/awareness', Globe], ['Settings', '/settings', Settings]];
function Button({
  children,
  onClick,
  secondary = false,
  ...props
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  return <button className={'btn ' + (secondary ? 'secondary' : '')} onClick={onClick} {...props}>{translateUI(children)}</button>;
}
function Pill({
  children,
  tone = ''
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  return <span className={'pill ' + tone}>{translateUI(children)}</span>;
}
function App() {
  const community=useCommunity();
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    lang,
    setLang
  } = useI18n();
  const {
    role
  } = useAuth();
  const [dark, setDark] = useState(false),
    [toast, setToast] = useState(''),
    [records, setRecords] = useState(initialPatients),
    [offline, setOffline] = useState(!navigator.onLine),
    [mask, setMask] = useState(false),
    [large, setLarge] = useState(false),
    [low, setLow] = useState(false);
  useEffect(()=>{community.setOfflineDemo(offline)},[offline]);
  useEffect(()=>{if(!community.ready)return;setRecords(old=>{const added=community.list('registrations').filter(r=>!old.some(p=>p.id===r.patientId)).map(r=>({...r,id:r.patientId,status:'Registered',gender:'Prefer not to say'}));return added.length?[...old,...added]:old})},[community.ready,community.items]);
  const notify = m => setToast(m);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(''), 4500);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.documentElement.lang = lang;
    document.documentElement.style.fontSize = large ? '18px' : '16px';
    document.body.classList.toggle('low-motion', low);
  }, [dark, lang, large, low]);
  useEffect(() => {
    const on = () => setOffline(false),
      off = () => setOffline(true);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return <Ctx.Provider value={{
    dark,
    setDark,
    lang,
    setLang,
    notify,
    records: role?.id === 'patient' ? records.filter(p => p.id === role.patientId) : records,
    setRecords,
    offline,
    setOffline,
    large,
    setLarge,
    low,
    setLow,
    mask,
    setMask
  }}><MotionConfig reducedMotion="user"><HashRouter><Scroll /><AccessibilityLauncher/><React.Suspense fallback={<LoadingModule/>}><Routes><Route path="/" element={<Landing />} /><Route path="/login" element={<LoginEntry />} /><Route path="/login/:roleId" element={<RoleLogin />} /><Route path="/health-kiosk/*" element={<HealthKiosk education={<Awareness/>} emergency={<Emergency/>}/>} /><Route path="/*" element={<AccessGate><Shell /></AccessGate>} /></Routes></React.Suspense></HashRouter></MotionConfig>{translateUI(toast && <div className="toast" role="status"><CheckCircle2 size={20} />{translateUI(toast)}<button onClick={() => setToast('')} aria-label={translateUI("Dismiss")}><X size={16} /></button></div>)}</Ctx.Provider>;
}
class LabBoundary extends React.Component {
  constructor(p) {
    super(p);
    this.state = {
      error: false
    };
  }
  static getDerivedStateFromError() {
    return {
      error: true
    };
  }
  render() {
    return this.state.error ? <div className="notice">3D is unavailable on this device. Choose the lightweight 2D view.</div> : this.props.children;
  }
}
function Scroll() {
  const {
    pathname
  } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
function Language() {
  return <LanguageSelect />;
}
function Cells({
  small = false
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  return <div className={'cells ' + (small ? 'small' : '')} aria-label={translateUI("Illustration of normal and sickle-shaped red blood cells")}><div className="orbital o1" /><div className="orbital o2" />{translateUI(Array.from({
      length: 8
    }, (_, i) => <span key={i} className={'blood-cell cell-' + i + (i === 2 || i === 6 ? ' sickle' : '')} />))}<div className="cell-caption"><span className="live-dot" />{translateUI(" HUMAN BIOLOGY, BETTER UNDERSTOOD")}</div></div>;
}
function Landing() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    lang,
    dark,
    setDark
  } = useApp();
  const te = lang === 'te';
  return <div className="landing"><header className="landing-nav"><Brand /><nav><a href="#mission">{translateUI("Our mission")}</a><a href="#how">{translateUI("How it works")}</a><Link to="/awareness">{translateUI("Knowledge centre")}</Link></nav><div className="nav-actions"><Language /><button className="icon-btn" aria-label={translateUI("Toggle theme")} onClick={() => setDark(!dark)}>{translateUI(dark ? <Sun size={19} /> : <Moon size={19} />)}</button><Link to="/login" className="btn small-btn">{translateUI("Choose your login")}</Link></div></header><main><section className="hero"><div className="hero-copy"><div className="eyebrow"><span />{translateUI(" CARE THAT REACHES EVERY COMMUNITY")}</div><h1>{translateUI(te ? <>{translateUI("ముందస్తు పరీక్ష.")}<br /><em>{translateUI("మెరుగైన జీవితం.")}</em></> : <>{translateUI("Early detection.")}<br /><em>{translateUI("Better lives.")}</em></>)}</h1><p className="hero-description">{translateUI(te ? 'గిరిజన సమాజాల ఆరోగ్యానికి తోడ్పాటు. ముందస్తు స్క్రీనింగ్, సకాలంలో సంరక్షణ.' : 'Bringing the power of early screening and connected care to the heart of our tribal communities.')}</p><div className="hero-actions"><Link className="btn" to="/screening"><HeartPulse size={18} />{translateUI(te ? 'స్క్రీనింగ్ ప్రారంభించండి' : 'Start screening')}</Link><Link className="btn ghost" to="/dashboard">{translateUI("Explore dashboard ")}<LayoutDashboard size={17} /></Link></div><div className="hero-trust"><ShieldCheck size={19} /><span>{translateUI("Community first. Compassion always.")}</span><span className="divider" /><span>{translateUI("English & తెలుగు")}</span></div></div><div className="hero-art"><Cells /><div className="art-note"><span className="art-icon"><HeartPulse size={21} /></span><div>{translateUI("One small screening.")}<strong>{translateUI("A lifetime of possibilities.")}</strong></div><span className="note-plus">{translateUI("+")}</span></div></div></section><div className="mission-strip"><div><span className="strip-symbol"><Stethoscope size={23} /></span><p>{translateUI("Built for the people.")}<strong>{translateUI("Connected by care.")}</strong></p></div><p>{translateUI("Supporting the vision of the")}<br /><b>{translateUI("National Sickle Cell Anaemia Elimination Mission")}</b></p><Link to="/awareness">{translateUI("Understand sickle cell ")}<ChevronRight size={18} /></Link></div><section className="impact" id="mission"><div className="section-intro"><div><span className="eyebrow teal">{translateUI("A HEALTHIER TOMORROW STARTS HERE")}</span><h2>{translateUI("Care beyond the last mile.")}</h2></div><p>{translateUI("From the first conversation to a timely referral,")}<br />{translateUI("a simpler way to bring care closer to home.")}</p></div><div className="impact-grid">{translateUI([['2,840', 'Screenings completed', 'Across our demonstration programme'], ['24', 'Villages connected', 'Reaching remote communities'], ['96%', 'Referral follow-through', 'A shared commitment to continuity'], ['12', 'Healthcare teams', 'Working together, every step']].map(([n, l, d]) => <div key={l}><strong>{translateUI(n)}</strong><h3>{translateUI(l)}</h3><p>{translateUI(d)}</p></div>))}</div><p className="demo-caption">{translateUI("Illustrative demonstration data · These figures do not represent real programme outcomes.")}</p></section><section className="how" id="how"><div><span className="eyebrow teal">{translateUI("SIMPLE STEPS. MEANINGFUL CARE.")}</span><h2>{translateUI("A connected journey,")}<br />{translateUI("from screening to support.")}</h2><p>{translateUI("Designed alongside the needs of community health workers, with accessible tools for every stage.")}</p><Link className="text-link" to="/registration">{translateUI("Begin a patient journey ")}<ChevronRight size={18} /></Link></div><div className="journey">{translateUI([[Users, 'Register with consent', 'Create a demonstration health record, even while offline.'], [Microscope, 'Screen and refer', 'Record symptoms and organise clinical screening.'], [HeartPulse, 'Stay connected', 'Track reports, referrals and the next follow-up.']].map(([Icon, t, p]) => <article key={t}><span><Icon size={23} /></span><div><h3>{translateUI(t)}</h3><p>{translateUI(p)}</p></div></article>))}</div></section><section className="closing"><div><span className="eyebrow">{translateUI("TECHNOLOGY WITH A HUMAN HEART")}</span><h2>{translateUI("Every village. Every family.")}<br />{translateUI("Every possibility.")}</h2></div><Link className="btn" to="/dashboard">{translateUI("Enter the care workspace ")}<LayoutDashboard size={18} /></Link></section></main><footer><Brand /><p>{translateUI("Early Screening. Timely Care. Healthier Tribal Communities.")}</p><span>{translateUI("Frontend demonstration · Synthetic records only")}</span></footer></div>;
}
function Shell() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    role,
    signOut
  } = useAuth();
  const loc = useLocation(),
    {
      dark,
      setDark,
      offline,
      records,
      lang
    } = useApp();
  const [menu, setMenu] = useState(false),
    [query, setQuery] = useState(''),
    [notifications, setNotifications] = useState(false),
    [unread, setUnread] = useState(true);
  const current = [...nav,...communityNav].find(n => n[1] === loc.pathname) || nav[0];
  return <div className="workspace"><aside className={menu ? 'sidebar open' : 'sidebar'}><Brand /><div className="workspace-label">{translateUI(role ? role.short.toUpperCase() : 'COMMUNITY KNOWLEDGE CENTRE')}</div><nav>{translateUI(nav.filter(([, path]) => role ? canAccess(role, path) : publicPaths.includes(path)).map(([name, path, Icon], i) => <React.Fragment key={path}>{translateUI(path === '/emergency' && <div className="nav-separator" />)}<Link onClick={() => setMenu(false)} className={loc.pathname === path ? 'active' : ''} to={path}><Icon size={19} /><span>{translateUI(lang === 'te' && i === 0 ? 'అవలోకనం' : name)}</span>{translateUI(path === '/analysis' && <b className="new-tag" aria-hidden="true">{translateUI("AI")}</b>)}</Link></React.Fragment>))}<CommunityNavigation pathname={loc.pathname} onNavigate={()=>setMenu(false)}/></nav><div className="sidebar-bottom"><ShieldCheck size={22} /><div>{translateUI("Designed for care")}<small>{translateUI("Demo workspace · No real patient data")}</small></div></div><Link className="logout" to="/login" onClick={signOut}><LogOut size={17} /> {translateUI(role ? 'Sign out' : 'Choose your login')}</Link></aside>{translateUI(menu && <button className="scrim" onClick={() => setMenu(false)} aria-label={translateUI("Close navigation")} />)}<div className="workspace-main"><header className="topbar"><button className="icon-btn mobile-menu" onClick={() => setMenu(!menu)} aria-label={translateUI("Open navigation")}><Menu /></button><div className="breadcrumb">{translateUI("Workspace ")}<ChevronRight size={14} /><b>{translateUI(current[0])}</b></div><div className="top-actions">{translateUI(canAccess(role, '/monitoring') && <div className="global-search"><Search size={17} /><input placeholder={translateUI("Search patients, villages…")} aria-label={translateUI("Global search")} value={query} onChange={e => setQuery(e.target.value)} />{translateUI(query && <div className="search-results">{translateUI(records.filter(p => (p.name + p.id + p.village).toLowerCase().includes(query.toLowerCase())).map(p => <Link key={p.id} to="/monitoring" onClick={() => setQuery('')}>{translateUI(p.name)}<small>{translateUI(p.id)}{translateUI(" · ")}{translateUI(p.village)}</small></Link>))}{translateUI(!records.some(p => (p.name + p.id + p.village).toLowerCase().includes(query.toLowerCase())) && <p>{translateUI("No matching records")}</p>)}</div>)}</div>)}<span className={'connection ' + (offline ? 'offline' : '')}>{translateUI(offline ? <WifiOff size={15} /> : <Wifi size={15} />)}<span>{translateUI(offline ? 'Offline demo' : 'Online')}</span></span><Language /><button className="icon-btn" aria-label={translateUI("Toggle theme")} onClick={() => setDark(!dark)}>{translateUI(dark ? <Sun size={18} /> : <Moon size={18} />)}</button>{translateUI(role && role.id !== 'patient' && <div className="notification-wrap"><button className="icon-btn" aria-label={translateUI("Notifications")} onClick={() => setNotifications(!notifications)}><Bell size={19} />{translateUI(unread && <i />)}</button>{translateUI(notifications && <div className="notification-panel"><h3>{translateUI("Notifications")}</h3><p>{translateUI("3 demonstration follow-ups need attention.")}</p><p>{translateUI("Araku outreach camp · 02 December")}</p><Button secondary onClick={() => {
                setUnread(false);
                setNotifications(false);
              }}>{translateUI("Mark all as read")}</Button></div>)}</div>)}{translateUI(role ? <Link to="/settings" className="avatar" aria-label={translateUI("Session profile")} title={translateUI(role.name)}>{translateUI(role.initials)}</Link> : <Link className="public-session" to="/login">{translateUI("Sign in")}</Link>)}</div></header><div className="demo-banner"><ShieldCheck size={14} />{translateUI(" Demonstration workspace ")}<span>{translateUI("All patient records and clinical services are simulated.")}</span></div><motion.main key={loc.pathname} initial={{
        opacity: 0,
        y: 6
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: .2
      }} className="page"><React.Suspense fallback={<LoadingModule/>}><Routes><Route path="dashboard" element={role?.id === 'admin' ? <Dashboard /> : <RoleDashboard />} /><Route path="registration" element={<Registration />} /><Route path="screening" element={<Screening />} /><Route path="analysis" element={<Analysis />} /><Route path="reports" element={<Reports />} /><Route path="genetics" element={<Genetics />} /><Route path="map" element={<VillageMap />} /><Route path="monitoring" element={<Monitoring />} /><Route path="camps" element={<Camps />} /><Route path="emergency" element={<Emergency />} /><Route path="awareness" element={<Awareness />} /><Route path="settings" element={<Preferences />} /><Route path="accessibility" element={<AccessibilityPage/>}/><Route path="lifemap" element={<LifeMapDashboard/>}/><Route path="health-card" element={<HealthCardPage/>}/><Route path="pain-map" element={<PainMapPage/>}/><Route path="*" element={<Dashboard />} /></Routes></React.Suspense></motion.main><div className="workspace-footer">{translateUI("Manyam SickleCare AI ")}<span>{translateUI("Thoughtfully built for healthier communities")}</span><ShieldCheck size={14} />{translateUI(" Synthetic data")}</div></div></div>;
}
function Heading({
  eyebrow = 'COMMUNITY HEALTH',
  title,
  description,
  children
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  return <div className="page-heading"><div><span className="eyebrow teal">{translateUI(eyebrow)}</span><h1>{translateUI(title)}</h1><p>{translateUI(description)}</p></div><div className="heading-actions">{translateUI(children)}</div></div>;
}
function Card({
  title,
  sub,
  children,
  className = ''
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  return <section className={'card ' + className}>{translateUI((title || sub) && <div className="card-heading"><div><h3>{translateUI(title)}</h3>{translateUI(sub && <p>{translateUI(sub)}</p>)}</div></div>)}{translateUI(children)}</section>;
}
function Dashboard() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      records
    } = useApp(),
    [period, setPeriod] = useState('6');
  return <><Heading eyebrow="YOUR COMMUNITY. CONNECTED." title={translateUI("A little care. A lasting difference.")} description={translateUI("Welcome back, Administrator. Here’s your community health overview.")}><Link to="/registration" className="btn"><Plus size={18} />{translateUI(" Register patient")}</Link></Heading><div className="dashboard-feature"><div><Pill>{translateUI("CARE IN EVERY CORNER")}</Pill><h2>{translateUI("Better health begins")}<br />{translateUI("with being there.")}</h2><p>{translateUI("Make the next screening a step towards a healthier community.")}</p><Link to="/screening" className="btn">{translateUI("Start a screening ")}<HeartPulse size={17} /></Link></div><div className="feature-art"><Cells small /></div><span className="feature-caption">{translateUI("Early Screening. Timely Care.")}</span></div><div className="stats-grid">{translateUI([[Users, (284 + records.length).toLocaleString(), 'Registered patients', '+24 this month', 'teal'], [HeartPulse, '2,840', 'Screenings completed', '+12.8% this month', 'blue'], [Microscope, '48', 'Awaiting lab confirmation', 'Clinical review pending', 'amber'], [Calendar, '18', 'Follow-ups due', '8 scheduled this week', 'purple']].map(([Icon, n, t, d, c]) => <div className="stat-card" key={t}><div className={'stat-icon ' + c}><Icon size={21} /></div><span className="stat-more">{translateUI("···")}</span><h2>{translateUI(n)}</h2><p>{translateUI(t)}</p><small>{translateUI(d)}</small></div>))}</div><div className="chart-grid"><Card title={translateUI("Screening activity")} sub={translateUI("A clearer picture of community outreach")}><div className="chart-tools"><span><i />{translateUI("Screenings")}</span><span><i className="pale" />{translateUI("Referrals")}</span><select value={period} onChange={e => setPeriod(e.target.value)} aria-label={translateUI("Chart period")}><option value="6">{translateUI("Last 6 months")}</option><option value="3">{translateUI("Last 3 months")}</option></select></div><div className="chart"><ResponsiveContainer width="100%" height={230}><AreaChart data={trend.slice(-Number(period))}><defs><linearGradient id="tealFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#14b8a6" stopOpacity={0.2} /><stop offset="100%" stopColor="#14b8a6" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} strokeDasharray="3 5" stroke="#e4eaf0" /><XAxis tickFormatter={translateUI} dataKey="month" axisLine={false} tickLine={false} tick={{
                fontSize: 12,
                fill: '#7b8b9d'
              }} /><YAxis axisLine={false} tickLine={false} tick={{
                fontSize: 12,
                fill: '#7b8b9d'
              }} width={35} /><Tooltip /><Area name={translateUI("Screenings")} dataKey="screenings" stroke="#14b8a6" strokeWidth={3} fill="url(#tealFill)" /><Area name={translateUI("Referrals")} dataKey="referrals" stroke="#9bb8d2" strokeWidth={2} fill="transparent" /></AreaChart></ResponsiveContainer></div></Card><Card title={translateUI("Screening overview")} sub={translateUI("Every screening starts a care journey")}><div className="donut"><ResponsiveContainer width="100%" height={185}><PieChart><Pie data={[{
                name: translateUI('Completed'),
                value: 72
              }, {
                name: translateUI('Pending'),
                value: 18
              }, {
                name: translateUI('Referred'),
                value: 10
              }]} innerRadius={58} outerRadius={78} paddingAngle={5} dataKey="value">{translateUI(['#14b8a6', '#e8b56b', '#c3d6e7'].map(c => <Cell key={c} fill={c} />))}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="donut-label"><strong>{translateUI("2,840")}</strong><small>{translateUI("Total screenings")}</small></div></div><div className="legend">{translateUI([['#14b8a6', 'Completed', '72%'], ['#e8b56b', 'Pending', '18%'], ['#c3d6e7', 'Referred', '10%']].map(([c, l, v]) => <span key={l}><i style={{
              background: c
            }} />{translateUI(l)}<b>{translateUI(v)}</b></span>))}</div></Card></div><div className="lower-grid"><Card title={translateUI("Recent patient activity")} sub={translateUI("Keeping the next step in sight")}><PatientTable records={records.slice(0, 4)} /><Link className="card-link" to="/monitoring">{translateUI("View all patients ")}<ChevronRight size={16} /></Link></Card><Card title={translateUI("Upcoming outreach")} sub={translateUI("Bringing healthcare closer")}><div className="camp-preview"><div className="date-block"><small>{translateUI("DEC")}</small><strong>{translateUI("02")}</strong></div><div><h3>{translateUI("Araku community camp")}</h3><p><MapPin size={13} />{translateUI(" Araku Valley · Demo location")}</p><Pill>{translateUI("24 registrations")}</Pill></div></div><div className="camp-preview"><div className="date-block"><small>{translateUI("DEC")}</small><strong>{translateUI("08")}</strong></div><div><h3>{translateUI("Paderu screening drive")}</h3><p><MapPin size={13} />{translateUI(" Paderu · Demo location")}</p><Pill tone="blue">{translateUI("Planning in progress")}</Pill></div></div><Link className="card-link" to="/camps">{translateUI("Manage medical camps ")}<ChevronRight size={16} /></Link></Card></div><div className="micro-stats">{translateUI([['24', 'Villages covered'], ['156', 'Confirmed case records'], ['342', 'Carrier records'], ['87%', 'Referral completion']].map(([n, t]) => <div key={t}><strong>{translateUI(n)}</strong><span>{translateUI(t)}</span><small>{translateUI("Synthetic programme data")}</small></div>))}</div></>;
}
function PatientTable({
  records
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    mask
  } = useApp();
  return <div className="table-wrap"><table><thead><tr><th>{translateUI("Patient")}</th><th>{translateUI("Village")}</th><th>{translateUI("Status")}</th><th>{translateUI("Record")}</th></tr></thead><tbody>{translateUI(records.map(p => <tr key={p.id}><td><div className="patient-name"><span className="mini-avatar">{translateUI(p.name[0])}</span><div>{translateUI(mask ? 'Patient •••' : p.name)}<small>{translateUI(p.id)}{translateUI(" · ")}{translateUI(p.age)}{translateUI(" yrs")}</small></div></div></td><td>{translateUI(p.village)}</td><td><Pill tone={p.status === 'Follow-up due' ? 'amber' : p.status === 'Lab confirmation' ? 'blue' : ''}>{translateUI(p.status || 'Registered')}</Pill></td><td><Link className="icon-btn" to="/monitoring" aria-label={translateUI('View ' + p.name)}><ChevronRight size={17} /></Link></td></tr>))}</tbody></table>{translateUI(records.length === 0 && <p className="empty">{translateUI("No matching patient records.")}</p>)}</div>;
}
function Field({
  label,
  children,
  ...props
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  return <label className="field"><span>{translateUI(label)}</span>{React.isValidElement(children) ? React.cloneElement(children,{'aria-label':translateUI(label)}) : <input {...props} aria-label={translateUI(label)} />}</label>;
}
function Registration() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    notify,
    setRecords
  } = useApp();
  const [step, setStep] = useState(0),
    [form, setForm] = useState({
      name: '',
      age: '',
      gender: 'Female',
      village: 'Araku',
      mandal: 'Araku Valley',
      district: 'Alluri Sitharama Raju',
      consent: false
    }),
    [done, setDone] = useState(null),
    [busy, setBusy] = useState(false);
  const update = (k, v) => setForm({
    ...form,
    [k]: v
  });
  async function submit(e) {
    e.preventDefault();
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    if (!form.consent) return;
    setBusy(true);
    const r = await demoService.save({
      ...form,
      status: 'Registered'
    });
    setRecords(p => [...p, r]);
    setDone(r);
    setBusy(false);
    notify('Synthetic patient record created');
  }
  function draft() {
    if (!form.name.startsWith('Demo ')) {
      notify('Use a name beginning with “Demo ” for locally saved synthetic records.');
      return;
    }
    saveDraft(form).then(() => notify('Demo draft saved offline on this device')).catch(() => notify('Device storage is unavailable. Keep this tab open.'));
  }
  return <><Heading title={translateUI("A new journey of care.")} description={translateUI("Register a synthetic patient in three simple steps.")} /><div className="notice"><ShieldCheck size={18} />{translateUI(" Use invented details only. This prototype does not protect real health information.")}</div>{translateUI(done ? <Card className="success-screen"><CheckCircle2 size={52} /><h2>{translateUI("Registration complete")}</h2><p>{translateUI(done.name)}{translateUI(" · ")}{translateUI(done.id)}</p><div className="health-card"><Brand /><h3>{translateUI("Demonstration health card")}</h3><strong>{translateUI(done.id)}</strong><p>{translateUI(done.village)}{translateUI(" · ")}{translateUI(done.age)}{translateUI(" years")}</p><div className="qr-demo" aria-label={translateUI("Decorative demo health card pattern")}>{translateUI("▦ ▥ ▦")}<br />{translateUI("▥ ▦ ▥")}<br />{translateUI("▦ ▥ ▦")}</div><small>{translateUI("DEMO · Not a scannable clinical ID")}</small></div><Button onClick={() => download(done.id + '.txt', JSON.stringify(done, null, 2))}><Download size={16} />{translateUI(" Download demo card")}</Button><Button secondary onClick={() => {
        setDone(null);
        setStep(0);
      }}>{translateUI("Register another")}</Button><Link className="btn secondary" to={'/health-card?ref='+done.id}>{translateUI("Emergency Health Card")}</Link></Card> : <div className="form-layout"><Card><div className="steps">{translateUI(['Patient details', 'Medical history', 'Consent & review'].map((s, i) => <span className={step >= i ? 'current' : ''} key={s}><b>{translateUI(i + 1)}</b>{translateUI(s)}</span>))}</div><form onSubmit={submit}>{translateUI(step === 0 ? <><h2>{translateUI("Let’s start with the basics.")}</h2><div className="form-grid"><Field label={translateUI("Patient name")} required value={form.name} placeholder={translateUI("Demo Patient")} onChange={e => update('name', e.target.value)} /><Field label={translateUI("Age")} type="number" min="0" max="120" required value={form.age} onChange={e => update('age', e.target.value)} /><Field label={translateUI("Gender")}><select value={form.gender} onChange={e => update('gender', e.target.value)}>{translateUI(['Female', 'Male', 'Other', 'Prefer not to say'].map(x => <option key={x} value={x}>{translateUI(x)}</option>))}</select></Field><Field label={translateUI("Village")}><select value={form.village} onChange={e => update('village', e.target.value)}>{translateUI(villages.map(v => <option key={v.name} value={v.name}>{translateUI(v.name)}</option>))}</select></Field><Field label={translateUI("Mandal")} required value={form.mandal} onChange={e => update('mandal', e.target.value)} /><Field label={translateUI("District")} required value={form.district} onChange={e => update('district', e.target.value)} /><Field label={translateUI("Contact number (optional)")} type="tel" pattern="[0-9+ ()-]{6,16}" onChange={e => update('contact', e.target.value)} /><Field label={translateUI("Healthcare worker ID")} defaultValue="HW-DEMO-012" onChange={e => update('worker', e.target.value)} /></div></> : step === 1 ? <><h2>{translateUI("A little more context.")}</h2>{translateUI(['Previous screening history', 'Family medical history', 'Existing health conditions', 'Previous laboratory results', 'Current symptoms'].map(k => <Field key={k} label={translateUI(k)}><textarea value={form[k] || ''} onChange={e => update(k, e.target.value)} placeholder={translateUI("Synthetic demonstration notes only")} /></Field>))}</> : <><h2>{translateUI("Review and confirm.")}</h2><dl className="review-list">{translateUI(['name', 'age', 'gender', 'village', 'district'].map(k => <div key={k}><dt>{translateUI(k)}</dt><dd>{translateUI(form[k])}</dd></div>))}</dl><label className="checkbox"><input type="checkbox" required checked={form.consent} onChange={e => update('consent', e.target.checked)} />{translateUI(" I confirm these are synthetic details and acknowledge this demonstration consent step.")}</label></>)}<div className="form-actions">{translateUI(step > 0 && <Button type="button" secondary onClick={() => setStep(step - 1)}>{translateUI("Back")}</Button>)}<Button type="button" secondary onClick={draft}>{translateUI("Save demo draft")}</Button><Button disabled={busy}>{translateUI(busy ? 'Saving…' : step === 2 ? 'Complete registration' : 'Continue')}<ChevronRight size={16} /></Button></div></form></Card><aside><Card title={translateUI("Care starts with trust")} sub={translateUI("Simple, respectful registration")}><ShieldCheck className="large-teal" size={40} /><p>{translateUI("Ask for consent before collecting information in a real clinical setting.")}</p><p>{translateUI("Demo drafts stay on this device. Never enter real patient information.")}</p><Button secondary onClick={() => {
            loadDraft().then(d => {
              if (d) {
                setForm(d);
                notify('Demo draft restored');
              } else notify('No saved demo draft');
            }).catch(() => notify('Device storage is unavailable'));
          }}>{translateUI("Restore saved draft")}</Button></Card></aside></div>)}</>;
}
function Screening() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      notify
    } = useApp(),
    [selected, setSelected] = useState([]),
    [result, setResult] = useState(false);
  return <><div className="form-actions"><Link className="btn secondary" to="/pain-map">{translateUI("Record pain symptoms")}</Link></div><Heading title={translateUI("Listen first. Care follows.")} description={translateUI("A symptom questionnaire to support referral conversations.")} /><div className="notice amber-notice"><HeartPulse size={19} />{translateUI(" Severe breathlessness, chest pain, sudden weakness or a very unwell child need urgent medical attention. Use local emergency services.")}</div><Card title={translateUI("What has the patient experienced?")} sub={translateUI("Select all that apply. Symptoms alone cannot confirm sickle cell disease.")}><div className="symptom-grid">{translateUI(symptoms.map((s, i) => <button key={s} aria-pressed={selected.includes(s)} className={'symptom ' + (selected.includes(s) ? 'selected' : '')} onClick={() => {
          setSelected(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);
          setResult(false);
        }}><span>{translateUI(i === 7 ? <Dna /> : <HeartPulse />)}</span>{translateUI(s)}<i>{translateUI(selected.includes(s) && <Check size={16} />)}</i></button>))}</div><div className="form-actions"><span>{translateUI(selected.length)}{translateUI(" selected")}</span><Button onClick={() => setResult(true)}>{translateUI("View referral guidance")}</Button></div></Card>{translateUI(result && <Card className="guidance" title={translateUI("The next step is a clinical conversation")}><p>{translateUI(selected.length ? 'Arrange an assessment with a qualified healthcare professional and discuss appropriate screening and confirmatory laboratory testing.' : 'No symptoms selected. Discuss routine screening eligibility and family history with a qualified healthcare professional.')}</p><p>{translateUI("There is no diagnostic score. Confirmatory testing and clinical interpretation are needed to determine disease or carrier status.")}</p><Button onClick={() => notify('Demo referral recorded. No clinical service has been contacted.')}>{translateUI("Create demo referral")}</Button></Card>)}</>;
}
function Analysis() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      notify
    } = useApp(),
    [image, setImage] = useState(''),
    [name, setName] = useState('Demonstration sample'),
    [progress, setProgress] = useState(0),
    [running, setRunning] = useState(false),
    [done, setDone] = useState(false),
    [zoom, setZoom] = useState(1),
    [annotated, setAnnotated] = useState(true);
  const viewer = useRef(), uploadInput = useRef(), imageReader = useRef();
  useEffect(() => () => imageReader.current?.abort(), []);
  function replaceImage(nextImage, nextName) {
    setRunning(false);
    setProgress(0);
    setDone(false);
    setZoom(1);
    setImage(nextImage);
    setName(nextName);
  }
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setProgress(p => {
      if (p >= 100) {
        setRunning(false);
        setDone(true);
        return 100;
      }
      return p + 10;
    }), 180);
    return () => clearInterval(t);
  }, [running]);
  function upload(file) {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
      notify('Choose a PNG, JPG or WebP image smaller than 10 MB.');
      return;
    }
    imageReader.current?.abort();
    const reader = new FileReader();
    imageReader.current = reader;
    reader.onload = () => {
      replaceImage(reader.result, file.name);
    };
    reader.onerror = () => notify('The image could not be opened. Please choose another image.');
    reader.readAsDataURL(file);
  }
  return <><Heading eyebrow="AI BLOOD CELL ANALYSIS STUDIO" title={translateUI("A closer look. A clearer conversation.")} description={translateUI("Explore an illustrative blood smear analysis workflow.")} /><div className="notice amber-notice"><Microscope size={18} />{translateUI(" Simulated Analysis — Not a Medical Diagnosis. Outputs are fixed demonstration values and do not analyse your image.")}</div><div className="studio"><Card title={translateUI("Image source")} sub={translateUI("Use sample or de-identified demo media")}><label className="upload-zone" onDragOver={e => e.preventDefault()} onDrop={e => {
          e.preventDefault();
          upload(e.dataTransfer.files[0]);
        }}><Upload size={28} /><b>{translateUI("Drop an image here")}</b><span>{translateUI("or click to browse")}</span><small>{translateUI("JPG, PNG, WebP · up to 10 MB")}</small><input ref={uploadInput} type="file" accept="image/png,image/jpeg,image/webp" aria-label={translateUI("Upload blood-smear image")} onChange={e => { upload(e.target.files[0]); e.target.value = ""; }} /></label><h4>{translateUI("Sample gallery")}</h4><button className="sample-button" onClick={() => {
          imageReader.current?.abort();
          replaceImage('', 'Demonstration sample');
        }}><div className="sample-cells">{translateUI("◉ ◉ ◖ ◉")}</div>{translateUI("Illustrated blood smear")}</button><p className="muted">{translateUI("Microscope capture requires connected hardware. Upload a demonstration capture above.")}</p></Card><Card className="viewer-card"><div className="viewer-toolbar"><span>{translateUI(name)}</span><div><button aria-label={translateUI("Zoom in")} onClick={() => setZoom(Math.min(zoom + .2, 2.5))}><ZoomIn size={18} /></button><button aria-label={translateUI("Zoom out")} onClick={() => setZoom(Math.max(zoom - .2, .6))}><ZoomOut size={18} /></button><button aria-label={translateUI("Fullscreen")} onClick={() => {
              if (viewer.current.requestFullscreen) viewer.current.requestFullscreen();else notify('Fullscreen is unavailable in this browser');
            }}><Maximize size={18} /></button></div></div><div ref={viewer} className={'microscopy ' + (running ? 'scanning' : '')}><div style={{
            transform: `scale(${zoom})`
          }} className="smear-content">{translateUI(image ? <img src={image} alt={translateUI("Uploaded demonstration blood smear")} /> : Array.from({
              length: 38
            }, (_, i) => <span key={i} className={'smear-cell ' + (i % 7 === 0 ? 'elongated' : '')} style={{
              left: i * 29 % 90 + '%',
              top: i * 37 % 88 + '%',
              transform: `rotate(${i * 23}deg)`
            }} />))}{translateUI(done && annotated && <><div className="bounding b1"><small>{translateUI("Normal-appearing · DEMO")}</small></div><div className="bounding b2 abnormal"><small>{translateUI("Potentially sickle-shaped · DEMO")}</small></div></>)}</div>{translateUI(running && <div className="scan-line" />)}<span className="viewer-watermark">{translateUI("SYNTHETIC VISUALISATION")}</span></div><div className="viewer-bottom"><Pill>{translateUI(Math.round(zoom * 100))}{translateUI("%")}</Pill><label className="checkbox"><input type="checkbox" checked={annotated} onChange={e => setAnnotated(e.target.checked)} />{translateUI(" Show mock overlays")}</label></div><Button secondary onClick={() => uploadInput.current?.click()}><Upload size={18} />{translateUI("Upload another image")}</Button></Card><Card title={translateUI("Analysis summary")} sub={translateUI("Illustrative values only")}><Pill>{translateUI("Demo image quality: good")}</Pill><div className="analysis-progress"><span>{translateUI(running ? 'Simulating analysis…' : done ? 'Simulation complete' : 'Ready for simulation')}</span><progress max="100" value={progress} /></div>{translateUI([['Detected cells', done ? '128' : '—'], ['Normal-appearing', done ? '112' : '—'], ['Potentially abnormal', done ? '16' : '—']].map(([k, v]) => <div className="metric" key={k}><span>{translateUI(k)}</span><strong>{translateUI(v)}</strong></div>))}<Button disabled={running} onClick={() => {
          setProgress(0);
          setDone(false);
          setRunning(true);
        }}><Microscope size={17} />{translateUI(running ? 'Scanning…' : 'Run demo analysis')}</Button>{translateUI(done && <><p className="muted">{translateUI("Illustrative morphology labels require expert review. Blood smear imaging alone cannot establish disease or carrier status.")}</p><Button secondary onClick={() => notify('Demo review request recorded. No clinician has been notified.')}>{translateUI("Request clinical review")}</Button><Button secondary onClick={() => {
            download('simulated-analysis.txt', 'SIMULATED ANALYSIS — NOT A MEDICAL DIAGNOSIS\nFixed demo values: 128 cells; 112 normal-appearing; 16 potentially abnormal.\nNo image analysis performed.'.split('\n').map(translateUI).join('\n'));
            notify('Demonstration analysis downloaded');
          }}>{translateUI("Save screening record")}</Button></>)}</Card></div></>;
}
function Reports() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      records,
      notify,
      mask
    } = useApp(),
    [q, setQ] = useState(''),
    [category, setCategory] = useState('All'),
    [report, setReport] = useState(null);
  const categories = ['Point-of-care screening', 'HPLC', 'Haemoglobin electrophoresis', 'Complete blood count'];
  function content(p) {
    return [translateUI('DEMONSTRATION — SYNTHETIC LABORATORY REPORT'),translateUI('Patient')+': '+(mask?translateUI('MASKED'):p.name)+' ('+p.id+')',translateUI('Sample')+': DEMO-8821',translateUI('Type')+': '+translateUI(report?.type||'HPLC'),translateUI('Collected')+': 2026-11-20',translateUI('Status')+': '+translateUI('Demo reviewed'),translateUI('Haemoglobin variants')+': '+translateUI('Illustrative HbA 96%, HbA2 3%, HbF 1%'),translateUI('Clinical interpretation')+': '+translateUI('Example only; no diagnosis established.'),translateUI('Reviewing clinician')+': '+translateUI('Demo clinician'),translateUI('Verification')+': '+translateUI('DEMONSTRATION ONLY')].join('\n');
  }
  ;
  return <><Heading title={translateUI("Reports that keep care connected.")} description={translateUI("Browse synthetic laboratory records and demonstration reports.")} /><div className="filter-bar"><Search size={18} /><input placeholder={translateUI("Search by patient or ID")} value={q} onChange={e => setQ(e.target.value)} /><select aria-label={translateUI("Report category")} value={category} onChange={e => setCategory(e.target.value)}>{translateUI(['All', ...categories].map(c => <option key={c} value={c}>{translateUI(c)}</option>))}</select></div><div className="report-grid">{translateUI(records.filter(p => (p.name + p.id).toLowerCase().includes(q.toLowerCase())).map((p, i) => ({
        ...p,
        type: categories[i % 4]
      })).filter(p => category === 'All' || p.type === category).map(p => <Card key={p.id}><div className="report-top"><FileText size={28} /><Pill>{translateUI("Demo reviewed")}</Pill></div><h3>{translateUI(p.type)}</h3><p>{translateUI(p.name)}{translateUI(" · ")}{translateUI(p.id)}</p><p className="muted">{translateUI("Sample DEMO-882")}{translateUI(i(p.id))}{translateUI(" · 20 Nov 2026")}</p><Button secondary onClick={() => setReport(p)}>{translateUI("View report")}</Button></Card>))}</div>{translateUI(report && <Modal title={translateUI("Laboratory report")} onClose={() => setReport(null)}><div className="report-watermark">{translateUI("DEMONSTRATION")}</div><pre className="report-text">{translateUI(content(report))}</pre><div className="form-actions"><Button onClick={() => download('demo-report-' + report.id + '.txt', content(report))}><Download size={16} />{translateUI("Download report")}</Button><Button secondary onClick={() => {
          window.print();
          notify('Print dialogue opened');
        }}>{translateUI("Print")}</Button></div></Modal>)}</>;
}
function i(s) {
  return s.slice(-1);
}
function Modal({
  title,
  onClose,
  children
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const ref = useRef();
  useEffect(() => {
    const previous = document.activeElement;
    ref.current?.focus();
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const nodes = ref.current.querySelectorAll('button,input,select,textarea,a[href]');
        const first = nodes[0],
          last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('keydown', key);
      previous?.focus();
    };
  }, []);
  return <div className="modal-backdrop" onClick={onClose}><section ref={ref} tabIndex="-1" role="dialog" aria-modal="true" aria-label={translateUI(title)} className="modal" onClick={e => e.stopPropagation()}><header><h2>{translateUI(title)}</h2><button className="icon-btn" aria-label={translateUI("Close")} onClick={onClose}><X /></button></header>{translateUI(children)}</section></div>;
}
function Genetics() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      notify,
      lang
    } = useApp(),
    [a, setA] = useState('AS'),
    [b, setB] = useState('AS');
  const results = [a[0] + b[0], a[0] + b[1], a[1] + b[0], a[1] + b[1]].map(x => x === 'SA' ? 'AS' : x);
  return <><Heading title={translateUI(lang === 'te' ? 'వారసత్వాన్ని అర్థం చేసుకోండి.' : 'Understanding inheritance, together.')} description={translateUI("An educational exploration of the simplified HbA / HbS inheritance model.")} /><div className="two-col"><Card title={translateUI("Explore possible combinations")} sub={translateUI("Each pregnancy is an independent event")}><div className="form-grid">{translateUI([[a, setA, 'Parent 1'], [b, setB, 'Parent 2']].map(([v, s, l]) => <Field key={l} label={translateUI(l)}><select value={v} onChange={e => s(e.target.value)}>{translateUI(['AA', 'AS', 'SS'].map(x => <option value={x} key={x}>{translateUI("Hb")}{translateUI(x)}</option>))}</select></Field>))}</div><div className="punnett"><span /><b>{translateUI(b[0])}</b><b>{translateUI(b[1])}</b>{translateUI([0, 1].map(row => <React.Fragment key={row}><b>{translateUI(a[row])}</b>{translateUI(results.slice(row * 2, row * 2 + 2).map((r, j) => <div className={'geno ' + r} key={j}>{translateUI("Hb")}{translateUI(r)}<small>{translateUI("25%")}</small></div>))}</React.Fragment>))}</div><div className="genetic-distribution">{translateUI(['AA', 'AS', 'SS'].map(x => <div key={x}><strong>{translateUI(results.filter(r => r === x).length * 25)}{translateUI("%")}</strong><span>{translateUI("Hb")}{translateUI(x)}</span></div>))}</div><p className="muted">{translateUI("This model covers only HbA and HbS. Other variants and clinical factors require professional interpretation.")}</p><Button onClick={() => notify('Demo counselling referral recorded. No service has been contacted.')}>{translateUI("Request counselling referral")}</Button></Card><div>{translateUI([['AA', 'HbAA', 'Two HbA copies in this simplified model.'], ['AS', 'HbAS · Sickle cell trait', 'One HbA and one HbS copy. Trait is different from sickle cell disease.'], ['SS', 'HbSS · Sickle cell disease', 'Two HbS copies. Clinical care and confirmatory testing are essential.']].map(([g, t, d]) => <Card key={g} title={translateUI(t)}><p>{translateUI(d)}</p></Card>))}<div className="notice"><Heart size={20} />{translateUI(" Everyone deserves respectful, informed support. Counselling helps people make their own choices.")}</div></div></div></>;
}
function VillageMap() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const [v, setV] = useState(villages[0]),
    [offline, setOffline] = useState(false);
  return <><Heading title={translateUI("A wider view of community care.")} description={translateUI("Village-level synthetic statistics. No individual patient locations.")}><Link className="btn" to="/lifemap">{translateUI("Open Manyam LifeMap")}</Link><Button secondary onClick={() => setOffline(!offline)}>{translateUI(offline ? <WifiOff size={17} /> : <MapPin size={17} />)} {translateUI(offline ? 'Offline preview active' : 'Use offline preview')}</Button></Heading><div className="map-layout"><Card className="map-card"><div className="map-top"><Pill>{translateUI(offline ? 'Offline schematic' : 'Illustrative regional map')}</Pill><select aria-label={translateUI("Select village")} value={v.name} onChange={e => setV(villages.find(x => x.name === e.target.value))}>{translateUI(villages.map(x => <option key={x.name} value={x.name}>{translateUI(x.name)}</option>))}</select></div>{translateUI(!offline ? <React.Suspense fallback={<div className="skeleton">{translateUI("Loading regional map…")}</div>}><RegionalMap villages={villages} selected={v} onSelect={setV} /></React.Suspense> : <div className="village-map"><svg viewBox="0 0 700 500" aria-hidden="true"><path d="M0 100Q140 170 210 80T500 110T700 80M0 380Q130 290 270 360T700 300" /><path className="map-river" d="M180 0Q370 140 310 240T460 500" /><path className="map-road" d="M0 250Q170 200 290 280T700 170" /></svg><span className="region-name">{translateUI("ALLURI SITHARAMA RAJU")}<br /><small>{translateUI("ILLUSTRATIVE GEOGRAPHY")}</small></span>{translateUI(villages.map(x => <button key={x.name} className={'map-pin ' + (v.name === x.name ? 'selected' : '')} style={{
            left: x.x + '%',
            top: x.y + '%'
          }} onClick={() => setV(x)}><MapPin size={26} /><span>{translateUI(x.name)}</span></button>))}<span className="map-phc"><Plus size={16} />{translateUI(" Demo PHC")}</span></div>)}</Card><Card title={translateUI(v.name)} sub={translateUI("Synthetic village overview")}><div className="coverage-value">{translateUI(v.coverage)}<small>{translateUI("%")}</small></div><p>{translateUI("Screening coverage")}</p><progress value={v.coverage} max="100" />{translateUI([['Residents in demo cohort', v.total], ['Screened', Math.round(v.total * v.coverage / 100)], ['Pending referrals', 12], ['Planned camps', 2]].map(([k, n]) => <div className="metric" key={k}><span>{translateUI(k)}</span><strong>{translateUI(n)}</strong></div>))}<p className="muted">{translateUI("Map markers and facilities are illustrative and must not be used for navigation or emergency assistance.")}</p></Card></div></>;
}
function Monitoring() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      records,
      notify
    } = useApp(),
    [q, setQ] = useState(''),
    [selected, setSelected] = useState(records[0]),
    [appointment, setAppointment] = useState(''),
    [notes, setNotes] = useState('');
  return <><div className="form-actions"><Link className="btn secondary" to="/pain-map">{translateUI("Interactive Pain Map")}</Link><Link className="btn secondary" to="/health-card">{translateUI("Emergency Health Card")}</Link></div><Heading title={translateUI("Stay with every care journey.")} description={translateUI("Review synthetic timelines, appointments and referral progress.")} /><div className="two-col"><Card title={translateUI("Patient directory")}><div className="filter-bar"><Search size={16} /><input value={q} onChange={e => setQ(e.target.value)} placeholder={translateUI("Search patients")} /></div>{translateUI(records.filter(p => (p.name + p.id).toLowerCase().includes(q.toLowerCase())).map(p => <button className={'directory-row ' + (selected.id === p.id ? 'selected' : '')} key={p.id} onClick={() => {
          setSelected(p);
          setNotes('');
          setAppointment('');
        }}><span className="mini-avatar">{translateUI(p.name[0])}</span><span>{translateUI(p.name)}<small>{translateUI(p.id)}{translateUI(" · ")}{translateUI(p.village)}</small></span><ChevronRight size={17} /></button>))}</Card><Card title={translateUI(selected.name)} sub={translateUI(selected.id + ' · Synthetic patient record')}><Pill tone="amber">{translateUI(selected.status)}</Pill><div className="timeline">{translateUI([['20 Nov', 'Screening recorded', 'Referral discussion documented.'], ['22 Nov', 'Laboratory record added', 'Demonstration result reviewed by demo clinician.'], ['24 Nov', 'Follow-up planned', 'Community worker to arrange next appointment.']].map(([d, t, p]) => <article key={d}><small>{translateUI(d)}</small><div><h4>{translateUI(t)}</h4><p>{translateUI(p)}</p></div></article>))}</div><Field label={translateUI("Schedule demonstration appointment")} type="datetime-local" value={appointment} onChange={e => setAppointment(e.target.value)} /><Field label={translateUI("Healthcare worker notes")}><textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder={translateUI("Synthetic notes only")} /></Field><div className="notice">{translateUI("Medication reminders should only reflect a clinician’s existing prescription. No medication or dose is generated.")}</div><Button onClick={() => notify(appointment || notes ? 'Demo care plan updated for ' + selected.id : 'Add an appointment or note first.')}>{translateUI("Save demo care plan")}</Button></Card></div><PainHistoryEmbed patientId={selected.id}/><Link className="text-link" to={'/lifemap?village='+selected.village}>{translateUI("Manyam LifeMap")}</Link></>;
}
function Camps() {
  const communityCamps=useCommunity().list('camps');
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      notify
    } = useApp(),
    [show, setShow] = useState(false),
    [camps, setCamps] = useState([{
      village: 'Araku',
      date: '2026-12-02',
      team: 'Community team A',
      count: 24
    }, {
      village: 'Paderu',
      date: '2026-12-08',
      team: 'Community team B',
      count: 18
    }]);
  return <><Heading title={translateUI("Care, closer to home.")} description={translateUI("Plan outreach teams and track demonstration medical camps.")}><Link className="btn secondary" to="/lifemap">{translateUI("Manyam LifeMap")}</Link><Button onClick={() => setShow(true)}><Plus size={18} />{translateUI("Plan a camp")}</Button></Heading><div className="report-grid">{translateUI([...camps,...communityCamps].map((c, i) => <Card key={i}><div className="report-top"><Calendar size={28} /><Pill>{translateUI(i === 0 ? 'Registration open' : 'Planned')}</Pill></div><h2>{translateUI(c.village)}{translateUI(" outreach camp")}</h2><p>{translateUI(new Date(c.date + 'T12:00:00').toLocaleDateString(uiLocale, {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }))}</p><p>{translateUI(c.team)}{translateUI(" · Illustrative location")}</p><div className="metric"><span>{translateUI("Demo registrations")}</span><strong>{translateUI(c.count)}</strong></div><progress max="40" value={c.count} /><p className="muted">{translateUI("Screenings: ")}{translateUI(Math.floor(c.count * .6))}{translateUI(" · Referrals: 3")}</p><Button secondary onClick={() => download('demo-camp-summary.txt', JSON.stringify({
          ...c,
          notice: 'DEMONSTRATION CAMP — no real event'
        }, null, 2))}><Download size={16} />{translateUI("Download summary")}</Button></Card>))}</div>{translateUI(show && <Modal title={translateUI("Plan demonstration camp")} onClose={() => setShow(false)}><form onSubmit={e => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        setCamps([...camps, {
          village: f.get('village'),
          date: f.get('date'),
          team: f.get('team'),
          count: 0
        }]);
        setShow(false);
        notify('Demo camp added');
      }}><Field label={translateUI("Village")}><select name="village">{translateUI(villages.map(v => <option key={v.name} value={v.name}>{translateUI(v.name)}</option>))}</select></Field><Field label={translateUI("Date")} required type="date" name="date" min="2026-11-26" /><Field label={translateUI("Healthcare team")} name="team" required placeholder={translateUI("Demo team name")} /><Button>{translateUI("Create demo camp")}</Button></form></Modal>)}</>;
}
function Emergency() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      notify
    } = useApp(),
    [permission, setPermission] = useState(false);
  return <><Heading eyebrow="EMERGENCY ASSISTANCE" title={translateUI("When every moment matters.")} description={translateUI("This demonstration cannot contact emergency services or dispatch an ambulance.")} /><div className="emergency-card"><HeartPulse size={48} /><h2>{translateUI("Get help from local emergency services.")}</h2><p>{translateUI("For severe chest pain, difficulty breathing, stroke-like symptoms or a very unwell child, seek urgent medical attention.")}</p><Button onClick={() => notify('SIMULATION ONLY. No call placed and no ambulance dispatched.')}><Phone size={20} />{translateUI("Simulate emergency assistance")}</Button><strong>{translateUI("DEMONSTRATION ACTION ONLY")}</strong></div><div className="two-col"><Card title={translateUI("Prepare to share your location")}><p>{translateUI("In a real emergency, give the dispatcher your village, nearby landmarks and a callback number.")}</p><label className="checkbox"><input type="checkbox" checked={permission} onChange={e => setPermission(e.target.checked)} />{translateUI(" I consent to the demonstration location-sharing flow.")}</label><Button secondary disabled={!permission} onClick={() => notify('Demo location permission confirmed. No location was collected or shared.')}>{translateUI("Preview location sharing")}</Button></Card><Card title={translateUI("Facility and contact directory")}><p>{translateUI("Verified local contacts have not been configured in this prototype.")}</p><p className="muted">{translateUI("Use your locally verified emergency number or the nearest known healthcare facility. Illustrative map facilities are not emergency destinations.")}</p></Card></div></>;
}
function Awareness() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      lang,
      notify,
      low
    } = useApp(),
    [cell, setCell] = useState('normal'),
    [playing, setPlaying] = useState(true),
    [rotation, setRotation] = useState(0),
    [zoom, setZoom] = useState(1),
    [fact, setFact] = useState(false),
    [use3d, setUse3d] = useState(false);
  function speak() {
    if (!('speechSynthesis' in window)) {
      notify('Audio is unavailable in this browser');
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lang === 'te' ? 'సికిల్ సెల్ వ్యాధి వారసత్వంగా వచ్చే రక్త సంబంధిత వ్యాధి. వైద్య పరీక్షలు ముఖ్యమైనవి.' : 'Sickle cell disease is an inherited blood condition. Clinical screening and confirmatory testing can help people access appropriate care.');
    u.lang = lang === 'te' ? 'te-IN' : 'en-IN';
    const voice = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(lang === 'te' ? 'te' : 'en'));
    if (lang === 'te' && !voice) {
      notify('Telugu voice is not available on this device. The Telugu text is available to read.');
      return;
    }
    if (voice) u.voice = voice;
    u.onerror = () => notify('Audio is unavailable in this browser');
    speechSynthesis.speak(u);
  }
  return <><Heading title={translateUI("Knowledge is a form of care.")} description={translateUI("Explore sickle cell education at your own pace.")}><Button secondary onClick={speak}><Volume2 size={18} />{translateUI("Listen ")}{translateUI(lang === 'te' ? 'తెలుగు' : 'in English')}</Button></Heading><div className="two-col"><Card title={translateUI("A small cell. An important difference.")} sub={translateUI("Interactive educational cell illustration")}><Button secondary onClick={() => setUse3d(!use3d)}>{translateUI(use3d ? 'Use lightweight 2D view' : 'Explore interactive 3D')}</Button>{translateUI(use3d && !low ? <LabBoundary><React.Suspense fallback={<div className="skeleton">{translateUI("Loading 3D lab…")}</div>}><CellLab sickle={cell === 'sickle'} playing={playing} rotation={rotation} zoom={zoom} /></React.Suspense></LabBoundary> : <div className={'education-cell ' + (!playing || low ? 'paused' : '')} style={{
          '--rotation': rotation + 'deg',
          '--zoom': zoom
        }}><span className={'blood-cell ' + (cell === 'sickle' ? 'sickle' : '')} /><span className="oxygen">{translateUI("O₂")}</span></div>)}<div className="form-actions"><Button secondary onClick={() => setCell(cell === 'normal' ? 'sickle' : 'normal')}>{translateUI(cell === 'normal' ? 'Show sickle-shaped cell' : 'Show normal cell')}</Button><button className="icon-btn" onClick={() => setPlaying(!playing)} aria-label={translateUI(playing ? 'Pause animation' : 'Play animation')}>{translateUI(playing ? <Pause /> : <Play />)}</button></div><Field label={translateUI("Rotate illustration")}><input type="range" min="0" max="360" value={rotation} onChange={e => setRotation(e.target.value)} /></Field><Field label={translateUI("Zoom")}><input type="range" min="0.7" max="1.5" step="0.1" value={zoom} onChange={e => setZoom(e.target.value)} /></Field><p className="muted">{translateUI("Lightweight illustration · Shape comparison is educational and cannot determine an individual’s status.")}</p></Card><div><Card title={translateUI("What is sickle cell disease?")}><p>{translateUI("An inherited condition affecting haemoglobin, the protein that carries oxygen in red blood cells. Some cells can become rigid and sickle-shaped, affecting blood flow.")}</p><p>{translateUI("Symptoms may include pain, tiredness and infections. Symptoms vary, and professional assessment matters.")}</p></Card><Card title={translateUI("Trait and disease are different")}><p>{translateUI("People with sickle cell trait carry one HbS copy in the simplified HbA/HbS model. Trait is not the same as sickle cell disease.")}</p><Link className="text-link" to="/genetics">{translateUI("Explore inheritance ")}<ChevronRight size={16} /></Link></Card><Card title={translateUI("Myth or fact?")}><p>{translateUI("“Sickle cell disease spreads through everyday contact.”")}</p><Button secondary onClick={() => setFact(!fact)}>{translateUI(fact ? 'Hide explanation' : 'Reveal the answer')}</Button>{translateUI(fact && <p><b>{translateUI("Myth.")}</b>{translateUI(" It is inherited and does not spread through ordinary contact.")}</p>)}</Card></div></div><Card title={translateUI("National Sickle Cell Anaemia Elimination Mission")}><p>{translateUI("Learn about screening, awareness and care through the official national programme.")}</p><a className="text-link" href="https://sickle.nhm.gov.in/" target="_blank" rel="noreferrer">{translateUI("Visit the official mission website ")}<Globe size={16} /></a></Card><Card title={translateUI("Trusted learning resources")}><p><a className="text-link" href="https://www.cdc.gov/sickle-cell/sickle-cell-trait/" target="_blank" rel="noreferrer">{translateUI("CDC · Understanding sickle cell trait")}</a></p><a className="text-link" href="https://www.nhlbi.nih.gov/health/sickle-cell-disease/symptoms" target="_blank" rel="noreferrer">{translateUI("NHLBI · Symptoms and urgent care")}</a></Card><Card title={translateUI("Living with sickle cell disease")}><p>{translateUI("Keep clinical follow-ups, discuss symptoms promptly, and follow a qualified clinician’s individual care plan. Families and community health workers can help make appointments and care easier to access.")}</p></Card></>;
}
function Preferences() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    dark,
    setDark,
    large,
    setLarge,
    low,
    setLow,
    offline,
    setOffline,
    notify,
    mask,
    setMask
  } = useApp();
  return <><Heading title={translateUI("Make this workspace yours.")} description={translateUI("Accessibility, session details and device preferences.")} /><div className="two-col"><Card title={translateUI("Accessibility & display")}>{translateUI([['Dark theme', dark, setDark], ['Larger text', large, setLarge], ['Low-bandwidth / reduced animation', low, setLow], ['Offline demonstration', offline, setOffline], ['Mask patient names in tables and report downloads', mask, setMask]].map(([l, v, s]) => <label className="setting-row" key={l}><span>{translateUI(l)}</span><input type="checkbox" role="switch" checked={v} onChange={e => s(e.target.checked)} /></label>))}<Language /></Card><Card title={translateUI("Privacy & session")}><SessionDetails /><Button secondary onClick={() => {
          clearDraft().then(() => notify('Locally saved demo draft removed')).catch(() => notify('Could not access device storage'));
        }}>{translateUI("Clear local demo draft")}</Button><p className="muted">{translateUI("Audit preview: Demo session opened · Display preferences updated. Server authentication, encryption and audit services are not connected.")}</p></Card></div></>;
}
if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('/sw.js').catch(() => {});
createRoot(document.getElementById('root')).render(<LocaleProvider><AuthProvider><CommunityProvider><AccessibilityProvider><App /></AccessibilityProvider></CommunityProvider></AuthProvider></LocaleProvider>);

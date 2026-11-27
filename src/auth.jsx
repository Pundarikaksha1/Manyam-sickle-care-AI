import { useI18n } from "./i18n";
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Activity, Calendar, Check, ChevronRight, Droplets, Eye, EyeOff, Heart, HeartPulse, LockKeyhole, LogOut, Microscope, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import './auth.css';
import './login-split.css';
import LoginScene from './LoginScene';
import { LanguageSelect } from './i18n';
const common = ['/dashboard', '/awareness', '/genetics', '/emergency', '/settings'];
export const roles = [{
  id: 'asha',
  name: 'ASHA worker',
  short: 'Community care',
  icon: Users,
  color: '#0e9f90',
  identity: 'asha@manyam.demo',
  label: 'Worker email',
  person: 'Demo ASHA Worker',
  initials: 'AW',
  title: 'Bring care closer to every home.',
  description: 'Register patients, organise screenings and stay connected with families in your community.',
  paths: [...common, '/registration', '/screening', '/monitoring', '/map', '/camps'],
  stats: [['24', 'Assigned villages'], ['18', 'Follow-ups due'], ['8', 'Visits this week']],
  actions: [['Register a patient', 'Create a consent-based demonstration record.', '/registration'], ['Start a screening', 'Record symptoms and referral guidance.', '/screening'], ['Plan your follow-ups', 'Review patient journeys and appointments.', '/monitoring']]
}, {
  id: 'doctor',
  name: 'Doctor',
  short: 'Clinical workspace',
  icon: Stethoscope,
  color: '#5586cc',
  identity: 'doctor@manyam.demo',
  label: 'Clinical email',
  person: 'Dr. Kavya · Demo',
  initials: 'DK',
  title: 'A clearer picture. More connected care.',
  description: 'Review laboratory records, explore simulated cell analysis and coordinate the next step in patient care.',
  paths: [...common, '/registration', '/screening', '/analysis', '/reports', '/monitoring', '/map'],
  stats: [['12', 'Records to review'], ['48', 'Lab confirmations pending'], ['8', 'Appointments today']],
  actions: [['Review laboratory reports', 'Open demonstration results and interpretations.', '/reports'], ['Open the analysis studio', 'Explore a clearly labelled analysis simulation.', '/analysis'], ['Review patient journeys', 'Coordinate follow-ups and referrals.', '/monitoring']]
}, {
  id: 'lab',
  name: 'Laboratory technician',
  short: 'Laboratory workspace',
  icon: Microscope,
  color: '#9580cb',
  identity: 'lab@manyam.demo',
  label: 'Laboratory email',
  person: 'Demo Lab Technician',
  initials: 'LT',
  title: 'Every sample deserves a closer look.',
  description: 'Explore microscopy workflows and manage synthetic laboratory reports in a focused workspace.',
  paths: [...common, '/analysis', '/reports'],
  stats: [['48', 'Samples pending'], ['16', 'Demo reports reviewed'], ['128', 'Cells in sample simulation']],
  actions: [['Open analysis studio', 'Upload demonstration media and explore fixed mock outputs.', '/analysis'], ['Browse laboratory reports', 'View, print and download watermarked demo reports.', '/reports']]
}, {
  id: 'patient',
  name: 'Patient',
  short: 'Your care space',
  icon: Heart,
  color: '#c2687b',
  identity: 'MS-2041',
  label: 'Demo patient ID',
  person: 'Anitha K. · Demo',
  initials: 'AK',
  patientId: 'MS-2041',
  title: 'Your care journey, in one place.',
  description: 'See your demonstration reports, understand your care journey and learn at your own pace.',
  paths: [...common, '/reports'],
  stats: [['02 Dec', 'Next demo appointment'], ['1', 'Personal demo report'], ['Araku', 'Your care community']],
  actions: [['View my reports', 'Read your own synthetic laboratory record.', '/reports'], ['Learn about sickle cell', 'Explore accessible education and the cell lab.', '/awareness'], ['Understand inheritance', 'Try the simplified educational calculator.', '/genetics']]
}, {
  id: 'admin',
  name: 'Administrator',
  short: 'Programme oversight',
  icon: ShieldCheck,
  color: '#bc904e',
  identity: 'admin@manyam.demo',
  label: 'Administrator email',
  person: 'Demo Administrator',
  initials: 'AD',
  title: 'Connect teams. Strengthen community care.',
  description: 'Review programme activity, coordinate outreach and oversee the demonstration workspace.',
  paths: [...common, '/registration', '/screening', '/analysis', '/reports', '/monitoring', '/map', '/camps'],
  stats: [['2,840', 'Screenings completed'], ['24', 'Villages connected'], ['12', 'Healthcare teams']],
  actions: [['Community overview', 'Explore synthetic programme trends and activity.', '/dashboard'], ['Coordinate medical camps', 'Plan demonstration outreach with care teams.', '/camps'], ['Explore village coverage', 'Review aggregated synthetic coverage.', '/map']]
}];
export const DEMO_PASSWORD = 'CareDemo!2026';
export const SESSION_KEY = 'manyam-demo-session';
const AuthContext = createContext(null);
export function useAuth() {
  return useContext(AuthContext);
}
function readSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY));
    return roles.some(r => r.id === saved?.roleId) && Number.isFinite(saved.expiresAt) && saved.expiresAt > Date.now() ? saved : null;
  } catch {
    return null;
  }
}
export function AuthProvider({
  children
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const [session, setSession] = useState(readSession);
  const role = roles.find(r => r.id === session?.roleId) || null;
  useEffect(() => {
    if (!session) {
      sessionStorage.removeItem(SESSION_KEY);
      return;
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    const timer = setTimeout(() => setSession(null), Math.max(0, session.expiresAt - Date.now()));
    return () => clearTimeout(timer);
  }, [session]);
  const signIn = (id, identity, password) => {
    const chosen = roles.find(r => r.id === id);
    if (!chosen || identity.trim().toLowerCase() !== chosen.identity.toLowerCase() || password !== DEMO_PASSWORD) return false;
    setSession({
      roleId: id,
      expiresAt: Date.now() + 15 * 60 * 1000
    });
    return true;
  };
  const signOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
  };
  const setSessionMinutes = minutes => setSession(s => s ? {
    ...s,
    expiresAt: Date.now() + Number(minutes) * 60000
  } : null);
  return <AuthContext.Provider value={{
    session,
    role,
    signIn,
    signOut,
    setSessionMinutes
  }}>{translateUI(children)}</AuthContext.Provider>;
}
export function canAccess(role, path) {
  return Boolean(role?.paths.includes(path));
}
export const publicPaths = ['/awareness', '/genetics', '/emergency'];
export function AccessGate({
  children
}) {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      role
    } = useAuth(),
    location = useLocation();
  if (publicPaths.includes(location.pathname)) return children;
  if (!role) return <Navigate to="/login" state={{
    from: location.pathname
  }} replace />;
  if (!canAccess(role, location.pathname)) return <section className="card access-denied"><LockKeyhole size={36} /><h1>{translateUI("This page isn’t available to your role.")}</h1><p>{translateUI("You’re signed in as ")}{translateUI(role.name)}{translateUI(". Choose a page from your workspace navigation.")}</p><Link className="btn" to="/dashboard">{translateUI("Return to my dashboard")}</Link></section>;
  return children;
}
function LoginBrand() {
  return <Link className="brand" to="/"><span className="brand-icon"><Droplets size={25} /></span><span>Manyam<span className="brand-sub">SICKLECARE <b>AI</b></span></span></Link>;
}
export function LoginHub() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      role
    } = useAuth(),
    location = useLocation();
  return <div className="login-hub"><header><LoginBrand /><div className="login-header-controls"><LanguageSelect /><Link to="/">{translateUI("Back to home")}</Link></div></header><main><div className="login-intro"><span className="eyebrow teal">{translateUI("ONE MISSION. FIVE CONNECTED WORKSPACES.")}</span><h1>{translateUI("A place for every")}<br /><em>{translateUI("person in the care journey.")}</em></h1><p>{translateUI("Choose your role to enter a workspace designed around the way you care.")}</p></div><div className="role-grid">{translateUI(roles.map(r => <Link key={r.id} to={'/login/' + r.id} state={location.state} className="role-choice" style={{
          '--role-accent': r.color
        }}><span className="role-choice-icon"><r.icon size={27} /></span><small>{translateUI(r.short)}</small><h2>{translateUI(r.name)}</h2><p>{translateUI(r.description)}</p><span className="role-choice-cta">{translateUI("Open ")}{translateUI(r.name.toLowerCase())}{translateUI(" login ")}<ChevronRight size={17} /></span></Link>))}</div>{translateUI(role && <p className="existing-session">{translateUI("Signed in as ")}{translateUI(role.name)}{translateUI(". ")}<Link to="/dashboard">{translateUI("Continue to your dashboard")}</Link></p>)}<div className="login-prototype"><ShieldCheck size={18} /><span>{translateUI("Frontend demonstration · Use the provided demo accounts. No real credentials or patient information.")}</span></div></main></div>;
}
export function RoleLogin() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      roleId
    } = useParams(),
    location = useLocation(),
    navigate = useNavigate(),
    {
      signIn
    } = useAuth();
  const role = roles.find(r => r.id === roleId);
  const [identity, setIdentity] = useState(''),
    [password, setPassword] = useState(''),
    [visible, setVisible] = useState(false),
    [error, setError] = useState('');
  useEffect(() => {
    setIdentity('');
    setPassword('');
    setError('');
    setVisible(false);
  }, [roleId]);
  if (!role) return <Navigate to="/login" replace />;
  const submit = e => {
    e.preventDefault();
    if (!signIn(role.id, identity, password)) {
      setError('These details do not match this role’s demo account. Use the account shown below.');
      return;
    }
    const requested = location.state?.from;
    navigate(canAccess(role, requested) ? requested : '/dashboard', {
      replace: true
    });
  };
  return <div className="role-login" data-role={role.id} style={{
    '--role-accent': role.color
  }}><aside className="login-story"><LoginBrand /><div className="login-story-content"><span className="login-role-badge"><role.icon size={17} />{translateUI(role.short)}</span><h1>{translateUI(role.title)}</h1><p>{translateUI(role.description)}</p><LoginScene role={role}/><ul>{translateUI(role.actions.map(([name]) => <li key={name}><Check size={17} />{translateUI(name)}</li>))}</ul></div><small>{translateUI("Early Screening. Timely Care. Healthier Tribal Communities.")}</small></aside><main className="login-form-side"><div className="login-language-row"><LanguageSelect /><Link className="back-to-roles" to="/login">{translateUI("Choose a different role")}</Link></div><nav className="login-role-switcher" aria-label={translateUI('Choose a different role')}>{roles.map(option=><Link key={option.id} to={'/login/'+option.id} state={location.state} className={role.id===option.id?'active':''} aria-current={role.id===option.id?'page':undefined} aria-label={translateUI(option.name)+' '+translateUI('login')} title={translateUI(option.name)} style={{'--role-accent':option.color}}><option.icon size={18}/></Link>)}</nav><div className="login-form-content"><span className="role-choice-icon"><role.icon size={28} /></span><span className="eyebrow teal">{translateUI("MANYAM SICKLECARE AI")}</span><h2>{translateUI(role.name)}{translateUI(" login")}</h2><p>{translateUI("Welcome to your ")}{translateUI(role.short.toLowerCase())}{translateUI(".")}</p><form onSubmit={submit}><label className="field"><span>{translateUI(role.label)}</span><input name="identity" autoComplete="username" type={role.id === 'patient' ? 'text' : 'email'} placeholder={translateUI(role.identity)} value={identity} required onChange={e => {
              setIdentity(e.target.value);
              setError('');
            }} /></label><label className="field"><span>{translateUI("Demo password")}</span><div className="password-field"><input name="password" autoComplete="current-password" type={visible ? 'text' : 'password'} value={password} required onChange={e => {
                setPassword(e.target.value);
                setError('');
              }} /><button type="button" onClick={() => setVisible(!visible)} aria-label={translateUI(visible ? 'Hide password' : 'Show password')}>{translateUI(visible ? <EyeOff size={19} /> : <Eye size={19} />)}</button></div></label>{translateUI(error && <p className="login-error" role="alert">{translateUI(error)}</p>)}<button className="btn login-submit" type="submit"><LockKeyhole size={17} />{translateUI("Sign in as ")}{translateUI(role.name.toLowerCase())}</button></form><div className="demo-account"><div><b>{translateUI("Try this demonstration account")}</b><button onClick={() => {
              setIdentity(role.identity);
              setPassword(DEMO_PASSWORD);
              setError('');
            }}>{translateUI("Fill demo details")}</button></div><p>{translateUI(role.label)}{translateUI(": ")}<code>{translateUI(role.identity)}</code></p><p>{translateUI("Password: ")}<code>{translateUI(DEMO_PASSWORD)}</code></p></div><p className="auth-disclaimer"><ShieldCheck size={16} />{translateUI(" Demo access is checked in this browser. Production authentication and server permissions require a backend.")}</p></div><footer><Link to="/awareness">{translateUI("Explore the awareness centre")}</Link><span>{translateUI("Synthetic data only")}</span></footer></main></div>;
}
export function RoleDashboard() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
    role
  } = useAuth();
  if (!role) return null;
  return <><div className="page-heading"><div><span className="eyebrow teal">{translateUI(role.short.toUpperCase())}</span><h1>{translateUI(role.id === 'patient' ? 'Your health, with you every step.' : `Welcome to your ${role.name.toLowerCase()} workspace.`)}</h1><p>{translateUI(role.person)}{translateUI(" · ")}{translateUI(role.description)}</p></div></div><section className="role-welcome" style={{
      '--role-accent': role.color
    }}><span className="role-choice-icon"><role.icon size={36} /></span><div><span className="eyebrow">{translateUI("CONNECTED BY CARE")}</span><h2>{translateUI(role.title)}</h2><p>{translateUI(role.id === 'patient' ? 'Your demo patient ID is ' + role.patientId + '. Only your own synthetic report is shown in this workspace.' : 'Your navigation and available tools are tailored to your role.')}</p></div></section><div className="role-stats">{translateUI(role.stats.map(([n, l]) => <div className="card" key={l}><strong>{translateUI(n)}</strong><span>{translateUI(l)}</span><small>{translateUI("Synthetic demonstration data")}</small></div>))}</div><div className="role-actions">{translateUI(role.actions.map(([name, description, path]) => <Link key={path} className="card" to={path}><div><h3>{translateUI(name)}</h3><p>{translateUI(description)}</p></div><ChevronRight size={21} /></Link>))}</div>{translateUI(role.id === 'patient' && <section className="card"><div className="card-heading"><h3>{translateUI("Your next care step")}</h3></div><div className="patient-appointment"><Calendar size={27} /><div><h3>{translateUI("Demonstration follow-up · 02 December 2026")}</h3><p>{translateUI("Araku care team · This is a synthetic appointment, not a real booking.")}</p></div></div></section>)}</>;
}
export function SessionDetails() {
  const {
    tr: translateUI, locale: uiLocale
  } = useI18n();
  const {
      role,
      signOut,
      session,
      setSessionMinutes
    } = useAuth(),
    [minutes, setMinutes] = useState('15');
  return <><div className="session-profile"><span className="avatar">{translateUI(role?.initials)}</span><div><b>{translateUI(role?.person)}</b><span>{translateUI(role?.name)}</span></div><span className="pill">{translateUI("Demo session")}</span></div><p className="muted">{translateUI("Your role determines the pages available in this demonstration. To use another role, sign out and choose its login.")}</p><label className="field"><span>{translateUI("Session duration")}</span><select value={minutes} onChange={e => {
        setMinutes(e.target.value);
        setSessionMinutes(e.target.value);
      }}><option value="15">{translateUI("15 minutes")}</option><option value="30">{translateUI("30 minutes")}</option><option value="60">{translateUI("60 minutes")}</option></select></label><p className="muted">{translateUI("Session expires at ")}{translateUI(session ? new Date(session.expiresAt).toLocaleTimeString(uiLocale, {
        hour: '2-digit',
        minute: '2-digit'
      }) : '—')}{translateUI(".")}</p><button className="btn secondary" onClick={signOut}><LogOut size={16} />{translateUI("Sign out")}</button><button className="btn secondary" onClick={signOut}>{translateUI("End demo session now")}</button></>;
}

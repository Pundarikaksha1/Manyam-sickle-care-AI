import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {Activity,ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Heart,HeartPulse,Home,MapPin,Menu,Mouse,Play,ShieldCheck,Stethoscope,TrendingUp,UserRound,Users,X,Zap} from 'lucide-react';
import {LanguageSelect,useI18n} from './i18n';
import './reference-landing.css';

const telugu={
  'Home':'హోమ్','About':'మా గురించి','Care That Reaches Every Community':'ప్రతి సమాజానికీ చేరువయ్యే సంరక్షణ',
  'Built for Tribal Families':'గిరిజన కుటుంబాల కోసం','Privacy First':'గోప్యతకు ప్రాధాన్యం',
  'For Tribal Communities':'గిరిజన సమాజాల కోసం','Healthcare within reach for every family.':'ప్రతి కుటుంబానికి అందుబాటులో ఆరోగ్య సంరక్షణ.',
  'AI-Powered Insights':'AI ఆధారిత అవగాహన','Reviewed reports. Clearer next steps.':'పరిశీలించిన నివేదికలు. స్పష్టమైన తదుపరి చర్యలు.',
  'Better Health Tomorrow':'రేపటి మెరుగైన ఆరోగ్యం','Prevent. Protect. Thrive.':'నివారించండి. రక్షించుకోండి. ఆరోగ్యంగా జీవించండి.',
  'Illustrative figure':'నమూనా సంఖ్య','Not clinical accuracy':'వైద్య ఖచ్చితత్వం కాదు',
  'Watch Our Impact':'మన సంరక్షణ ప్రయాణం','Watch our impact':'మన సంరక్షణ ప్రయాణం',
  'Health for a Stronger Tomorrow':'ఆరోగ్యవంతమైన రేపటి కోసం','Scroll to Explore':'మరింత తెలుసుకోండి',
  'Andhra Pradesh':'ఆంధ్ర ప్రదేశ్','Open main menu':'ప్రధాన మెనూ తెరవండి','Close main menu':'ప్రధాన మెనూ మూసివేయండి',
  'Care that stays connected.':'నిరంతరం అనుసంధానమైన సంరక్షణ.',
  'A conversation can be the first step.':'ఒక సంభాషణతో మొదటి అడుగు వేయవచ్చు.',
  'Record symptoms and prepare for a conversation with a qualified healthcare worker.':'లక్షణాలను నమోదు చేసి అర్హత గల ఆరోగ్య కార్యకర్తతో సంప్రదింపులకు సిద్ధం కండి.',
  'Make a report easier to understand.':'నివేదికను సులభంగా అర్థం చేసుకోండి.',
  'Read a blood report, check the extracted values, and prepare a draft for clinician review.':'రక్త నివేదికను చదివి, సేకరించిన విలువలను పరిశీలించి, వైద్య సమీక్ష కోసం ముసాయిదాను సిద్ధం చేయండి.',
  'Keep the next care step in view.':'తదుపరి సంరక్షణ చర్యను గుర్తుంచుకోండి.',
  'Bring follow-ups, care notes and patient journeys together in one workspace.':'ఫాలో-అప్‌లు, సంరక్షణ గమనికలు మరియు రోగి ప్రయాణాలను ఒకే వేదికలో చూడండి.',
  'Open screening':'స్క్రీనింగ్ తెరవండి','Review a blood report':'రక్త నివేదికను పరిశీలించండి','Explore the workspace':'కార్యస్థలాన్ని చూడండి',
  'Previous story':'మునుపటి కథనం','Next story':'తదుపరి కథనం','Close care story':'సంరక్షణ కథనం మూసివేయండి',
  'Care journey':'సంరక్షణ ప్రయాణం','Illustrative care photography':'సంరక్షణను చూపించే నమూనా చిత్రం'
};
function useCopy(){const{lang,tr}=useI18n();return{lang,t:text=>lang==='te'?(telugu[text]||tr(text)):text}}

function LandingLogo(){return <Link className="launch-brand" to="/" aria-label="Manyam SickleCare AI"><svg width="43" height="49" viewBox="0 0 43 52" aria-hidden="true"><defs><linearGradient id="launch-logo-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9bfff1"/><stop offset=".5" stopColor="#05e2c7"/><stop offset="1" stopColor="#00aebf"/></linearGradient></defs><path d="M21.5 1 33 21.5 21.5 34 10 21.5Z" fill="url(#launch-logo-fill)"/><path d="M4 19c11 3 17 10 17.5 22C10 38 3 31 4 19Z" fill="#16e6d4"/><path d="M39 19c-11 3-17 10-17.5 22C33 38 40 31 39 19Z" fill="#00b9b5"/><path d="M4 34c1 11 9 16 17.5 16S38 45 39 34c-5 7-11 9-17.5 9S9 41 4 34Z" fill="url(#launch-logo-fill)"/><path d="m21.5 9 6 12-6 7-6-7Z" fill="#001e30" opacity=".6"/></svg><span>Manyam<small>HEALTHCARE</small></span></Link>}

function CareStory({onClose}){
  const{t}=useCopy(),dialog=useRef(null);const[index,setIndex]=useState(0);
  const stories=[
    {title:'A conversation can be the first step.',text:'Record symptoms and prepare for a conversation with a qualified healthcare worker.',action:'Open screening',path:'/screening',Icon:HeartPulse},
    {title:'Make a report easier to understand.',text:'Read a blood report, check the extracted values, and prepare a draft for clinician review.',action:'Review a blood report',path:'/blood-report',Icon:Activity},
    {title:'Keep the next care step in view.',text:'Bring follow-ups, care notes and patient journeys together in one workspace.',action:'Explore the workspace',path:'/dashboard',Icon:Users}
  ];
  const story=stories[index];
  useEffect(()=>{const node=dialog.current;node.showModal();return()=>{if(node.open)node.close()}},[]);
  return <dialog ref={dialog} className="impact-story" aria-labelledby="care-story-title" onCancel={event=>{event.preventDefault();onClose()}} onClick={event=>{if(event.target===event.currentTarget)onClose()}}>
    <button className="story-close" onClick={onClose} aria-label={t('Close care story')}><X size={22}/></button>
    <div className="story-photo"><img src="/landing/community-care.webp" alt={t('Illustrative care photography')}/><span>{t('Care journey')}</span></div>
    <div className="story-content"><span className="story-symbol"><story.Icon size={28}/></span><p className="story-eyebrow">{t('Care that stays connected.')}</p><h2 id="care-story-title">{t(story.title)}</h2><p>{t(story.text)}</p><Link className="launch-primary" to={story.path} onClick={onClose}>{t(story.action)}<ArrowUpRight size={18}/></Link><div className="story-controls"><button disabled={index===0} onClick={()=>setIndex(index-1)} aria-label={t('Previous story')}><ChevronLeft size={20}/></button><div>{stories.map((s,i)=><button key={s.path} onClick={()=>setIndex(i)} aria-label={t(s.title)} aria-current={i===index?'step':undefined}/>)}</div><button disabled={index===stories.length-1} onClick={()=>setIndex(index+1)} aria-label={t('Next story')}><ChevronRight size={20}/></button></div></div>
  </dialog>;
}

export default function ReferenceLanding({children}){
  const{lang,t}=useCopy();const[menu,setMenu]=useState(false),[story,setStory]=useState(false);
  const scroll=id=>{setMenu(false);document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
  const features=[{Icon:Users,title:'For Tribal Communities',text:'Healthcare within reach for every family.',path:'/health-kiosk'},
    {Icon:Zap,title:'AI-Powered Insights',text:'Reviewed reports. Clearer next steps.',path:'/blood-report'},
    {Icon:Heart,title:'Better Health Tomorrow',text:'Prevent. Protect. Thrive.',path:'/awareness'}];
  return <div className="landing reference-landing" data-language={lang}>
    <section className="launch-screen" id="home" aria-label={t('Home')}>
      <img className="launch-backdrop" src="/landing/heart-village.webp" alt="" fetchPriority="high"/>
      <div className="launch-atmosphere" aria-hidden="true"/>
      <header className="launch-header">
        <LandingLogo/>
        <nav className={'launch-nav '+(menu?'is-open':'')} aria-label={t('Main navigation')}>
          <button className="is-active" onClick={()=>scroll('home')} aria-current="page"><Home size={16} fill="currentColor"/>{t('Home')}</button>
          <button onClick={()=>scroll('mission')}>{t('Our mission')}</button><button onClick={()=>scroll('how')}>{t('How it works')}</button>
          <Link to="/awareness">{t('Knowledge centre')}</Link><button onClick={()=>scroll('about')}>{t('About')}</button>
        </nav>
        <div className="launch-header-actions"><LanguageSelect/><span className="launch-header-divider"/><Link to="/login" className="launch-login"><UserRound size={19} fill="currentColor"/>{t('Choose your login')}<ArrowRight size={17}/></Link><button className="launch-menu" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={t(menu?'Close main menu':'Open main menu')}>{menu?<X size={23}/>:<Menu size={23}/>}</button></div>
      </header>
      <div className="launch-copy">
        <div className="launch-kicker"><HeartPulse size={24} fill="currentColor"/><span>{t('Care That Reaches Every Community')}</span><i aria-hidden="true"/></div>
        <h1 aria-label={lang==='te'?'ముందస్తు పరీక్ష. మెరుగైన జీవితం.':'Early detection. Better lives.'}>{lang==='te'?<><span>ముందస్తు పరీక్ష.</span><span><em>మెరుగైన</em> జీవితం.</span></>:<><span>Early Detection.</span><span><em>Better</em> Lives.</span></>}</h1>
        <p className="launch-description">{lang==='te'?'గిరిజన సమాజాల ఆరోగ్యానికి తోడ్పాటు. ముందస్తు స్క్రీనింగ్, సకాలంలో సంరక్షణ.':<>Bringing the power of early screening and<br className="desktop-line"/> connected care to the heart of our tribal communities.</>}</p>
        <div className="launch-actions"><Link to="/screening" className="launch-primary"><Activity size={23}/>{t('Start screening')}<ArrowRight size={18}/></Link><Link to="/dashboard" className="launch-secondary"><span><Play size={13} fill="currentColor"/></span>{t('Explore dashboard')}<ArrowUpRight size={17}/></Link></div>
        <div className="launch-trust"><span className="launch-faces" aria-hidden="true"><span className="face-doctor"/><span className="face-child"/><span><Heart size={13} fill="currentColor"/></span></span><span>{t('Built for Tribal Families')}</span><i/><ShieldCheck size={23} fill="currentColor"/><span>{t('Privacy First')}</span></div>
      </div>
      <aside className="launch-metric" aria-label={t('Illustrative figure')}><svg viewBox="0 0 150 42" aria-hidden="true"><defs><linearGradient id="ecg-fade"><stop stopColor="#04e9dd"/><stop offset="1" stopColor="#04e9dd" stopOpacity="0"/></linearGradient></defs><path d="M0 25H12l4-10 5 22 6-32 6 23 5-8 4 5h14l5-18 5 23 5-10 5 5h14l3-6 4 6h53" fill="none" stroke="url(#ecg-fade)" strokeWidth="2"/></svg><strong>98<span>%</span></strong><div><span>{t('Illustrative figure')}<small>{t('Not clinical accuracy')}</small></span><TrendingUp size={22}/></div></aside>
      <div className="launch-features">{features.map(({Icon,title,text,path})=><Link key={path} to={path} className="launch-feature"><span className="launch-feature-icon"><Icon size={43} strokeWidth={1.6}/></span><span className="launch-feature-copy"><strong>{t(title)}</strong><span>{t(text)}</span></span><span className="launch-feature-link"><ArrowRight size={16}/></span></Link>)}</div>
      <div className="launch-care-frame"><div className="launch-care-photo"><img src="/landing/community-care.webp" alt={t('Illustrative care photography')}/><button onClick={()=>setStory(true)} className="launch-watch" aria-label={t('Watch our impact')}><span><Play size={22} fill="currentColor"/></span><strong>{t('Watch Our Impact')}</strong></button></div></div>
      <div className="launch-bottom"><svg className="launch-wave" viewBox="0 0 1512 92" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="launch-wave-fill" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#041426"/><stop offset=".65" stopColor="#0a2446"/><stop offset="1" stopColor="#09213f"/></linearGradient></defs><path d="M0 26C245-27 554 122 824 62S1145 17 1512 17V92H0Z" fill="url(#launch-wave-fill)" stroke="#388fc1" strokeWidth=".7"/></svg><div className="launch-bottom-content"><span className="launch-tagline"><Activity size={42}/>{t('Health for a Stronger Tomorrow')}</span><button onClick={()=>scroll('mission')} className="launch-scroll"><Mouse size={20}/>{t('Scroll to Explore')}</button><span className="launch-location"><MapPin size={18} fill="currentColor"/>{t('Andhra Pradesh')}</span><svg className="launch-tribal-pattern" width="86" height="48" viewBox="0 0 86 48" fill="none" aria-hidden="true"><path d="m0 43 22-22 22 22 22-22 22 22M0 32 22 10l22 22L66 10l22 22M8 43l14-14 14 14m16 0 14-14 14 14M14 9l8-8 8 8m28 0 8-8 8 8" stroke="currentColor" strokeWidth="2"/></svg></div></div>
    </section>
    <main className="reference-details">{children}</main>
    <footer className="reference-footer" id="about"><LandingLogo/><p>{t('Early Screening. Timely Care. Healthier Tribal Communities.')}</p><Link to="/awareness">{t('Knowledge centre')}<ArrowUpRight size={17}/></Link></footer>
    {story&&<CareStory onClose={()=>setStory(false)}/>}
  </div>;
}

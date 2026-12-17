import React,{StrictMode,useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {profile} from './data';
import './style.css';
import './animations.css';
const links=[['About me','#about'],['Impact','#impact'],['Experience','#experience'],['Skills','#skills'],['Hire me','#contact']];
function Hero(){
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  if(!open)return undefined;
  const closeOnEscape=event=>{
   if(event.key==='Escape')setOpen(false);
  };
  window.addEventListener('keydown',closeOnEscape);
  return ()=>window.removeEventListener('keydown',closeOnEscape);
 },[open]);
 return <header className="hero">
  <img className="hero-image" src={profile.hero} alt="" width="640" height="410" fetchPriority="high"/>
  <img className="hero-office" src={profile.office} alt="" width="768" height="768" decoding="async"/>
  <img className="hero-portrait" src={profile.portrait} alt="" width="768" height="768"/>
  <button className="menu-toggle" type="button" aria-label={open?'Close menu':'Open menu'} aria-controls="main-navigation" aria-expanded={open} onClick={()=>setOpen(current=>!current)}>{open?'×':'☰'}</button>
  <nav id="main-navigation" className={open?'nav open':'nav'} aria-label="Main navigation">{links.map(([label,url])=><a key={url} href={url} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
  <div className="hero-title" data-reveal><span>HELLO I’M</span><h1>{profile.name}</h1></div>
 </header>
}
function ImpactMetrics(){
 return <section id="impact" className="impact-section" aria-labelledby="impact-title">
  <div className="impact-panel">
   <header className="impact-header" data-reveal>
    <p className="impact-eyebrow">Proof, with context</p>
    <h2 id="impact-title">Impact in numbers</h2>
    <p className="impact-description">A few measurable outcomes from my work. Select a metric to see the experience behind it.</p>
   </header>
   <div className="impact-grid" data-reveal>
    {profile.impactMetrics.map((metric,index)=><a className="impact-card" href={`#${metric.experienceId}`} key={`${metric.source}-${metric.label}`}>
     <span className="impact-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
     <strong className="impact-value">{metric.value}</strong>
     <span className="impact-label">{metric.label}</span>
     <span className="impact-context">{metric.context}</span>
     <span className="impact-source">{metric.source}<span className="impact-action">View role <span aria-hidden="true">↗</span></span></span>
    </a>)}
   </div>
  </div>
 </section>
}
function RolesTicker(){
 const roleList=copy=><ul className="role-group" aria-hidden={copy?'true':undefined}>{profile.roles.map(role=><li className="role-item" aria-label={role.label} key={`${copy?'copy-':''}${role.label}`}><span className="role-label" aria-hidden="true">{role.lines.map(line=><span key={line}>{line}</span>)}</span></li>)}</ul>;
 return <section className="roles-marquee" aria-label="Professional roles">
  <div className="roles-window" role="group" tabIndex={0} aria-label="Professional roles; focus to pause scrolling">
   <div className="role-track">{roleList(false)}{roleList(true)}{roleList(true)}</div>
  </div>
 </section>
}
function Experience(){
 return <section id="experience" className="experience section">
  <h2>Experience</h2>
  <div className="experience-list">{profile.experience.map(item=><article id={item.id} className="experience-item" data-reveal key={item.id}>
   <div className="experience-card">
    <header className={`experience-heading${item.logo?' has-logo':''}`}>
     {item.logo?<img className="experience-logo" src={item.logo} alt={item.logoAlt||`${item.company} logo`} width={item.logoWidth} height={item.logoHeight} loading="lazy" decoding="async"/>:<span className="experience-mark" aria-hidden="true">{item.mark}</span>}
     <div className="experience-heading-copy">
      <h3>{item.title}</h3>
      <p><strong>{item.company}</strong><span> · {item.location}</span></p>
     </div>
     <p className="experience-dates"><time dateTime={item.startDate}>{item.start}</time><span aria-hidden="true"> – </span><time dateTime={item.endDate}>{item.end}</time></p>
    </header>
    <ul className="experience-highlights">{item.highlights.map(highlight=><li key={highlight}>{highlight}</li>)}</ul>
    <div className="experience-skills">
     <h4>Key skills</h4>
     <ul>{item.skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
    </div>
   </div>
  </article>)}</div>
 </section>
}
function Skills(){
 return <section id="skills" className="skills section">
  <div className="skills-panel">
   <h2>Skills</h2>
   <div className="skill-groups">{profile.skillGroups.map((group,index)=><article className="skill-category" data-reveal key={group.category}>
    <header className="skill-category-heading">
     <span className="skill-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
     <h3>{group.category}</h3>
    </header>
    <ul className="skill-tags" aria-label={`${group.category} skills`}>{group.skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
   </article>)}</div>
  </div>
 </section>
}
function Contact(){const [status,setStatus]=useState('');function submit(e){e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent(`Portfolio enquiry from ${f.get('name')}`);const body=encodeURIComponent(`${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`);window.location.href=`mailto:${profile.email}?subject=${subject}&body=${body}`;setStatus('Your email app should open with the message ready to send.');}return <footer id="contact"><div className="contact-main" data-reveal><h2>Let’s work together.</h2><p>Got a project in mind? Let’s create something amazing together.</p><div className="socials">{profile.socials.map(s=>s.url?<a key={s.label} href={s.url} aria-label={s.label} target="_blank" rel="noreferrer">{s.icon}</a>:<span key={s.label} title={`${s.label} — add URL in data.js`} aria-label={s.label}>{s.icon}</span>)}</div><form onSubmit={submit}><div className="fields"><input name="name" placeholder="Full Name" aria-label="Full Name" required/><input name="email" type="email" placeholder="Email Address" aria-label="Email Address" required/></div><textarea name="message" placeholder="Your Message" aria-label="Your Message" required/><button className="send" type="submit">Send message</button>{status&&<p className="status" role="status">{status}</p>}</form></div><div className="footer-bottom" data-reveal><span>@ {profile.fullName}</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div></footer>}
function App(){
 useEffect(()=>{
  const targets=document.querySelectorAll('[data-reveal]');
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reducedMotion||!('IntersectionObserver' in window)){
   targets.forEach(target=>target.classList.add('is-visible'));
   return;
  }
  document.documentElement.classList.add('motion-ready');
  const observer=new IntersectionObserver((entries,currentObserver)=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('is-visible');
     currentObserver.unobserve(entry.target);
    }
   });
  },{threshold:0.12,rootMargin:'0px 0px -32px 0px'});
  targets.forEach(target=>observer.observe(target));
  return ()=>{
   observer.disconnect();
   document.documentElement.classList.remove('motion-ready');
  };
 },[]);
 return <><main><Hero/><ImpactMetrics/><section id="about" className="about"><p data-reveal>{profile.about}</p></section><RolesTicker/><Experience/><Skills/></main><Contact/></>
}
createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);

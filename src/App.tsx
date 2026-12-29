import { useEffect, useState } from 'react';
import portrait from './assets/images/portfolio-portrait.jpeg';

const github = 'https://github.com/Itzshirley';
const linkedIn = 'https://www.linkedin.com/in/shirley-achungo-a61a28404/';
const email = 'shirleyachungo@gmail.com';

const examples = [
  {
    title: 'Share Your Dish', repo: 'share-your-dish', stack: 'Python / Flask / SQLAlchemy',
    text: 'What can I cook on a budget? I built a recipe library with 21 starter recipes across seven categories. Cooks can upload a photo and mark a dish as budget-friendly.',
    detail: 'The Flask app uses SQLite for local development and supports PostgreSQL for deployment. Tests cover recipe seeding, sign-in, recipe submissions and local image uploads.',
    demo: 'https://share-your-dish.vercel.app/'
  },
  {
    title: 'HerDaily', repo: 'HerDaily', stack: 'React / Django REST Framework',
    text: 'A daily planner that brings tasks, habits and journal entries into one workspace. The calendar groups tasks by due date, and users can reopen completed tasks.',
    detail: 'React uses an Axios client to call the Django API. I added regression tests that reopen a completed task and check that a rejected priority leaves the database unchanged.'
  },
  {
    title: 'TeamIT', repo: 'TeamIT', stack: 'PHP / MySQL',
    text: 'A shared project board for teams that need to see who owns a task and what needs review. Members can check deadlines on a calendar and discuss work in project messages.',
    detail: 'The board groups tasks into Pending, In Progress, Review and Completed. Task assignments, messages and activity records are stored in MySQL.'
  }
];

function Planner() {
  const jobs = ['Plan the week', 'Review project notes', 'Write a journal entry'];
  const [done, setDone] = useState([true, false, false]);
  const count = done.filter(Boolean).length;
  return <div className="planner">
    <div className="counter"><strong>Today</strong><span aria-live="polite">{count} of 3 done</span></div>
    <progress value={count} max={3} aria-label="Tasks completed" />
    {jobs.map((job,i) => <label key={job}><input type="checkbox" checked={done[i]}
      onChange={() => setDone(done.map((value,j) => i === j ? !value : value))} />
      <span>{job}</span></label>)}
  </div>;
}

function Projects() {
  return <section id="projects">
    <div className="kicker">01 / Selected work</div>
    <h2>Personal projects</h2>
    {examples.map(({title,repo,text,stack,detail,demo},i) =>
      <article key={repo}>
        <div className={'visual v'+i}>
          {i===0 ? <img src={import.meta.env.BASE_URL + "recipes.webp"} alt="Share Your Dish homepage with a selection of recipes" /> :
           i===1 ? <><Planner/><small>Interactive example · Try a checkbox</small></> :
           <div className="board" aria-label="Example of a task moving through TeamIT">
             {['Pending','In progress','Review','Completed'].map((state,index)=>
               <div key={state}><b>0{index+1}</b>{state}</div>)}
           </div>}
        </div>
        <div><div className="tech">{stack}</div><h3>{title}</h3><p>{text}</p>
        <details><summary>Implementation notes</summary><p>{detail}</p></details>
        <div className="links">{demo && <a href={demo}>Try the app ↗</a>}<a href={github+'/'+repo}>View code ↗</a></div></div>
      </article>)}
  </section>;
}

function Experience(){
  return <section id="experience">
    <div className="kicker">02 / Experience</div><h2>Development & support</h2>
    {[
      ['Software Development Intern','APBC Africa','Worked on React and TypeScript tools for website editors. Updated payroll warnings and added an end-to-end test for the way the app handles ineligible employees.'],
      ['ICT Intern','Ministry of Youth Affairs, Creative Economy and Sports','Set up computers, troubleshot connectivity with the ICT team and helped staff learn new software. Kept equipment and support records up to date.'],
      ['Volunteer ICT Tutor','Vicktel Institute of Hospitality and Business Studies','Taught web design, introductory AI and office applications.']
    ].map(([role,org,work])=><div className="role" key={role}><div><h3>{role}</h3><strong>{org}</strong></div><p>{work}</p></div>)}
    <p className="degree">Bachelor of Business Information Technology · KCA University · 2026</p>
  </section>;
}

export default function App() {
  useEffect(()=>{
    const routes:Record<string,string> = {'/about':'about','/projects':'projects','/services':'experience','/contact':'contact'};
    const id=location.hash.slice(1)||routes[location.pathname.replace(/\/$/,'')];
    if(id) document.getElementById(id)?.scrollIntoView();
  },[]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header id="top"><a className="brand" href="#top">Shirley Achungo<span>.</span></a>
      <nav aria-label="Main"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
    </header>
    <main id="main">
      <section id="about" className="hero">
        <div><div className="kicker">Nairobi, Kenya &nbsp; / &nbsp; UTC+3</div>
          <h1>Shirley<br/><em>Achungo</em></h1>
          <h2>Software developer & ICT support</h2>
          <p>I build web apps in React and Python. When I help someone troubleshoot a system, I pay attention to where they get stuck. That shapes how I design the next screen.</p>
          <div className="links"><a className="primary" href="#projects">Explore my work ↓</a><a href={github}>GitHub ↗</a><a href={linkedIn}>LinkedIn ↗</a></div>
        </div>
        <figure><img src={portrait} width="738" height="1600" alt="Shirley Achungo" /></figure>
      </section>
      <Projects/><Experience/>
    </main>
    <footer id="contact"><div className="kicker">03 / Contact</div><h2>Let’s work together.</h2>
      <p>I’m open to junior development and ICT support roles in Kenya, including remote roles that hire in Kenya.</p>
      <a className="email" href={'mailto:'+email}>{email} ↗</a>
      <div className="links"><a href={linkedIn}>LinkedIn ↗</a><a href={github}>GitHub ↗</a><a href="#top">Back to top ↑</a></div>
    </footer>
  </>;
}

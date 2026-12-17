import { getAttemptsFor, getStats, getBadge } from "../utils.js";

const ACADEMIC_KEY = "quizhub_academic_v1";
const readAcademic = email => {
  try { return JSON.parse(localStorage.getItem(ACADEMIC_KEY+":"+email)) || {sessions:[],events:[],topics:{},goals:{daily:120,weekly:600}}; }
  catch { return {sessions:[],events:[],topics:{},goals:{daily:120,weekly:600}}; }
};
const dateKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const formatMinutes = n => `${Math.floor(n/60)}h ${n%60}m`;

function Dashboard({ user, onNavigate }) {
  const attempts = getAttemptsFor(user.email);
  const stats = getStats(attempts);
  const academic = readAcademic(user.email);
  const today = dateKey(new Date());
  const todayMinutes = academic.sessions.filter(s=>s.date===today).reduce((sum,s)=>sum+s.minutes,0);
  const weekMinutes = academic.sessions.filter(s=>{const diff=(new Date()-new Date(s.date+"T12:00:00"))/86400000;return diff>=0&&diff<7;}).reduce((sum,s)=>sum+s.minutes,0);
  const completedTopics = Object.values(academic.topics).filter(t=>t.status==="done").length;
  const upcoming = academic.events.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
  const weekly = Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=dateKey(d);return {day:d.toLocaleDateString("en",{weekday:"short"}),minutes:academic.sessions.filter(s=>s.date===k).reduce((sum,s)=>sum+s.minutes,0)};});
  const firstName = user.name.split(" ")[0];
  const goal = academic.goals?.weekly || 600;
  const progress = Math.min(100,Math.round(weekMinutes/goal*100));
  return <section className="command-dashboard">
    <div className="command-hero">
      <div><span className="os-eyebrow">STUDENT COMMAND CENTER · {new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</span><h1>Good {new Date().getHours()<12?"morning":new Date().getHours()<17?"afternoon":"evening"}, {firstName}.</h1><p>Your academic workspace is ready. Pick up where you left off.</p></div>
      <button className="os-primary" onClick={()=>onNavigate("focus")}>Start a focus session ↗</button>
    </div>
    <div className="os-stats">
      <div className="os-stat"><span>Study time today</span><strong>{formatMinutes(todayMinutes)}</strong><small>Daily target: {formatMinutes(academic.goals?.daily||120)}</small></div>
      <div className="os-stat"><span>This week's study</span><strong>{formatMinutes(weekMinutes)}</strong><small>{progress}% of weekly goal</small></div>
      <div className="os-stat"><span>Quiz average</span><strong>{stats.average}%</strong><small>{stats.attempts} attempts · {getBadge(stats.points)}</small></div>
      <div className="os-stat"><span>Topics mastered</span><strong>{completedTopics}</strong><small>Across your learning map</small></div>
    </div>
    <div className="dashboard-columns">
      <section className="os-panel"><div className="os-panel-head"><div><h2>Weekly study rhythm</h2><p>Minutes tracked in completed Focus Arena sessions.</p></div><button className="os-secondary" onClick={()=>onNavigate("analytics")}>View analytics</button></div><div className="week-chart">{weekly.map(d=><div className="week-col" key={d.day}><span>{d.minutes?d.minutes+"m":"—"}</span><div><i style={{height:`${Math.max(3,d.minutes/Math.max(60,...weekly.map(x=>x.minutes))*100)}%`}}/></div><small>{d.day}</small></div>)}</div><div className="dashboard-goal"><div><b>Weekly study goal</b><span>{formatMinutes(weekMinutes)} / {formatMinutes(goal)}</span></div><div className="os-progress"><i style={{width:progress+"%"}}/></div></div></section>
      <section className="os-panel"><h2>Upcoming academic dates</h2><p>Deadlines and events you added to your calendar.</p>{upcoming.map(e=><div className="event-row" key={e.id}><div><b>{e.title}</b><small>{e.date} · {e.type}</small></div><span className="os-event-dot"/></div>)}{!upcoming.length&&<div className="os-empty compact"><b>No upcoming events</b><p>Add deadlines and study plans to stay organised.</p></div>}<button className="os-secondary" onClick={()=>onNavigate("calendar")}>Open calendar</button></section>
    </div>
    <section className="os-panel"><div className="os-panel-head"><div><h2>Continue learning</h2><p>Jump directly into the part of your academic workflow you need.</p></div></div><div className="dashboard-shortcuts"><button onClick={()=>onNavigate("knowledge")}><span>01</span><b>Knowledge Map</b><small>Track topic mastery and revision</small></button><button onClick={()=>onNavigate("courses")}><span>02</span><b>My Courses</b><small>Explore modules and progress</small></button><button onClick={()=>onNavigate("research")}><span>03</span><b>Research Library</b><small>Discover references and papers</small></button><button onClick={()=>onNavigate("bookmarks")}><span>04</span><b>Saved Items</b><small>Return to important topics</small></button></div></section>
    <div className="dashboard-columns">
      <section className="os-panel"><h2>Quiz performance</h2><p>Exam results remain part of your overall learning record.</p><div className="os-summary-line"><b>{stats.attempts} attempts</b><b>{stats.average}% average</b><b>{stats.points} points</b></div><button className="os-secondary" onClick={()=>onNavigate("performance")}>Open quiz performance</button></section>
      <section className="os-panel"><h2>Latest learning activity</h2>{academic.sessions.slice(0,4).map(s=><div className="os-history-row" key={s.id}><span>{s.topic}<small className="activity-sub">{s.subject} · {s.date}</small></span><b>{s.minutes}m</b></div>)}{!academic.sessions.length&&<p className="os-muted">Your focus sessions will appear here once you complete one.</p>}<button className="os-secondary" onClick={()=>onNavigate("history")}>View full history</button></section>
    </div>
  </section>;
}
export default Dashboard;

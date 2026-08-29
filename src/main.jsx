import React, {useMemo, useState} from "react";
import {createRoot} from "react-dom/client";
import {BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line} from "recharts";
import {
  LayoutDashboard, Bot, CalendarDays, ClipboardCheck, GraduationCap, WalletCards,
  BookOpen, FileText, Bell, Settings, UserCircle, Search, Menu, X, ChevronRight,
  Sparkles, Send, ShieldCheck, Activity, Clock3, AlertTriangle, CheckCircle2,
  TrendingUp, LogOut, CircleHelp, BrainCircuit, Database, Network, ThumbsUp, ThumbsDown
} from "lucide-react";
import "./styles.css";

const student = {name:"Miftah Ahmed", id:"MCA2025-041", program:"MCA • Semester 2", college:"Northbridge Institute of Technology"};
const attendance = [
  {subject:"Advanced Java", percent:92, present:23, absent:2},
  {subject:"Machine Learning", percent:86, present:19, absent:3},
  {subject:"Cloud Computing", percent:78, present:18, absent:5},
  {subject:"Data Mining", percent:88, present:22, absent:3},
  {subject:"Python Programming", percent:95, present:19, absent:1}
];
const exams = [
  {subject:"Machine Learning", date:"03 Sep 2026", time:"10:00 AM", room:"Lab 204", status:"Upcoming"},
  {subject:"Advanced Java", date:"07 Sep 2026", time:"2:00 PM", room:"Hall A", status:"Upcoming"},
  {subject:"Cloud Computing", date:"10 Sep 2026", time:"10:00 AM", room:"Hall B", status:"Upcoming"},
  {subject:"Data Mining", date:"18 Jul 2026", time:"2:00 PM", room:"Hall A", status:"Completed"}
];
const courses = [
  {code:"MCA-201",name:"Advanced Java",faculty:"Dr. Priya Nair",credits:4,progress:82},
  {code:"MCA-202",name:"Machine Learning",faculty:"Prof. Arjun Rao",credits:4,progress:76},
  {code:"MCA-203",name:"Cloud Computing",faculty:"Dr. Sameer Kulkarni",credits:3,progress:68},
  {code:"MCA-204",name:"Data Mining",faculty:"Prof. Neha Shah",credits:4,progress:84},
  {code:"MCA-205",name:"Python Programming",faculty:"Ms. Kavya Menon",credits:3,progress:91}
];
const fees = {total:85000,paid:65000,pending:20000,due:"15 Sep 2026"};
const timetable = [
  ["Monday","09:00","Advanced Java","Dr. Priya Nair","Room 301"],
  ["Monday","11:00","Machine Learning","Prof. Arjun Rao","Lab 204"],
  ["Tuesday","10:00","Cloud Computing","Dr. Sameer Kulkarni","Lab 101"],
  ["Tuesday","14:00","Data Mining","Prof. Neha Shah","Room 205"],
  ["Wednesday","09:00","Python Programming","Ms. Kavya Menon","Lab 103"],
  ["Thursday","11:00","Machine Learning","Prof. Arjun Rao","Room 301"],
  ["Friday","10:00","Advanced Java","Dr. Priya Nair","Lab 204"]
];
const policies = [
  {title:"Minimum Attendance Requirement",cat:"Attendance",source:"Academic Regulations 2026",text:"Students must maintain at least 75% attendance in each registered course to be eligible for semester examinations."},
  {title:"Examination Eligibility",cat:"Examinations",source:"Examination Handbook",text:"Students must satisfy attendance and fee-clearance requirements before receiving an examination admit card."},
  {title:"Fee Payment Schedule",cat:"Fees",source:"Finance Office Circular 2026",text:"Semester fees must be cleared by the published due date. Late payment may attract an administrative charge."},
  {title:"Internal Assessment",cat:"Academics",source:"Academic Regulations 2026",text:"Internal assessment combines quizzes, assignments, laboratory performance and continuous evaluation."}
];

const nav = [
  ["Dashboard",LayoutDashboard],["AI Assistant",Bot],["Attendance",ClipboardCheck],["Exams",CalendarDays],
  ["Fees",WalletCards],["Timetable",Clock3],["Courses",GraduationCap],["Policies",FileText],
  ["Notifications",Bell],["Profile",UserCircle],["AI Operations",Activity]
];

function money(n){return "₹"+n.toLocaleString("en-IN")}
function routeFromHash(){return location.hash.replace("#/","")||"dashboard"}

function Login({onLogin}){
 const [role,setRole]=useState("student");
 const [password,setPassword]=useState("demo123");
 const [error,setError]=useState("");
 const submit=(e)=>{e.preventDefault(); if(password!=="demo123"){setError("Use demo password: demo123");return} onLogin(role)};
 return <div className="login-screen"><div className="login-card">
  <div className="login-brand"><div className="brandmark"><Sparkles size={20}/></div><div><b>CampusAI</b><small>COLLEGE ERP PLATFORM</small></div></div>
  <div className="login-copy"><span>SECURE STUDENT PORTAL</span><h1>Welcome back</h1><p>Sign in to access your academic workspace and AI assistant.</p></div>
  <div className="role-tabs"><button className={role==="student"?"selected":""} onClick={()=>setRole("student")}>Student</button><button className={role==="admin"?"selected":""} onClick={()=>setRole("admin")}>Admin</button></div>
  <form onSubmit={submit}><label>Email address</label><input value={role==="student"?"student@campusai.demo":"admin@campusai.demo"} readOnly/>
  <label>Password</label><input value={password} onChange={e=>setPassword(e.target.value)} type="password"/>
  {error&&<div className="form-error">{error}</div>}<button className="primary login-btn">Sign in securely</button></form>
  <div className="demo-note"><ShieldCheck size={15}/><span>Demo account • Password: <b>demo123</b></span></div>
 </div><div className="login-footer">CampusAI • Industrial MCA Project • Demo Environment</div></div>
}

function App(){
  const [session,setSession]=useState(()=>localStorage.getItem("campusai-session"));
  const [page,setPage]=useState(routeFromHash());
  const [sidebar,setSidebar]=useState(true);
  const [demo,setDemo]=useState(true);
  const go=(p)=>{setPage(p); location.hash="/"+p};
  React.useEffect(()=>{const f=()=>setPage(routeFromHash()); addEventListener("hashchange",f); return()=>removeEventListener("hashchange",f)},[]);
  if(!session) return <Login onLogin={(role)=>{localStorage.setItem("campusai-session",role);setSession(role)}}/>;
  return <div className="app">
    <aside className={"sidebar "+(!sidebar?"collapsed":"")}>
      <div className="brand"><div className="brandmark"><Sparkles size={18}/></div>{sidebar&&<div><b>CampusAI</b><small>College ERP</small></div>}<button className="icon-btn mobile-only" onClick={()=>setSidebar(false)}><X/></button></div>
      <div className="demo-pill"><span></span>{sidebar&&"DEMO MODE"}</div>
      <nav>{nav.map(([label,Icon])=><button key={label} className={page===label.toLowerCase().replaceAll(" ","-")?"active":""} onClick={()=>go(label.toLowerCase().replaceAll(" ","-"))}><Icon size={18}/>{sidebar&&<span>{label}</span>}</button>)}</nav>
      {sidebar&&<div className="sidebar-bottom"><div className="secure"><ShieldCheck size={17}/><div><b>Secure session</b><small>Role: Student</small></div></div><button className="logout" onClick={()=>{localStorage.removeItem("campusai-session");setSession(null)}}><LogOut size={16}/> Sign out</button></div>}
    </aside>
    <main className="main">
      <header className="topbar"><button className="icon-btn" onClick={()=>setSidebar(!sidebar)}><Menu/></button><div className="crumb"><span>CampusAI</span><ChevronRight size={14}/><b>{page.replaceAll("-"," ")}</b></div><div className="top-actions"><button className="icon-btn"><Search/></button><button className="icon-btn notify"><Bell/><i>3</i></button><div className="avatar">MA</div></div></header>
      <div className="page">{renderPage(page,go,demo,setDemo)}</div>
    </main>
  </div>
}

function Header({title,sub,action}){return <div className="page-head"><div><div className="eyebrow">STUDENT PORTAL</div><h1>{title}</h1><p>{sub}</p></div>{action}</div>}
function Card({children,className=""}){return <section className={"card "+className}>{children}</section>}
function Stat({icon:Icon,label,value,meta,kind=""}){return <Card className="stat"><div className={"stat-icon "+kind}><Icon size={20}/></div><div><span>{label}</span><strong>{value}</strong><small>{meta}</small></div></Card>}

function Dashboard({go}){
 return <><Header title={"Good evening, "+student.name.split(" ")[0]+" 👋"} sub="Here’s your academic snapshot for Semester 2." action={<button className="primary" onClick={()=>go("ai-assistant")}><Bot size={17}/> Ask CampusAI</button>}/>
 <div className="grid stats"><Stat icon={ClipboardCheck} label="Overall attendance" value="87.8%" meta="Above 75% requirement" kind="green"/><Stat icon={CalendarDays} label="Upcoming exams" value="3" meta="Next: 03 Sep 2026" kind="blue"/><Stat icon={WalletCards} label="Fee balance" value={money(fees.pending)} meta={"Due "+fees.due} kind="amber"/><Stat icon={BookOpen} label="Courses enrolled" value="5" meta="18 credits this semester" kind="purple"/></div>
 <div className="grid two"><Card><div className="card-title"><div><h3>Attendance overview</h3><span>Subject-wise performance</span></div><button className="link" onClick={()=>go("attendance")}>View details <ChevronRight size={14}/></button></div><div className="chart"><ResponsiveContainer width="100%" height={240}><BarChart data={attendance}><XAxis dataKey="subject" tick={{fontSize:11}}/><YAxis domain={[0,100]} tick={{fontSize:11}}/><Tooltip/><Bar dataKey="percent" radius={[5,5,0,0]}/></BarChart></ResponsiveContainer></div></Card>
 <Card><div className="card-title"><div><h3>Upcoming examinations</h3><span>Your next scheduled assessments</span></div><button className="link" onClick={()=>go("exams")}>All exams <ChevronRight size={14}/></button></div>{exams.slice(0,3).map(e=><div className="list-row" key={e.subject}><div className="date-box"><b>{e.date.split(" ")[0]}</b><small>{e.date.split(" ")[1].slice(0,3)}</small></div><div><b>{e.subject}</b><small>{e.time} • {e.room}</small></div><span className="tag blue">{e.status}</span></div>)}</Card></div>
 <div className="grid two"><Card><div className="card-title"><div><h3>Fee summary</h3><span>Semester 2 financial status</span></div><button className="link" onClick={()=>go("fees")}>Manage fees <ChevronRight size={14}/></button></div><div className="fee-progress"><div><span>Paid</span><b>{money(fees.paid)}</b></div><div className="progress"><i style={{width:"76.5%"}}></i></div><div className="fee-foot"><span>Total {money(fees.total)}</span><b>Pending {money(fees.pending)}</b></div></div></Card>
 <Card><div className="card-title"><div><h3>AI assistant</h3><span>Ask about your ERP data</span></div><span className="ai-live"><i/> Online</span></div><div className="ai-preview"><div className="bot"><BrainCircuit size={19}/></div><div><b>CampusAI is ready</b><p>“What is my attendance in Machine Learning?”</p></div><button className="round" onClick={()=>go("ai-assistant")}><Send size={16}/></button></div><div className="chips">{["My attendance","Next exam","Pending fees","Attendance policy"].map(x=><button key={x} onClick={()=>go("ai-assistant")}>{x}</button>)}</div></Card></div>
 </>}

function Assistant(){
 const [messages,setMessages]=useState([{role:"ai",text:"Hi Miftah! I’m CampusAI, your college ERP assistant. I can retrieve your attendance, exams, fees, timetable, courses and academic policies.",agent:"Student Agent"}]);
 const [q,setQ]=useState("");
 const answer=(question)=>{
  const l=question.toLowerCase(); let text,agent,confidence,source;
  if(l.includes("attendance")){text="Your overall attendance is 87.8%. Machine Learning is at 86% (19 present, 3 absent). You are currently above the 75% eligibility threshold.";agent="Attendance Agent";confidence="98%";source="attendance_records";}
  else if(l.includes("exam")){text="Your next exam is Machine Learning on 03 Sep 2026 at 10:00 AM in Lab 204. Advanced Java follows on 07 Sep 2026.";agent="Exam Agent";confidence="99%";source="exams";}
  else if(l.includes("fee")||l.includes("payment")){text="Your semester fee is ₹85,000. You have paid ₹65,000 and the pending balance is ₹20,000, due on 15 Sep 2026.";agent="Fee Agent";confidence="99%";source="fee_transactions";}
  else if(l.includes("policy")||l.includes("75")||l.includes("attendance requirement")){text="The academic policy requires at least 75% attendance in each registered course for semester-exam eligibility.";agent="Policy Agent";confidence="96%";source="Pinecone/RAG • Academic Regulations 2026";}
  else if(l.includes("timetable")||l.includes("class")){text="Your next listed class is Advanced Java on Monday at 09:00 in Room 301 with Dr. Priya Nair.";agent="Student Agent";confidence="94%";source="timetable_entries";}
  else {text="I can help with attendance, examinations, fees, timetable, courses and academic policies. Try one of the suggested questions below.";agent="Intent Analysis Agent";confidence="91%";source="ERP knowledge base";}
  setMessages(m=>[...m,{role:"user",text:question},{role:"ai",text,agent,confidence,source}]); setQ("");
 }
 return <><Header title="AI Student Assistant" sub="Natural-language access to your College ERP." action={<span className="mode"><i/> Demo Mode</span>}/>
 <div className="assistant-layout"><Card className="chat"><div className="chat-head"><div className="bot big"><BrainCircuit/></div><div><b>CampusAI Assistant</b><small>Multi-agent ERP orchestration • Review validated</small></div><span className="ai-live"><i/> Ready</span></div><div className="messages">{messages.map((m,i)=><div className={"message "+m.role} key={i}><div className="bubble">{m.text}{m.role==="ai"&&i>0&&<div className="meta"><span>{m.agent}</span><span>Confidence {m.confidence}</span><span>Source: {m.source}</span></div>}</div></div>)}</div><div className="composer"><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&q.trim()&&answer(q)} placeholder="Ask CampusAI about your college data..."/><button className="primary" onClick={()=>q.trim()&&answer(q)}><Send size={17}/></button></div></Card>
 <Card className="suggestions"><h3>Suggested questions</h3><p>Try a real ERP query</p>{["What is my overall attendance?","When is my next exam?","Do I have any pending fees?","What is the attendance policy?","Show my timetable"].map(x=><button key={x} onClick={()=>answer(x)}>{x}<ChevronRight size={15}/></button>)}<div className="workflow"><h4>Agent workflow</h4><div>Student <ChevronRight/> Intent Analysis <ChevronRight/> Specialist <ChevronRight/> Review <ChevronRight/> Answer</div></div></Card></div></>
}

function Attendance(){return <><Header title="Attendance" sub="Track subject-wise attendance and eligibility." action={<select><option>Semester 2 • 2026</option></select>}/><div className="grid stats"><Stat icon={TrendingUp} label="Overall" value="87.8%" meta="Healthy" kind="green"/><Stat icon={CheckCircle2} label="Classes attended" value="101" meta="Across all subjects" kind="blue"/><Stat icon={AlertTriangle} label="Low attendance" value="1" meta="Cloud Computing" kind="amber"/></div><Card><div className="card-title"><div><h3>Subject attendance</h3><span>75% is the minimum requirement</span></div></div><table><thead><tr><th>Subject</th><th>Attendance</th><th>Present</th><th>Absent</th><th>Status</th></tr></thead><tbody>{attendance.map(a=><tr key={a.subject}><td><b>{a.subject}</b></td><td><div className="table-progress"><i style={{width:a.percent+"%"}}></i><b>{a.percent}%</b></div></td><td>{a.present}</td><td>{a.absent}</td><td><span className={"tag "+(a.percent<80?"amber":"green")}>{a.percent<80?"Monitor":"Eligible"}</span></td></tr>)}</tbody></table></Card></>}

function Exams(){return <><Header title="Examinations" sub="Upcoming and completed assessment schedule."/><Card><div className="tabs"><button className="selected">All exams</button><button>Upcoming</button><button>Completed</button></div><table><thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Venue</th><th>Status</th></tr></thead><tbody>{exams.map(e=><tr key={e.subject}><td><b>{e.subject}</b></td><td>{e.date}</td><td>{e.time}</td><td>{e.room}</td><td><span className={"tag "+(e.status==="Upcoming"?"blue":"green")}>{e.status}</span></td></tr>)}</tbody></table></Card></>}

function Fees(){return <><Header title="Fees & Payments" sub="View semester dues and transaction history." action={<button className="primary">Download receipt</button>}/><div className="grid stats"><Stat icon={WalletCards} label="Total semester fee" value={money(fees.total)} meta="Semester 2" kind="blue"/><Stat icon={CheckCircle2} label="Paid" value={money(fees.paid)} meta="76.5% cleared" kind="green"/><Stat icon={AlertTriangle} label="Pending" value={money(fees.pending)} meta={"Due "+fees.due} kind="amber"/></div><Card><div className="card-title"><div><h3>Payment history</h3><span>Recent transactions</span></div></div><table><thead><tr><th>Transaction ID</th><th>Date</th><th>Purpose</th><th>Amount</th><th>Status</th></tr></thead><tbody>{[["TXN-98241","12 Aug 2026","Semester fee",25000],["TXN-94110","10 Jul 2026","Semester fee",25000],["TXN-91382","08 Jun 2026","Semester fee",15000]].map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td><b>{money(r[3])}</b></td><td><span className="tag green">Paid</span></td></tr>)}</tbody></table></Card></>}

function Timetable(){return <><Header title="Weekly Timetable" sub="Your scheduled classes for Semester 2."/><Card><div className="week"><div className="week-head"><span>Time</span>{["Monday","Tuesday","Wednesday","Thursday","Friday"].map(d=><b key={d}>{d}</b>)}</div>{["09:00","10:00","11:00","14:00"].map(t=><div className="week-row" key={t}><span>{t}</span>{["Monday","Tuesday","Wednesday","Thursday","Friday"].map(d=>{const x=timetable.find(r=>r[0]===d&&r[1]===t);return <div key={d} className={x?"class-slot empty":""}>{x&&<><b>{x[2]}</b><small>{x[3]} • {x[4]}</small></>}</div>})}</div>)}</div></Card></>}

function Courses(){return <><Header title="My Courses" sub="Enrolled courses, faculty and learning progress."/><div className="course-grid">{courses.map(c=><Card key={c.code}><div className="course-code">{c.code}</div><h3>{c.name}</h3><p>{c.faculty}</p><div className="course-meta"><span>{c.credits} credits</span><b>{c.progress}%</b></div><div className="progress"><i style={{width:c.progress+"%"}}/></div></Card>)}</div></>}

function Policies(){const [s,setS]=useState("");const list=policies.filter(p=>(p.title+p.text+p.cat).toLowerCase().includes(s.toLowerCase()));return <><Header title="Policies & Knowledge" sub="Searchable academic policy knowledge base, RAG-ready." action={<div className="searchbox"><Search size={16}/><input placeholder="Search policies..." value={s} onChange={e=>setS(e.target.value)}/></div>}/><div className="architecture-strip"><div><Network size={18}/><b>Production architecture</b><span>Intent routing → ERP retrieval → RAG → Review → audited response</span></div><div className="arch-stack"><span>Ollama</span><span>LangChain</span><span>Pinecone</span><span>CrewAI</span><span>AutoGen</span></div></div><div className="policy-grid">{list.map(p=><Card key={p.title}><div className="policy-icon"><FileText size={19}/></div><span className="tag blue">{p.cat}</span><h3>{p.title}</h3><p>{p.text}</p><small>Source • {p.source}</small></Card>)}</div></>}

function Notifications(){return <><Header title="Notifications" sub="Important updates from your college."/><Card>{[["Fee payment reminder","Your pending semester fee of ₹20,000 is due on 15 Sep 2026.","Today"],["Exam schedule published","Machine Learning exam is scheduled for 03 Sep 2026 at 10:00 AM.","Yesterday"],["Attendance alert","Cloud Computing attendance is currently 78%.","22 Aug 2026"]].map((n,i)=><div className="notification" key={i}><div className="notif-icon"><Bell size={17}/></div><div><b>{n[0]}</b><p>{n[1]}</p><small>{n[2]}</small></div><span className="unread"/></div>)}</Card></>}

function Profile(){return <><Header title="Profile & Settings" sub="Student identity and account preferences."/><div className="profile-grid"><Card><div className="profile-hero"><div className="avatar xl">MA</div><div><h2>{student.name}</h2><p>{student.id} • {student.program}</p><span className="tag green">Active student</span></div></div>{[["College",student.college],["Program","Master of Computer Applications"],["Current semester","Semester 2"],["Academic year","2026"]].map(x=><div className="profile-row" key={x[0]}><span>{x[0]}</span><b>{x[1]}</b></div>)}</Card><Card><h3>Preferences</h3><div className="setting"><div><b>Email notifications</b><small>Receive academic alerts by email</small></div><div className="switch on"></div></div><div className="setting"><div><b>AI response citations</b><small>Show data source and confidence</small></div><div className="switch on"></div></div><div className="setting"><div><b>Demo mode</b><small>Use deterministic local AI responses</small></div><div className="switch on"></div></div></Card></div></>}

function Operations(){const routing=[{name:"Attendance Agent",value:31},{name:"Exam Agent",value:24},{name:"Fee Agent",value:18},{name:"Policy Agent",value:17},{name:"Student Agent",value:10}];const latency=[{x:"09:00",v:310},{x:"10:00",v:280},{x:"11:00",v:240},{x:"12:00",v:190},{x:"13:00",v:220},{x:"14:00",v:175}];return <><Header title="AI Operations" sub="Admin-style observability for the multi-agent orchestration layer." action={<span className="mode"><i/> Simulation • Audit Safe</span>}/><div className="grid stats"><Stat icon={Activity} label="Agent health" value="8 / 8" meta="All systems nominal" kind="green"/><Stat icon={Clock3} label="Avg latency" value="214 ms" meta="Last 100 requests" kind="blue"/><Stat icon={ShieldCheck} label="Review pass rate" value="98.2%" meta="Policy + consistency checks" kind="purple"/><Stat icon={Database} label="RAG index" value="Ready" meta="Pinecone adapter configured" kind="amber"/></div><div className="grid two"><Card><div className="card-title"><div><h3>Routing distribution</h3><span>Intent Analysis Agent</span></div></div><ResponsiveContainer width="100%" height={270}><BarChart data={routing} layout="vertical"><XAxis type="number"/><YAxis dataKey="name" type="category" width={105} tick={{fontSize:11}}/><Tooltip/><Bar dataKey="value" radius={[0,5,5,0]}/></BarChart></ResponsiveContainer></Card><Card><div className="card-title"><div><h3>Response latency</h3><span>Milliseconds • recent window</span></div></div><ResponsiveContainer width="100%" height={270}><LineChart data={latency}><XAxis dataKey="x"/><YAxis/><Tooltip/><Line type="monotone" dataKey="v" strokeWidth={2}/></LineChart></ResponsiveContainer></Card></div><Card><div className="card-title"><div><h3>Agent health & audit</h3><span>Orchestration runtime status</span></div></div>{["Intent Analysis Agent","Attendance Agent","Exam Agent","Fee Agent","Policy Agent","Review Agent","AutoGen Coordinator","CrewAI Workflow"].map((x,i)=><div className="agent-row" key={x}><div className="agent-status"><span className="health"/><b>{x}</b></div><span>{i===6?"Coordinator":i===7?"Workflow":"Operational"}</span><span className="tag green">Healthy</span></div>)}</Card></>}

function renderPage(p,go,demo,setDemo){
 const map={dashboard:<Dashboard go={go}/>, "ai-assistant":<Assistant/>,attendance:<Attendance/>,exams:<Exams/>,fees:<Fees/>,timetable:<Timetable/>,courses:<Courses/>,policies:<Policies/>,notifications:<Notifications/>,profile:<Profile/>,"ai-operations":<Operations/>};
 return map[p]||<Dashboard go={go}/>
}
createRoot(document.getElementById("root")).render(<App/>);

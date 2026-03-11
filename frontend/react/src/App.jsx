import { useState, useEffect } from "react";

const API = "http://localhost:5000/api";
const C = {
  saffron:"#E8450A", saffronLight:"#FF6B35", navy:"#0D1B3E",
  gold:"#C8952A", offWhite:"#F5F7FA", muted:"#8A9BB8",
  text:"#1A2B4A", green:"#0A7C3E", card:"#111D35",
};
const IMGS = {
  hero:        "https://itinari-images.s3.eu-west-1.amazonaws.com/activity/images/original/90a5c3d9-4655-45d6-a810-51940ff6de47-india-gate.jpg",
  hero2:       "https://d34vm3j4h7f97z.cloudfront.net/original/3X/b/0/b026865ef62e66b5ad63a97add42b4f5ec98e263.jpeg",
  hero3:       "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D450%2Cheight%3D450%2Cdpr%3D2/tour_img/ae0e729ebfce35648b3da7f8c5f4c7c26f10525ae487931aad661e985e03c689.jpg",
  queueProblem:"https://sc0.blr1.cdn.digitaloceanspaces.com/inline/omyblopmmo-1609609873.jpg",
  queueProblem2:"https://img.etimg.com/thumb/width-1200%2Cheight-1200%2Cimgsize-126043%2Cresizemode-75%2Cmsid-57240723/magazines/panache/india-doesnt-take-a-queue-from-britain.jpg",
  digitalIndia:"https://images.unsplash.com/photo-1573164713988-8665fc963095?w=900&q=80",
  loginBg:     "https://itinari-images.s3.eu-west-1.amazonaws.com/activity/images/original/90a5c3d9-4655-45d6-a810-51940ff6de47-india-gate.jpg",
  officeBase:  "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400&q=80",
  slots:       "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80",
  token:       "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=400&q=80",
  notify:      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80",
  rto:         "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=300&q=70",
  passport:    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=300&q=70",
  aadhaar:     "https://images.unsplash.com/photo-1633265486064-086b219458ec?w=300&q=70",
  municipal:   "https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=300&q=70",
  hospital:    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=300&q=70",
  land:        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&q=70",
  smallCity:   "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=300&q=60",
  mediumCity:  "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&q=60",
  bigCity:     "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=300&q=60",
};
const OIMG = { rto:IMGS.rto, passport:IMGS.passport, aadhaar:IMGS.aadhaar, municipal:IMGS.municipal, hospital:IMGS.hospital, land:IMGS.land };

// Ashoka Wheel
const Wheel = ({ size=40, color="#fff" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="50" r="46" stroke={color} strokeWidth="4" fill="none"/>
    <circle cx="50" cy="50" r="8" fill={color}/>
    {Array.from({length:24}).map((_,i)=>{const a=(i*15)*Math.PI/180;return(<line key={i} x1={50+10*Math.cos(a)} y1={50+10*Math.sin(a)} x2={50+44*Math.cos(a)} y2={50+44*Math.sin(a)} stroke={color} strokeWidth="1.5"/>);})}
  </svg>
);

function Toast({msg,type,onClose}){
  useEffect(()=>{const t=setTimeout(onClose,3500);return()=>clearTimeout(t);},[]);
  return(<div style={{position:"fixed",top:20,right:20,zIndex:9999,padding:"14px 20px",borderRadius:12,maxWidth:320,background:type==="error"?"#2D0A0A":"#0A2D1A",border:`1px solid ${type==="error"?"#E8450A":"#0A7C3E"}`,color:type==="error"?"#FF8066":"#4ADE80",fontSize:14,fontWeight:500,animation:"slideIn 0.3s ease",boxShadow:"0 8px 32px rgba(0,0,0,0.3)"}}>{type==="error"?"⚠️ ":"✅ "}{msg}</div>);
}

function SC({icon,label,value,color}){
  return(<div style={{background:"#fff",borderRadius:12,padding:"20px 22px",boxShadow:"0 2px 16px rgba(13,27,62,0.08)",borderTop:`4px solid ${color}`,flex:1,minWidth:130}}><div style={{fontSize:26,marginBottom:8}}>{icon}</div><div style={{fontSize:26,fontWeight:800,color:C.text,fontFamily:"Rajdhani, sans-serif"}}>{value}</div><div style={{fontSize:13,color:C.muted,marginTop:2}}>{label}</div></div>);
}

function Field({label,value,onChange,placeholder,type="text",icon}){
  const [f,sf]=useState(false);
  return(<div style={{marginBottom:16}}>{label&&<label style={{display:"block",fontSize:12,fontWeight:600,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>{label}</label>}<div style={{position:"relative"}}>{icon&&<span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)",fontSize:16}}>{icon}</span>}<input type={type} value={value} onChange={onChange} placeholder={placeholder} onFocus={()=>sf(true)} onBlur={()=>sf(false)} style={{width:"100%",border:`1px solid ${f?C.saffron:"#E8ECF4"}`,borderRadius:10,padding:`13px 16px 13px ${icon?"44px":"16px"}`,fontSize:15,color:C.text,outline:"none",boxSizing:"border-box",fontFamily:"inherit",boxShadow:f?`0 0 0 3px rgba(232,69,10,0.1)`:"none",transition:"all 0.2s",background:"#fff"}}/></div></div>);
}

export default function App(){
  const [page,setPage]=useState("landing");
  const [authMode,setAuthMode]=useState("login");
  const [user,setUser]=useState(null);
  const [step,setStep]=useState(1);
  const [offices,setOffices]=useState([]);
  const [selO,setSelO]=useState(null);
  const [selC,setSelC]=useState(null);
  const [qStat,setQStat]=useState(null);
  const [form,setForm]=useState({purpose:""});
  const [aForm,setAForm]=useState({name:"",phone:"",email:"",password:""});
  const [ticket,setTicket]=useState(null);
  const [admin,setAdmin]=useState([]);
  const [loading,setLoading]=useState(false);
  const [aLoading,setALoading]=useState(false);
  const [toast,setToast]=useState(null);
  const [scrolled,setScrolled]=useState(false);
  const LIVE={visitors:623,wait:28,token:214,served:189};

  const toast_=((msg,type="success")=>setToast({msg,type}));
  const af=(k,v)=>setAForm(p=>({...p,[k]:v}));

  useEffect(()=>{
    fetch(`${API}/offices`).then(r=>r.json()).then(d=>d.success&&setOffices(d.offices)).catch(()=>toast_("Cannot connect to backend","error"));
    const fn=()=>setScrolled(window.scrollY>60);
    window.addEventListener("scroll",fn);
    try{const s=localStorage.getItem("ql_u");if(s)setUser(JSON.parse(s));}catch(e){}
    return()=>window.removeEventListener("scroll",fn);
  },[]);

  const handleAuth=async()=>{
    setALoading(true);
    await new Promise(r=>setTimeout(r,700));
    if(authMode==="login"){
      if(!aForm.phone||!aForm.password){toast_("Fill all fields","error");setALoading(false);return;}
      const u={name:aForm.name||"Citizen",phone:aForm.phone,initials:(aForm.name||"C")[0].toUpperCase()};
      setUser(u);try{localStorage.setItem("ql_u",JSON.stringify(u));}catch(e){}
      toast_("Welcome back! 🎉");setPage("landing");
    }else{
      if(!aForm.name||!aForm.phone||!aForm.password){toast_("Fill all fields","error");setALoading(false);return;}
      const u={name:aForm.name,phone:aForm.phone,initials:aForm.name[0].toUpperCase()};
      setUser(u);try{localStorage.setItem("ql_u",JSON.stringify(u));}catch(e){}
      toast_(`Welcome ${aForm.name}! 🎉`);setPage("landing");
    }
    setALoading(false);
  };

  const logout=()=>{setUser(null);try{localStorage.removeItem("ql_u");}catch(e){}setPage("landing");toast_("Logged out");};

  const loadStatus=async()=>{
    setLoading(true);
    try{const r=await fetch(`${API}/queue/status/${selO}/${selC}`);const d=await r.json();if(d.success)setQStat(d);else toast_(d.message,"error");}
    catch{toast_("Failed to load","error");}
    setLoading(false);
  };

  const joinQueue=async()=>{
    if(!user)return toast_("Please login first","error");
    if(!form.purpose)return toast_("Enter purpose","error");
    setLoading(true);
    try{
      const r=await fetch(`${API}/queue/join`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:user.name,phone:user.phone,purpose:form.purpose,officeType:selO,citySize:selC})});
      const d=await r.json();
      if(d.success){setTicket(d.ticket);setStep(4);toast_("Queue joined! 🎉");}else toast_(d.message,"error");
    }catch{toast_("Failed","error");}
    setLoading(false);
  };

  const loadAdmin=async()=>{
    if(!selO||!selC)return toast_("Select office and city","error");
    setLoading(true);
    try{const r=await fetch(`${API}/queue/all/${selO}/${selC}`);const d=await r.json();if(d.success)setAdmin(d.entries);else toast_(d.message,"error");}
    catch{toast_("Failed","error");}
    setLoading(false);
  };

  const reset=()=>{setStep(1);setSelO(null);setSelC(null);setQStat(null);setForm({purpose:""});setTicket(null);};
  const BP={background:C.saffron,border:"none",color:"#fff",padding:"14px 0",borderRadius:10,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"Rajdhani, sans-serif",width:"100%",letterSpacing:0.5,boxShadow:`0 4px 20px rgba(232,69,10,0.3)`,transition:"all 0.2s"};
  const BB={background:"#fff",border:"1px solid #E8ECF4",color:C.muted,padding:"12px 24px",borderRadius:10,cursor:"pointer",fontSize:14};
  const CB={background:"#fff",borderRadius:16,padding:28,marginBottom:20,boxShadow:"0 2px 20px rgba(13,27,62,0.06)"};

  const Navbar=()=>(
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:scrolled?"rgba(13,27,62,0.97)":"transparent",backdropFilter:scrolled?"blur(12px)":"none",borderBottom:scrolled?"1px solid rgba(255,255,255,0.08)":"none",transition:"all 0.3s",padding:"0 40px",display:"flex",alignItems:"center",justifyContent:"space-between",height:68}}>
      <div style={{display:"flex",alignItems:"center",gap:12,cursor:"pointer"}} onClick={()=>{setPage("landing");reset();}}>
        <Wheel size={34} color="#fff"/>
        <div><div style={{fontFamily:"Rajdhani, sans-serif",fontWeight:700,fontSize:20,color:"#fff",lineHeight:1}}>Queue<span style={{color:C.saffron}}>Less</span></div><div style={{fontSize:9,color:"rgba(255,255,255,0.45)",letterSpacing:1.5}}>DIGITAL INDIA</div></div>
      </div>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        {[["Book Token","book"],["Admin","admin"]].map(([l,p])=>(<button key={p} onClick={()=>{setPage(p);if(p==="book")setStep(1);}} style={{background:page===p?C.saffron:"rgba(255,255,255,0.1)",border:"none",color:"#fff",padding:"8px 18px",borderRadius:6,cursor:"pointer",fontSize:14,fontWeight:600}}>{l}</button>))}
        {user?(
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:34,height:34,borderRadius:"50%",background:C.saffron,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:14,fontFamily:"Rajdhani, sans-serif"}}>{user.initials}</div>
            <span style={{color:"rgba(255,255,255,0.8)",fontSize:14}}>{user.name}</span>
            <button onClick={logout} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.15)",color:"rgba(255,255,255,0.6)",padding:"6px 14px",borderRadius:6,cursor:"pointer",fontSize:13}}>Logout</button>
          </div>
        ):(
          <button onClick={()=>setPage("auth")} style={{background:"#fff",border:"none",color:C.navy,padding:"8px 20px",borderRadius:6,cursor:"pointer",fontSize:14,fontWeight:700,fontFamily:"Rajdhani, sans-serif"}}>Login / Sign Up</button>
        )}
      </div>
    </nav>
  );

  const AuthPage=()=>(
    <div style={{minHeight:"100vh",display:"flex"}}>
      {/* Left */}
      <div style={{flex:1,position:"relative",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:60}}>
        <div style={{position:"absolute",inset:0}}>
          <img src={IMGS.hero} alt="India Gate" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 35%",filter:"brightness(0.2)"}} onError={e=>{e.target.src=IMGS.hero2;}}/>
        </div>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(13,27,62,0.92),rgba(45,27,105,0.82))"}}/>
        <div style={{position:"relative",zIndex:1,textAlign:"center",maxWidth:400}}>
          <Wheel size={68} color={C.saffron}/>
          <h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:42,fontWeight:700,color:"#fff",marginTop:20,lineHeight:1.1}}>Skip the Queue.<br/><span style={{color:C.saffron}}>Not the Service.</span></h2>
          <p style={{color:"rgba(255,255,255,0.5)",fontSize:15,marginTop:14,lineHeight:1.7}}>Join millions of Indians who book government office tokens digitally.</p>
          <div style={{marginTop:32,display:"flex",flexDirection:"column",gap:12}}>
            {["Book tokens at 6+ office types","1-hour advance notification","Real-time slot availability","Zero physical waiting time"].map((f,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,textAlign:"left"}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:C.green,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:900,flexShrink:0}}>✓</div>
                <span style={{color:"rgba(255,255,255,0.7)",fontSize:14}}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Right */}
      <div style={{width:480,background:"#fff",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 48px"}}>
        <div style={{width:"100%",maxWidth:380}}>
          <div style={{display:"flex",background:"#F5F7FA",borderRadius:10,padding:4,marginBottom:28}}>
            {[["login","Login"],["signup","Sign Up"]].map(([m,l])=>(
              <button key={m} onClick={()=>setAuthMode(m)} style={{flex:1,padding:"10px 0",border:"none",borderRadius:8,cursor:"pointer",fontFamily:"Rajdhani, sans-serif",fontSize:16,fontWeight:700,background:authMode===m?"#fff":"transparent",color:authMode===m?C.text:C.muted,boxShadow:authMode===m?"0 2px 8px rgba(13,27,62,0.1)":"none",transition:"all 0.2s"}}>{l}</button>
            ))}
          </div>
          <div style={{marginBottom:24}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}><Wheel size={26} color={C.navy}/><span style={{fontFamily:"Rajdhani, sans-serif",fontSize:20,fontWeight:700,color:C.text}}>Queue<span style={{color:C.saffron}}>Less</span></span></div>
            <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:26,fontWeight:700,color:C.text}}>{authMode==="login"?"Welcome Back":"Create Account"}</h3>
            <p style={{color:C.muted,fontSize:14,marginTop:4}}>{authMode==="login"?"Login to book your queue tokens":"Register to access government services"}</p>
          </div>
          <div style={{animation:"fadeUp 0.3s ease"}}>
            {authMode==="signup"&&<Field label="Full Name" value={aForm.name} onChange={e=>af("name",e.target.value)} placeholder="Rajesh Kumar" icon="👤"/>}
            <Field label="Mobile Number" value={aForm.phone} onChange={e=>af("phone",e.target.value)} placeholder="9876543210" type="tel" icon="📱"/>
            {authMode==="signup"&&<Field label="Email (optional)" value={aForm.email} onChange={e=>af("email",e.target.value)} placeholder="rajesh@email.com" type="email" icon="📧"/>}
            <Field label="Password" value={aForm.password} onChange={e=>af("password",e.target.value)} placeholder="Enter password" type="password" icon="🔒"/>
            {authMode==="login"&&<div style={{textAlign:"right",marginBottom:16,marginTop:-8}}><span style={{color:C.saffron,fontSize:13,cursor:"pointer",fontWeight:600}}>Forgot Password?</span></div>}
            <button onClick={handleAuth} disabled={aLoading} style={{...BP,background:aLoading?"#ccc":C.saffron,cursor:aLoading?"not-allowed":"pointer",marginTop:8}}>
              {aLoading?"Processing...":authMode==="login"?"Login to QueueLess →":"Create My Account →"}
            </button>
            <div style={{display:"flex",alignItems:"center",gap:12,margin:"20px 0"}}><div style={{flex:1,height:1,background:"#E8ECF4"}}/><span style={{color:C.muted,fontSize:13}}>OR</span><div style={{flex:1,height:1,background:"#E8ECF4"}}/></div>
            <button style={{width:"100%",background:"#fff",border:"1px solid #E8ECF4",color:C.text,padding:"12px 0",borderRadius:10,cursor:"pointer",fontSize:14,fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}><span style={{fontSize:20}}>🇮🇳</span> Continue with DigiLocker</button>
            <p style={{textAlign:"center",marginTop:20,color:C.muted,fontSize:13}}>
              {authMode==="login"?"Don't have an account? ":"Already have an account? "}
              <span onClick={()=>setAuthMode(authMode==="login"?"signup":"login")} style={{color:C.saffron,fontWeight:700,cursor:"pointer"}}>{authMode==="login"?"Sign Up":"Login"}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const Landing=()=>(
    <div>
      {/* HERO */}
      <div style={{minHeight:"100vh",position:"relative",overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"100px 20px 60px"}}>
        {/* Multi-layer hero: primary + secondary images blended */}
        <div style={{position:"absolute",inset:0}}>
          <img src={IMGS.hero} alt="India Gate hero"
            style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 35%",filter:"brightness(0.35)"}}
            onError={e=>{e.target.src=IMGS.hero2;}}/>
        </div>
        {/* Subtle tiled accent thumbnails top-right (decorative) */}
        <div style={{position:"absolute",top:80,right:0,display:"flex",flexDirection:"column",gap:3,opacity:0.18,pointerEvents:"none"}}>
          {[IMGS.hero3,IMGS.hero2,IMGS.hero].map((src,i)=>(<img key={i} src={src} alt="" style={{width:180,height:100,objectFit:"cover",filter:"blur(1px) saturate(0.6)"}} onError={e=>e.target.style.display="none"}/>))}
        </div>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(160deg,rgba(13,27,62,0.9) 0%,rgba(26,45,110,0.75) 55%,rgba(45,27,105,0.82) 100%)"}}/>
        <div style={{position:"absolute",right:-80,top:"50%",transform:"translateY(-50%)",opacity:0.05}}><Wheel size={520} color="#fff"/></div>
        <div style={{position:"relative",zIndex:1,textAlign:"center",maxWidth:780}}>
          <div style={{marginBottom:14}}><Wheel size={54} color={C.saffron}/></div>
          <div style={{display:"inline-block",background:C.saffron,color:"#fff",fontSize:11,fontWeight:700,letterSpacing:2,padding:"5px 14px",borderRadius:4,marginBottom:16,textTransform:"uppercase"}}>🇮🇳 National Virtual Queue System · Digital India</div>
          <h1 style={{fontFamily:"Rajdhani, sans-serif",fontSize:"clamp(36px,7vw,74px)",fontWeight:700,color:"#fff",lineHeight:1.05,marginBottom:10,letterSpacing:-1}}>National Virtual<br/><span style={{background:`linear-gradient(90deg,${C.saffron},${C.gold})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Queue System</span></h1>
          <p style={{color:"rgba(255,255,255,0.6)",fontSize:17,marginBottom:22}}>Access public services without waiting in line</p>
          {/* Search */}
          <div style={{display:"flex",justifyContent:"center",marginBottom:18,maxWidth:560,margin:"0 auto 18px"}}>
            <input type="text" placeholder="Search services (Aadhaar, Passport, RTO...)" style={{padding:"14px 20px",width:"100%",borderRadius:"10px 0 0 10px",border:"none",fontSize:15,outline:"none",fontFamily:"inherit",background:"rgba(255,255,255,0.95)"}}/>
            <button style={{background:C.saffron,border:"none",padding:"14px 24px",color:"#fff",borderRadius:"0 10px 10px 0",cursor:"pointer",fontFamily:"Rajdhani, sans-serif",fontWeight:700,fontSize:16,whiteSpace:"nowrap"}}>Search</button>
          </div>
          {/* Quick tags */}
          <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap",marginBottom:28}}>
            {["Apply Aadhaar","Driving License","Passport","Hospital OPD","Land Records"].map(s=>(<span key={s} style={{border:"1px solid rgba(255,255,255,0.3)",color:"rgba(255,255,255,0.75)",padding:"6px 14px",borderRadius:6,fontSize:13,cursor:"pointer",background:"rgba(255,255,255,0.07)"}}>{s}</span>))}
          </div>
          {/* Ticks */}
          <div style={{display:"flex",flexDirection:"column",gap:9,alignItems:"center",marginBottom:32}}>
            {["Book your token at any government office remotely","Get notified 1 hour before your turn","Save hours every visit — no physical waiting"].map((feat,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:30,padding:"9px 22px",maxWidth:460,width:"100%"}}>
                <div style={{width:22,height:22,borderRadius:"50%",background:C.green,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:900,flexShrink:0}}>✓</div>
                <span style={{color:"rgba(255,255,255,0.85)",fontSize:14,textAlign:"left"}}>{feat}</span>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <button onClick={()=>{if(!user){toast_("Please login to book a token","error");setPage("auth");return;}setPage("book");setStep(1);}} style={{background:C.saffron,border:"none",color:"#fff",padding:"15px 36px",borderRadius:8,fontSize:16,fontWeight:700,cursor:"pointer",fontFamily:"Rajdhani, sans-serif",boxShadow:`0 8px 32px rgba(232,69,10,0.45)`}}>Book Your Token →</button>
            {!user&&<button onClick={()=>setPage("auth")} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",color:"#fff",padding:"15px 36px",borderRadius:8,fontSize:16,fontWeight:600,cursor:"pointer"}}>Login / Sign Up</button>}
          </div>
        </div>
      </div>

      {/* PROBLEM STATEMENT */}
      <div style={{background:"#0A0F1E",padding:"0",position:"relative",overflow:"hidden"}}>
        {/* Full bleed queue photo */}
        <div style={{position:"relative",height:520}}>
          <img src={IMGS.queueProblem} alt="People waiting in queue"
            style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top",filter:"brightness(0.28)"}}
            onError={e=>{e.target.src=IMGS.queueProblem2;}}/>
          {/* Dark gradient overlays */}
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to right,rgba(10,15,30,0.97) 0%,rgba(10,15,30,0.7) 55%,rgba(10,15,30,0.2) 100%)"}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to top,rgba(10,15,30,0.9) 0%,transparent 60%)"}}/>

          {/* Left content */}
          <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",padding:"0 60px"}}>
            <div style={{maxWidth:560}}>
              {/* Red problem badge */}
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(220,53,69,0.2)",border:"1px solid rgba(220,53,69,0.5)",borderRadius:20,padding:"6px 16px",marginBottom:20}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:"#DC3545"}}/>
                <span style={{color:"#FF6B6B",fontSize:13,fontWeight:700,letterSpacing:1,textTransform:"uppercase"}}>The Problem We're Solving</span>
              </div>

              <h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:"clamp(32px,4vw,56px)",fontWeight:700,color:"#fff",lineHeight:1.1,marginBottom:16}}>
                Millions of Indians<br/>
                <span style={{color:"#FF6B6B"}}>Waste Hours</span><br/>
                Waiting in Line
              </h2>

              <p style={{color:"rgba(255,255,255,0.55)",fontSize:16,lineHeight:1.8,marginBottom:28,maxWidth:480}}>
                Every day, citizens stand in long queues at RTO, Passport offices, hospitals and government centers — losing productive hours, missing work, and enduring harsh conditions.
              </p>

              {/* Problem stats row */}
              <div style={{display:"flex",gap:24,flexWrap:"wrap",marginBottom:32}}>
                {[
                  {num:"4.2 hrs",label:"Avg. daily wait time",icon:"⏳"},
                  {num:"₹3,200",label:"Lost income per visit",icon:"💸"},
                  {num:"1.3B",   label:"Citizens affected",    icon:"👥"},
                ].map(s=>(
                  <div key={s.label} style={{borderLeft:`3px solid #DC3545`,paddingLeft:14}}>
                    <div style={{fontFamily:"Rajdhani, sans-serif",fontSize:28,fontWeight:800,color:"#FF6B6B",lineHeight:1}}>{s.icon} {s.num}</div>
                    <div style={{color:"rgba(255,255,255,0.45)",fontSize:13,marginTop:4}}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Arrow to solution */}
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <div style={{height:2,width:60,background:`linear-gradient(to right,#DC3545,${C.green})`}}/>
                <div style={{background:"rgba(10,124,62,0.15)",border:`1px solid rgba(10,124,62,0.4)`,borderRadius:30,padding:"8px 20px",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{color:"#4ADE80",fontSize:14,fontWeight:700}}>✅ QueueLess eliminates this waiting</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — floating "before vs after" cards */}
          <div style={{position:"absolute",right:50,top:"50%",transform:"translateY(-50%)",display:"flex",flexDirection:"column",gap:12}}>
            {/* BEFORE card */}
            <div style={{background:"rgba(220,53,69,0.12)",border:"1px solid rgba(220,53,69,0.35)",borderRadius:14,padding:"16px 20px",backdropFilter:"blur(12px)",minWidth:200}}>
              <div style={{color:"#FF6B6B",fontSize:11,fontWeight:700,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>❌ BEFORE</div>
              {["Wake up early","Travel to office","Join physical queue","Wait 3-5 hours","Miss work / school"].map((t,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#DC3545",flexShrink:0}}/>
                  <span style={{color:"rgba(255,255,255,0.6)",fontSize:13}}>{t}</span>
                </div>
              ))}
            </div>
            {/* AFTER card */}
            <div style={{background:"rgba(10,124,62,0.12)",border:"1px solid rgba(10,124,62,0.35)",borderRadius:14,padding:"16px 20px",backdropFilter:"blur(12px)",minWidth:200}}>
              <div style={{color:"#4ADE80",fontSize:11,fontWeight:700,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>✅ WITH QUEUELESS</div>
              {["Book token from phone","Get assigned slot","Get notified 1hr before","Arrive exactly on time","Zero waiting — done!"].map((t,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:"#4ADE80",flexShrink:0}}/>
                  <span style={{color:"rgba(255,255,255,0.6)",fontSize:13}}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* DIGITAL INDIA BAND */}
      <div style={{background:`linear-gradient(135deg,${C.navy} 0%,#1a1060 50%,${C.navy} 100%)`,padding:"48px 40px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0}}>
          <img src={IMGS.digitalIndia} alt="Digital India" style={{width:"100%",height:"100%",objectFit:"cover",opacity:0.07}}/>
        </div>
        <div style={{maxWidth:1000,margin:"0 auto",position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:48,flexWrap:"wrap"}}>
          <div style={{flex:1,minWidth:280}}>
            <div style={{color:C.gold,fontWeight:700,fontSize:12,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>🇮🇳 Digital India Mission</div>
            <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:34,fontWeight:700,color:"#fff",lineHeight:1.2,marginBottom:12}}>Technology That Serves <span style={{color:C.saffron}}>Every Citizen</span></h3>
            <p style={{color:"rgba(255,255,255,0.5)",fontSize:15,lineHeight:1.75}}>QueueLess aligns with the Government of India's Digital India initiative — bringing transparent, efficient and accessible governance to 1.4 billion citizens through technology.</p>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:14,minWidth:260}}>
            {[
              {icon:"🏛️",text:"Integrated with 6+ govt office types"},
              {icon:"📱",text:"Mobile-first design for all citizens"},
              {icon:"🔒",text:"Secure & privacy-respecting platform"},
              {icon:"🌐",text:"Available in small towns & big cities"},
            ].map((f,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:12,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:10,padding:"12px 16px"}}>
                <span style={{fontSize:22}}>{f.icon}</span>
                <span style={{color:"rgba(255,255,255,0.75)",fontSize:14,fontWeight:500}}>{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIVE DASHBOARD */}
      <div style={{background:C.navy,padding:"50px 40px"}}>
        <div style={{maxWidth:1000,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:32}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(10,124,62,0.2)",border:"1px solid rgba(10,124,62,0.4)",borderRadius:20,padding:"6px 16px",marginBottom:12}}>
              <div style={{width:8,height:8,borderRadius:"50%",background:"#4ADE80",animation:"pulse 2s infinite"}}/>
              <span style={{color:"#4ADE80",fontSize:13,fontWeight:600}}>LIVE · Today's Statistics</span>
            </div>
            <h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:36,fontWeight:700,color:"#fff"}}>Smart City Dashboard</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>
            {[
              {icon:"👥",label:"Today's Visitors",  value:LIVE.visitors,        color:C.saffron, sub:"↑ 12% from yesterday"},
              {icon:"⏱️",label:"Avg. Wait Time",    value:`${LIVE.wait} min`,   color:C.gold,    sub:"↓ 34% vs physical"},
              {icon:"🎫",label:"Current Token",     value:`#${LIVE.token}`,     color:"#60A5FA", sub:"Being served now"},
              {icon:"✅",label:"Served Today",      value:LIVE.served,          color:"#4ADE80", sub:"And counting..."},
            ].map(s=>(
              <div key={s.label} style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:14,padding:"22px 20px",borderTop:`3px solid ${s.color}`}}>
                <div style={{fontSize:28,marginBottom:8}}>{s.icon}</div>
                <div style={{fontFamily:"Rajdhani, sans-serif",fontSize:36,fontWeight:800,color:s.color,lineHeight:1}}>{s.value}</div>
                <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",marginTop:6}}>{s.label}</div>
                <div style={{fontSize:12,color:s.color,marginTop:4,fontWeight:600,opacity:0.8}}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* POPULAR SERVICES */}
      <div style={{background:C.offWhite,padding:"72px 40px"}}>
        <div style={{maxWidth:1020,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:44}}>
            <div style={{color:C.saffron,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Government Services</div>
            <h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:40,fontWeight:700,color:C.text}}>Popular Public Services</h2>
            <p style={{color:C.muted,fontSize:15,marginTop:8}}>Click any service to book your virtual queue token instantly</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:20}}>
            {[
              {icon:"🏥",title:"Hospital OPD",     desc:"Book appointment & skip queues",     id:"hospital"},
              {icon:"🚗",title:"Driving License",  desc:"RTO appointment booking",             id:"rto"},
              {icon:"🛂",title:"Passport Service", desc:"Passport office queue system",        id:"passport"},
              {icon:"🪪",title:"Aadhaar Center",   desc:"Update / enrolment services",         id:"aadhaar"},
              {icon:"📄",title:"Certificates",     desc:"Birth / Income / Caste certificates", id:"municipal"},
              {icon:"🌾",title:"Land Records",     desc:"Tehsil & revenue office services",    id:"land"},
            ].map(s=>(
              <div key={s.id} onClick={()=>{if(!user){toast_("Please login first","error");setPage("auth");return;}setSelO(s.id);setPage("book");setStep(1);}}
                style={{background:C.card,borderRadius:14,border:"1px solid rgba(255,255,255,0.06)",cursor:"pointer",overflow:"hidden",transition:"all 0.25s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=C.saffron;e.currentTarget.style.transform="translateY(-5px)";e.currentTarget.style.boxShadow="0 10px 28px rgba(0,0,0,0.3)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.06)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                <div style={{height:110,overflow:"hidden",position:"relative"}}>
                  <img src={OIMG[s.id]} alt={s.title} style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.45)"}} onError={e=>e.target.style.display="none"}/>
                  <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:38}}>{s.icon}</div>
                </div>
                <div style={{padding:"16px 18px 20px"}}>
                  <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:18,fontWeight:700,color:"#fff",marginBottom:6}}>{s.title}</h3>
                  <p style={{color:"rgba(255,255,255,0.45)",fontSize:13,lineHeight:1.5}}>{s.desc}</p>
                  <div style={{marginTop:10,color:C.saffronLight,fontSize:13,fontWeight:600}}>Book Token →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{background:"#fff",padding:"72px 40px"}}>
        <div style={{maxWidth:1020,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <div style={{color:C.saffron,fontWeight:700,fontSize:13,letterSpacing:2,textTransform:"uppercase",marginBottom:10}}>Simple Process</div>
            <h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:40,fontWeight:700,color:C.text}}>How QueueLess Works</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:24}}>
            {[
              {step:"01",img:IMGS.officeBase,icon:"🏛️",title:"Select Office", desc:"Choose the government office and your city size"},
              {step:"02",img:IMGS.slots,     icon:"📊",title:"Check Slots",   desc:"See live availability and slot timings for today"},
              {step:"03",img:IMGS.token,     icon:"🎫",title:"Get Token",     desc:"Enter your details and receive a queue number instantly"},
              {step:"04",img:IMGS.notify,    icon:"🔔",title:"Get Notified",  desc:"Receive alert 1 hour before your turn. Arrive on time!"},
            ].map(s=>(
              <div key={s.step} style={{borderRadius:16,overflow:"hidden",boxShadow:"0 2px 20px rgba(13,27,62,0.08)",transition:"transform 0.25s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="translateY(-6px)"}
                onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
                <div style={{height:164,overflow:"hidden",position:"relative"}}>
                  <img src={s.img} alt={s.title} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
                  <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom,transparent 30%,rgba(13,27,62,0.65))"}}/>
                  <div style={{position:"absolute",top:12,left:12,background:C.saffron,color:"#fff",fontFamily:"Rajdhani, sans-serif",fontWeight:800,fontSize:13,padding:"3px 10px",borderRadius:4}}>{s.step}</div>
                  <div style={{position:"absolute",bottom:10,right:14,fontSize:26}}>{s.icon}</div>
                </div>
                <div style={{padding:"20px 20px 26px",background:"#fff"}}>
                  <div style={{fontFamily:"Rajdhani, sans-serif",fontSize:20,fontWeight:700,color:C.text,marginBottom:8}}>{s.title}</div>
                  <div style={{fontSize:14,color:C.muted,lineHeight:1.65}}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* IMPACT */}
      <div style={{background:C.navy,padding:"70px 40px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-100,bottom:-100,opacity:0.04}}><Wheel size={500} color="#fff"/></div>
        <div style={{maxWidth:940,margin:"0 auto",position:"relative",zIndex:1}}>
          <div style={{textAlign:"center",marginBottom:44}}><h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:38,fontWeight:700,color:"#fff"}}>Impact at a Glance</h2></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:20}}>
            {[
              {num:"6+",  label:"Office Types",       icon:"🏛️",img:IMGS.officeBase,   color:C.saffron},
              {num:"3",   label:"City Sizes Covered", icon:"🏙️",img:IMGS.mediumCity,   color:C.gold},
              {num:"1 hr",label:"Early Notification", icon:"🔔",img:IMGS.notify,        color:"#60A5FA"},
              {num:"Zero",label:"Physical Wait",      icon:"✅",img:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=300&q=60",color:"#4ADE80"},
            ].map(s=>(
              <div key={s.label} style={{borderRadius:16,overflow:"hidden",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.09)"}}>
                <div style={{height:100,overflow:"hidden",position:"relative"}}>
                  <img src={s.img} alt={s.label} style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(0.4)"}} onError={e=>e.target.style.display="none"}/>
                  <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34}}>{s.icon}</div>
                </div>
                <div style={{padding:"16px 20px",textAlign:"center"}}>
                  <div style={{fontFamily:"Rajdhani, sans-serif",fontSize:44,fontWeight:800,color:s.color,lineHeight:1}}>{s.num}</div>
                  <div style={{fontSize:13,color:"rgba(255,255,255,0.5)",marginTop:5}}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{background:"#070E20",padding:"52px 40px 28px"}}>
        <div style={{maxWidth:1020,margin:"0 auto"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:44,marginBottom:44}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}><Wheel size={28} color="rgba(255,255,255,0.55)"/><span style={{fontFamily:"Rajdhani, sans-serif",fontWeight:700,fontSize:18,color:"#fff"}}>Queue<span style={{color:C.saffron}}>Less</span></span></div>
              <p style={{color:"rgba(255,255,255,0.38)",fontSize:13,lineHeight:1.75}}>A Digital India initiative to eliminate physical queues at government offices across India.</p>
              <div style={{display:"flex",gap:6,marginTop:16}}>{["#FF6B00","#ffffff","#138808"].map((c,i)=>(<div key={i} style={{width:6,height:22,background:c,borderRadius:2,opacity:0.8}}/>))}</div>
            </div>
            <div>
              <div style={{color:"#fff",fontWeight:700,fontSize:13,marginBottom:16,textTransform:"uppercase",letterSpacing:1}}>Quick Links</div>
              {["Book a Token","Check Queue Status","Admin Dashboard","How It Works","About Digital India"].map(l=>(<div key={l} style={{color:"rgba(255,255,255,0.4)",fontSize:13,marginBottom:11,cursor:"pointer"}} onMouseEnter={e=>e.target.style.color=C.saffronLight} onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.4)"}>› {l}</div>))}
            </div>
            <div>
              <div style={{color:"#fff",fontWeight:700,fontSize:13,marginBottom:16,textTransform:"uppercase",letterSpacing:1}}>📞 Govt. Helplines</div>
              {[{label:"National Helpline",num:"1800-111-555"},{label:"Passport Seva",num:"1800-258-1800"},{label:"Aadhaar (UIDAI)",num:"1947"},{label:"RTO Enquiry",num:"1800-180-0011"},{label:"Health (NMH)",num:"104"},{label:"Land Records",num:"1800-208-0022"}].map(h=>(
                <div key={h.label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10,gap:8}}>
                  <span style={{color:"rgba(255,255,255,0.4)",fontSize:13}}>{h.label}</span>
                  <a href={`tel:${h.num}`} style={{color:C.saffronLight,fontSize:13,fontWeight:700,textDecoration:"none",fontFamily:"Rajdhani, sans-serif"}}>{h.num}</a>
                </div>
              ))}
            </div>
            <div>
              <div style={{color:"#fff",fontWeight:700,fontSize:13,marginBottom:16,textTransform:"uppercase",letterSpacing:1}}>💬 Support</div>
              {[{icon:"📞",label:"Toll Free",value:"1800-XXX-XXXX"},{icon:"📧",label:"Email",value:"support@queueless.gov.in"},{icon:"💬",label:"WhatsApp",value:"+91 98XXX XXXXX"},{icon:"🕐",label:"Hours",value:"Mon–Sat · 9AM to 6PM"}].map(c=>(
                <div key={c.label} style={{display:"flex",gap:10,marginBottom:13,alignItems:"flex-start"}}>
                  <span style={{fontSize:16,marginTop:1}}>{c.icon}</span>
                  <div><div style={{color:"rgba(255,255,255,0.3)",fontSize:11,textTransform:"uppercase",letterSpacing:0.5}}>{c.label}</div><div style={{color:"rgba(255,255,255,0.68)",fontSize:13,fontWeight:600,marginTop:1}}>{c.value}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{borderTop:"1px solid rgba(255,255,255,0.07)",paddingTop:24,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
            <span style={{color:"rgba(255,255,255,0.28)",fontSize:12}}>© 2026 QueueLess · Ministry of Electronics & IT · Government of India</span>
            <span style={{color:"rgba(255,255,255,0.2)",fontSize:12}}>Built with ❤️ for 1.4 Billion Indians</span>
          </div>
        </div>
      </div>
    </div>
  );

  const BookingPage=()=>(
    <div style={{minHeight:"100vh",background:C.offWhite,paddingTop:68}}>
      <div style={{background:C.navy,padding:"30px 40px"}}>
        <div style={{maxWidth:800,margin:"0 auto"}}>
          <div style={{color:"rgba(255,255,255,0.45)",fontSize:13,marginBottom:6}}>🏛️ QueueLess / Book Token</div>
          <h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:32,fontWeight:700,color:"#fff"}}>Book Your Queue Token</h2>
          <div style={{display:"flex",alignItems:"center",marginTop:22}}>
            {["Select Office","Live Status","Your Details","Token"].map((s,i)=>(
              <div key={s} style={{display:"flex",alignItems:"center",flex:i<3?1:0}}>
                <div style={{display:"flex",alignItems:"center",gap:8,cursor:i+1<step?"pointer":"default",opacity:step===i+1?1:0.55}} onClick={()=>i+1<step&&setStep(i+1)}>
                  <div style={{width:28,height:28,borderRadius:"50%",background:step>i+1?C.green:step===i+1?C.saffron:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:12,fontWeight:700,flexShrink:0,transition:"all 0.3s"}}>{step>i+1?"✓":i+1}</div>
                  <span style={{color:"#fff",fontSize:13,fontWeight:step===i+1?600:400,whiteSpace:"nowrap"}}>{s}</span>
                </div>
                {i<3&&<div style={{flex:1,height:2,background:step>i+1?C.green:"rgba(255,255,255,0.15)",margin:"0 10px",transition:"all 0.3s"}}/>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{maxWidth:800,margin:"0 auto",padding:"32px 20px"}}>
        {step===1&&(
          <div style={{animation:"fadeUp 0.4s ease"}}>
            <div style={CB}>
              <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:22,fontWeight:700,color:C.text,marginBottom:20}}>🏛️ Select Office Type</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(162px,1fr))",gap:14}}>
                {offices.map(o=>(
                  <div key={o.id} onClick={()=>setSelO(o.id)} style={{border:`2px solid ${selO===o.id?C.saffron:"#E8ECF4"}`,borderRadius:14,overflow:"hidden",cursor:"pointer",transition:"all 0.2s"}}>
                    <div style={{height:88,overflow:"hidden",position:"relative"}}>
                      <img src={OIMG[o.id]||IMGS.officeBase} alt={o.name} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
                      <div style={{position:"absolute",inset:0,background:selO===o.id?"rgba(232,69,10,0.3)":"rgba(0,0,0,0.18)"}}/>
                      <div style={{position:"absolute",top:8,right:8,fontSize:18}}>{o.icon}</div>
                      {selO===o.id&&<div style={{position:"absolute",top:8,left:8,background:C.saffron,color:"#fff",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900}}>✓</div>}
                    </div>
                    <div style={{padding:"9px 12px 13px",background:selO===o.id?"#FFF5F0":"#fff"}}>
                      <div style={{fontSize:12,fontWeight:600,color:C.text,lineHeight:1.3}}>{o.name}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={CB}>
              <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:22,fontWeight:700,color:C.text,marginBottom:20}}>🏙️ Your City Size</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
                {[{id:"small",icon:"🏘️",name:"Small District",sub:"Pop. < 5 Lakh",img:IMGS.smallCity},{id:"medium",icon:"🏙️",name:"Medium City",sub:"5L–20L Pop.",img:IMGS.mediumCity},{id:"large",icon:"🌆",name:"Big City",sub:"20L+ Pop.",img:IMGS.bigCity}].map(c=>(
                  <div key={c.id} onClick={()=>setSelC(c.id)} style={{border:`2px solid ${selC===c.id?C.navy:"#E8ECF4"}`,borderRadius:14,overflow:"hidden",cursor:"pointer",transition:"all 0.2s"}}>
                    <div style={{height:78,overflow:"hidden",position:"relative"}}>
                      <img src={c.img} alt={c.name} style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"}/>
                      <div style={{position:"absolute",inset:0,background:selC===c.id?"rgba(13,27,62,0.45)":"rgba(0,0,0,0.22)"}}/>
                      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26}}>{c.icon}</div>
                      {selC===c.id&&<div style={{position:"absolute",top:8,right:8,background:C.navy,color:"#fff",borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900}}>✓</div>}
                    </div>
                    <div style={{padding:"9px 12px 13px",background:selC===c.id?"#F0F4FF":"#fff"}}>
                      <div style={{fontSize:14,fontWeight:700,color:C.text}}>{c.name}</div>
                      <div style={{fontSize:12,color:C.muted,marginTop:1}}>{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={()=>{if(!selO)return toast_("Select office","error");if(!selC)return toast_("Select city","error");setStep(2);loadStatus();}} style={BP}>Check Live Queue Status →</button>
          </div>
        )}
        {step===2&&(
          <div style={{animation:"fadeUp 0.4s ease"}}>
            {loading?<div style={{textAlign:"center",padding:60,color:C.muted}}><div style={{fontSize:40,marginBottom:12}}>⏳</div>Loading...</div>:qStat&&(
              <>
                <div style={{background:C.navy,borderRadius:16,padding:24,marginBottom:20,display:"flex",gap:20,alignItems:"center",flexWrap:"wrap"}}>
                  <div style={{fontSize:44}}>{qStat.icon}</div>
                  <div style={{flex:1}}><div style={{fontFamily:"Rajdhani, sans-serif",fontSize:22,fontWeight:700,color:"#fff"}}>{qStat.office}</div><div style={{color:"rgba(255,255,255,0.45)",fontSize:13,marginTop:2}}>Today · {qStat.date}</div></div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    <span style={{background:"rgba(232,69,10,0.2)",border:"1px solid rgba(232,69,10,0.4)",color:"#FF8066",padding:"6px 14px",borderRadius:20,fontSize:13,fontWeight:600}}>📋 {qStat.totalBooked} Booked</span>
                    <span style={{background:qStat.spotsLeft>20?"rgba(10,124,62,0.2)":"rgba(232,69,10,0.2)",border:`1px solid ${qStat.spotsLeft>20?"rgba(10,124,62,0.4)":"rgba(232,69,10,0.4)"}`,color:qStat.spotsLeft>20?"#4ADE80":"#FF8066",padding:"6px 14px",borderRadius:20,fontSize:13,fontWeight:600}}>{qStat.spotsLeft>0?`✅ ${qStat.spotsLeft} Left`:"❌ Full"}</span>
                  </div>
                </div>
                <div style={CB}>
                  <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:20,fontWeight:700,color:C.text,marginBottom:20}}>⏱️ Today's Slot Schedule</h3>
                  <div style={{display:"flex",flexDirection:"column",gap:8,maxHeight:300,overflowY:"auto"}}>
                    {qStat.slots?.map(slot=>{
                      const pct=Math.round((slot.booked/slot.capacity)*100);
                      const bar=pct<50?C.green:pct<80?C.saffron:"#DC3545";
                      return(<div key={slot.slotIndex} style={{display:"flex",alignItems:"center",gap:14,padding:"10px 14px",background:"#F8FAFF",borderRadius:10,border:"1px solid #E8ECF4"}}><div style={{fontFamily:"Rajdhani, sans-serif",fontSize:15,fontWeight:700,color:C.text,minWidth:72}}>{slot.time}</div><div style={{flex:1,background:"#E8ECF4",borderRadius:4,height:8,overflow:"hidden"}}><div style={{width:`${pct}%`,height:"100%",background:bar,borderRadius:4,transition:"width 0.5s ease"}}/></div><div style={{fontSize:13,color:slot.isFull?"#DC3545":C.green,fontWeight:600,minWidth:60,textAlign:"right"}}>{slot.isFull?"🔴 Full":`${slot.available} free`}</div></div>);
                    })}
                  </div>
                </div>
                <div style={{display:"flex",gap:12}}><button onClick={()=>setStep(1)} style={BB}>← Back</button><button onClick={()=>setStep(3)} style={{...BP,width:"auto",flex:1,padding:"14px 0"}}>Join Queue →</button></div>
              </>
            )}
          </div>
        )}
        {step===3&&(
          <div style={{animation:"fadeUp 0.4s ease"}}>
            {user&&(<div style={{background:"#F0F4FF",border:"1px solid rgba(13,27,62,0.12)",borderRadius:12,padding:"14px 18px",marginBottom:20,display:"flex",alignItems:"center",gap:12}}><div style={{width:36,height:36,borderRadius:"50%",background:C.saffron,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:700,fontSize:15,fontFamily:"Rajdhani, sans-serif"}}>{user.initials}</div><div><div style={{fontWeight:600,color:C.text,fontSize:14}}>{user.name}</div><div style={{color:C.muted,fontSize:13}}>+91 {user.phone} · Booking as this account</div></div></div>)}
            <div style={CB}>
              <h3 style={{fontFamily:"Rajdhani, sans-serif",fontSize:22,fontWeight:700,color:C.text,marginBottom:20}}>📝 Purpose of Visit</h3>
              <Field label="What do you need help with?" value={form.purpose} onChange={e=>setForm({purpose:e.target.value})} placeholder="e.g. Driving License Renewal, OPD Appointment..." icon="📋"/>
            </div>
            <div style={{display:"flex",gap:12}}><button onClick={()=>setStep(2)} style={BB}>← Back</button><button onClick={joinQueue} disabled={loading} style={{...BP,width:"auto",flex:1,background:loading?"#ccc":C.saffron,cursor:loading?"not-allowed":"pointer"}}>{loading?"Processing...":"Get My Queue Token 🎫"}</button></div>
          </div>
        )}
        {step===4&&ticket&&(
          <div style={{animation:"fadeUp 0.4s ease"}}>
            <div style={{background:"#fff",borderRadius:20,padding:40,boxShadow:"0 4px 40px rgba(13,27,62,0.12)",textAlign:"center",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:6,background:`linear-gradient(90deg,${C.saffron},${C.gold},${C.green})`}}/>
              <div style={{width:64,height:64,borderRadius:"50%",background:C.green,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,margin:"0 auto 16px",boxShadow:"0 4px 20px rgba(10,124,62,0.3)"}}>✓</div>
              <div style={{fontSize:12,color:C.muted,textTransform:"uppercase",letterSpacing:1.5}}>Your Queue Token</div>
              <div style={{fontFamily:"Rajdhani, sans-serif",fontSize:90,fontWeight:800,color:C.saffron,lineHeight:1,margin:"8px 0",textShadow:"0 0 40px rgba(232,69,10,0.15)"}}>#{String(ticket.queueNumber).padStart(3,"0")}</div>
              <div style={{fontFamily:"Rajdhani, sans-serif",fontSize:22,fontWeight:700,color:C.text}}>{ticket.icon} {ticket.officeName}</div>
              <div style={{color:C.muted,fontSize:14,marginTop:4}}>{ticket.date}</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:28,textAlign:"left"}}>
                {[{label:"👤 Name",value:ticket.name},{label:"📱 Phone",value:`+91 ${ticket.phone}`},{label:"🕐 Slot Time",value:ticket.slotTime},{label:"👥 People Ahead",value:`${ticket.spotsAhead} people`}].map(d=>(<div key={d.label} style={{background:"#F8FAFF",borderRadius:10,padding:"12px 14px",border:"1px solid #E8ECF4"}}><div style={{fontSize:11,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,marginBottom:4}}>{d.label}</div><div style={{fontSize:16,fontWeight:600,color:C.text}}>{d.value}</div></div>))}
              </div>
              <div style={{marginTop:20,background:"#F0FFF7",border:"1px solid rgba(10,124,62,0.2)",borderRadius:12,padding:"14px 16px",display:"flex",gap:12,alignItems:"flex-start",textAlign:"left"}}>
                <div style={{fontSize:22}}>🔔</div>
                <div style={{fontSize:14,color:C.green,lineHeight:1.6}}>You'll be notified at <strong>{ticket.notifyTime}</strong> — 1 hour before your slot.<br/><span style={{color:C.muted,fontSize:13}}>Please arrive at the office on time.</span></div>
              </div>
            </div>
            <div style={{display:"flex",gap:12,marginTop:16}}><button onClick={()=>{reset();setPage("landing");}} style={BB}>← Home</button><button onClick={reset} style={{flex:1,background:C.navy,border:"none",color:"#fff",padding:14,borderRadius:10,fontSize:15,fontWeight:700,cursor:"pointer"}}>+ New Booking</button></div>
          </div>
        )}
      </div>
    </div>
  );

  const AdminPage=()=>(
    <div style={{minHeight:"100vh",background:C.offWhite,paddingTop:68}}>
      <div style={{background:C.navy,padding:"30px 40px"}}><div style={{maxWidth:1000,margin:"0 auto"}}><div style={{color:"rgba(255,255,255,0.45)",fontSize:13,marginBottom:6}}>🏛️ QueueLess / Admin</div><h2 style={{fontFamily:"Rajdhani, sans-serif",fontSize:32,fontWeight:700,color:"#fff"}}>Admin Dashboard</h2></div></div>
      <div style={{maxWidth:1000,margin:"0 auto",padding:"32px 20px"}}>
        <div style={{display:"flex",gap:14,marginBottom:24,flexWrap:"wrap"}}>
          {[{icon:"👥",label:"Today's Visitors",value:LIVE.visitors,color:C.saffron},{icon:"⏱️",label:"Avg. Wait Time",value:`${LIVE.wait} min`,color:C.gold},{icon:"🎫",label:"Current Token",value:`#${LIVE.token}`,color:"#60A5FA"},{icon:"✅",label:"Served Today",value:LIVE.served,color:"#4ADE80"}].map(s=><SC key={s.label} icon={s.icon} label={s.label} value={s.value} color={s.color}/>)}
        </div>
        <div style={{background:"#fff",borderRadius:16,padding:24,marginBottom:24,boxShadow:"0 2px 20px rgba(13,27,62,0.06)",display:"flex",gap:16,flexWrap:"wrap",alignItems:"flex-end"}}>
          <div style={{flex:1,minWidth:180}}>
            <label style={{display:"block",fontSize:12,fontWeight:600,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>Office Type</label>
            <select value={selO||""} onChange={e=>setSelO(e.target.value)} style={{width:"100%",border:"1px solid #E8ECF4",borderRadius:10,padding:"11px 14px",fontSize:14,color:C.text,background:"#fff",outline:"none"}}>
              <option value="">Select Office</option>
              {offices.map(o=><option key={o.id} value={o.id}>{o.icon} {o.name}</option>)}
            </select>
          </div>
          <div style={{flex:1,minWidth:160}}>
            <label style={{display:"block",fontSize:12,fontWeight:600,color:C.muted,textTransform:"uppercase",letterSpacing:0.5,marginBottom:8}}>City Size</label>
            <select value={selC||""} onChange={e=>setSelC(e.target.value)} style={{width:"100%",border:"1px solid #E8ECF4",borderRadius:10,padding:"11px 14px",fontSize:14,color:C.text,background:"#fff",outline:"none"}}>
              <option value="">Select City</option>
              <option value="small">🏘️ Small District</option>
              <option value="medium">🏙️ Medium City</option>
              <option value="large">🌆 Big City</option>
            </select>
          </div>
          <button onClick={loadAdmin} disabled={loading} style={{background:C.navy,border:"none",color:"#fff",padding:"12px 28px",borderRadius:10,fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"Rajdhani, sans-serif"}}>{loading?"Loading...":"Load Bookings"}</button>
        </div>
        {admin.length>0&&(
          <>
            <div style={{display:"flex",gap:14,marginBottom:22,flexWrap:"wrap"}}>
              <SC icon="📋" label="Total Bookings" value={admin.length} color={C.saffron}/>
              <SC icon="⏳" label="Waiting" value={admin.filter(e=>e.status==="waiting").length} color={C.gold}/>
              <SC icon="🔔" label="Notified" value={admin.filter(e=>e.status==="notified").length} color={C.green}/>
              <SC icon="✅" label="Done" value={admin.filter(e=>e.status==="done").length} color={C.navy}/>
            </div>
            <div style={{background:"#fff",borderRadius:16,overflow:"hidden",boxShadow:"0 2px 20px rgba(13,27,62,0.06)"}}>
              <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}>
                <thead><tr style={{background:C.navy}}>{["#","Name","Phone","Purpose","Slot","Status"].map(h=>(<th key={h} style={{padding:"14px 16px",textAlign:"left",color:"rgba(255,255,255,0.65)",fontSize:12,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5}}>{h}</th>))}</tr></thead>
                <tbody>{admin.map((e,i)=>(<tr key={e._id} style={{borderBottom:"1px solid #F0F4FF",background:i%2===0?"#fff":"#FAFBFF"}}>
                  <td style={{padding:"14px 16px",fontFamily:"Rajdhani, sans-serif",fontWeight:700,color:C.saffron,fontSize:16}}>#{String(e.queueNumber).padStart(3,"0")}</td>
                  <td style={{padding:"14px 16px",fontWeight:600,color:C.text}}>{e.name}</td>
                  <td style={{padding:"14px 16px",color:C.muted}}>+91 {e.phone}</td>
                  <td style={{padding:"14px 16px",color:C.text,maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{e.purpose}</td>
                  <td style={{padding:"14px 16px",color:C.text,fontWeight:600}}>{e.slotDisplay}</td>
                  <td style={{padding:"14px 16px"}}><span style={{padding:"4px 12px",borderRadius:20,fontSize:12,fontWeight:600,background:e.status==="waiting"?"#FFF5F0":e.status==="notified"?"#F0FFF7":"#F0F4FF",color:e.status==="waiting"?C.saffron:e.status==="notified"?C.green:C.navy,border:`1px solid ${e.status==="waiting"?"rgba(232,69,10,0.2)":e.status==="notified"?"rgba(10,124,62,0.2)":"rgba(13,27,62,0.1)"}`}}>{e.status.toUpperCase()}</span></td>
                </tr>))}</tbody>
              </table></div>
            </div>
          </>
        )}
        {admin.length===0&&!loading&&(<div style={{textAlign:"center",padding:"60px 20px",color:C.muted}}><div style={{fontSize:48,marginBottom:12}}>📋</div><div style={{fontSize:16}}>Select an office and city, then click "Load Bookings"</div></div>)}
      </div>
    </div>
  );

  return(
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Hind:wght@300;400;500;600&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        body{font-family:'Hind',sans-serif;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        input:focus{border-color:${C.saffron}!important;box-shadow:0 0 0 3px rgba(232,69,10,0.1)!important;}
        button:active{transform:scale(0.97)!important;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-thumb{background:${C.saffron};border-radius:2px;}
        html{scroll-behavior:smooth;}
      `}</style>
      <Navbar/>
      {toast&&<Toast msg={toast.msg} type={toast.type} onClose={()=>setToast(null)}/>}
      {page==="landing"&&<Landing/>}
      {page==="auth"&&<AuthPage/>}
      {page==="book"&&<BookingPage/>}
      {page==="admin"&&<AdminPage/>}
    </div>
  );
}

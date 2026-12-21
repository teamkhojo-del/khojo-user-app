import React,{useState,useEffect,useRef} from 'react'
import {Search, X, PanelLeft, RotateCcw, Maximize, Minimize, Mountain, Layers, Hand, LogIn, UserPlus, House, Compass, SquarePen, Bell, MessagesSquare, Store, Star, Users, UsersRound, UserRoundPlus, TentTree, ChartNoAxesColumn, Trophy, Medal, PlusCircle, MapPinned, Route, Zap, Map, NotebookTabs, WalletCards, BadgeCheck, UserRound, UserRoundPen, Settings, ShieldCheck, Coins, MessageCircle, Contact, ChevronDown, Menu, Wifi, Plane, MapPin} from 'lucide-react'

const groups=[
 ['Getting started',[
  ['splash','Splash',Mountain],['onboarding','Onboarding',Layers],['welcome','Welcome',Hand],['register','Register',UserPlus],['signin','Sign in',LogIn]]],
 ['Main app',[
  ['home','Home feed',House],['search','Discover',Compass],['createPost','Create post',SquarePen],['notifications','Notifications',Bell],['chats','Chats',MessagesSquare],['profile','Profile',UserRound]]],
 ['Travel',[
  ['myTripsTab','My trips',MapPinned],['quickTrip','Quick trip',Zap],['customTrip','Custom trip',Route],['tripSummary','Trip summary',NotebookTabs],['tripBookingsCheckout','Bookings & pay',WalletCards],['tripSuccess','Booking confirmed',BadgeCheck],['viewTrip','Trip details',Map]]],
 ['Community',[
  ['squads','Squads',Users],['createSquad','Create squad',UserRoundPlus],['weekendWarriors','Weekend Warriors',UsersRound],['himalayanNomads','Himalayan Nomads',TentTree],['createPoll','Create poll',ChartNoAxesColumn],['challengesTab','Challenges',Trophy],['createChallenge','Create challenge',PlusCircle],['loveExplorer','Challenge details',Medal],['chatThread','Conversation',MessageCircle],['chatInfo','Contact info',Contact]]],
 ['Local businesses',[['businessProfile','Local business',Store],['createReview','Write a review',Star]]],
 ['Account',[['editProfile','Edit profile',UserRoundPen],['profileSettings','Settings',Settings],['accountSettings','Account settings',ShieldCheck],['khojoCoins','Khojo coins',Coins]]]
] as const

// Keep the supplied square artwork intact. The viewBox trims only the empty
// margins. Over photographs, hide the flat purple matte at render time.
export function Logo({badge=false}){
 const id=React.useId().replace(/:/g,'')
 return <svg className="wordmark" role="img" aria-label="Khojo"
   viewBox={badge?'26 153 448 194':'42 172 416 156'} overflow="hidden">
   {!badge && <defs>
     <filter id={id} colorInterpolationFilters="sRGB">
       <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 4.5 0 0 -0.36"/>
     </filter>
   </defs>}
   <image href="photos/KhojoLogo.webp" width="500" height="500"
     filter={badge?undefined:'url(#'+id+')'}/>
 </svg>
}
function Platform({ios}){
 return ios?<svg width="17" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17 12.8c0-2.1 1.6-3.4 2.3-3.9-1.2-1.8-3.1-2.1-3.8-2.1-1.7-.2-3 1-3.9 1-.8 0-2.1-1-3.5-1-1.8 0-3.6 1.1-4.5 2.8-2 3.4-.5 8.4 1.3 10.9.9 1.2 1.9 2.6 3.2 2.5 1.3 0 1.8-.8 3.5-.8s2.2.8 3.6.8c1.4-.1 2.4-1.3 3.2-2.6 1-1.4 1.5-2.9 1.5-3-.1 0-2.9-1.1-2.9-4.6M15 5c.8-1 1.4-2.4 1.3-3.8-1.2.1-2.7.8-3.6 1.8-.8.9-1.5 2.3-1.3 3.7 1.3.1 2.7-.7 3.6-1.7"/></svg>:<svg width="19" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M1 18.5a11 11 0 0 1 22 0Z"/><path stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="M7 10 4.5 5M17 10l2.5-5"/><g fill="white"><circle cx="7" cy="14" r="1.15"/><circle cx="17" cy="14" r="1.15"/></g></svg>
}
const Terrain=React.memo(function Terrain(){
 return <div className="terrain" aria-hidden="true">
 <svg viewBox="0 0 1100 900" preserveAspectRatio="none" className="contours">
 {Array.from({length:30},(_,i)=><g key={i} fill="none" stroke="currentColor" strokeWidth="1.15">
 <path transform={'translate('+(-i*12)+' '+(-i*14)+')'} d="M-80 434C-16 322 80 412 117 258S275 195 295 65 460 3 473-112"/>
 <path transform={'translate('+(i*14)+' '+(i*14)+')'} d="M625 1050C624 876 769 922 810 798S892 714 945 624 1081 603 1182 398"/>
 </g>)}
 </svg>
 <svg viewBox="0 0 1100 900" preserveAspectRatio="none" className="routes">
 <path d="M-20 816C107 820 255 680 151 665C51 651 171 817 347 618S528 238 720 274S1005 263 941 214C877 164 853 306 1021 134" fill="none" stroke="#ab97d3" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
 </svg>
 <Plane className="airplane" size={42} fill="currentColor" strokeWidth={1.2}/>
 </div>
})

export function Studio({children,deviceOS,setDeviceOS,active,jump,restart}){
 const [query,setQuery]=useState('')
 const [collapsed,setCollapsed]=useState({})
 const [hidden,setHidden]=useState(false)
 const [drawer,setDrawer]=useState(false)
 const [focus,setFocus]=useState(false)
 const [confirm,setConfirm]=useState(false)
 const input=useRef<HTMLInputElement>(null)
 const nav=useRef<HTMLElement>(null)
 function toggle(){if(matchMedia('(max-width: 850px)').matches)setDrawer(v=>!v);else setHidden(v=>!v)}
 useEffect(()=>{
   const listener=(e:KeyboardEvent)=>{
    if(e.key==='Escape'){
     if(confirm)setConfirm(false);else if(query)setQuery('');else if(drawer)setDrawer(false);else setFocus(false)
    }
    if((e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes((e.target as HTMLElement).tagName))||((e.ctrlKey||e.metaKey)&&e.key==='k')){
      e.preventDefault();setHidden(false);setDrawer(matchMedia('(max-width: 850px)').matches);setFocus(false);requestAnimationFrame(()=>input.current?.focus())
    }
   };window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener)
 },[query,drawer,confirm])
 useEffect(()=>{
  if(query)return
  const item=nav.current?.querySelector('[aria-current=page]')
  if(item)item.scrollIntoView({block:'nearest'})
 },[active,hidden,drawer])
 const matches=groups.map(([name,items])=>[name,items.filter(([id,label])=>[label,id,name,id==='search'?'search':''].join(' ').toLowerCase().includes(query.trim().toLowerCase()))] as const).filter(([,items])=>items.length)
 function choose(id){setDrawer(false);setQuery('');setCollapsed(prev=>({...prev,[groups.find(g=>g[1].some(row=>row[0]===id))[0]]:false}));jump({id})}
 return <div className={'studio'+(hidden?' hide-sidebar':'')+(drawer?' drawer-open':'')+(focus?' focus-mode':'')}>
 <header className="toolbar">
  <div className="identity"><button className="toggle-side icon-control" aria-label="Toggle screens" onClick={toggle}><Menu size={20}/></button><Logo badge/><span>App prototype</span></div>
  <div className="platform">{['ios','android'].map(os=><button key={os} aria-pressed={deviceOS===os} onClick={()=>setDeviceOS(os)}><Platform ios={os==='ios'}/>{os==='ios'?'iOS':'Android'}</button>)}</div>
  <div className="tools"><button className="restart" onClick={()=>setConfirm(true)} title="Restart prototype" aria-label="Restart prototype"><RotateCcw size={17}/><span>Restart</span></button><button className="icon-control" onClick={()=>setFocus(true)} title="Focus mode" aria-label="Focus mode"><Maximize size={19}/></button></div>
 </header>
 {drawer&&<button aria-label="Dismiss screens" className="shade" onClick={()=>setDrawer(false)}/>}
 <aside className="sidebar">
  <div className="sidebar-top">
   <div className="sidebar-title"><h2>Screens</h2><button className="icon-control" onClick={toggle} title="Close screens" aria-label="Close screens"><PanelLeft size={18}/></button></div>
   <label className="find"><Search size={17}/><input ref={input} type="text" value={query} aria-label="Search screens" placeholder="Search screens" onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&matches.length)choose(matches[0][1][0][0])}}/>{query?<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={16}/></button>:<kbd>/</kbd>}</label>
  </div>
  <nav aria-label="Prototype screens" ref={nav}>
   {matches.map(([name,items])=><section key={name}>
    <button className="group-label" aria-expanded={!collapsed[name]||!!query} onClick={()=>{setCollapsed(v=>({...v,[name]:!v[name]}));setQuery('')}}>{name}<ChevronDown size={16}/></button>
    {(!collapsed[name]||query)&&items.map(([id,label,Icon])=><button className="screen-link" aria-current={active===id?'page':undefined} key={id} onClick={()=>choose(id)}><Icon size={18}/>{label}</button>)}
   </section>)}
   {!matches.length&&<div className="no-match">No matching screens<button onClick={()=>setQuery('')}>Clear search</button></div>}
  </nav>
 </aside>
 <main className="stage"><Terrain/>{children}</main>
 {focus&&<button className="exit-focus icon-control" aria-label="Exit focus mode" onClick={()=>setFocus(false)}><Minimize size={18}/></button>}
 {confirm&&<div className="modal-bg" onClick={()=>setConfirm(false)}><div role="dialog" aria-modal="true" aria-label="Restart prototype" className="confirmation" onClick={e=>e.stopPropagation()}>
 <h2>Restart prototype?</h2><p>Your changes in this session will be cleared and the splash screen will reopen.</p>
 <div><button autoFocus onClick={()=>setConfirm(false)}>Cancel</button><button onClick={restart}>Restart</button></div>
 </div></div>}
 </div>
}

import React, {useEffect, useRef, useState} from 'react'
import {
  ArrowLeft, CalendarDays, Camera, ChartNoAxesGantt, Check, ChevronRight, FileText,
  Image as ImageIcon, Images, ImagePlus, IndianRupee, MapPin, Mic, MicOff, Mountain,
  Paperclip, Pause, Phone, PhoneOff, Play, Plus, Send, Smile, Sparkles, Trash2,
  UserRound, Video, VideoOff, Volume2, VolumeX, X
} from 'lucide-react'

// Khojo's frontend-only chat controls. All outgoing messages go to the parent
// prototype's in-memory conversation, including the mock call history.
type Contact = {id:string;name:string;avatar?:string;handle:string}
type Item = {type:string;text:string;[key:string]:any}
const tools = [
  ['Gallery',Images,'#286ad6','#e7f0ff'],
  ['Location',MapPin,'#008969','#dff7ef'],
  ['Contact',UserRound,'#0983b6','#e1f4fc'],
  ['Document',FileText,'#7950ce','#f0e9ff'],
  ['Poll',ChartNoAxesGantt,'#bc7500','#fff1d5'],
  ['Payment',IndianRupee,'#008782','#d9f6f2'],
  ['Event',CalendarDays,'#db3974','#ffe7ef'],
  ['AI images',ImagePlus,'#5062cf','#e9ecff']
] as const
type Tool = typeof tools[number][0]
export type ChatPanel = Tool | 'attachments' | 'emoji' | 'photo' | 'voiceNote' | 'voiceCall' | 'videoCall' | ''
const pictures = [
  ['Himalayan sunrise','summit.webp'],
  ['Ocean escape','photo-1507525428034-b723cf961d3e.jpg'],
  ['Jaipur','photo-1477587458883-47145ed94245.jpg'],
  ['Valley trail','photo-1506744038136-46273834b3fb.jpg'],
  ['Snow peaks','photo-1464822759023-fed622ff2c3b.jpg'],
  ['Island lagoon','photo-1514282401047-d79a71a590e8.jpg'],
  ['Taj Mahal','photo-1524492412937-b28074a5d7da.jpg'],
  ['Camp in the hills','photo-1510798831971-661eb04b3739.jpg']
].map(([name,file])=>({name,url:'photos/'+file}))
const timecode=(seconds:number)=>[Math.floor(seconds/60),seconds%60].map(v=>String(v).padStart(2,'0')).join(':')
const locations=['Manali, Himachal Pradesh','Rishikesh, Uttarakhand','New Delhi, India','Jaipur, Rajasthan','Panjim, Goa']
const icons={Location:MapPin,Contact:UserRound,Document:FileText,Poll:ChartNoAxesGantt,Payment:IndianRupee,Event:CalendarDays,Call:Phone,Video:Video,Voice:Mic}
type Props = {
  panel:ChatPanel; change:(next:ChatPanel)=>void; send:(message:Item)=>void
  contacts:Contact[]; draft:string; setDraft:(v:string)=>void; quote?:string
  cancelReply:()=>void; notify:(text:string)=>void
}

export function CallButtons({start}:{start:(panel:ChatPanel)=>void}){
  return <div className="kc-call-buttons">
    <button aria-label="Video call" onClick={()=>start('videoCall')}><Video size={23}/></button>
    <button aria-label="Voice call" onClick={()=>start('voiceCall')}><Phone size={21}/></button>
  </div>
}

export function DemoCall({contact,video,end}:{contact:Contact;video:boolean;end:(item:Item)=>void}){
  const [seconds,setSeconds]=useState(-1)
  const [muted,setMuted]=useState(false)
  const [speaker,setSpeaker]=useState(video)
  const [camera,setCamera]=useState(video)
  useEffect(()=>{
    const id=setInterval(()=>setSeconds(s=>s+1),1000)
    return ()=>clearInterval(id)
  },[])
  const name=video?'Video call':'Voice call'
  return <section className="kc-call" role="dialog" aria-modal="true" aria-label={'Demo '+name.toLowerCase()}>
    <div className="kc-call-type">{video?<Video size={18}/>:<Phone size={17}/>} {name} · Demo</div>
    <div className="kc-person">
      {contact.avatar?<img src={contact.avatar} alt=""/>:<UserRound size={72}/>}
      <h2>{contact.name}</h2>
      <p>{seconds<0?'Calling…':timecode(seconds)}</p>
      <small>{[muted?'Muted':'',speaker?'Speaker on':'',video?(camera?'Camera on':'Camera off'):''].filter(Boolean).join(' · ')}</small>
    </div>
    <div className="kc-controls">
      <button aria-pressed={muted} onClick={()=>setMuted(!muted)}><span>{muted?<MicOff/>:<Mic/>}</span>{muted?'Unmute':'Mute'}</button>
      {video&&<button aria-pressed={!camera} onClick={()=>setCamera(!camera)}><span>{camera?<Video/>:<VideoOff/>}</span>Camera</button>}
      <button aria-pressed={speaker} onClick={()=>setSpeaker(!speaker)}><span>{speaker?<Volume2/>:<VolumeX/>}</span>Speaker</button>
      <button autoFocus className="kc-end" aria-label="End call" onClick={()=>end({type:'tool',kind:video?'Video':'Call',text:name,info:seconds<0?'Cancelled · Demo':timecode(seconds)+' · Demo'})}><span><PhoneOff/></span>End</button>
    </div>
  </section>
}

function VoiceDemo({send,cancel}:{send:(m:Item)=>void;cancel:()=>void}){
  const [seconds,setSeconds]=useState(0)
  useEffect(()=>{
    const id=setInterval(()=>setSeconds(s=>s+1),1000)
    return ()=>clearInterval(id)
  },[])
  return <div className="kc-record">
    <button type="button" aria-label="Discard voice note" onClick={cancel}><Trash2 size={20}/></button>
    <span>● Voice note · Demo</span><time>{timecode(seconds)}</time>
    <button type="button" aria-label="Send demo voice note" className="kc-primary" onClick={()=>send({type:'tool',kind:'Voice',text:'Voice note',duration:Math.max(1,seconds),info:'Demo'})}><Send size={18}/></button>
  </div>
}

export function ToolMessage({item,update}:{item:Item;update:(patch:Partial<Item>)=>void}){
  const Icon=icons[item.kind]||FileText
  const [play,setPlay]=useState(false)
  const [elapsed,setElapsed]=useState(0)
  useEffect(()=>{
    if(!play)return
    const id=setInterval(()=>setElapsed(s=>s+1),1000)
    return ()=>clearInterval(id)
  },[play])
  useEffect(()=>{if(play&&elapsed>=item.duration){setPlay(false);setElapsed(0)}},[elapsed,item.duration,play])
  return <div className="kc-card">
    <div><span>{item.avatar?<img src={item.avatar} alt=""/>:<Icon size={20}/>}</span>
      <div><strong>{item.text}</strong>{item.info&&<small>{item.info}</small>}</div>
    </div>
    {item.options?.map((option:string,i:number)=><button key={i} aria-pressed={item.vote===i}
      onClick={e=>{e.stopPropagation();update({vote:item.vote===i?null:i})}}>
      {item.vote===i?<Check size={16}/>:<span className="kc-radio"/>}{option}<b>{item.vote===i?1:0}</b>
    </button>)}
    {item.kind==='Event'&&<button aria-pressed={!!item.going} onClick={e=>{e.stopPropagation();update({going:!item.going})}}>
      {item.going?<Check size={16}/>:<Plus size={16}/>}{item.going?'Going':'RSVP'}</button>}
    {item.kind==='Voice'&&<button onClick={e=>{e.stopPropagation();setPlay(!play)}} aria-label={play?'Pause demo':'Play demo'}>
      {play?<Pause size={16}/>:<Play size={16}/>}<progress max={item.duration} value={elapsed}/>{timecode(item.duration-elapsed)}
    </button>}
    <time>{item.time}</time>
  </div>
}

export function ChatComposer({panel,change,send,contacts,draft,setDraft,quote,cancelReply,notify}:Props){
  const [photo,setPhoto]=useState(pictures[0])
  const [text,setText]=useState('')
  const [options,setOptions]=useState(['',''])
  const [date,setDate]=useState('')
  const [doc,setDoc]=useState<File|null>(null)
  const [contact,setContact]=useState<Contact|null>(null)
  const [amount,setAmount]=useState('')
  const [sample,setSample]=useState(-1)
  const [previous,setPrevious]=useState<ChatPanel>('attachments')
  const files=useRef<HTMLInputElement>(null)
  const camera=useRef<HTMLInputElement>(null)
  const documentInput=useRef<HTMLInputElement>(null)
  const startY=useRef<number|null>(null)
  const active=panel && !['videoCall','voiceCall','voiceNote'].includes(panel)
  const primary=panel==='attachments'
  const scroll=useRef<HTMLDivElement>(null)
  useEffect(()=>{if(scroll.current)scroll.current.scrollTop=0},[panel])
  const back=()=>change(primary||panel==='emoji'?'':panel==='photo'?previous:'attachments')
  function select(tool:Tool){
    setText('');setDate('');setDoc(null);setOptions(['','']);setAmount('');setSample(-1);setContact(null)
    change(tool)
  }
  function showPhoto(value:typeof photo,from:ChatPanel){
    setPhoto(value);setPrevious(from);change('photo')
  }
  function chooseImage(e:React.ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0];e.target.value=''
    if(!file)return
    if(!/^image\/(jpeg|png|webp|avif|gif)$/.test(file.type)||file.size>15000000){notify('Choose an image under 15 MB');return}
    const reader=new FileReader()
    reader.onload=()=>{
      const img=new Image()
      img.onload=()=>showPhoto({name:file.name,url:img.src},panel==='Gallery'?'Gallery':'attachments')
      img.onerror=()=>notify('Could not open this image')
      img.src=String(reader.result)
    }
    reader.onerror=()=>notify('Could not read this file')
    reader.readAsDataURL(file)
  }
  const field=(placeholder:string)=><input aria-label={placeholder} value={text} placeholder={placeholder}
    maxLength={140} onChange={e=>setText(e.target.value)}/>
  const action=(label:string,valid:boolean,item:Item)=><button type="button" disabled={!valid} className="kc-submit" onClick={()=>send(item)}>{label}<Send size={16}/></button>
  const grid=<div className="kc-gallery">{pictures.map(p=>
    <button key={p.name} aria-label={'Preview '+p.name} onClick={()=>showPhoto(p,panel)}><img src={p.url} alt=""/></button>)}</div>
  const trip=<button className="kc-choice" onClick={()=>send({type:'trip',text:'Manali Moments',location:'Manali, Himachal Pradesh',title:'Manali Moments',tags:['Adventure','Nature'],duration:'3D/2N',imageUrl:pictures[4].url})}>
    <Mountain size={19}/>Share Manali trip card<ChevronRight size={17}/></button>
  const value=text.trim()
  const filteredOptions=options.map(o=>o.trim()).filter(Boolean)
  const validPoll=!!value&&filteredOptions.length>=2&&new Set(filteredOptions.map(o=>o.toLowerCase())).size===filteredOptions.length
  const openFiles=(ref:React.RefObject<HTMLInputElement>)=>ref.current?.click()
  return <>
    <div className={'kc-composer'+(active?' kc-open':'')}>
      <input hidden ref={files} type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={chooseImage}/>
      <input hidden ref={camera} type="file" accept="image/*" capture="environment" onChange={chooseImage}/>
      <input hidden ref={documentInput} type="file" accept="application/pdf,text/plain,text/csv" onChange={e=>{setDoc(e.target.files?.[0]||null);e.target.value=''}}/>
      {quote&&<div className="kc-quote"><span>Replying to {quote}</span><button aria-label="Cancel reply" onClick={cancelReply}><X size={17}/></button></div>}
      {panel==='voiceNote'?<VoiceDemo send={send} cancel={()=>change('')}/>:
      <form onSubmit={e=>{e.preventDefault();if(draft.trim())send({type:'text',text:draft.trim(),quote})}}>
        <div className="kc-field">
          <button type="button" aria-label="Emojis" aria-expanded={panel==='emoji'} onClick={()=>change(panel==='emoji'?'':'emoji')}><Smile size={20}/></button>
          <input aria-label="Type a message" placeholder="Message" autoComplete="off" value={draft} onFocus={()=>change('')} onChange={e=>setDraft(e.target.value)}/>
          <button type="button" aria-label="Attachments" aria-expanded={!!active&&panel!=='emoji'} onClick={()=>change(active&&panel!=='emoji'?'':'attachments')}><Paperclip size={20}/></button>
          {!draft&&<><button type="button" aria-label="Payment request" onClick={()=>select('Payment')}><IndianRupee size={17} className="kc-rupee"/></button>
          <button type="button" aria-label="Camera or photo" onClick={()=>openFiles(camera)}><Camera size={20}/></button></>}
        </div>
        {draft.trim()?<button className="kc-primary" type="submit" aria-label="Send message"><Send size={20}/></button>:
          <button className="kc-primary" type="button" aria-label="Demo voice note" onClick={()=>change('voiceNote')}><Mic size={21}/></button>}
      </form>}
    </div>
    {active&&<section className={'kc-panel'+(primary?' kc-main':'')} aria-label="Chat attachments">
      <div className="kc-grip" onClick={()=>change('')} onPointerDown={e=>{startY.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}}
        onPointerUp={e=>{if(startY.current!==null&&e.clientY-startY.current>40)change('');startY.current=null}}>
        <button type="button" aria-label="Close attachments"/>
      </div>
      {!primary&&<div className="kc-heading"><button aria-label="Back to attachments" onClick={back}><ArrowLeft size={20}/></button>
        <strong>{panel==='photo'?'Send photo':panel==='emoji'?'Emoji':panel}</strong>
        <button aria-label="Dismiss panel" onClick={()=>change('')}><X size={19}/></button></div>}
      <div ref={scroll} className="kc-scroll">
        {primary&&<><div className="kc-tools">
          {tools.map(([label,Icon,ink,bg])=><button key={label} onClick={()=>select(label)}>
            <span style={{backgroundColor:bg,color:ink}}><Icon size={22} strokeWidth={2.35}/></span>{label}
          </button>)}
        </div>{grid}</>}
        {panel==='emoji'&&<div className="kc-emoji">{'😀 😍 😂 🥹 👋 🙏 👍 🙌 ❤️ 🔥 🏔️ 🌴 ✈️ 🎒 📸 🏕️ ☕ 🍕 🎉 🌊 🌅 🥳 🛵 🌏'.split(' ').map(emoji=>
          <button key={emoji} onClick={()=>setDraft(draft+emoji)}>{emoji}</button>)}</div>}
        {panel==='Gallery'&&<><button className="kc-choice" onClick={()=>openFiles(files)}><ImageIcon size={20}/>Choose from device<ChevronRight size={18}/></button>{grid}</>}
        {panel==='photo'&&<div className="kc-form"><img className="kc-preview" src={photo.url} alt={photo.name}/>
          {action('Send photo',true,{type:'image',text:'Photo',imageUrl:photo.url})}</div>}
        {panel==='Location'&&<div className="kc-form">{field('Search or enter a place')}
          {value&&action('Share place',true,{type:'tool',kind:'Location',text:value,info:'Shared location'})}
          {!value&&trip}
          {locations.filter(p=>p.toLowerCase().includes(value.toLowerCase())).map(place=><button className="kc-choice" key={place} onClick={()=>setText(place)}><MapPin size={18}/>{place}<ChevronRight size={16}/></button>)}
        </div>}
        {panel==='Contact'&&<div className="kc-form">{field('Search contacts')}
          {contact&&action('Share '+contact.name,true,{type:'tool',kind:'Contact',text:contact.name,info:contact.handle,avatar:contact.avatar})}
          {contacts.filter(c=>c.name.toLowerCase().includes(value.toLowerCase())).map(c=>
            <button key={c.id} className="kc-choice" onClick={()=>setContact(c)}>
              {c.avatar?<img alt="" src={c.avatar}/>:<UserRound size={19}/>}{c.name}{contact?.id===c.id?<Check size={19}/>:<ChevronRight size={17}/>}
            </button>)}
          {!contacts.some(c=>c.name.toLowerCase().includes(value.toLowerCase()))&&<small>No contacts found</small>}
        </div>}
        {panel==='Document'&&<div className="kc-form">
          <button className="kc-choice" onClick={()=>openFiles(documentInput)}><FileText size={20}/>{doc?.name||'Choose a PDF, text or CSV file'}<ChevronRight size={18}/></button>
          <small>This demo shares the file name and size only.</small>
          {doc&&action('Share document card',true,{type:'tool',kind:'Document',text:doc.name,info:Math.ceil(doc.size/1024)+' KB · Demo'})}
        </div>}
        {panel==='Poll'&&<div className="kc-form">
          {field('Ask a question')}
          {options.map((o,i)=><input key={i} aria-label={'Option '+(i+1)} placeholder={'Option '+(i+1)} value={o} maxLength={64}
            onChange={e=>setOptions(options.map((v,j)=>i===j?e.target.value:v))}/>)}
          {options.length<5&&<button className="kc-add" onClick={()=>setOptions([...options,''])}><Plus size={16}/>Add option</button>}
          {action('Send poll',validPoll,{type:'tool',kind:'Poll',text:value,info:'Choose one',options:filteredOptions})}
        </div>}
        {panel==='Payment'&&<div className="kc-form">
          <small>Demo request for a trip expense. No money will move.</small>
          <input type="number" min="0.01" step="0.01" placeholder="Amount in ₹" aria-label="Amount in rupees" value={amount} onChange={e=>setAmount(e.target.value)}/>
          {field('What is it for?')}
          {action('Send demo request',Number(amount)>0&&/^\d{1,8}(\.\d{1,2})?$/.test(amount),{type:'tool',kind:'Payment',text:'₹'+Number(amount).toLocaleString('en-IN')+' requested',info:(value||'Trip expense')+' · Demo'})}
        </div>}
        {panel==='Event'&&<div className="kc-form">
          {field('Event name')}<label>Date and time<input type="datetime-local" aria-label="Date and time" value={date} onChange={e=>setDate(e.target.value)}/></label>
          {action('Share event',!!value&&!!date,{type:'tool',kind:'Event',text:value,info:date?new Date(date).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}):''})}
        </div>}
        {panel==='AI images'&&<div className="kc-form">
          <small>Demo using sample travel images from Khojo.</small>
          {field('Describe a travel scene')}
          <button className="kc-add" disabled={!value} onClick={()=>setSample(sample<0?(/beach|sea|island/i.test(value)?1:/palace|jaipur/i.test(value)?2:0):(sample+1)%pictures.length)}><Sparkles size={16}/>{sample<0?'Preview sample':'Try another'}</button>
          {sample>=0&&<><img className="kc-preview" src={pictures[sample].url} alt={pictures[sample].name}/>
            {action('Send sample',!!value,{type:'image',text:'Image demo · '+value,imageUrl:pictures[sample].url,duration:'Demo'})}</>}
        </div>}
      </div>
    </section>}
  </>
}

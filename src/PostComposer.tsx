import React,{useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,Bookmark,Camera,Check,ChevronLeft,ChevronRight,Copy,
  Hash,ImagePlus,Images,Luggage,MapPin,Paperclip,Plus,Search,Send,SlidersHorizontal,
  Trash2,UserRoundPlus,X} from 'lucide-react'

type Person={name:string;handle:string;avatar?:string}
export type TripLink={id:string;title:string;location:string;duration:string;image:string}
type Photo={url:string;name:string;filter:string}
export type PostDraft={
  id:string;samplePreview?:boolean; title:string;caption:string;photos:Photo[];place:string;people:string[];topics:string[];trip?:TripLink
}
type Props={
  draft:PostDraft;setDraft:(d:PostDraft)=>void
  drafts:PostDraft[];setDrafts:(d:PostDraft[])=>void
  user:{name:string;handle:string;avatarUrl:string}
  contacts:Person[];trips:TripLink[]
  publish:(d:PostDraft)=>Promise<void>;leave:()=>void;notify:(s:string)=>void
}

const samples=[
  ['Taj Mahal','photo-1524492412937-b28074a5d7da.jpg'],
  ['Sunrise on the beach','photo-1507525428034-b723cf961d3e.jpg'],
  ['Golden fields','photo-1500382017468-9049fed747ef.jpg'],
  ['City streets','photo-1570168007204-dfb528c6958f.jpg'],
  ['Himalayan sunrise','summit.webp'],
  ['Island lagoon','photo-1514282401047-d79a71a590e8.jpg'],
  ['Hawa Mahal','photo-1477587458883-47145ed94245.jpg'],
  ['Mountain lake','photo-1506744038136-46273834b3fb.jpg'],
  ['Desert dunes','photo-1509316785289-025f5b846b35.jpg'],
  ['Snow peaks','photo-1464822759023-fed622ff2c3b.jpg'],
  ['Backwaters','photo-1593693397690-362cb9666fc2.jpg'],
  ['Mountain camp','photo-1510798831971-661eb04b3739.jpg']
].map(([name,file])=>({name,url:'photos/'+file,filter:'none'}))
const filters=[
  ['Original','none'],['Warm','sepia(.22) saturate(1.34) brightness(1.04)'],
  ['Vivid','saturate(1.65) contrast(1.10)'],['Film','sepia(.16) contrast(.87) saturate(.83)'],
  ['Mono','grayscale(1) contrast(1.13)']
]
const topics=['Adventure','Culture','Food','Nature','Photography','Shopping','History','Wildlife']
const places=['Taj Mahal, Agra','Jaipur, Rajasthan','Goa, India','Manali, Himachal Pradesh','Rishikesh, Uttarakhand','New Delhi, India']
const panels={attach:'Add to your post',editor:'Edit photo',location:'Add location',tags:'Tag travellers',topics:'Add topics',trips:'Attach a trip',drafts:'Drafts',exit:'Save this post?',gallery:'Choose photos'}
type Panel=keyof typeof panels|''
const limit=10
export function emptyPost(withSamples=false):PostDraft{
  return {id:'draft-'+Date.now(),title:'',caption:'',place:'',people:[],topics:[],samplePreview:withSamples,photos:withSamples?samples.slice(0,4):[]}
}
function toggle(a:string[],item:string){return a.includes(item)?a.filter(x=>x!==item):[...a,item]}

export default function PostComposer({draft:d,setDraft,drafts,setDrafts,user,contacts,trips,publish,leave,notify}:Props){
  const [current,setCurrent]=useState(0)
  const [panel,setPanel]=useState<Panel>('')
  const [query,setQuery]=useState('')
  const [selection,setSelection]=useState<string[]>([])
  const [busy,setBusy]=useState(false)
  const [look,setLook]=useState('none')
  const [dirty,setDirty]=useState(false)
  const [showCaption,setShowCaption]=useState(false)
  const picker=useRef<HTMLInputElement>(null)
  const camera=useRef<HTMLInputElement>(null)
  const slides=useRef<HTMLDivElement>(null)
  const thumbs=useRef<HTMLDivElement>(null)
  const modal=useRef<HTMLElement>(null)
  const top=useRef<HTMLDivElement>(null)
  const alive=useRef(true)
  useEffect(()=>{alive.current=true;return ()=>{alive.current=false}},[])
  const slideIndex=useRef(current)
  slideIndex.current=current
  const active=d.photos[current]
  const patch=(values:Partial<PostDraft>)=>{setDraft({...d,...values,...(values.photos?{samplePreview:false}:{})});setDirty(true)}
  const close=()=>setPanel('')
  const open=(next:Panel)=>{
    setQuery(next==='location'?d.place:'')
    setSelection(next==='tags'?d.people:next==='topics'?d.topics:[])
    setLook(active?.filter||'none');setPanel(next)
  }
  function back(){
    if(busy)return
    if(panel){close();return}
    if(dirty)open('exit');else leave()
  }
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      if(e.key==='Escape'){e.stopImmediatePropagation();back()}
    }
    window.addEventListener('keydown',key,true)
    return ()=>window.removeEventListener('keydown',key,true)
  })
  useEffect(()=>{
    if(!panel)return
    const origin=document.activeElement as HTMLElement
    modal.current?.focus({preventScroll:true})
    return ()=>origin?.focus?.({preventScroll:true})
  },[panel])
  function focusPhoto(i:number){
    setCurrent(i)
    requestAnimationFrame(()=>{
      const node=slides.current
      if(node)node.scrollTo({left:node.clientWidth*i,behavior:'auto'})
    })
  }
  useEffect(()=>{
    const bar=thumbs.current
    const target=bar?.children[current] as HTMLElement
    if(bar&&target) bar.scrollLeft=target.offsetLeft-(bar.clientWidth-target.offsetWidth)/2
  },[current,d.photos.length])
  useEffect(()=>{
    if(!slides.current)return
    const el=slides.current
    let width=el.clientWidth
    const ro=new ResizeObserver(()=>{
      if(el.clientWidth===width||!el.clientWidth)return
      width=el.clientWidth
      el.scrollLeft=slideIndex.current*width
    })
    ro.observe(slides.current)
    return ()=>ro.disconnect()
  },[d.photos.length])
  function add(items:Photo[],existing=d.photos){
    const room=limit-existing.length
    if(!room){notify('Remove a photo to add another. Limit 10.');return}
    if(!items.length)return
    patch({photos:[...existing,...items.slice(0,room)]})
    focusPhoto(existing.length);close()
    if(items.length>room)notify('Added up to the 10-photo limit')
  }
  async function pick(e:React.ChangeEvent<HTMLInputElement>){
    const files=Array.from(e.target.files||[])
    e.target.value=''
    if(!files.length||busy)return
    const existing=d.samplePreview?[]:d.photos
    close()
    setBusy(true)
    const selected:Photo[]=[]
    for(const file of files){
      if(!alive.current||selected.length>=limit-existing.length)break
      if(!/^image\/(jpeg|png|webp|avif|heic|heif)$/i.test(file.type))continue
      const url=URL.createObjectURL(file)
      const probe=new Image()
      probe.src=url
      try{await probe.decode();selected.push({url,name:file.name,filter:'none'})}
      catch{URL.revokeObjectURL(url)}
    }
    if(!alive.current){selected.forEach(p=>URL.revokeObjectURL(p.url));return}
    setBusy(false);add(selected,existing)
    if(selected.length<files.length)notify('Some photos were unsupported or exceeded the 10-photo limit.')
  }
  function edit(position=current){
    const photos=d.photos.slice()
    photos.splice(current,1)
    if(position>=0)photos.splice(position,0,{...active,filter:look})
    patch({photos});close()
    focusPhoto(position<0?Math.max(0,Math.min(current,photos.length-1)):position)
  }
  function save(){
    setDrafts([d,...drafts.filter(x=>x.id!==d.id)])
    setDraft(emptyPost());setDirty(false);leave();notify('Draft saved for this session')
  }
  function restore(item:PostDraft){
    if(dirty&&d.id===item.id){close();return}
    if(dirty&&d.id!==item.id)setDrafts([d,...drafts.filter(x=>x.id!==d.id)])
    setDraft(item);setDirty(false);close();focusPhoto(0);top.current?.scrollTo(0,0)
  }
  const q=query.trim().toLowerCase()
  const match=(s:string)=>s.toLowerCase().includes(q)
  const search=(text:string)=><label className="pc-search"><Search size={18}/><input aria-label={text} placeholder={text} value={query} onChange={e=>setQuery(e.target.value)}/>
    {query&&<button aria-label="Clear search" onClick={()=>setQuery('')}><X size={16}/></button>}</label>
  const done=(action:()=>void,label='Done',disabled=false)=><button className="pc-main" disabled={disabled} onClick={action}>{label}</button>
  const row=(key:Panel,icon:React.ReactNode,title:string,value='')=><button className="pc-row" onClick={()=>open(key)}>
    {icon}<span>{title}</span><small>{value}</small><ChevronRight size={17}/></button>
  const full=d.photos.length>=limit
  const device=()=>{if(full){notify('Remove a photo to add another. Limit 10.');return}picker.current?.click()}
  return <section className="pc" aria-label="Post composer" aria-busy={busy}>
    {busy&&<div className="pc-loading" role="status">Working…</div>}
    <input hidden type="file" ref={camera} capture="environment" accept="image/*" onChange={pick}/>
    <input hidden type="file" ref={picker} multiple accept="image/jpeg,image/png,image/webp,image/avif" onChange={pick}/>
    <header>
      <button aria-label="Back to Home" onClick={back}><ChevronLeft size={26}/></button>
      <h1>Create post</h1>
      <button onClick={()=>open('drafts')}>Drafts{drafts.length?' ('+drafts.length+')':''}</button>
    </header>
    <div ref={top} className="pc-body">
      <div className="pc-author">
        <img src={user.avatarUrl} alt=""/><div><strong>{user.name}</strong><small>{user.handle}</small></div>
        <button aria-label="Attach photos or trip" title="Attachments" onClick={()=>open('attach')}><Paperclip size={21}/></button>
        <button aria-label="Camera" title="Camera" onClick={()=>full?notify('Remove a photo to add another. Limit 10.'):camera.current?.click()}><Camera size={22}/></button>
      </div>
      {d.photos.length>0?<><div className="pc-preview">
        <div className="pc-slides" ref={slides} onScroll={e=>{
          const el=e.currentTarget
          if(el.clientWidth)setCurrent(Math.max(0,Math.min(d.photos.length-1,Math.round(el.scrollLeft/el.clientWidth))))
        }}>
          {d.photos.map((p,i)=><img key={p.url+i} src={p.url} style={{filter:p.filter}} alt={p.name}/>)}
        </div>
        <span className="pc-number"><Copy size={13}/>{current+1} / {d.photos.length}</span>
        <button className="pc-edit" onClick={()=>open('editor')}><SlidersHorizontal size={15}/>Edit</button>
        <button className="pc-delete" aria-label="Remove photo" onClick={()=>edit(-1)}><Trash2 size={17}/></button>
      </div>
      <div className="pc-strip">
        <div ref={thumbs} className="pc-thumbs">
          {d.photos.map((p,i)=><button key={p.url+i} aria-label={'Photo '+(i+1)+', '+p.name} aria-pressed={i===current} onClick={()=>focusPhoto(i)}>
            <img src={p.url} style={{filter:p.filter}} alt=""/></button>)}
        </div>
        {!full&&<button className="pc-plus" aria-label="Add photos" onClick={()=>open('gallery')}><Plus size={22}/></button>}
      </div></>:<button className="pc-empty" onClick={()=>open('gallery')}><ImagePlus size={34}/><strong>Add photos</strong><small>Choose up to 10 photos</small></button>}
      <div className="pc-copy">
        <input aria-label="Post title" placeholder="Add a title" maxLength={100} value={d.title} onChange={e=>patch({title:e.target.value})}/>
        <textarea aria-label="Caption" placeholder="Write a caption…" rows={2} value={d.caption} maxLength={2200}
          onFocus={()=>setShowCaption(true)} onBlur={()=>setShowCaption(false)} onChange={e=>patch({caption:e.target.value})}/>
        {(showCaption||d.caption.length>0)&&<small>{d.caption.length}/2,200</small>}
      </div>
      <div className="pc-details">
        {row('location',<MapPin/>,d.place?'Location':'Add location',d.place)}
        {row('tags',<UserRoundPlus/>,'Tag travellers',d.people.join(', '))}
        {row('topics',<Hash/>,'Topics',d.topics.join(', ')||'Choose topics')}
        {d.trip&&row('trips',<Luggage/>,'Trip',d.trip.title)}
      </div>
    </div>
    <footer>
      <button className="pc-main" disabled={!d.photos.length||busy} onClick={async()=>{setBusy(true);try{await publish(d)}finally{setBusy(false)}}}>
        {busy?'Working…':<><Send size={18}/>Share post</>}
      </button>
    </footer>
    {panel&&<div className="overlay pc-shade" onClick={close}>
      <section className="pc-sheet" role="dialog" aria-modal="true" aria-label={panels[panel]} tabIndex={-1} ref={modal} onClick={e=>e.stopPropagation()}
        onKeyDown={e=>{
          if(e.key!=='Tab')return
          const items=modal.current.querySelectorAll<HTMLElement>('button:not(:disabled),input')
          const a=items[0],b=items[items.length-1]
          if(e.shiftKey&&(e.target===a||e.target===modal.current)){e.preventDefault();b.focus()}
          else if(!e.shiftKey&&e.target===b){e.preventDefault();a.focus()}
        }}>
        <div className="pc-head"><h2>{panels[panel]}</h2><button aria-label="Close panel" onClick={close}><X size={20}/></button></div>
        <div className="pc-inner">
        {panel==='attach'&&<>
          <div className="pc-actions">
            <button disabled={full} onClick={device}><span><ImagePlus/></span>Device</button>
            <button disabled={full} onClick={()=>open('gallery')}><span><Images/></span>Gallery</button>
            <button onClick={()=>open('trips')}><span><Luggage/></span>My trips</button>
            <button onClick={()=>open('location')}><span><MapPin/></span>Location</button>
          </div>
          {full?<p>10 photos selected. Remove one to add another.</p>:<>
          <h3>Travel photos</h3>
          <div className="pc-gallery">{samples.filter(p=>!d.photos.some(i=>i.url===p.url)).slice(0,6).map(p=>
            <button key={p.url} aria-label={'Attach '+p.name} onClick={()=>add([p])}><img src={p.url} alt=""/></button>)}</div></>}
        </>}
        {panel==='gallery'&&<>
          <button className="pc-line" onClick={device}><ImagePlus/>Choose from device<ChevronRight size={18}/></button>
          <div className="pc-gallery">{samples.map(p=>{
            const attached=d.photos.some(i=>i.url===p.url)
            const chosen=selection.indexOf(p.url)
            return <button key={p.url} disabled={attached||(selection.length+d.photos.length>=limit&&chosen<0)} aria-label={p.name}
              aria-pressed={chosen>=0||attached} onClick={()=>setSelection(toggle(selection,p.url))}>
              <img src={p.url} alt=""/>{(attached||chosen>=0)&&<b>{attached?<Check size={13}/>:chosen+1}</b>}</button>
          })}</div>
        </>}
        {panel==='editor'&&active&&<>
          <img className="pc-edit-preview" src={active.url} alt={active.name} style={{filter:look}}/>
          <div className="pc-filters">{filters.map(([name,style])=><button key={name} aria-pressed={look===style} onClick={()=>setLook(style)}>
            <img src={active.url} style={{filter:style}} alt=""/>{name}</button>)}</div>
          <div className="pc-order">
            <button disabled={current===0} aria-label="Move photo left" onClick={()=>edit(current-1)}><ArrowLeft size={19}/></button>
            <button disabled={current===0} onClick={()=>edit(0)}>{current===0?'Cover photo':'Make cover'}</button>
            <button disabled={current===d.photos.length-1} aria-label="Move photo right" onClick={()=>edit(current+1)}><ArrowRight size={19}/></button>
          </div>
        </>}
        {panel==='location'&&<>
          {search('Search or enter a location')}
          {query.trim()&&<button className="pc-line" onClick={()=>{patch({place:query.trim().slice(0,80)});close()}}><MapPin/>Use “{query.trim().slice(0,80)}”</button>}
          {places.filter(match).map(place=><button key={place} className="pc-line" onClick={()=>{patch({place});close()}}><MapPin/>{place}</button>)}
          {d.place&&<button className="pc-line" onClick={()=>{patch({place:''});close()}}><Trash2/>Remove location</button>}
        </>}
        {panel==='tags'&&<>
          {search('Search travellers')}
          {contacts.filter(c=>match(c.name+' '+c.handle)).map(c=><button key={c.handle} className="pc-line" aria-pressed={selection.includes(c.handle)} onClick={()=>setSelection(toggle(selection,c.handle))}>
            <img src={c.avatar} alt=""/><span>{c.name}<small>{c.handle}</small></span>{selection.includes(c.handle)?<Check/>:<Plus/>}</button>)}
          {!contacts.some(c=>match(c.name+' '+c.handle))&&<p>No matching travellers</p>}
        </>}
        {panel==='topics'&&<div className="pc-topics">{topics.map(name=><button key={name} aria-pressed={selection.includes(name)} onClick={()=>setSelection(toggle(selection,name))}>
          {selection.includes(name)&&<Check size={15}/>}{name}</button>)}</div>}
        {panel==='trips'&&<>
          {trips.map(t=><button key={t.id} className="pc-line" onClick={()=>{patch({trip:t,place:d.place||t.location});close()}}>
            <img src={t.image} alt=""/><span>{t.title}<small>{t.location} · {t.duration}</small></span>{d.trip?.id===t.id?<Check/>:<Plus/>}</button>)}
          {d.trip&&<button className="pc-line" onClick={()=>{patch({trip:undefined});close()}}><Trash2/>Remove trip</button>}
        </>}
        {panel==='drafts'&&<>
          <button className="pc-line" onClick={save} disabled={busy||(!d.photos.length&&!d.title&&!d.caption&&!d.trip&&!d.place&&!d.topics.length&&!d.people.length)}><Bookmark/>Save current draft</button>
          <h3>Saved this session</h3>
          {!drafts.length&&<p>Your saved drafts will appear here.</p>}
          {drafts.map(item=><div key={item.id} className="pc-saved">
            <button className="pc-line" onClick={()=>restore(item)}>{item.photos[0]&&<img src={item.photos[0].url} alt=""/>}
              <span>{item.title||item.caption.slice(0,28)||'Untitled post'}<small>{item.photos.length} {item.photos.length===1?'photo':'photos'}</small></span></button>
            <button aria-label="Delete draft" onClick={()=>setDrafts(drafts.filter(x=>x.id!==item.id))}><Trash2 size={18}/></button>
          </div>)}
        </>}
        {panel==='exit'&&<>
          {done(save,'Save draft')}
          <button className="pc-center" onClick={close}>Continue editing</button>
          <button className="pc-center pc-danger" onClick={()=>{setDraft(emptyPost());leave()}}>Discard changes</button>
        </>}
        </div>
        {panel==='topics'&&done(()=>{patch({topics:selection});close()})}
        {panel==='tags'&&done(()=>{patch({people:selection});close()})}
        {panel==='editor'&&done(()=>edit())}
        {panel==='gallery'&&done(()=>add(selection.map(url=>samples.find(p=>p.url===url))),'Add photos'+(selection.length?' ('+selection.length+')':''),!selection.length||busy)}
      </section>
    </div>}
  </section>
}

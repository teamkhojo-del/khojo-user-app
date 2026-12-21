import React, {useEffect, useRef, useState} from 'react'
import {ArrowUp, Check, Copy, Heart, Link2, PlusCircle, Search, Send, Users, X} from 'lucide-react'

export type Story = {
  id: string | number
  name: string
  photo: string
  caption: string
  location: string
  avatar: string
  originalAuthor?: string
}
type Recipient = {id:string; name:string; handle:string; avatar?:string}
type ViewerProps = {
  story: Story
  liked: boolean
  recipients: Recipient[]
  link?: string
  onLike: () => void
  onClose: () => void
  onReply: (text:string) => boolean
  onShare: (ids:string[]) => void
  onRepost: () => void
  notify: (text:string) => void
}

export default function StoryViewer(props: ViewerProps) {
  const {story, liked, recipients, link, onClose, notify} = props
  const [draft, setDraft] = useState('')
  const [sharing, setSharing] = useState(false)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [manualCopy, setManualCopy] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const shareButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const sheetClose = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const own = story.name === 'You'
  const filtered = recipients.filter(c =>
    (c.name+' '+c.handle).toLowerCase().includes(query.trim().toLowerCase()))
  const copyValue = link || [story.location, story.caption].filter(Boolean).join(' · ')

  function dismissShare(){
    setSharing(false)
    setSelected([])
    setQuery('')
    setManualCopy(false)
    requestAnimationFrame(()=>shareButton.current?.focus({preventScroll:true}))
  }
  function dismissStory(){
    if (document.activeElement === input.current) input.current?.blur()
    else onClose()
  }
  useEffect(()=>{
    const previous = document.activeElement as HTMLElement
    closeButton.current?.focus({preventScroll:true})
    return ()=>previous?.focus?.({preventScroll:true})
  },[])
  useEffect(()=>{
    if(sharing) sheetClose.current?.focus({preventScroll:true})
  },[sharing])
  function keys(e:React.KeyboardEvent){
    if(e.key==='Escape'){
      e.preventDefault()
      e.stopPropagation()
      if(sharing) dismissShare()
      else dismissStory()
    }
    if(e.key==='Tab'){
      const root = sharing ? dialog.current.querySelector('.story-sheet') : dialog.current
      const items = root.querySelectorAll<HTMLElement>('button:not(:disabled),input')
      const first=items[0], last=items[items.length-1]
      if(e.shiftKey && document.activeElement===first) {e.preventDefault();last.focus()}
      if(!e.shiftKey && document.activeElement===last) {e.preventDefault();first.focus()}
    }
  }
  async function copy(){
    try{
      await navigator.clipboard.writeText(copyValue)
      dismissShare()
      notify(link?'Story link copied':'Caption copied')
    }catch{
      setManualCopy(true)
    }
  }

  return <div className="story-viewer" role="dialog" aria-modal="true"
    aria-label={own?'Your story':story.name+'’s story'} ref={dialog} onKeyDown={keys}>
    <div className="story-photo" onClick={dismissStory}>
      <img src={story.photo} alt={story.location || 'Travel story'}/>
      <div className="story-track" aria-hidden="true"><div/></div>
      <div className="story-author">
        <img src={story.avatar} alt=""/>
        <div><strong>{story.name}</strong><span>{story.location}</span></div>
        <button type="button" ref={closeButton} aria-label="Close story"
          onClick={e=>{e.stopPropagation();onClose()}}><X size={19}/></button>
      </div>
      <div className="story-caption" onClick={e=>e.stopPropagation()}>
        {story.originalAuthor && <strong>Shared from {story.originalAuthor}</strong>}
        {story.caption}
      </div>
    </div>
    <div className="story-actions">
      {own ? <strong>Your story</strong> :
        <form onSubmit={e=>{
          e.preventDefault()
          if(draft.trim() && props.onReply(draft.trim())){
            setDraft('')
            input.current?.blur()
          }
        }}>
          <input ref={input} aria-label="Send message" placeholder="Send message"
            enterKeyHint="send" autoComplete="off" maxLength={1000} value={draft}
            onChange={e=>setDraft(e.target.value)}/>
          {draft.trim() && <button type="submit" aria-label="Send reply"><ArrowUp size={21} strokeWidth={2.6}/></button>}
        </form>}
      {!own && <button type="button" aria-label={liked?'Unlike story':'Like story'}
        aria-pressed={liked} onClick={props.onLike}>
        <Heart size={27} strokeWidth={2} fill={liked?'currentColor':'none'}/>
      </button>}
      <button ref={shareButton} type="button" aria-label="Share story" aria-haspopup="dialog"
        onClick={()=>setSharing(true)}><Send size={26} strokeWidth={2}/></button>
    </div>
    {sharing && <div className="overlay story-shade" onClick={dismissShare}>
      <section role="dialog" aria-modal="true" aria-label="Share story" className="story-sheet"
        onClick={e=>e.stopPropagation()}>
        <div className="story-grip"/>
        <div className="story-search">
          <label><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)}
            aria-label="Search people and squads" placeholder="Search" autoComplete="off"/></label>
          <button type="button" ref={sheetClose} onClick={dismissShare} aria-label="Close sharing"><X size={20}/></button>
        </div>
        <div className="story-grid">
          {filtered.map(c=>{
            const chosen=selected.includes(c.id)
            return <button key={c.id} type="button" aria-pressed={chosen}
              onClick={()=>setSelected(ids=>chosen?ids.filter(i=>i!==c.id):[...ids,c.id])}>
              <span className="story-avatar">
                {c.avatar?<img src={c.avatar} alt=""/>:<Users size={29}/>}
                {chosen && <i><Check size={15} strokeWidth={3}/></i>}
              </span>
              <span>{c.name}</span>
            </button>
          })}
          {!filtered.length && <p>No matching chats</p>}
        </div>
        {selected.length>0 ?
          <button type="button" className="story-send" onClick={()=>{
            props.onShare(selected)
            dismissShare()
          }}>Send to {selected.length} {selected.length===1?'chat':'chats'}</button> :
          <div className="story-shortcuts">
            {!own && <button type="button" onClick={()=>{props.onRepost();dismissShare()}}>
              <span><PlusCircle size={23}/></span>Add to story
            </button>}
            <button type="button" onClick={copy}>
              <span>{link?<Link2 size={23}/>:<Copy size={23}/>}</span>{link?'Copy link':'Copy caption'}
            </button>
          </div>}
        {manualCopy && <input className="story-copy" aria-label="Select and copy" readOnly autoFocus
          value={copyValue} onFocus={e=>e.currentTarget.select()}/>}
      </section>
    </div>}
  </div>
}

import React,{useEffect,useRef,useState} from 'react'
import {ArrowUp,Heart,Image as Photo,MessageCircle,Pin,Search,X} from 'lucide-react'
import type {CommentPost,FeedComment} from './commentData'

type PreviewProps={post:CommentPost;comments:FeedComment[];open:()=>void}
export function CommentButton({post,comments,open}:PreviewProps){
  return <button type="button" className="comment-button" aria-label={'Comments on '+post.title+', '+comments.length}
    aria-haspopup="dialog" onClick={e=>{e.stopPropagation();open()}}>
    <MessageCircle size={18}/><span>{comments.length}</span>
  </button>
}

export function CommentPreview({post,comments,open}:PreviewProps){
  const preview=comments.filter(c=>!c.parent && !c.pinned).slice(0,2)
  return <button type="button" className="feed-comments" aria-haspopup="dialog"
    aria-label={'View all '+comments.length+' comments on '+post.title}
    onClick={e=>{e.stopPropagation();open()}}>
    {preview.map(c=><span key={c.id}><strong>{c.handle}</strong> {c.text || '📷 Photo'}</span>)}
    <span className="feed-view-all">{comments.length?'View all '+comments.length+' comments':'Add a comment'}</span>
  </button>
}

type Props={
  post:CommentPost
  comments:FeedComment[]
  update:(comments:FeedComment[])=>void
  profile:{handle:string;avatarUrl:string;name:string}
  close:()=>void
}
const emojis=['❤️','🙌','🔥','👏','😢','😍','😮','😂']
export function Comments({post,comments,update,profile,close}:Props){
  const [reply,setReply]=useState<FeedComment|null>(null)
  const [expanded,setExpanded]=useState<Record<string,boolean>>({})
  const [draft,setDraft]=useState('')
  const [media,setMedia]=useState('')
  const [error,setError]=useState('')
  const [search,setSearch]=useState(false)
  const [query,setQuery]=useState('')
  const [drag,setDrag]=useState(0)
  const start=useRef<number|null>(null)
  const panel=useRef<HTMLElement>(null)
  const composer=useRef<HTMLInputElement>(null)
  const photo=useRef<HTMLInputElement>(null)
  const gif=useRef<HTMLInputElement>(null)
  const list=useRef<HTMLDivElement>(null)
  const newRow=useRef<string|null>(null)
  const author=post.handle.replace(/^@/,'')
  const canSend=!!draft.trim()||!!media
  const filter=query.trim().toLowerCase()
  const matches=(c:FeedComment)=>(c.handle+' '+c.text+' '+(c.mention||'')).toLowerCase().includes(filter)
  const roots=comments.filter(c=>!c.parent && (matches(c)||comments.some(r=>r.parent===c.id && matches(r))))
  useEffect(()=>{
    const oldFocus=document.activeElement as HTMLElement
    panel.current?.focus({preventScroll:true})
    return ()=>oldFocus?.focus?.({preventScroll:true})
  },[])
  React.useLayoutEffect(()=>{
    if(newRow.current){
      list.current?.querySelector('[data-comment="'+newRow.current+'"]')?.scrollIntoView({block:'nearest'})
      newRow.current=null
    }
  },[comments])
  function endSearch(){
    setSearch(false);setQuery('')
    panel.current?.focus({preventScroll:true})
  }
  function keys(e:React.KeyboardEvent){
    if(e.key==='Escape'){
      e.stopPropagation()
      if(search)endSearch()
      else if(reply)setReply(null)
      else close()
    }
    if(e.key==='Tab'){
      const items=panel.current.querySelectorAll<HTMLElement>('button:not(:disabled),input:not([type=file])')
      const first=items[0],last=items[items.length-1]
      if(e.shiftKey && (document.activeElement===first||document.activeElement===panel.current)){
        e.preventDefault();last.focus()
      }else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  }
  function send(e:React.FormEvent){
    e.preventDefault()
    if(!canSend)return
    const parent=reply?.parent||reply?.id
    const id='local-'+Date.now()
    const next:FeedComment={
      id,parent,mention:reply?.handle,handle:profile.handle.replace(/^@/,'')||profile.name,
      avatar:profile.avatarUrl,text:draft.trim(),likes:0,time:'Just now',mine:true,attachment:media
    }
    newRow.current=id
    if(parent){
      setExpanded(s=>({...s,[parent]:true}))
      update([...comments,next])
    }else{
      const rest=comments.filter(c=>!c.pinned)
      update([...comments.filter(c=>c.pinned),next,...rest])
    }
    setReply(null);setDraft('');setMedia('');setError('');setSearch(false);setQuery('')
    composer.current?.blur()
  }
  function addEmoji(emoji:string){
    const el=composer.current
    const from=el.selectionStart??draft.length,to=el.selectionEnd??from
    const value=draft.slice(0,from)+emoji+draft.slice(to)
    if(value.length>1000)return
    setDraft(value)
    el.focus({preventScroll:true})
    requestAnimationFrame(()=>el.setSelectionRange(from+emoji.length,from+emoji.length))
  }
  function attach(e:React.ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0]
    e.target.value=''
    if(!file)return
    if(file.size>10000000){setError('Choose an image under 10 MB.');return}
    if(!/^image\/(gif|png|jpeg|webp|avif)$/.test(file.type)){setError('Choose a photo or GIF.');return}
    const reader=new FileReader()
    reader.onload=()=>{
      const image=new Image()
      image.onload=()=>{setMedia(String(reader.result));setError('')}
      image.onerror=()=>setError('This image could not be opened.')
      image.src=String(reader.result)
    }
    reader.onerror=()=>setError('Could not read this file.')
    reader.readAsDataURL(file)
  }
  function row(c:FeedComment){
    const isAuthor=c.handle.toLowerCase()===author.toLowerCase()
    const count=c.likes+Number(!!c.liked)
    return <div key={c.id} className={'comment-row'+(c.parent?' comment-child':'')} data-comment={c.id}>
      <span className={'comment-avatar'+(isAuthor?' by-author':'')}><img alt="" src={c.avatar}/></span>
      <div className="comment-body">
        <div className="comment-meta">
          <strong>{c.handle}</strong><time>{c.time}</time>
          {isAuthor&&<span>· Author</span>}{c.pinned&&<Pin size={12} fill="currentColor" aria-label="Pinned"/>}
        </div>
        <p>{c.mention&&<span>@{c.mention} </span>}{c.text}</p>
        {c.attachment&&<img className="comment-media" src={c.attachment} alt="Comment attachment"/>}
        <button type="button" className="comment-reply" aria-label={'Reply to '+c.handle} onClick={()=>{
          setReply(c);composer.current?.focus({preventScroll:true})
        }}>Reply</button>
      </div>
      <button type="button" className="comment-like" aria-pressed={!!c.liked}
        aria-label={(c.liked?'Unlike':'Like')+' comment by '+c.handle+', '+count+(count===1?' like':' likes')}
        onClick={()=>update(comments.map(r=>r.id===c.id?{...r,liked:!r.liked}:r))}>
        <Heart size={17} fill={c.liked?'currentColor':'none'}/>{count>0&&<span>{count}</span>}
      </button>
    </div>
  }
  return <div className="overlay comment-backdrop" onClick={close}>
    <section className="comments-panel" role="dialog" aria-modal="true" aria-label={'Comments on '+post.title}
      ref={panel} tabIndex={-1} onClick={e=>e.stopPropagation()} onKeyDown={keys}
      style={{transform:'translateY('+drag+'px)'}}>
      <header onPointerDown={e=>{
        if((e.target as HTMLElement).closest('button'))return
        start.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)
      }} onPointerMove={e=>{if(start.current!==null)setDrag(Math.max(0,e.clientY-start.current))}}
        onPointerUp={e=>{if(start.current!==null&&e.clientY-start.current>75)close();start.current=null;setDrag(0)}}
        onPointerCancel={()=>{start.current=null;setDrag(0)}}>
        <div className="comment-grip"/>
        <h2>Comments <span>{comments.length}</span></h2>
        <button type="button" aria-label="Close comments" onClick={close}><X size={20}/></button>
      </header>
      <div className="comment-list" ref={list}>
        {search?<div className="comment-filter"><Search size={17}/>
          <input autoFocus aria-label="Search comments" placeholder="Search comments" value={query} onChange={e=>{setQuery(e.target.value);setExpanded({})}}/>
          <button aria-label="Clear search and return" onClick={endSearch}><X size={18}/></button>
        </div>:<button className="comment-topic" aria-label="Search comments" onClick={()=>setSearch(true)}>
          <Search size={17}/><span>Search · {post.title}</span>
        </button>}
        {!roots.length&&<p className="comment-empty">{filter?'No matching comments':'Start the conversation'}</p>}
        {roots.map(root=>{
          const replies=comments.filter(c=>c.parent===root.id)
          const open=expanded[root.id]??(!!filter&&replies.some(matches))
          return <div key={root.id} className="comment-thread">
            {row(root)}
            {!!replies.length&&<>
              <button type="button" className="comment-expand" aria-expanded={open}
                onClick={()=>setExpanded(s=>({...s,[root.id]:!open}))}>
                {open?'Hide replies':'View '+replies.length+(replies.length===1?' reply':' replies')}
              </button>
              {open&&replies.map(row)}
            </>}
          </div>
        })}
      </div>
      <footer>
        {reply&&<div className="comment-context"><span>Replying to <strong>@{reply.handle}</strong></span>
          <button aria-label="Cancel reply" onClick={()=>setReply(null)}><X size={17}/></button></div>}
        {error&&<p role="alert">{error}</p>}
        {media&&<div className="comment-context"><img src={media} alt="Attachment preview"/>
          <button aria-label="Remove attachment" onClick={()=>setMedia('')}><X size={18}/></button></div>}
        <div className="comment-emojis">
          {emojis.map(emoji=><button type="button" key={emoji} aria-label={'Insert '+emoji}
            onMouseDown={e=>e.preventDefault()} onClick={()=>addEmoji(emoji)}>{emoji}</button>)}
        </div>
        <form onSubmit={send}>
          <img src={profile.avatarUrl} alt=""/>
          <div className="comment-field">
            <input ref={composer} type="text" aria-label="Add a comment" placeholder={reply?'Add a reply…':'Join the conversation…'}
              enterKeyHint="send" autoComplete="off" maxLength={1000} value={draft} onChange={e=>setDraft(e.target.value)}/>
            <input hidden type="file" ref={photo} accept="image/jpeg,image/png,image/webp,image/avif" onChange={attach}/>
            <input hidden type="file" ref={gif} accept="image/gif" onChange={attach}/>
            {canSend?<button type="submit" aria-label={reply?'Send reply':'Send comment'} className="comment-send"><ArrowUp size={21} strokeWidth={2.7}/></button>:
              <><button type="button" aria-label="Attach photo" onClick={()=>photo.current.click()}><Photo size={21}/></button>
                <button type="button" aria-label="Attach GIF" onClick={()=>gif.current.click()}><span>GIF</span></button></>}
          </div>
        </form>
      </footer>
    </section>
  </div>
}

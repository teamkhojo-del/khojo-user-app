import {khojoApi} from './khojoApi.js'

export const remote = id => /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)
export const mergeRows = (rows, previous) => [...rows,...previous.filter(item=>!remote(item.id))]
export const asPost = p => ({
  id:p.id,author:p.author_name,handle:'@'+p.author_handle.replace(/^@/,''),
  avatar:p.author_avatar||'photos/photo-1507003211169-0a1dd7228f2d.jpg',
  location:p.location_name||'',time:new Date(p.created_at).toLocaleDateString('en-IN'),
  title:p.title||'',caption:p.caption||'',image:p.media_urls?.[0]||'photos/summit.webp',
  photos:p.media_urls||[],topics:p.categories||[],likes:Math.max(0,p.likes_count-Number(p.is_liked)),ecoTag:p.eco_tag||''
})
export function asTrip(t){
  const start=t.start_day||'', end=t.end_day||'', size=t.max_group_size
  return {id:t.id,status:t.status,location:t.destination,title:t.title,mode:t.trip_mode,
    tags:t.preferred_activities, dateRange:[start,end].filter(Boolean).join(' – ')||'Dates open',
    duration:t.duration_label,time:'',image:t.cover_url||'photos/summit.webp',
    city:t.destination.split(',')[0],from:t.starting_from||'',startRaw:start,start,end,
    allocation:t.budget_allocation,pacing:t.journey_pacing,
    size:size??2,any:size==null,privacy:t.group_status,budget:t.total_budget_per_head_inr,
    people:size==null?'Open group':size+' travelers'}
}
export function asChallenge(c){
  return {id:c.id,title:c.title,cardTitle:c.title,squad:c.squad_name||'Khojo',
    shield:c.shield_variant||'green',global:c.is_global,trending:c.is_trending,points:c.reward_points,
    goalText:c.description||'',placesVisited:0,placesTotal:c.milestone_target,
    completionPct:0,dateRange:'Active',participantsCount:c.participants_count||0,
    progressPct:0,progressText:(c.completed_count||0)+' completed',image:c.cover_url||'photos/summit.webp'}
}
export async function persistTrip(t){
  const fields={title:t.title,destination:t.location,starting_from:t.from,status:t.status,
    trip_mode:t.mode,budget_allocation:t.allocation,journey_pacing:t.pacing,start_date:t.startRaw||null,end_date:t.end||null,
    duration_label:t.duration,group_status:t.privacy||'Public',max_group_size:t.any?null:t.size??2,
    total_budget_per_head_inr:Number(t.budget),preferred_activities:t.tags,cover_url:t.image}
  return remote(t.id)?khojoApi.updateTrip(t.id,fields):khojoApi.createTrip(fields)
}

// Device blob URLs expire on reload. Store compact JPEGs in the existing
// media_urls text array for local testing. Process one photo at a time.
export async function postMedia(photos){
  const urls=[]
  for (const photo of photos){
    if (photo.url.startsWith('photos/') && photo.filter==='none') {urls.push(photo.url);continue}
    const img=new Image()
    img.src=photo.url
    await img.decode()
    const scale=Math.min(1,1200/Math.max(img.naturalWidth,img.naturalHeight))
    const canvas=document.createElement('canvas')
    canvas.width=Math.max(1,Math.round(img.naturalWidth*scale))
    canvas.height=Math.max(1,Math.round(img.naturalHeight*scale))
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='white'
    ctx.fillRect(0,0,canvas.width,canvas.height)
    ctx.filter=photo.filter||'none'
    ctx.drawImage(img,0,0,canvas.width,canvas.height)
    urls.push(canvas.toDataURL('image/jpeg',0.8))
    canvas.width=0
    if(urls.join('').length>8*1024*1024)throw Error('PHOTO_LIMIT')
  }
  return urls
}

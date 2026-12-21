// Demo threads use the same data model as user comments. Replies count toward
// the total and share a single root, including replies to another reply.
export type CommentPost = { id:string; title:string; handle:string }
export type FeedComment = {
  id:string
  handle:string
  avatar:string
  text:string
  time:string
  likes:number
  liked?:boolean
  pinned?:boolean
  parent?:string
  mention?:string
  attachment?:string
  mine?:boolean
}
export type Threads = Record<string, FeedComment[]>
const people = {
  raj:['RajeshPhotography','1507003211169-0a1dd7228f2d'],
  nan:['NandiniTrails','1534528741775-53994a69daeb'],
  amit:['AmitP','1506794778202-cad84cf45f1d'],
  kav:['KavitaJ','1494790108377-be9c29b29330'],
  san:['SanjayTrails','1500648767791-00dcc994a43e'],
  iya:['riya.roams','1544005313-94ddf0286df2'],
  dev:['dev.on.the.road','1519085360753-af0119f7cbe7'],
  anu:['anu.explores','1524504388940-b1c1722653e1'],
  sky:['SkyParagliding','1436491865332-7a61a109cc05']
} as const

function c(id:string, person:keyof typeof people, text:string, time:string, likes:number, parent?:string):FeedComment {
  const [handle,photo]=people[person]
  return {id,handle,avatar:'photos/photo-'+photo+'.jpg',text,time,likes,parent,pinned:id==='pin'}
}

export function initialThreads():Threads {
  return {
    p0:[
      c('pin','raj','For everyone asking, this was just after sunrise. I had the whole shore to myself ☀️','5h',45),
      c('a','iya','That reflection! 😍 Did you use a filter?','4h',12),
      c('a1','raj','Just turned down the highlights a little. The water really was that still.','4h',6,'a'),
      c('a2','iya','Okay, setting my alarm for 5 tomorrow 😂','3h',3,'a'),
      c('b','amit','Chai, a camera and this view. Perfect morning.','3h',8),
      c('b1','san','I’ll bring the flask 🙌','2h',2,'b'),
      c('d','nan','Saving this for our Chennai weekend. Who’s in?','3h',7),
      c('d1','kav','Count me in!','2h',1,'d'),
      c('d2','dev','Sunday works for me.','1h',1,'d'),
      c('e','anu','Love that you packed out the plastic too 💚','2h',5),
      c('f','san','What lens did you take along?','2h',3),
      c('f1','raj','Just my phone this time!','1h',2,'f'),
      c('g','dev','The colours in the sky are unreal 🔥','1h',4),
      c('h','kav','We went at sunset last month. So different in the morning.','58m',2),
      c('h1','raj','Would love to see your sunset shot!','50m',1,'h'),
      c('i','iya','Sent this to our weekend squad.','35m',1),
      c('j','nan','That little patch of pink in the sky 🥹','19m',2),
      c('k','amit','This one belongs on a postcard.','8m',0)
    ],
    p1:[
      c('pin','nan','We almost turned back in the mist. Then the ridge appeared for about ten seconds!','6h',31),
      c('a','raj','How early did you start the climb?','5h',8),
      c('a1','nan','Left the homestay at six, just after chai.','4h',4,'a'),
      c('b','kav','Sahyadris after the rains hit different 💚','4h',12),
      c('c','san','Can we join the next trek?','3h',4),
      c('c1','nan','Yes! I’ll post the dates in Weekend Warriors.','3h',3,'c'),
      c('c2','amit','Save me a spot too 🙌','2h',1,'c'),
      c('d','anu','That first glimpse through the clouds 😍','2h',3),
      c('e','dev','Was this the walk with the tiny waterfall?','2h',2),
      c('e1','nan','Yes, we stopped there on the way down.','1h',1,'e'),
      c('f','iya','Please share the homestay name!','45m',2),
      c('g','kav','Already missing the hot poha after this trek.','26m',1)
    ],
    quickPoll:[
      c('a','san','Ladakh gets my vote. I’ve been saving up for this one!','3h',7),
      c('a1','amit','Same here. Can we add a night in Leh?','2h',3,'a'),
      c('b','kav','Chennai for the food and a sunrise walk on the beach.','2h',5),
      c('c','iya','Delhi if we only have a weekend 🙌','1h',2)
    ],
    bizOffer:[
      c('pin','sky','Drop your questions about the tandem flights here 🪂','5h',19),
      c('a','anu','Can two friends book consecutive slots?','4h',8),
      c('a1','sky','Tell us your preferred date and we’ll check the schedule.','3h',4,'a'),
      c('b','dev','That view from the canopy! 🔥','3h',6),
      c('c','nan','Does the package include the flight video?','2h',3),
      c('d','amit','Sending this to my Chandigarh squad.','1h',1)
    ],
    tripPoll:[
      c('a','iya','Spiti for the night sky 🌌','4h',9),
      c('a1','san','Bringing my tripod this time!','3h',4,'a'),
      c('b','dev','What’s the plan if we pick Ladakh?','3h',6),
      c('b1','raj','I’m putting together a day-by-day plan for the squad.','2h',3,'b'),
      c('c','kav','Manali works best with my leave dates.','1h',3),
      c('d','anu','Can we share a cab from Delhi?','40m',2)
    ]
  }
}
export function newPostThread():FeedComment[]{
  return [c('a','iya','Adding this to my travel list 😍','Just now',0),
    c('b','amit','Would love to hear the story behind this one!','Just now',0)]
}

type Callback = (msg:any)=>void
class Push {
  subs: Record<string, Callback[]> = {}
  connect(){ (window as any).__LOCAL_PUSH__ = this }
  subscribe(topic:string, cb:Callback){ this.subs[topic] = this.subs[topic] ?? []; this.subs[topic].push(cb) }
  emit(topic:string, payload:any){ const arr = this.subs[topic] ?? []; const msg = { body: JSON.stringify(payload) }; arr.forEach(fn=> setTimeout(()=>fn(msg), 40)) }
}
export const push = new Push()

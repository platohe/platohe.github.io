const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CUJxhhVc.js","./index-D2yfls0-.css"])))=>i.map(i=>d[i]);
var k=Object.defineProperty;var p=(i,e,r)=>e in i?k(i,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):i[e]=r;var c=(i,e,r)=>p(i,typeof e!="symbol"?e+"":e,r);import{_ as d}from"./index-CUJxhhVc.js";const u=new Set(["md5","sha1","sha256","sha512","blake2b","blake2s","crypto-hash","generate-all-hashes","sha3-hash","hmac-generate","pbkdf2-derive","hkdf-derive","bcrypt-parse","aes-encrypt","aes-decrypt","aes-cipher","rsa-encrypt","rsa-decrypt","rsa-cipher","ecdsa-sign","ecdsa-verify","hmac-sign","hmac-verify","chacha20-encrypt","chacha20-decrypt","json-beautify","json-minify","csv-to-json","json-to-csv","xml-beautify","xml-minify","json-pretty","gzip-base64","deflate-base64","sort-lines","unique-lines","tf-idf","sentiment-analysis","text-similarity","ner-extract","readability-scores","text-summary","keyword-extract","entropy","entropy-calc","number-stats","benford-analysis"]);let f=0;class w{constructor(e,r,s,a,t,o){this.id=e,this.opId=r,this.input=s,this.args=a,this.resolve=t,this.reject=o,this.startTime=Date.now()}}class b{constructor(e=2){c(this,"_workerForTask",new Map);this.workerCount=Math.min(e,4),this.workers=[],this.availableWorkers=[],this.taskQueue=[],this.activeTasks=new Map,this._initialized=!1}init(){if(this._initialized)return this;try{for(let e=0;e<this.workerCount;e++){const r=this._createWorker(e);r&&(this.workers.push(r),this.availableWorkers.push(r))}this._initialized=!0}catch(e){console.warn("[WorkerPool] Failed to initialize workers:",e),this._initialized=!1}return this}_createWorker(e){try{const r=`
        let _ops = {}
        self.addEventListener('message', async (e) => {
          const { type, taskId, opId, input, args } = e.data
          if (type !== 'run') return
          try {
            // Operations are registered in the main thread and passed to worker via init message
            const op = _ops[opId]
            if (!op) throw new Error('Operation not found in worker: ' + opId)
            const startTime = performance.now()
            const result = await op.run(input, args || {})
            const duration = performance.now() - startTime
            self.postMessage({
              type: 'result',
              taskId,
              opId,
              output: result,
              duration,
            })
          } catch (error) {
            self.postMessage({
              type: 'error',
              taskId,
              opId,
              error: error.message,
            })
          }
        })
      `,s=new Blob([r],{type:"application/javascript"}),a=URL.createObjectURL(s);let t;try{t=new Worker(a)}catch(o){throw URL.revokeObjectURL(a),o}return t._blobUrl=a,t.onerror=o=>{console.warn(`[WorkerPool] Worker ${e} error:`,o.message),this._removeWorker(t)},t.addEventListener("message",o=>this._onMessage(o)),t}catch(r){return console.warn(`[WorkerPool] Failed to create worker ${e}:`,r),null}}_removeWorker(e){const r=this.workers.indexOf(e);if(r>=0){this.workers.splice(r,1);const s=this.availableWorkers.indexOf(e);s>=0&&this.availableWorkers.splice(s,1)}e.terminate(),e._blobUrl&&(URL.revokeObjectURL(e._blobUrl),e._blobUrl=null)}_onMessage(e){const{type:r,taskId:s,output:a,error:t,duration:o}=e.data;if(r!=="result"&&r!=="error")return;const n=this.activeTasks.get(s);if(!n)return;this.activeTasks.delete(s);const h=this._findWorkerForTask(s);h&&!this.availableWorkers.includes(h)&&this.availableWorkers.push(h),r==="result"?n.resolve({output:a,duration:o}):n.reject(new Error(t)),this._processQueue()}_findWorkerForTask(e){for(const r of this.workers)if(r===this._workerForTask.get(e))return r;return null}_processQueue(){if(this.taskQueue.length===0||this.availableWorkers.length===0)return;const e=this.taskQueue.shift(),r=this.availableWorkers.pop();if(!r){this.taskQueue.unshift(e);return}this.activeTasks.set(e.id,e),this._workerForTask.set(e.id,r),r.postMessage({type:"run",taskId:e.id,opId:e.opId,input:e.input,args:e.args})}async submit(e,r,s){const a=++f;return new Promise((t,o)=>{const n=new w(a,e,r,s,t,o);this.availableWorkers.length>0?this._dispatchTask(n):(this.taskQueue.push(n),setTimeout(()=>this._processQueue(),0)),setTimeout(()=>{this.activeTasks.has(a)&&(this.activeTasks.delete(a),this._workerForTask.delete(a),o(new Error(`Operation '${e}' timed out after 30s`)))},3e4)})}_dispatchTask(e){const r=this.availableWorkers.pop();if(!r){this.taskQueue.push(e);return}this.activeTasks.set(e.id,e),this._workerForTask.set(e.id,r),r.postMessage({type:"run",taskId:e.id,opId:e.opId,input:e.input,args:e.args})}isReady(){return this._initialized&&this.workers.length>0}getStats(){return{workerCount:this.workers.length,available:this.availableWorkers.length,active:this.activeTasks.size,queued:this.taskQueue.length,initialized:this._initialized}}destroy(){for(const e of this.workers)e.terminate(),e._blobUrl&&(URL.revokeObjectURL(e._blobUrl),e._blobUrl=null);this.workers=[],this.availableWorkers=[],this.taskQueue=[],this.activeTasks.clear(),this._workerForTask.clear(),this._initialized=!1}}let l=null;function _(){return l||(l=new b,l.init()),l}async function m(i,e,r){const s=_();if(u.has(i)&&s.isReady())try{return(await s.submit(i,e,r)).output}catch(t){console.warn(`[WorkerPool] Worker execution failed for ${i}, falling back to main thread:`,t)}const{runOperation:a}=await d(async()=>{const{runOperation:t}=await import("./index-CUJxhhVc.js").then(o=>o.cY);return{runOperation:t}},__vite__mapDeps([0,1]),import.meta.url);return a(i,e,r)}function g(i){return u.has(i)}export{_ as getWorkerPool,m as runHeavyOp,g as shouldUseWorker};

import{init as Mn}from"./index.browser-DKUz3IFC.js";var me=(a=>(a[a.Degree0=0]="Degree0",a[a.Degree90=1]="Degree90",a[a.Degree180=2]="Degree180",a[a.Degree270=3]="Degree270",a))(me||{});function Cn(a){return{x:Math.floor(a.x),y:Math.floor(a.y)}}function Sn(a){return{width:Math.ceil(a.width),height:Math.ceil(a.height)}}function dn(a){return{origin:Cn(a.origin),size:Sn(a.size)}}function ln(a){const{width:e,height:n}=a;return{width:n,height:e}}function Tn(a){const e=[a.p1.x,a.p2.x,a.p3.x,a.p4.x],n=[a.p1.y,a.p2.y,a.p3.y,a.p4.y];return{origin:{x:Math.min(...e),y:Math.min(...n)},size:{width:Math.max(...e)-Math.min(...e),height:Math.max(...n)-Math.min(...n)}}}function un(a){return{p1:{x:a.origin.x,y:a.origin.y},p2:{x:a.origin.x+a.size.width,y:a.origin.y},p3:{x:a.origin.x+a.size.width,y:a.origin.y+a.size.height},p4:{x:a.origin.x,y:a.origin.y+a.size.height}}}function On(a,e,n){let t=e.origin.x,r=e.origin.y,o=e.size;switch(n){case 0:break;case 1:t=a.height-e.origin.y-e.size.height,r=e.origin.x,o=ln(e.size);break;case 2:t=a.width-e.origin.x-e.size.width,r=a.height-e.origin.y-e.size.height;break;case 3:t=e.origin.y,r=a.width-e.origin.x-e.size.width,o=ln(e.size);break}return{origin:{x:t,y:r},size:{width:o.width,height:o.height}}}function Rn(a,e){return{origin:{x:a.origin.x*e,y:a.origin.y*e},size:{width:a.size.width*e,height:a.size.height*e}}}function cn(a,e,n,t){return Rn(On(a,e,n),t)}function Le(a,e,n,t){const r=a.origin.x,o=a.origin.y,i=a.size.width,s=a.size.height,d=n/i,l=t/s,u=n/s,c=t/i;switch(e){case 0:return{a:d,b:0,c:0,d:l,e:-d*r,f:-l*o};case 3:return{a:0,b:-c,c:u,d:0,e:-u*o,f:c*(r+i)};case 2:return{a:-d,b:0,c:0,d:-l,e:d*(r+i),f:l*(o+s)};case 1:return{a:0,b:c,c:-u,d:0,e:u*(o+s),f:-c*r}}}class se{isEnabled(){return!1}debug(){}info(){}warn(){}error(){}perf(){}}class kn{isEnabled(){return!0}debug(e,n,...t){console.debug(`${e}.${n}`,...t)}info(e,n,...t){console.info(`${e}.${n}`,...t)}warn(e,n,...t){console.warn(`${e}.${n}`,...t)}error(e,n,...t){console.error(`${e}.${n}`,...t)}perf(e,n,t,r,...o){console.info(`${e}.${n}.${t}.${r}`,...o)}}class vn{constructor(e,n){this.logger=e,this.level=n}isEnabled(e){const n={debug:0,info:1,warn:2,error:3};return this.level<=n[e]}debug(e,n,...t){this.level<=0&&this.logger.debug(e,n,...t)}info(e,n,...t){this.level<=1&&this.logger.info(e,n,...t)}warn(e,n,...t){this.level<=2&&this.logger.warn(e,n,...t)}error(e,n,...t){this.level<=3&&this.logger.error(e,n,...t)}perf(e,n,t,r,...o){this.logger.perf(e,n,t,r,...o)}}class Gn{constructor(){this.marks=new Map}isEnabled(){return!1}debug(e,n,...t){}info(e,n,...t){}warn(e,n,...t){}error(e,n,...t){}perf(e,n,t,r,o,...i){const s=`${e}.${n}.${t}.${r}.${o}`;switch(r){case"Begin":globalThis.performance.mark(s,{detail:i}),this.marks.set(`${e}.${n}.${t}.${o}`,Date.now());break;case"End":globalThis.performance.mark(s,{detail:i});const d=`${e}.${n}.${t}.Measure.${o}`,l=`${e}.${n}.${t}.Begin.${o}`;globalThis.performance.measure(d,l,s);const u=this.marks.get(`${e}.${n}.${t}.${o}`);if(u){const c=Date.now()-u;console.info(`⏱️ ${e}.${n}.${t}.${o}: ${c}ms`),this.marks.delete(`${e}.${n}.${t}.${o}`)}break}}}class wn{constructor(e){this.loggers=e}isEnabled(e){return this.loggers.some(n=>n.isEnabled(e))}debug(e,n,...t){for(const r of this.loggers)r.debug(e,n,...t)}info(e,n,...t){for(const r of this.loggers)r.info(e,n,...t)}warn(e,n,...t){for(const r of this.loggers)r.warn(e,n,...t)}error(e,n,...t){for(const r of this.loggers)r.error(e,n,...t)}perf(e,n,t,r,...o){for(const i of this.loggers)i.perf(e,n,t,r,...o)}}var Me=(a=>(a[a.Pending=0]="Pending",a[a.Resolved=1]="Resolved",a[a.Rejected=2]="Rejected",a[a.Aborted=3]="Aborted",a))(Me||{});class In extends Error{constructor(e){super(`Task aborted: ${JSON.stringify(e)}`),this.name="TaskAbortedError",this.reason=e}}class Ln extends Error{constructor(e){super(`Task rejected: ${JSON.stringify(e)}`),this.name="TaskRejectedError",this.reason=e}}class N{constructor(){this.state={stage:0},this.resolvedCallbacks=[],this.rejectedCallbacks=[],this._promise=null,this.progressCbs=[]}toPromise(){return this._promise||(this._promise=new Promise((e,n)=>{this.wait(t=>e(t),t=>{t.type==="abort"?n(new In(t.reason)):n(new Ln(t.reason))})})),this._promise}wait(e,n){switch(this.state.stage){case 0:this.resolvedCallbacks.push(e),this.rejectedCallbacks.push(n);break;case 1:e(this.state.result);break;case 2:n({type:"reject",reason:this.state.reason});break;case 3:n({type:"abort",reason:this.state.reason});break}}resolve(e){if(this.state.stage===0){this.state={stage:1,result:e};for(const n of this.resolvedCallbacks)try{n(e)}catch{}this.resolvedCallbacks=[],this.rejectedCallbacks=[]}}reject(e){if(this.state.stage===0){this.state={stage:2,reason:e};for(const n of this.rejectedCallbacks)try{n({type:"reject",reason:e})}catch{}this.resolvedCallbacks=[],this.rejectedCallbacks=[]}}abort(e){if(this.state.stage===0){this.state={stage:3,reason:e};for(const n of this.rejectedCallbacks)try{n({type:"abort",reason:e})}catch{}this.resolvedCallbacks=[],this.rejectedCallbacks=[]}}fail(e){e.type==="abort"?this.abort(e.reason):this.reject(e.reason)}onProgress(e){this.progressCbs.push(e)}progress(e){for(const n of this.progressCbs)n(e)}static all(e){const n=new N;if(e.length===0)return n.resolve([]),n;const t=new Array(e.length);let r=0,o=!1;return e.forEach((i,s)=>{i.wait(d=>{o||(t[s]=d,r++,r===e.length&&(o=!0,n.resolve(t)))},d=>{o||(o=!0,d.type==="abort"?n.abort(d.reason):n.reject(d.reason))})}),n}static allSettled(e){const n=new N;if(e.length===0)return n.resolve([]),n;const t=new Array(e.length);let r=0;return e.forEach((o,i)=>{o.wait(s=>{t[i]={status:"resolved",value:s},r++,r===e.length&&n.resolve(t)},s=>{t[i]={status:s.type==="abort"?"aborted":"rejected",reason:s.reason},r++,r===e.length&&n.resolve(t)})}),n}static race(e){const n=new N;if(e.length===0)return n.reject("No tasks provided"),n;let t=!1;return e.forEach(r=>{r.wait(o=>{t||(t=!0,n.resolve(o))},o=>{t||(t=!0,o.type==="abort"?n.abort(o.reason):n.reject(o.reason))})}),n}static withProgress(e,n){const t=N.all(e);if(n){let r=0;e.forEach(o=>{o.wait(()=>{r++,n(r,e.length)},()=>{r++,n(r,e.length)})})}return t}}const Nn="­",Bn="​",Un="⁠",jn="\uFEFF",$n="￾",Wn="￿",Hn=Object.freeze([Nn,Bn,Un,jn,$n,Wn]),zn=new RegExp(`[${Hn.join("")}]`,"g");function pn(a){return a.replace(zn,"")}var K=(a=>(a[a.Unknown=0]="Unknown",a[a.XYZ=1]="XYZ",a[a.FitPage=2]="FitPage",a[a.FitHorizontal=3]="FitHorizontal",a[a.FitVertical=4]="FitVertical",a[a.FitRectangle=5]="FitRectangle",a[a.FitBoundingBox=6]="FitBoundingBox",a[a.FitBoundingBoxHorizontal=7]="FitBoundingBoxHorizontal",a[a.FitBoundingBoxVertical=8]="FitBoundingBoxVertical",a))(K||{}),Q=(a=>(a[a.NotSet=0]="NotSet",a[a.True=1]="True",a[a.False=2]="False",a[a.Unknown=3]="Unknown",a))(Q||{}),W=(a=>(a[a.Unknown=-1]="Unknown",a[a.Courier=0]="Courier",a[a.Courier_Bold=1]="Courier_Bold",a[a.Courier_BoldOblique=2]="Courier_BoldOblique",a[a.Courier_Oblique=3]="Courier_Oblique",a[a.Helvetica=4]="Helvetica",a[a.Helvetica_Bold=5]="Helvetica_Bold",a[a.Helvetica_BoldOblique=6]="Helvetica_BoldOblique",a[a.Helvetica_Oblique=7]="Helvetica_Oblique",a[a.Times_Roman=8]="Times_Roman",a[a.Times_Bold=9]="Times_Bold",a[a.Times_BoldItalic=10]="Times_BoldItalic",a[a.Times_Italic=11]="Times_Italic",a[a.Symbol=12]="Symbol",a[a.ZapfDingbats=13]="ZapfDingbats",a))(W||{}),Ge=(a=>(a[a.Left=0]="Left",a[a.Center=1]="Center",a[a.Right=2]="Right",a))(Ge||{}),V=(a=>(a[a.Normal=0]="Normal",a[a.Multiply=1]="Multiply",a[a.Screen=2]="Screen",a[a.Overlay=3]="Overlay",a[a.Darken=4]="Darken",a[a.Lighten=5]="Lighten",a[a.ColorDodge=6]="ColorDodge",a[a.ColorBurn=7]="ColorBurn",a[a.HardLight=8]="HardLight",a[a.SoftLight=9]="SoftLight",a[a.Difference=10]="Difference",a[a.Exclusion=11]="Exclusion",a[a.Hue=12]="Hue",a[a.Saturation=13]="Saturation",a[a.Color=14]="Color",a[a.Luminosity=15]="Luminosity",a))(V||{}),hn=(a=>(a[a.Contain=0]="Contain",a[a.Cover=1]="Cover",a[a.Stretch=2]="Stretch",a))(hn||{}),$=(a=>(a[a.Unsupported=0]="Unsupported",a[a.Goto=1]="Goto",a[a.RemoteGoto=2]="RemoteGoto",a[a.URI=3]="URI",a[a.LaunchAppOrOpenFile=4]="LaunchAppOrOpenFile",a))($||{});const Vn=1,Yn=2,qn=4;var D=(a=>(a[a.UNKNOWN=0]="UNKNOWN",a[a.TEXT=1]="TEXT",a[a.LINK=2]="LINK",a[a.FREETEXT=3]="FREETEXT",a[a.LINE=4]="LINE",a[a.SQUARE=5]="SQUARE",a[a.CIRCLE=6]="CIRCLE",a[a.POLYGON=7]="POLYGON",a[a.POLYLINE=8]="POLYLINE",a[a.HIGHLIGHT=9]="HIGHLIGHT",a[a.UNDERLINE=10]="UNDERLINE",a[a.SQUIGGLY=11]="SQUIGGLY",a[a.STRIKEOUT=12]="STRIKEOUT",a[a.STAMP=13]="STAMP",a[a.CARET=14]="CARET",a[a.INK=15]="INK",a[a.POPUP=16]="POPUP",a[a.FILEATTACHMENT=17]="FILEATTACHMENT",a[a.SOUND=18]="SOUND",a[a.MOVIE=19]="MOVIE",a[a.WIDGET=20]="WIDGET",a[a.SCREEN=21]="SCREEN",a[a.PRINTERMARK=22]="PRINTERMARK",a[a.TRAPNET=23]="TRAPNET",a[a.WATERMARK=24]="WATERMARK",a[a.THREED=25]="THREED",a[a.RICHMEDIA=26]="RICHMEDIA",a[a.XFAWIDGET=27]="XFAWIDGET",a[a.REDACT=28]="REDACT",a))(D||{}),te=(a=>(a[a.Normal=0]="Normal",a[a.Rollover=1]="Rollover",a[a.Down=2]="Down",a))(te||{}),Pn=(a=>(a[a.Unknown=-1]="Unknown",a[a.Comment=0]="Comment",a[a.Key=1]="Key",a[a.Note=2]="Note",a[a.Help=3]="Help",a[a.NewParagraph=4]="NewParagraph",a[a.Paragraph=5]="Paragraph",a[a.Insert=6]="Insert",a[a.Graph=7]="Graph",a[a.PushPin=8]="PushPin",a[a.Paperclip=9]="Paperclip",a[a.Tag=10]="Tag",a[a.Speaker=11]="Speaker",a[a.Mic=12]="Mic",a[a.Approved=13]="Approved",a[a.Experimental=14]="Experimental",a[a.NotApproved=15]="NotApproved",a[a.AsIs=16]="AsIs",a[a.Expired=17]="Expired",a[a.NotForPublicRelease=18]="NotForPublicRelease",a[a.Confidential=19]="Confidential",a[a.Final=20]="Final",a[a.Sold=21]="Sold",a[a.Departmental=22]="Departmental",a[a.ForComment=23]="ForComment",a[a.TopSecret=24]="TopSecret",a[a.Draft=25]="Draft",a[a.ForPublicRelease=26]="ForPublicRelease",a[a.Completed=27]="Completed",a[a.Void=28]="Void",a[a.PreliminaryResults=29]="PreliminaryResults",a[a.InformationOnly=30]="InformationOnly",a[a.Rejected=31]="Rejected",a[a.Witness=32]="Witness",a[a.InitialHere=33]="InitialHere",a[a.SignHere=34]="SignHere",a[a.Accepted=35]="Accepted",a[a.Custom=36]="Custom",a[a.Image=37]="Image",a))(Pn||{}),pe=(a=>(a[a.None=0]="None",a[a.Square=1]="Square",a[a.Circle=2]="Circle",a[a.Diamond=3]="Diamond",a[a.OpenArrow=4]="OpenArrow",a[a.ClosedArrow=5]="ClosedArrow",a[a.Butt=6]="Butt",a[a.ROpenArrow=7]="ROpenArrow",a[a.RClosedArrow=8]="RClosedArrow",a[a.Slash=9]="Slash",a[a.Unknown=10]="Unknown",a))(pe||{}),Ye=(a=>(a[a.Unknown=0]="Unknown",a[a.Reply=1]="Reply",a[a.Group=2]="Group",a))(Ye||{}),I=(a=>(a[a.UNKNOWN=0]="UNKNOWN",a[a.PUSHBUTTON=1]="PUSHBUTTON",a[a.CHECKBOX=2]="CHECKBOX",a[a.RADIOBUTTON=3]="RADIOBUTTON",a[a.COMBOBOX=4]="COMBOBOX",a[a.LISTBOX=5]="LISTBOX",a[a.TEXTFIELD=6]="TEXTFIELD",a[a.SIGNATURE=7]="SIGNATURE",a[a.XFA=8]="XFA",a[a.XFA_CHECKBOX=9]="XFA_CHECKBOX",a[a.XFA_COMBOBOX=10]="XFA_COMBOBOX",a[a.XFA_IMAGEFIELD=11]="XFA_IMAGEFIELD",a[a.XFA_LISTBOX=12]="XFA_LISTBOX",a[a.XFA_PUSHBUTTON=13]="XFA_PUSHBUTTON",a[a.XFA_SIGNATURE=14]="XFA_SIGNATURE",a[a.XFA_TEXTFIELD=15]="XFA_TEXTFIELD",a))(I||{}),T=(a=>(a[a.Color=0]="Color",a[a.InteriorColor=1]="InteriorColor",a[a.OverlayColor=2]="OverlayColor",a[a.TextColor=3]="TextColor",a))(T||{}),Y=(a=>(a[a.UNKNOWN=0]="UNKNOWN",a[a.SOLID=1]="SOLID",a[a.DASHED=2]="DASHED",a[a.BEVELED=3]="BEVELED",a[a.INSET=4]="INSET",a[a.UNDERLINE=5]="UNDERLINE",a[a.CLOUDY=6]="CLOUDY",a))(Y||{}),Fe=(a=>(a[a.NONE=0]="NONE",a[a.READONLY=1]="READONLY",a[a.REQUIRED=2]="REQUIRED",a[a.NOEXPORT=4]="NOEXPORT",a[a.TEXT_MULTIPLINE=4096]="TEXT_MULTIPLINE",a[a.TEXT_PASSWORD=8192]="TEXT_PASSWORD",a[a.TEXT_FILESELECT=1048576]="TEXT_FILESELECT",a[a.TEXT_DONOTSPELLCHECK=4194304]="TEXT_DONOTSPELLCHECK",a[a.TEXT_DONOTSCROLL=8388608]="TEXT_DONOTSCROLL",a[a.TEXT_COMB=16777216]="TEXT_COMB",a[a.TEXT_RICHTEXT=33554432]="TEXT_RICHTEXT",a[a.BUTTON_NOTOGGLETOOFF=16384]="BUTTON_NOTOGGLETOOFF",a[a.BUTTON_RADIO=32768]="BUTTON_RADIO",a[a.BUTTON_PUSHBUTTON=65536]="BUTTON_PUSHBUTTON",a[a.BUTTON_RADIOSINUNISON=33554432]="BUTTON_RADIOSINUNISON",a[a.CHOICE_COMBO=131072]="CHOICE_COMBO",a[a.CHOICE_EDIT=262144]="CHOICE_EDIT",a[a.CHOICE_SORT=524288]="CHOICE_SORT",a[a.CHOICE_MULTL_SELECT=2097152]="CHOICE_MULTL_SELECT",a[a.CHOICE_DONOTSPELLCHECK=4194304]="CHOICE_DONOTSPELLCHECK",a[a.CHOICE_COMMITONSELCHANGE=67108864]="CHOICE_COMMITONSELCHANGE",a))(Fe||{}),fe=(a=>(a[a.UNKNOWN=0]="UNKNOWN",a[a.TEXT=1]="TEXT",a[a.PATH=2]="PATH",a[a.IMAGE=3]="IMAGE",a[a.SHADING=4]="SHADING",a[a.FORM=5]="FORM",a))(fe||{});const qe=Object.freeze({1:"invisible",2:"hidden",4:"print",8:"noZoom",16:"noRotate",32:"noView",64:"readOnly",128:"locked",256:"toggleNoView",512:"lockedContents"}),Xn=Object.entries(qe).reduce((a,[e,n])=>(a[n]=Number(e),a),{});function Kn(a){return Object.keys(qe).filter(e=>(a&e)!==0).map(e=>qe[e])}function Jn(a){return a.reduce((e,n)=>e|Xn[n],0)}var Ce=(a=>(a[a.KEY_STROKE=12]="KEY_STROKE",a[a.FORMAT=13]="FORMAT",a[a.VALIDATE=14]="VALIDATE",a[a.CALCULATE=15]="CALCULATE",a))(Ce||{}),Se=(a=>(a.Keystroke="keystroke",a.Format="format",a.Validate="validate",a.Calculate="calculate",a))(Se||{}),_e=(a=>(a.DocumentNamed="document_named",a.WidgetKeystroke="widget_keystroke",a.WidgetFormat="widget_format",a.WidgetValidate="widget_validate",a.WidgetCalculate="widget_calculate",a))(_e||{}),re=(a=>(a[a.ANSI=0]="ANSI",a[a.DEFAULT=1]="DEFAULT",a[a.SYMBOL=2]="SYMBOL",a[a.SHIFTJIS=128]="SHIFTJIS",a[a.HANGEUL=129]="HANGEUL",a[a.GB2312=134]="GB2312",a[a.CHINESEBIG5=136]="CHINESEBIG5",a[a.GREEK=161]="GREEK",a[a.VIETNAMESE=163]="VIETNAMESE",a[a.HEBREW=177]="HEBREW",a[a.ARABIC=178]="ARABIC",a[a.CYRILLIC=204]="CYRILLIC",a[a.THAI=222]="THAI",a[a.EASTERNEUROPEAN=238]="EASTERNEUROPEAN",a))(re||{}),Te=(a=>(a[a.Create=0]="Create",a[a.Read=1]="Read",a[a.Update=2]="Update",a[a.Delete=3]="Delete",a))(Te||{}),Fn=(a=>(a[a.Display=0]="Display",a[a.Print=1]="Print",a))(Fn||{}),F=(a=>(a[a.Ok=0]="Ok",a[a.Unknown=1]="Unknown",a[a.NotFound=2]="NotFound",a[a.WrongFormat=3]="WrongFormat",a[a.Password=4]="Password",a[a.Security=5]="Security",a[a.PageError=6]="PageError",a[a.XFALoad=7]="XFALoad",a[a.XFALayout=8]="XFALayout",a[a.Cancelled=9]="Cancelled",a[a.Initialization=10]="Initialization",a[a.NotReady=11]="NotReady",a[a.NotSupport=12]="NotSupport",a[a.LoadDoc=13]="LoadDoc",a[a.DocNotOpen=14]="DocNotOpen",a[a.CantCloseDoc=15]="CantCloseDoc",a[a.CantCreateNewDoc=16]="CantCreateNewDoc",a[a.CantImportPages=17]="CantImportPages",a[a.CantCreateAnnot=18]="CantCreateAnnot",a[a.CantSetAnnotRect=19]="CantSetAnnotRect",a[a.CantSetAnnotContent=20]="CantSetAnnotContent",a[a.CantRemoveInkList=21]="CantRemoveInkList",a[a.CantAddInkStoke=22]="CantAddInkStoke",a[a.CantReadAttachmentSize=23]="CantReadAttachmentSize",a[a.CantReadAttachmentContent=24]="CantReadAttachmentContent",a[a.CantFocusAnnot=25]="CantFocusAnnot",a[a.CantSelectText=26]="CantSelectText",a[a.CantSelectOption=27]="CantSelectOption",a[a.CantCheckField=28]="CantCheckField",a[a.CantSetAnnotString=29]="CantSetAnnotString",a[a.CantDeletePage=30]="CantDeletePage",a))(F||{});class P{static create(){return new N}static resolve(e){const n=new N;return n.resolve(e),n}static reject(e){const n=new N;return n.reject(e),n}static abort(e){const n=new N;return n.reject(e),n}}function Ne(a){const e=t=>Math.max(0,Math.min(255,t)),n=t=>e(t).toString(16).padStart(2,"0");return`#${n(a.red)}${n(a.green)}${n(a.blue)}`}function Be(a){/^#?[0-9a-f]{3}$/i.test(a)&&(a=a.replace(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i,"#$1$1$2$2$3$3").toLowerCase());const[,e,n,t]=/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(a)??(()=>{throw new Error(`Invalid hex colour: "${a}"`)})();return{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(t,16)}}function Qn(a){return(n=>Math.max(0,Math.min(255,n)))(a)/255}function Zn(a){return((n,t=255)=>Math.max(0,Math.min(t,n)))(Math.round(a*255))}function ve(a){if(!(a!=null&&a.startsWith("D:"))||a.length<16)return;const e=+a.slice(2,6),n=+a.slice(6,8)-1,t=+a.slice(8,10),r=+a.slice(10,12),o=+a.slice(12,14),i=+a.slice(14,16);return new Date(Date.UTC(e,n,t,r,o,i))}function Ue(a=new Date){const e=(d,l=2)=>d.toString().padStart(l,"0"),n=a.getUTCFullYear(),t=e(a.getUTCMonth()+1),r=e(a.getUTCDate()),o=e(a.getUTCHours()),i=e(a.getUTCMinutes()),s=e(a.getUTCSeconds());return`D:${n}${t}${r}${o}${i}${s}`}const Je=Object.freeze([{id:Ge.Left,label:"Left",css:"left"},{id:Ge.Center,label:"Center",css:"center"},{id:Ge.Right,label:"Right",css:"right"}]);Je.reduce((a,e)=>(a[e.id]=e,a),{});Je.reduce((a,e)=>(a[e.css]=e.id,a),{});Je.map(a=>({value:a.id,label:a.label}));var _n=(a=>(a.Courier="Courier",a.Helvetica="Helvetica",a.Times="Times",a.Symbol="Symbol",a.ZapfDingbats="ZapfDingbats",a.Unknown="Unknown",a))(_n||{});W.Helvetica;const et={id:W.Helvetica,family:"Helvetica",bold:!1,italic:!1,label:"Helvetica",css:"Helvetica, Arial, sans-serif"},Qe=Object.freeze([{id:W.Courier,family:"Courier",bold:!1,italic:!1,label:"Courier",css:"Courier, monospace"},{id:W.Courier_Bold,family:"Courier",bold:!0,italic:!1,label:"Courier Bold",css:"Courier, monospace"},{id:W.Courier_BoldOblique,family:"Courier",bold:!0,italic:!0,label:"Courier Bold Oblique",css:"Courier, monospace"},{id:W.Courier_Oblique,family:"Courier",bold:!1,italic:!0,label:"Courier Oblique",css:"Courier, monospace"},et,{id:W.Helvetica_Bold,family:"Helvetica",bold:!0,italic:!1,label:"Helvetica Bold",css:"Helvetica, Arial, sans-serif"},{id:W.Helvetica_BoldOblique,family:"Helvetica",bold:!0,italic:!0,label:"Helvetica Bold Oblique",css:"Helvetica, Arial, sans-serif"},{id:W.Helvetica_Oblique,family:"Helvetica",bold:!1,italic:!0,label:"Helvetica Oblique",css:"Helvetica, Arial, sans-serif"},{id:W.Times_Roman,family:"Times",bold:!1,italic:!1,label:"Times Roman",css:'"Times New Roman", Times, serif'},{id:W.Times_Bold,family:"Times",bold:!0,italic:!1,label:"Times Bold",css:'"Times New Roman", Times, serif'},{id:W.Times_BoldItalic,family:"Times",bold:!0,italic:!0,label:"Times Bold Italic",css:'"Times New Roman", Times, serif'},{id:W.Times_Italic,family:"Times",bold:!1,italic:!0,label:"Times Italic",css:'"Times New Roman", Times, serif'},{id:W.Symbol,family:"Symbol",bold:!1,italic:!1,label:"Symbol",css:"Symbol, serif"},{id:W.ZapfDingbats,family:"ZapfDingbats",bold:!1,italic:!1,label:"Zapf Dingbats",css:"ZapfDingbats, serif"}]);Qe.reduce((a,e)=>(a[e.id]=e,a),{});const nt=new Map;for(const a of Qe)nt.set(`${a.family}_${a.bold}_${a.italic}`,a.id);Object.values(_n).filter(a=>a!=="Unknown").map(a=>({value:a,label:a}));[...new Set(Qe.map(a=>a.family))];const Ie=Object.freeze([{id:V.Normal,label:"Normal",css:"normal"},{id:V.Multiply,label:"Multiply",css:"multiply"},{id:V.Screen,label:"Screen",css:"screen"},{id:V.Overlay,label:"Overlay",css:"overlay"},{id:V.Darken,label:"Darken",css:"darken"},{id:V.Lighten,label:"Lighten",css:"lighten"},{id:V.ColorDodge,label:"Color Dodge",css:"color-dodge"},{id:V.ColorBurn,label:"Color Burn",css:"color-burn"},{id:V.HardLight,label:"Hard Light",css:"hard-light"},{id:V.SoftLight,label:"Soft Light",css:"soft-light"},{id:V.Difference,label:"Difference",css:"difference"},{id:V.Exclusion,label:"Exclusion",css:"exclusion"},{id:V.Hue,label:"Hue",css:"hue"},{id:V.Saturation,label:"Saturation",css:"saturation"},{id:V.Color,label:"Color",css:"color"},{id:V.Luminosity,label:"Luminosity",css:"luminosity"}]);Ie.reduce((a,e)=>(a[e.id]=e,a),{});Ie.reduce((a,e)=>(a[e.css]=e.id,a),{});Ie.map(a=>({value:a.id,label:a.label}));Ie.map(a=>a.id);function Xe(a){if(a instanceof se)return{type:"noop"};if(a instanceof kn)return{type:"console"};if(a instanceof Gn)return{type:"perf"};if(a instanceof vn){const e=a;return{type:"level",config:{level:e.level,logger:Xe(e.logger)}}}return a instanceof wn?{type:"all",config:{loggers:a.loggers.map(Xe)}}:{type:"noop"}}function tt(a){var e;if(typeof((e=globalThis.crypto)==null?void 0:e.getRandomValues)=="function")return globalThis.crypto.getRandomValues(new Uint8Array(a));if(typeof require=="function")try{const{randomBytes:t}=require("crypto");return t(a)}catch{}const n=new Uint8Array(a);for(let t=0;t<a;t++)n[t]=Math.floor(Math.random()*256);return n}function ye(){var a;if(typeof((a=globalThis.crypto)==null?void 0:a.randomUUID)=="function")return globalThis.crypto.randomUUID();const e=tt(16);e[6]=e[6]&15|64,e[8]=e[8]&63|128;const n=Array.from(e,t=>t.toString(16).padStart(2,"0")).join("");return`${n.slice(0,8)}-${n.slice(8,12)}-${n.slice(12,16)}-${n.slice(16,20)}-${n.slice(20)}`}class he extends N{constructor(e={}){super(),this.children=new Map,this.childResults=[],this.completedCount=0,this.expectedCount=0,this.isFinalized=!1,this.config={aggregate:e.aggregate??(n=>n),onChildComplete:e.onChildComplete??(()=>{}),failFast:e.failFast??!0}}addChild(e,n){if(this.state.stage!==Me.Pending)return this.state.stage===Me.Aborted&&e.abort(this.state.reason),this;const t=n??this.expectedCount;return this.expectedCount=Math.max(this.expectedCount,t+1),this.children.set(e,t),e.wait(r=>this.handleChildSuccess(e,r,t),r=>this.handleChildError(e,r,t)),this}finalize(){return this.isFinalized?this:(this.isFinalized=!0,this.expectedCount===0&&this.resolve(this.config.aggregate([])),this)}handleChildSuccess(e,n,t){if(this.state.stage!==Me.Pending)return;this.childResults[t]=n,this.completedCount++,this.children.delete(e);const r=this.config.onChildComplete(this.completedCount,this.expectedCount,n,t);if(r!==void 0&&this.progress(r),this.completedCount===this.expectedCount){const o=this.config.aggregate(this.childResults);this.resolve(o)}}handleChildError(e,n,t){if(this.state.stage===Me.Pending){if(this.children.delete(e),this.config.failFast){for(const[r]of this.children)r.abort("Sibling task failed");this.children.clear(),this.fail(n)}else if(this.childResults[t]=void 0,this.completedCount++,this.completedCount===this.expectedCount){const r=this.config.aggregate(this.childResults);this.resolve(r)}}}abort(e){for(const[n]of this.children)n.abort(e);this.children.clear(),super.abort(e)}reject(e){for(const[n]of this.children)n.abort(e);this.children.clear(),super.reject(e)}getPendingCount(){return this.children.size}getCompletedCount(){return this.completedCount}static gather(e){const n=new he({aggregate:t=>t,onChildComplete:(t,r)=>({completed:t,total:r})});return e.forEach((t,r)=>n.addChild(t,r)),n.finalize(),n}static gatherIndexed(e){const n=new he({aggregate:t=>{const r={};return t.forEach((o,i)=>{r[i]=o}),r},onChildComplete:(t,r,o,i)=>({page:i,result:o})});return e.forEach((t,r)=>n.addChild(t,r)),n.finalize(),n}static gatherFrom(e,n){const t=new he(n);return e.forEach((r,o)=>t.addChild(r,o)),t.finalize(),t}static first(e){let n=!1;const t=new he({aggregate:r=>r[0],failFast:!1});return t.handleChildSuccess=(r,o)=>{if(!n){n=!0;for(const[i]of t.children)i!==r&&i.abort("Race won by sibling");t.resolve(o)}},e.forEach((r,o)=>t.addChild(r,o)),t.finalize(),t}}function rt(a){if(a.byteLength<4)return null;const e=new Uint8Array(a);return e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71?ot(a):e[0]===255&&e[1]===216&&e[2]===255?at(a):e[0]===37&&e[1]===80&&e[2]===68&&e[3]===70?{mimeType:"application/pdf"}:null}function ot(a){if(a.byteLength<24)return null;const e=new DataView(a),n=e.getUint32(16),t=e.getUint32(20);return n===0||t===0?null:{mimeType:"image/png",width:n,height:t}}function at(a){const e=new Uint8Array(a);let n=2;for(;n+4<e.byteLength;){if(e[n]!==255)return null;const t=e[n+1];if(t>=192&&t<=195){if(n+9>e.byteLength)return null;const r=new DataView(a,n+5),o=r.getUint16(0),i=r.getUint16(2);return i===0||o===0?null:{mimeType:"image/jpeg",width:i,height:o}}if(t===216||t===217)n+=2;else if(t===255)n+=1;else{const r=e[n+2]<<8|e[n+3];n+=2+r}}return null}const ue="TaskQueue",ce="Queue";var C=(a=>(a[a.CRITICAL=3]="CRITICAL",a[a.HIGH=2]="HIGH",a[a.MEDIUM=1]="MEDIUM",a[a.LOW=0]="LOW",a))(C||{});class it{constructor(e={}){this.queue=[],this.running=0,this.resultTasks=new Map,this.idleListeners=new Set;const{concurrency:n=1,comparator:t,ranker:r,onIdle:o,maxQueueSize:i,autoStart:s=!0,logger:d}=e;this.logger=d??new se,this.opts={concurrency:Math.max(1,n),comparator:t,ranker:r,onIdle:o??(()=>{}),maxQueueSize:i??Number.POSITIVE_INFINITY,autoStart:s}}setComparator(e){this.opts.comparator=e}setRanker(e){this.opts.ranker=e}size(){return this.queue.length}inFlight(){return this.running}isIdle(){return this.queue.length===0&&this.running===0}async drain(){this.isIdle()||await new Promise(e=>{const n=()=>{this.isIdle()&&(this.offIdle(n),e())};this.onIdle(n)})}notifyIdle(){this.isIdle()&&([...this.idleListeners].forEach(e=>e()),this.idleListeners.clear(),this.opts.onIdle())}onIdle(e){this.idleListeners.add(e)}offIdle(e){this.idleListeners.delete(e)}enqueue(e,n={}){const t=this.generateId(),r=n.priority??1,o=new N;if(this.queue.length>=this.opts.maxQueueSize){const d=new Error("Queue is full (maxQueueSize reached).");return o.reject(d),o}this.resultTasks.set(t,o);const i={id:t,priority:r,meta:n.meta??e.meta,executeFactory:e.execute};this.queue.push(i),this.logger.debug(ue,ce,`Task enqueued: ${t} | Priority: ${r} | Running: ${this.running} | Queued: ${this.queue.length}`);const s=o.abort.bind(o);return o.abort=d=>{this.logger.debug(ue,ce,`Task aborted: ${t}`),this.cancel(t),s(d)},this.opts.autoStart&&this.process(n.fifo===!0),o}cancel(e){const n=this.queue.length;this.queue=this.queue.filter(t=>t.id===e?(t.cancelled=!0,!1):!0),this.resultTasks.delete(e),n!==this.queue.length&&(this.logger.debug(ue,ce,`Task cancelled and removed: ${e}`),this.kick())}kick(){queueMicrotask(()=>this.process())}async process(e=!1){for(this.logger.debug(ue,ce,`process() called | Running: ${this.running} | Concurrency: ${this.opts.concurrency} | Queued: ${this.queue.length}`);this.running<this.opts.concurrency&&this.queue.length>0;){this.logger.debug(ue,ce,`Starting new task | Running: ${this.running} | Queued: ${this.queue.length}`),e||this.sortQueue();const n=this.queue.shift();if(n.cancelled){this.logger.debug(ue,ce,`Skipping cancelled task: ${n.id}`);continue}const t=this.resultTasks.get(n.id);t&&(this.running++,(async()=>{let r=null;try{if(r=n.executeFactory(),!r)throw new Error("Task factory returned null/undefined");r.wait(o=>{t.state.stage===0&&t.resolve(o)},o=>{t.state.stage===0&&(o.type==="abort"?t.abort(o.reason):t.reject(o.reason))}),r.onProgress(o=>{t.progress(o)}),await r.toPromise()}catch(o){t.state.stage===0&&t.reject(o)}finally{this.resultTasks.delete(n.id),this.running--,this.logger.debug(ue,ce,`Task completed: ${n.id} | Running: ${this.running} | Queued: ${this.queue.length}`),this.isIdle()?this.notifyIdle():this.queue.length>0&&this.kick()}})().catch(r=>{this.logger.error(ue,ce,"Unhandled error in task execution wrapper:",r),this.running=Math.max(0,this.running-1),this.isIdle()?this.notifyIdle():this.queue.length>0&&this.kick()}))}}sortQueue(){const{comparator:e,ranker:n}=this.opts;if(e){this.queue.sort(e);return}const t=new Map,r=o=>n?(t.has(o.id)||t.set(o.id,n(o)),t.get(o.id)):this.defaultRank(o);this.queue.sort((o,i)=>{if(o.priority!==i.priority)return i.priority-o.priority;const s=r(o),d=r(i);return s!==d?d-s:this.extractTime(o.id)-this.extractTime(i.id)})}defaultRank(e){return 0}generateId(){return typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`}extractTime(e){const n=Number(e.split("-")[0]);return Number.isFinite(n)?n:0}}const je="PdfEngine",$e="Orchestrator";class bn{constructor(e,n){this.executor=e,this.logger=n.logger??new se,this.options={imageConverter:n.imageConverter,fetcher:n.fetcher??(typeof fetch<"u"?(t,r)=>fetch(t,r):void 0),logger:this.logger},this.workerQueue=new it({concurrency:1,autoStart:!0,logger:this.logger}),this.logger.debug(je,$e,"PdfEngine orchestrator created")}chunkArray(e,n){const t=[];for(let r=0;r<e.length;r+=n)t.push(e.slice(r,r+n));return t}isSupport(e){const n=new N;return n.resolve([Te.Create,Te.Read,Te.Update,Te.Delete]),n}destroy(){var e,n;const t=new N;try{this.executor.destroy(),(n=(e=this.options.imageConverter).destroy)==null||n.call(e),t.resolve(!0)}catch(r){t.reject({code:F.Unknown,message:String(r)})}return t}openDocumentUrl(e,n){const t=new N;return(async()=>{try{if(!this.options.fetcher)throw new Error("Fetcher is not set");const o=await(await this.options.fetcher(e.url,n==null?void 0:n.requestOptions)).arrayBuffer(),i={id:e.id,content:o};this.openDocumentBuffer(i,{password:n==null?void 0:n.password,normalizeRotation:n==null?void 0:n.normalizeRotation}).wait(s=>t.resolve(s),s=>t.fail(s))}catch(r){t.reject({code:F.Unknown,message:String(r)})}})(),t}openDocumentBuffer(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.openDocumentBuffer(e,n),meta:{docId:e.id,operation:"openDocumentBuffer"}},{priority:C.CRITICAL})}getMetadata(e){return this.workerQueue.enqueue({execute:()=>this.executor.getMetadata(e),meta:{docId:e.id,operation:"getMetadata"}},{priority:C.MEDIUM})}setMetadata(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.setMetadata(e,n),meta:{docId:e.id,operation:"setMetadata"}},{priority:C.MEDIUM})}getDocPermissions(e){return this.workerQueue.enqueue({execute:()=>this.executor.getDocPermissions(e),meta:{docId:e.id,operation:"getDocPermissions"}},{priority:C.MEDIUM})}getDocUserPermissions(e){return this.workerQueue.enqueue({execute:()=>this.executor.getDocUserPermissions(e),meta:{docId:e.id,operation:"getDocUserPermissions"}},{priority:C.MEDIUM})}getSignatures(e){return this.workerQueue.enqueue({execute:()=>this.executor.getSignatures(e),meta:{docId:e.id,operation:"getSignatures"}},{priority:C.MEDIUM})}getBookmarks(e){return this.workerQueue.enqueue({execute:()=>this.executor.getBookmarks(e),meta:{docId:e.id,operation:"getBookmarks"}},{priority:C.MEDIUM})}setBookmarks(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.setBookmarks(e,n),meta:{docId:e.id,operation:"setBookmarks"}},{priority:C.MEDIUM})}deleteBookmarks(e){return this.workerQueue.enqueue({execute:()=>this.executor.deleteBookmarks(e),meta:{docId:e.id,operation:"deleteBookmarks"}},{priority:C.MEDIUM})}renderPage(e,n,t){return this.renderWithEncoding(()=>this.executor.renderPageRaw(e,n,t),t,e.id,n.index,C.CRITICAL)}renderPageRect(e,n,t,r){return this.renderWithEncoding(()=>this.executor.renderPageRect(e,n,t,r),r,e.id,n.index,C.HIGH)}renderPageRaw(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.renderPageRaw(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"renderPageRaw"}},{priority:C.HIGH})}renderPageRectRaw(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.renderPageRect(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"renderPageRectRaw"}},{priority:C.HIGH})}renderThumbnail(e,n,t){return this.renderWithEncoding(()=>this.executor.renderThumbnailRaw(e,n,t),t,e.id,n.index,C.MEDIUM)}renderPageAnnotation(e,n,t,r){return this.renderWithEncoding(()=>this.executor.renderPageAnnotationRaw(e,n,t,r),r,e.id,n.index,C.MEDIUM)}renderPageAnnotations(e,n,t){const r=new N,o=this.workerQueue.enqueue({execute:()=>this.executor.renderPageAnnotationsRaw(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"renderPageAnnotationsRaw"}},{priority:C.MEDIUM}),i=r.abort.bind(r);return r.abort=s=>{o.abort(s),i(s)},o.wait(s=>{r.state.stage===0&&this.encodeAppearanceMap(s,t,r)},s=>{r.state.stage===0&&r.fail(s)}),r}renderPageAnnotationsRaw(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.renderPageAnnotationsRaw(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"renderPageAnnotationsRaw"}},{priority:C.MEDIUM})}renderWithEncoding(e,n,t,r,o=C.CRITICAL){const i=new N,s=this.workerQueue.enqueue({execute:()=>e(),meta:{docId:t,pageIndex:r,operation:"render"}},{priority:o}),d=i.abort.bind(i);return i.abort=l=>{s.abort(l),d(l)},s.wait(l=>{i.state.stage===0&&this.encodeImage(l,n,i)},l=>{i.state.stage===0&&i.fail(l)}),i}encodeImage(e,n,t){const r=(n==null?void 0:n.imageType)??"image/png",o=n==null?void 0:n.quality,i={data:new Uint8ClampedArray(e.data),width:e.width,height:e.height};this.options.imageConverter(()=>i,r,o).then(s=>t.resolve(s)).catch(s=>t.reject({code:F.Unknown,message:String(s)}))}encodeAppearanceMap(e,n,t){const r=(n==null?void 0:n.imageType)??"image/png",o=n==null?void 0:n.imageQuality,i=u=>{const c={data:new Uint8ClampedArray(u.data),width:u.width,height:u.height};return this.options.imageConverter(()=>c,r,o)},s=[],d={},l=["normal","rollover","down"];for(const[u,c]of Object.entries(e)){const g={};d[u]=g;for(const h of l){const f=c[h];f&&s.push(i(f.data).then(_=>{g[h]={data:_,rect:f.rect}}))}}Promise.all(s).then(()=>{t.state.stage===0&&t.resolve(d)}).catch(u=>{t.state.stage===0&&t.reject({code:F.Unknown,message:String(u)})})}getPageAnnotations(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageAnnotations(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageAnnotations"}},{priority:C.MEDIUM})}createPageAnnotation(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.createPageAnnotation(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"createPageAnnotation"}},{priority:C.MEDIUM})}updatePageAnnotation(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.updatePageAnnotation(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"updatePageAnnotation"}},{priority:C.MEDIUM})}removePageAnnotation(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.removePageAnnotation(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"removePageAnnotation"}},{priority:C.MEDIUM})}getAllAnnotations(e){const n=this.chunkArray(e.pages,500);this.logger.debug(je,$e,`getAllAnnotations: ${e.pages.length} pages in ${n.length} chunks`);const t=new he({aggregate:r=>Object.assign({},...r)});return n.forEach((r,o)=>{const i=this.workerQueue.enqueue({execute:()=>this.executor.getAnnotationsBatch(e,r),meta:{docId:e.id,operation:"getAnnotationsBatch",chunkSize:r.length}},{priority:C.LOW});i.onProgress(s=>{t.progress({page:s.pageIndex,result:s.result})}),t.addChild(i,o)}),t.finalize(),t}getPageTextRects(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageTextRects(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageTextRects"}},{priority:C.MEDIUM})}searchAllPages(e,n,t){const r=Array.isArray(t==null?void 0:t.flags)?t.flags.reduce((s,d)=>s|d,0):(t==null?void 0:t.flags)??0,o=this.chunkArray(e.pages,25);this.logger.debug(je,$e,`searchAllPages: ${e.pages.length} pages in ${o.length} chunks`);const i=new he({aggregate:s=>{const d=s.flatMap(l=>Object.values(l).flat());return{results:d,total:d.length}}});return o.forEach((s,d)=>{const l=this.workerQueue.enqueue({execute:()=>this.executor.searchBatch(e,s,n,r),meta:{docId:e.id,operation:"searchBatch",chunkSize:s.length}},{priority:C.LOW});l.onProgress(u=>{i.progress({page:u.pageIndex,results:u.result})}),i.addChild(l,d)}),i.finalize(),i}getAttachments(e){return this.workerQueue.enqueue({execute:()=>this.executor.getAttachments(e),meta:{docId:e.id,operation:"getAttachments"}},{priority:C.MEDIUM})}addAttachment(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.addAttachment(e,n),meta:{docId:e.id,operation:"addAttachment"}},{priority:C.MEDIUM})}removeAttachment(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.removeAttachment(e,n),meta:{docId:e.id,operation:"removeAttachment"}},{priority:C.MEDIUM})}readAttachmentContent(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.readAttachmentContent(e,n),meta:{docId:e.id,operation:"readAttachmentContent"}},{priority:C.MEDIUM})}getDocumentJavaScriptActions(e){return this.workerQueue.enqueue({execute:()=>this.executor.getDocumentJavaScriptActions(e),meta:{docId:e.id,operation:"getDocumentJavaScriptActions"}},{priority:C.MEDIUM})}getPageAnnoWidgets(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageAnnoWidgets(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageAnnoWidgets"}},{priority:C.MEDIUM})}getPageWidgetJavaScriptActions(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageWidgetJavaScriptActions(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageWidgetJavaScriptActions"}},{priority:C.MEDIUM})}setFormFieldValue(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.setFormFieldValue(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"setFormFieldValue"}},{priority:C.MEDIUM})}setFormFieldState(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.setFormFieldState(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"setFormFieldState"}},{priority:C.MEDIUM})}renameWidgetField(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.renameWidgetField(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"renameWidgetField"}},{priority:C.MEDIUM})}shareWidgetField(e,n,t,r,o){return this.workerQueue.enqueue({execute:()=>this.executor.shareWidgetField(e,n,t,r,o),meta:{docId:e.id,pageIndex:n.index,operation:"shareWidgetField"}},{priority:C.MEDIUM})}regenerateWidgetAppearances(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.regenerateWidgetAppearances(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"regenerateWidgetAppearances"}},{priority:C.MEDIUM})}flattenPage(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.flattenPage(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"flattenPage"}},{priority:C.MEDIUM})}extractPages(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.extractPages(e,n),meta:{docId:e.id,pageIndexes:n,operation:"extractPages"}},{priority:C.MEDIUM})}createDocument(e){return this.workerQueue.enqueue({execute:()=>this.executor.createDocument(e),meta:{docId:e,operation:"createDocument"}},{priority:C.MEDIUM})}importPages(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.importPages(e,n,t,r),meta:{docId:e.id,operation:"importPages"}},{priority:C.MEDIUM})}deletePage(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.deletePage(e,n),meta:{docId:e.id,operation:"deletePage"}},{priority:C.MEDIUM})}extractText(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.extractText(e,n),meta:{docId:e.id,pageIndexes:n,operation:"extractText"}},{priority:C.MEDIUM})}redactTextInRects(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.redactTextInRects(e,n,t,r),meta:{docId:e.id,pageIndex:n.index,operation:"redactTextInRects"}},{priority:C.MEDIUM})}applyRedaction(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.applyRedaction(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"applyRedaction"}},{priority:C.MEDIUM})}applyAllRedactions(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.applyAllRedactions(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"applyAllRedactions"}},{priority:C.MEDIUM})}flattenAnnotation(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.flattenAnnotation(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"flattenAnnotation"}},{priority:C.MEDIUM})}exportAnnotationAppearanceAsPdf(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.exportAnnotationAppearanceAsPdf(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"exportAnnotationAppearanceAsPdf"}},{priority:C.MEDIUM})}exportAnnotationsAppearanceAsPdf(e,n,t){return this.workerQueue.enqueue({execute:()=>this.executor.exportAnnotationsAppearanceAsPdf(e,n,t),meta:{docId:e.id,pageIndex:n.index,operation:"exportAnnotationsAppearanceAsPdf"}},{priority:C.MEDIUM})}getTextSlices(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getTextSlices(e,n),meta:{docId:e.id,slices:n,operation:"getTextSlices"}},{priority:C.MEDIUM})}getPageGlyphs(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageGlyphs(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageGlyphs"}},{priority:C.MEDIUM})}getPageGeometry(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageGeometry(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageGeometry"}},{priority:C.MEDIUM})}getPageTextRuns(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.getPageTextRuns(e,n),meta:{docId:e.id,pageIndex:n.index,operation:"getPageTextRuns"}},{priority:C.MEDIUM})}merge(e){return this.workerQueue.enqueue({execute:()=>this.executor.merge(e),meta:{docId:e.map(n=>n.id).join(","),operation:"merge"}},{priority:C.MEDIUM})}mergePages(e){return this.workerQueue.enqueue({execute:()=>this.executor.mergePages(e),meta:{docId:e.map(n=>n.docId).join(","),operation:"mergePages"}},{priority:C.MEDIUM})}preparePrintDocument(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.preparePrintDocument(e,n),meta:{docId:e.id,operation:"preparePrintDocument"}},{priority:C.MEDIUM})}saveAsCopy(e){return this.workerQueue.enqueue({execute:()=>this.executor.saveAsCopy(e),meta:{docId:e.id,operation:"saveAsCopy"}},{priority:C.MEDIUM})}closeDocument(e){return this.workerQueue.enqueue({execute:()=>this.executor.closeDocument(e),meta:{docId:e.id,operation:"closeDocument"}},{priority:C.MEDIUM})}closeAllDocuments(){return this.workerQueue.enqueue({execute:()=>this.executor.closeAllDocuments(),meta:{operation:"closeAllDocuments"}},{priority:C.MEDIUM})}setDocumentEncryption(e,n,t,r){return this.workerQueue.enqueue({execute:()=>this.executor.setDocumentEncryption(e,n,t,r),meta:{docId:e.id,operation:"setDocumentEncryption"}},{priority:C.MEDIUM})}removeEncryption(e){return this.workerQueue.enqueue({execute:()=>this.executor.removeEncryption(e),meta:{docId:e.id,operation:"removeEncryption"}},{priority:C.MEDIUM})}unlockOwnerPermissions(e,n){return this.workerQueue.enqueue({execute:()=>this.executor.unlockOwnerPermissions(e,n),meta:{docId:e.id,operation:"unlockOwnerPermissions"}},{priority:C.MEDIUM})}isEncrypted(e){return this.workerQueue.enqueue({execute:()=>this.executor.isEncrypted(e),meta:{docId:e.id,operation:"isEncrypted"}},{priority:C.MEDIUM})}isOwnerUnlocked(e){return this.workerQueue.enqueue({execute:()=>this.executor.isOwnerUnlocked(e),meta:{docId:e.id,operation:"isOwnerUnlocked"}},{priority:C.MEDIUM})}}function Ze(a,e,n){const t=e*n*4,r=66,o=s=>[s&255,s>>>8&255,s>>>16&255,s>>>24&255],i=new Uint8Array([66,77,...o(r+t),0,0,0,0,r,0,0,0,40,0,0,0,...o(e),...o(-n),1,0,32,0,3,0,0,0,...o(t),0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,255,0,0,0,0,255,0,0,0,0,255,0]);return new Blob([i,new Uint8Array(a.buffer,a.byteOffset,a.byteLength)],{type:"image/bmp"})}class mn extends Error{constructor(e){super(e),this.name="ImageConverterError"}}const Dn=(a,e="image/png",n)=>{const t=a();if(e==="image/bmp")return Promise.resolve(Ze(t.data,t.width,t.height));if(typeof document>"u")return Promise.reject(new mn("document is not available. This converter requires a browser environment."));const r=new ImageData(t.data,t.width,t.height);return new Promise((o,i)=>{const s=document.createElement("canvas");s.width=r.width,s.height=r.height,s.getContext("2d").putImageData(r,0,0),s.toBlob(d=>{d?o(d):i(new mn("Canvas toBlob returned null"))},e,n)})};function $t(a){const e=(n,t="image/png",r)=>{const o=n();if(t==="image/bmp")return Promise.resolve(Ze(o.data,o.width,o.height));const i=new Uint8ClampedArray(o.data);return a.encode({data:i,width:o.width,height:o.height},t,r)};return e.destroy=()=>a.destroy(),e}function st(a){const e=async(n,t="image/png",r)=>{const o=n();if(t==="image/bmp")return Ze(o.data,o.width,o.height);try{const i=new Uint8ClampedArray(o.data);return await a.encode({data:i,width:o.width,height:o.height},t,r)}catch(i){return console.warn("Worker encoding failed, falling back to main-thread Canvas:",i),Dn(n,t,r)}};return e.destroy=()=>a.destroy(),e}function H(a,e,n,t=100){let r=a.wasmExports.malloc(t);for(let s=0;s<t;s++)a.HEAP8[r+s]=0;const o=e(r,t);let i;if(o>t){a.wasmExports.free(r),r=a.wasmExports.malloc(o);for(let s=0;s<o;s++)a.HEAP8[r+s]=0;e(r,o),i=n(r)}else i=n(r);return a.wasmExports.free(r),i}function We(a,e){const n=e(0,0),t=a.wasmExports.malloc(n);e(t,n);const r=new ArrayBuffer(n),o=new DataView(r);for(let i=0;i<n;i++)o.setInt8(i,a.getValue(t+i,"i8"));return a.wasmExports.free(t),r}const dt=new Set(["Title","Author","Subject","Keywords","Producer","Creator","CreationDate","ModDate","Trapped"]);function lt(a){if(!a||a.length>127||dt.has(a)||a[0]==="/")return!1;for(let e=0;e<a.length;e++){const n=a.charCodeAt(e);if(n<32||n>126)return!1}return!0}function ut(a,e,n,t){const r=e.origin.x,o=e.origin.y,i=r+e.size.width,s=o+e.size.height,d=n.width,l=n.height,u=Math.hypot(a.a,a.b),c=Math.hypot(a.c,a.d),g=(t&1)===1,h=g?Math.max(1,Math.round(l*u)):Math.max(1,Math.round(d*u)),f=g?Math.max(1,Math.round(d*c)):Math.max(1,Math.round(l*c));let _,b;switch(t){case me.Degree0:_=-Math.round(r*u),b=-Math.round(o*c);break;case me.Degree90:_=Math.round((s-l)*u),b=-Math.round(r*c);break;case me.Degree180:_=Math.round((i-d)*u),b=Math.round((s-l)*c);break;case me.Degree270:_=-Math.round(o*u),b=Math.round((i-d)*c);break;default:_=-Math.round(r*u),b=-Math.round(o*c);break}return{startX:_,startY:b,formsWidth:h,formsHeight:f,scaleX:u,scaleY:c}}const Oe=a=>a,ct={pageTtl:5e3,maxPagesPerDocument:10,normalizeRotation:!1};class pt{constructor(e,n,t={}){this.pdfium=e,this.memoryManager=n,this.docs=new Map,this.config={...ct,...t}}setDocument(e,n,t,r=!1){let o=this.docs.get(e);if(!o){const i={...this.config,normalizeRotation:r};o=new mt(n,t,this.pdfium,this.memoryManager,i),this.docs.set(e,o)}}getContext(e){return this.docs.get(e)}closeDocument(e){const n=this.docs.get(e);return n?(this.docs.delete(e),n.dispose(),!0):!1}closeAllDocuments(){for(const e of this.docs.values())e.dispose();this.docs.clear()}updateConfig(e){Object.assign(this.config,e);for(const n of this.docs.values())n.updateConfig(this.config)}getCacheStats(){const e={};let n=0;for(const[t,r]of this.docs.entries()){const o=r.getCacheSize();e[t]=o,n+=o}return{documents:this.docs.size,totalPages:n,pagesByDocument:e}}}class mt{constructor(e,n,t,r,o){this.filePtr=e,this.docPtr=n,this.memoryManager=r,this.disposed=!1,this.normalizeRotation=o.normalizeRotation,this.pageCache=new gt(t,n,o)}acquirePage(e){return this.pageCache.acquire(e)}borrowPage(e,n){return this.pageCache.borrowPage(e,n)}updateConfig(e){this.pageCache.updateConfig(e)}getCacheSize(){return this.pageCache.size()}dispose(){this.disposed||(this.disposed=!0,this.pageCache.forceReleaseAll(),this.pageCache.pdf.FPDF_CloseDocument(this.docPtr),this.memoryManager.free(Oe(this.filePtr)))}}class gt{constructor(e,n,t){this.pdf=e,this.docPtr=n,this.cache=new Map,this.accessOrder=[],this.config=t}acquire(e){let n=this.cache.get(e);if(!n){this.evictIfNeeded();let t;this.config.normalizeRotation?t=this.pdf.EPDF_LoadPageNormalized(this.docPtr,e,0):t=this.pdf.FPDF_LoadPage(this.docPtr,e),n=new ft(this.pdf,this.docPtr,e,t,this.config.pageTtl,()=>{this.cache.delete(e),this.removeFromAccessOrder(e)}),this.cache.set(e,n)}return this.updateAccessOrder(e),n.clearExpiryTimer(),n.bumpRefCount(),n}borrowPage(e,n){const t=this.cache.has(e),r=this.acquire(e);try{return n(r)}finally{t?r.release():r.disposeImmediate()}}forceReleaseAll(){for(const e of this.cache.values())e.disposeImmediate();this.cache.clear(),this.accessOrder.length=0}updateConfig(e){this.config=e;for(const n of this.cache.values())n.updateTtl(e.pageTtl);this.evictIfNeeded()}size(){return this.cache.size}evictIfNeeded(){for(;this.cache.size>=this.config.maxPagesPerDocument;){const e=this.accessOrder[0];if(e!==void 0){const n=this.cache.get(e);if(n)if(n.getRefCount()===0)n.disposeImmediate();else break;else this.removeFromAccessOrder(e)}else break}}updateAccessOrder(e){this.removeFromAccessOrder(e),this.accessOrder.push(e)}removeFromAccessOrder(e){const n=this.accessOrder.indexOf(e);n>-1&&this.accessOrder.splice(n,1)}}class ft{constructor(e,n,t,r,o,i){this.pdf=e,this.docPtr=n,this.pageIdx=t,this.pagePtr=r,this.onFinalDispose=i,this.refCount=0,this.disposed=!1,this.ttl=o}bumpRefCount(){if(this.disposed)throw new Error("Context already disposed");this.refCount++}getRefCount(){return this.refCount}clearExpiryTimer(){this.expiryTimer&&(clearTimeout(this.expiryTimer),this.expiryTimer=void 0)}updateTtl(e){this.ttl=e,this.expiryTimer&&this.refCount===0&&(this.clearExpiryTimer(),this.expiryTimer=setTimeout(()=>this.disposeImmediate(),this.ttl))}release(){this.disposed||(this.refCount--,this.refCount===0&&(this.expiryTimer=setTimeout(()=>this.disposeImmediate(),this.ttl)))}disposeImmediate(){this.disposed||(this.disposed=!0,this.clearExpiryTimer(),this.textPagePtr!==void 0&&this.pdf.FPDFText_ClosePage(this.textPagePtr),this.pdf.FPDF_ClosePage(this.pagePtr),this.onFinalDispose())}getTextPage(){return this.ensureAlive(),this.textPagePtr===void 0&&(this.textPagePtr=this.pdf.FPDFText_LoadPage(this.pagePtr)),this.textPagePtr}withAnnotation(e,n){this.ensureAlive();const t=this.pdf.FPDFPage_GetAnnot(this.pagePtr,e);try{return n(t)}finally{this.pdf.FPDFPage_CloseAnnot(t)}}withFormHandle(e){this.ensureAlive();const n=this.pdf.PDFiumExt_OpenFormFillInfo(),t=this.pdf.PDFiumExt_InitFormFillEnvironment(this.docPtr,n);this.pdf.FORM_OnAfterLoadPage(this.pagePtr,t);try{return e(t)}finally{this.pdf.FORM_OnBeforeClosePage(this.pagePtr,t),this.pdf.PDFiumExt_ExitFormFillEnvironment(t),this.pdf.PDFiumExt_CloseFormFillInfo(n)}}ensureAlive(){if(this.disposed)throw new Error("PageContext already disposed")}}const ht={MAX_TOTAL_MEMORY:2*1024*1024*1024},gn={MEMORY:ht},He="PDFiumEngine",ze="MemoryManager";class Pt{constructor(e,n){this.pdfiumModule=e,this.logger=n,this.allocations=new Map,this.totalAllocated=0}malloc(e){if(this.totalAllocated+e>gn.MEMORY.MAX_TOTAL_MEMORY)throw new Error(`Total memory usage would exceed limit: ${this.totalAllocated+e} > ${gn.MEMORY.MAX_TOTAL_MEMORY}`);const n=this.pdfiumModule.pdfium.wasmExports.malloc(e);if(!n)throw new Error(`Failed to allocate ${e} bytes`);const t={ptr:Oe(n),size:e,timestamp:Date.now(),stack:this.logger.isEnabled("debug")?new Error().stack:void 0};return this.allocations.set(n,t),this.totalAllocated+=e,Oe(n)}free(e){const n=this.allocations.get(e);n?(this.totalAllocated-=n.size,this.allocations.delete(e)):this.logger.warn(He,ze,`Freeing untracked pointer: ${e}`),this.pdfiumModule.pdfium.wasmExports.free(e)}getStats(){return{totalAllocated:this.totalAllocated,allocationCount:this.allocations.size,allocations:this.logger.isEnabled("debug")?Array.from(this.allocations.values()):[]}}checkLeaks(){if(this.allocations.size>0){this.logger.warn(He,ze,`Potential memory leak: ${this.allocations.size} unfreed allocations`);for(const[e,n]of this.allocations)this.logger.warn(He,ze,`  - ${e}: ${n.size} bytes`,n.stack)}}}const fn=36,Ft=0,_t=4,bt=8,Dt=12,Et=16,yt=20,At=24,xt=28,Mt=32,U="pdfium",j="font-fallback";class Ct{constructor(e,n=new se){this.fontHandles=new Map,this.fontCache=new Map,this.nextHandleId=1,this.module=null,this.enabled=!1,this.structPtr=0,this.releaseFnPtr=0,this.enumFontsFnPtr=0,this.mapFontFnPtr=0,this.getFontFnPtr=0,this.getFontDataFnPtr=0,this.getFaceNameFnPtr=0,this.getFontCharsetFnPtr=0,this.deleteFontFnPtr=0,this.fontConfig=e,this.logger=n}initialize(e){if(this.enabled){this.logger.warn(U,j,"Font fallback already initialized");return}this.module=e;const n=e.pdfium;if(typeof n.addFunction!="function"){this.logger.error(U,j,"addFunction not available. Make sure WASM is compiled with -sALLOW_TABLE_GROWTH");return}try{if(this.structPtr=n.wasmExports.malloc(fn),!this.structPtr)throw new Error("Failed to allocate FPDF_SYSFONTINFO struct");for(let t=0;t<fn;t++)n.setValue(this.structPtr+t,0,"i8");this.releaseFnPtr=n.addFunction(t=>{},"vi"),this.enumFontsFnPtr=n.addFunction((t,r)=>{},"vii"),this.mapFontFnPtr=n.addFunction((t,r,o,i,s,d,l)=>{const u=d?n.UTF8ToString(d):"",c=this.mapFont(r,o,i,s,u);return l&&n.setValue(l,0,"i32"),c},"iiiiiiii"),this.getFontFnPtr=n.addFunction((t,r)=>{const o=r?n.UTF8ToString(r):"";return this.mapFont(400,0,0,0,o)},"iii"),this.getFontDataFnPtr=n.addFunction((t,r,o,i,s)=>this.getFontData(r,o,i,s),"iiiiii"),this.getFaceNameFnPtr=n.addFunction((t,r,o,i)=>0,"iiiii"),this.getFontCharsetFnPtr=n.addFunction((t,r)=>{const o=this.fontHandles.get(r);return(o==null?void 0:o.charset)??0},"iii"),this.deleteFontFnPtr=n.addFunction((t,r)=>{this.deleteFont(r)},"vii"),n.setValue(this.structPtr+Ft,1,"i32"),n.setValue(this.structPtr+_t,this.releaseFnPtr,"i32"),n.setValue(this.structPtr+bt,this.enumFontsFnPtr,"i32"),n.setValue(this.structPtr+Dt,this.mapFontFnPtr,"i32"),n.setValue(this.structPtr+Et,this.getFontFnPtr,"i32"),n.setValue(this.structPtr+yt,this.getFontDataFnPtr,"i32"),n.setValue(this.structPtr+At,this.getFaceNameFnPtr,"i32"),n.setValue(this.structPtr+xt,this.getFontCharsetFnPtr,"i32"),n.setValue(this.structPtr+Mt,this.deleteFontFnPtr,"i32"),e.FPDF_SetSystemFontInfo(this.structPtr),this.enabled=!0,this.logger.info(U,j,"Font fallback system initialized (pure TypeScript)",Object.keys(this.fontConfig.fonts))}catch(t){throw this.logger.error(U,j,"Failed to initialize font fallback",t),this.cleanup(),t}}disable(){!this.enabled||!this.module||(this.module.FPDF_SetSystemFontInfo(0),this.cleanup(),this.enabled=!1,this.logger.debug(U,j,"Font fallback system disabled"))}cleanup(){if(!this.module)return;const e=this.module.pdfium;this.structPtr&&(e.wasmExports.free(this.structPtr),this.structPtr=0);const n=t=>{if(t&&typeof e.removeFunction=="function")try{e.removeFunction(t)}catch{}};n(this.releaseFnPtr),n(this.enumFontsFnPtr),n(this.mapFontFnPtr),n(this.getFontFnPtr),n(this.getFontDataFnPtr),n(this.getFaceNameFnPtr),n(this.getFontCharsetFnPtr),n(this.deleteFontFnPtr),this.releaseFnPtr=0,this.enumFontsFnPtr=0,this.mapFontFnPtr=0,this.getFontFnPtr=0,this.getFontDataFnPtr=0,this.getFaceNameFnPtr=0,this.getFontCharsetFnPtr=0,this.deleteFontFnPtr=0}isEnabled(){return this.enabled}getStats(){return{handleCount:this.fontHandles.size,cacheSize:this.fontCache.size,cachedUrls:Array.from(this.fontCache.keys())}}async preloadFonts(e){const n=e.map(r=>this.getFontUrlForCharset(r)).filter(r=>r!==null),t=[...new Set(n)];await Promise.all(t.map(async r=>{if(!this.fontCache.has(r))try{const o=await this.fetchFontAsync(r);o&&(this.fontCache.set(r,o),this.logger.debug(U,j,`Pre-loaded font: ${r}`))}catch(o){this.logger.warn(U,j,`Failed to pre-load font: ${r}`,o)}}))}mapFont(e,n,t,r,o){const i=n!==0;this.logger.debug(U,j,"MapFont called",{weight:e,italic:i,charset:t,pitchFamily:r,face:o});const s=this.findBestFontMatch(t,e,i);if(!s)return this.logger.debug(U,j,`No font configured for charset ${t}`),0;const d={id:this.nextHandleId++,charset:t,weight:e,italic:i,url:s.url,data:null};return this.fontHandles.set(d.id,d),this.logger.debug(U,j,`Created font handle ${d.id} for ${s.url} (requested: weight=${e}, italic=${i}, matched: weight=${s.matchedWeight}, italic=${s.matchedItalic})`),d.id}getFontData(e,n,t,r){const o=this.fontHandles.get(e);if(!o)return this.logger.warn(U,j,`Unknown font handle: ${e}`),0;if(o.data||(this.fontCache.has(o.url)?o.data=this.fontCache.get(o.url):(o.data=this.fetchFontSync(o.url),o.data&&this.fontCache.set(o.url,o.data))),!o.data)return this.logger.warn(U,j,`Failed to load font: ${o.url}`),0;const i=o.data;return n!==0?(this.logger.debug(U,j,`Table ${n} requested - returning 0 to request whole file`),0):(t===0||r<i.length||this.module&&(this.module.pdfium.HEAPU8.set(i,t),this.logger.debug(U,j,`Copied ${i.length} bytes to buffer for handle ${e}`)),i.length)}deleteFont(e){this.fontHandles.get(e)&&(this.logger.debug(U,j,`Deleting font handle ${e}`),this.fontHandles.delete(e))}findBestFontMatch(e,n,t){const{fonts:r,defaultFont:o,baseUrl:i}=this.fontConfig,s=r[e]??o;if(!s)return null;const d=this.normalizeToVariants(s);if(d.length===0)return null;const l=this.selectBestVariant(d,n,t);let u=l.url;return i&&!u.startsWith("http://")&&!u.startsWith("https://")&&!u.startsWith("/")&&(u=`${i}/${u}`),{url:u,matchedWeight:l.weight??400,matchedItalic:l.italic??!1}}normalizeToVariants(e){return typeof e=="string"?[{url:e,weight:400,italic:!1}]:Array.isArray(e)?e.map(n=>({url:n.url,weight:n.weight??400,italic:n.italic??!1})):[{url:e.url,weight:e.weight??400,italic:e.italic??!1}]}selectBestVariant(e,n,t){if(e.length===1)return e[0];const r=e.filter(d=>(d.italic??!1)===t),o=r.length>0?r:e;let i=o[0],s=Math.abs((i.weight??400)-n);for(const d of o){const l=d.weight??400,u=Math.abs(l-n);if(u<s)i=d,s=u;else if(u===s){const c=i.weight??400;n>=500?l>c&&(i=d):l<c&&(i=d)}}return i}getFontUrlForCharset(e){const n=this.findBestFontMatch(e,400,!1);return(n==null?void 0:n.url)??null}fetchFontSync(e){if(this.logger.debug(U,j,`Fetching font synchronously: ${e}`),this.fontConfig.fontLoader)try{const n=this.fontConfig.fontLoader(e);return n?this.logger.info(U,j,`Loaded font via custom loader: ${e} (${n.length} bytes)`):this.logger.warn(U,j,`Custom font loader returned null for: ${e}`),n}catch(n){return this.logger.error(U,j,`Error in custom font loader: ${e}`,n),null}try{const n=new XMLHttpRequest;if(n.open("GET",e,!1),n.responseType="arraybuffer",n.send(),n.status===200){const t=new Uint8Array(n.response);return this.logger.info(U,j,`Loaded font: ${e} (${t.length} bytes)`),t}else return this.logger.error(U,j,`Failed to load font: ${e} (HTTP ${n.status})`),null}catch(n){return this.logger.error(U,j,`Error fetching font: ${e}`,n),null}}async fetchFontAsync(e){if(this.fontConfig.fontLoader)try{return this.fontConfig.fontLoader(e)}catch{return null}try{const n=await fetch(e);if(n.ok){const t=await n.arrayBuffer();return new Uint8Array(t)}return null}catch{return null}}}function Wt(a,e,n){return t=>{try{const r=e.join(n,t),o=a.readFileSync(r);return o instanceof Uint8Array?o:new Uint8Array(o)}catch{return null}}}var St=(a=>(a[a.Bitmap_Gray=1]="Bitmap_Gray",a[a.Bitmap_BGR=2]="Bitmap_BGR",a[a.Bitmap_BGRx=3]="Bitmap_BGRx",a[a.Bitmap_BGRA=4]="Bitmap_BGRA",a))(St||{}),Tt=(a=>(a[a.ANNOT=1]="ANNOT",a[a.LCD_TEXT=2]="LCD_TEXT",a[a.NO_NATIVETEXT=4]="NO_NATIVETEXT",a[a.GRAYSCALE=8]="GRAYSCALE",a[a.DEBUG_INFO=128]="DEBUG_INFO",a[a.NO_CATCH=256]="NO_CATCH",a[a.RENDER_LIMITEDIMAGECACHE=512]="RENDER_LIMITEDIMAGECACHE",a[a.RENDER_FORCEHALFTONE=1024]="RENDER_FORCEHALFTONE",a[a.PRINTING=2048]="PRINTING",a[a.REVERSE_BYTE_ORDER=16]="REVERSE_BYTE_ORDER",a))(Tt||{});const p="PDFiumEngine",m="Engine";var Ot=(a=>(a[a.Success=0]="Success",a[a.Unknown=1]="Unknown",a[a.File=2]="File",a[a.Format=3]="Format",a[a.Password=4]="Password",a[a.Security=5]="Security",a[a.Page=6]="Page",a[a.XFALoad=7]="XFALoad",a[a.XFALayout=8]="XFALayout",a))(Ot||{});class Rt{constructor(e,n={}){this.pdfiumModule=e,this.memoryLeakCheckInterval=null,this.fontFallbackManager=null;const{logger:t=new se,fontFallback:r}=n;this.logger=t,this.memoryManager=new Pt(this.pdfiumModule,this.logger),this.cache=new pt(this.pdfiumModule,this.memoryManager),this.logger.isEnabled("debug")&&(this.memoryLeakCheckInterval=setInterval(()=>{this.memoryManager.checkLeaks()},1e4)),this.logger.debug(p,m,"initialize"),this.logger.perf(p,m,"Initialize","Begin","General"),this.pdfiumModule.PDFiumExt_Init(),this.logger.perf(p,m,"Initialize","End","General"),r&&(this.fontFallbackManager=new Ct(r,this.logger),this.fontFallbackManager.initialize(this.pdfiumModule),this.logger.info(p,m,"Font fallback system enabled"))}destroy(){return this.logger.debug(p,m,"destroy"),this.logger.perf(p,m,"Destroy","Begin","General"),this.fontFallbackManager&&(this.fontFallbackManager.disable(),this.fontFallbackManager=null),this.pdfiumModule.FPDF_DestroyLibrary(),this.memoryLeakCheckInterval&&(clearInterval(this.memoryLeakCheckInterval),this.memoryLeakCheckInterval=null),this.logger.perf(p,m,"Destroy","End","General"),P.resolve(!0)}getFontFallbackManager(){return this.fontFallbackManager}withWString(e,n){const t=(e.length+1)*2,r=this.memoryManager.malloc(t);try{return this.pdfiumModule.pdfium.stringToUTF16(e,r,t),n(r)}finally{this.memoryManager.free(r)}}withFloatArray(e,n){const t=e??[],r=t.length*4,o=r?this.memoryManager.malloc(r):Oe(0);try{if(r)for(let i=0;i<t.length;i++)this.pdfiumModule.pdfium.setValue(o+i*4,t[i],"float");return n(o,t.length)}finally{r&&this.memoryManager.free(o)}}openDocumentBuffer(e,n){this.logger.debug(p,m,"openDocumentBuffer",e,n),this.logger.perf(p,m,"OpenDocumentBuffer","Begin",e.id);const t=(n==null?void 0:n.normalizeRotation)??!1,r=new Uint8Array(e.content),o=r.length,i=this.memoryManager.malloc(o);this.pdfiumModule.pdfium.HEAPU8.set(r,i);const s=this.pdfiumModule.FPDF_LoadMemDocument(i,o,(n==null?void 0:n.password)??"");if(!s){const b=this.pdfiumModule.FPDF_GetLastError();return this.logger.error(p,m,`FPDF_LoadMemDocument failed with ${b}`),this.memoryManager.free(i),this.logger.perf(p,m,"OpenDocumentBuffer","End",e.id),P.reject({code:b,message:"FPDF_LoadMemDocument failed"})}const d=this.pdfiumModule.FPDF_GetPageCount(s),l=[],u=this.memoryManager.malloc(8),c=this.memoryManager.malloc(16);for(let b=0;b<d;b++){if(!(t?this.pdfiumModule.EPDF_GetPageSizeByIndexNormalized(s,b,u):this.pdfiumModule.FPDF_GetPageSizeByIndexF(s,b,u))){const k=this.pdfiumModule.FPDF_GetLastError();return this.logger.error(p,m,`${t?"EPDF_GetPageSizeByIndexNormalized":"FPDF_GetPageSizeByIndexF"} failed with ${k}`),this.memoryManager.free(u),this.memoryManager.free(c),this.pdfiumModule.FPDF_CloseDocument(s),this.memoryManager.free(i),this.logger.perf(p,m,"OpenDocumentBuffer","End",e.id),P.reject({code:k,message:`${t?"EPDF_GetPageSizeByIndexNormalized":"FPDF_GetPageSizeByIndexF"} failed`})}const S=this.pdfiumModule.EPDF_GetPageRotationByIndex(s,b),O=this.pdfiumModule.EPDFDoc_GetPageObjectNumberByIndex(s,b),R=this.readPageBoxes(s,b,c),v={index:b,size:{width:this.pdfiumModule.pdfium.getValue(u,"float"),height:this.pdfiumModule.pdfium.getValue(u+4,"float")},rotation:S,objectNumber:O,boxes:R};l.push(v)}this.memoryManager.free(u),this.memoryManager.free(c);const g=this.pdfiumModule.EPDF_IsEncrypted(s),h=this.pdfiumModule.EPDF_IsOwnerUnlocked(s),f=this.pdfiumModule.FPDF_GetDocPermissions(s),_={id:e.id,pageCount:d,pages:l,isEncrypted:g,isOwnerUnlocked:h,permissions:f,normalizedRotation:t};return this.cache.setDocument(e.id,i,s,t),this.logger.perf(p,m,"OpenDocumentBuffer","End",e.id),P.resolve(_)}createDocument(e){this.logger.debug(p,m,"createDocument",e),this.logger.perf(p,m,"CreateDocument","Begin",e);const n=this.pdfiumModule.FPDF_CreateNewDocument();if(!n)return this.logger.perf(p,m,"CreateDocument","End",e),P.reject({code:F.CantCreateNewDoc,message:"can not create new document"});const t={id:e,pageCount:0,pages:[],isEncrypted:!1,isOwnerUnlocked:!0,permissions:4294967295,normalizedRotation:!1};return this.cache.setDocument(e,0,n,!1),this.logger.perf(p,m,"CreateDocument","End",e),P.resolve(t)}getMetadata(e){this.logger.debug(p,m,"getMetadata",e),this.logger.perf(p,m,"GetMetadata","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"GetMetadata","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.readMetaText(n.docPtr,"CreationDate"),r=this.readMetaText(n.docPtr,"ModDate"),o={title:this.readMetaText(n.docPtr,"Title"),author:this.readMetaText(n.docPtr,"Author"),subject:this.readMetaText(n.docPtr,"Subject"),keywords:this.readMetaText(n.docPtr,"Keywords"),producer:this.readMetaText(n.docPtr,"Producer"),creator:this.readMetaText(n.docPtr,"Creator"),creationDate:t?ve(t)??null:null,modificationDate:r?ve(r)??null:null,trapped:this.getMetaTrapped(n.docPtr),custom:this.readAllMeta(n.docPtr,!0)};return this.logger.perf(p,m,"GetMetadata","End",e.id),P.resolve(o)}setMetadata(e,n){this.logger.debug(p,m,"setMetadata",e,n),this.logger.perf(p,m,"SetMetadata","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"SetMetadata","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=[["title","Title"],["author","Author"],["subject","Subject"],["keywords","Keywords"],["producer","Producer"],["creator","Creator"]];let o=!0;for(const[s,d]of r){const l=n[s];if(l===void 0)continue;const u=l===null?null:l;this.setMetaText(t.docPtr,d,u)||(o=!1)}const i=(s,d)=>{const l=n[s];if(l===void 0)return;if(l===null){this.setMetaText(t.docPtr,d,null)||(o=!1);return}const c=Ue(l);this.setMetaText(t.docPtr,d,c)||(o=!1)};if(i("creationDate","CreationDate"),i("modificationDate","ModDate"),n.trapped!==void 0&&(this.setMetaTrapped(t.docPtr,n.trapped??null)||(o=!1)),n.custom!==void 0)for(const[s,d]of Object.entries(n.custom)){if(!lt(s)){this.logger.warn(p,m,"Invalid custom metadata key skipped",s);continue}this.setMetaText(t.docPtr,s,d??null)||(o=!1)}return this.logger.perf(p,m,"SetMetadata","End",e.id),o?P.resolve(!0):P.reject({code:F.Unknown,message:"one or more metadata fields could not be written"})}getDocPermissions(e){this.logger.debug(p,m,"getDocPermissions",e),this.logger.perf(p,m,"getDocPermissions","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"getDocPermissions","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.FPDF_GetDocPermissions(n.docPtr);return P.resolve(t)}getDocUserPermissions(e){this.logger.debug(p,m,"getDocUserPermissions",e),this.logger.perf(p,m,"getDocUserPermissions","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"getDocUserPermissions","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.FPDF_GetDocUserPermissions(n.docPtr);return P.resolve(t)}getSignatures(e){this.logger.debug(p,m,"getSignatures",e),this.logger.perf(p,m,"GetSignatures","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"GetSignatures","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=[],r=this.pdfiumModule.FPDF_GetSignatureCount(n.docPtr);for(let o=0;o<r;o++){const i=this.pdfiumModule.FPDF_GetSignatureObject(n.docPtr,o),s=We(this.pdfiumModule.pdfium,(h,f)=>this.pdfiumModule.FPDFSignatureObj_GetContents(i,h,f)),d=We(this.pdfiumModule.pdfium,(h,f)=>this.pdfiumModule.FPDFSignatureObj_GetByteRange(i,h,f)*4),l=We(this.pdfiumModule.pdfium,(h,f)=>this.pdfiumModule.FPDFSignatureObj_GetSubFilter(i,h,f)),u=H(this.pdfiumModule.pdfium,(h,f)=>this.pdfiumModule.FPDFSignatureObj_GetReason(i,h,f),this.pdfiumModule.pdfium.UTF16ToString),c=H(this.pdfiumModule.pdfium,(h,f)=>this.pdfiumModule.FPDFSignatureObj_GetTime(i,h,f),this.pdfiumModule.pdfium.UTF8ToString),g=this.pdfiumModule.FPDFSignatureObj_GetDocMDPPermission(i);t.push({contents:s,byteRange:d,subFilter:l,reason:u,time:c,docMDP:g})}return this.logger.perf(p,m,"GetSignatures","End",e.id),P.resolve(t)}getBookmarks(e){this.logger.debug(p,m,"getBookmarks",e),this.logger.perf(p,m,"GetBookmarks","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"getBookmarks","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.readPdfBookmarks(n.docPtr,0);return this.logger.perf(p,m,"GetBookmarks","End",e.id),P.resolve({bookmarks:t})}setBookmarks(e,n){this.logger.debug(p,m,"setBookmarks",e,n),this.logger.perf(p,m,"SetBookmarks","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"SetBookmarks","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});if(!this.pdfiumModule.EPDFBookmark_Clear(t.docPtr))return this.logger.perf(p,m,"SetBookmarks","End",e.id),P.reject({code:F.Unknown,message:"failed to clear existing bookmarks"});const r=(i,s)=>{var d;for(const l of s){const u=this.withWString(l.title??"",c=>this.pdfiumModule.EPDFBookmark_AppendChild(t.docPtr,i,c));if(!u||l.target&&!this.applyBookmarkTarget(t.docPtr,u,l.target)||(d=l.children)!=null&&d.length&&!r(u,l.children))return!1}return!0},o=r(0,n);return this.logger.perf(p,m,"SetBookmarks","End",e.id),o?P.resolve(!0):P.reject({code:F.Unknown,message:"failed to build bookmark tree"})}deleteBookmarks(e){this.logger.debug(p,m,"deleteBookmarks",e),this.logger.perf(p,m,"DeleteBookmarks","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"DeleteBookmarks","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.EPDFBookmark_Clear(n.docPtr);return this.logger.perf(p,m,"DeleteBookmarks","End",e.id),t?P.resolve(!0):P.reject({code:F.Unknown,message:"failed to clear bookmarks"})}renderPageRaw(e,n,t){this.logger.debug(p,m,"renderPage",e,n,t),this.logger.perf(p,m,"RenderPage","Begin",`${e.id}-${n.index}`);const r={origin:{x:0,y:0},size:n.size},o=this.renderRectEncoded(e,n,r,t);return this.logger.perf(p,m,"RenderPage","End",`${e.id}-${n.index}`),o}renderPageRect(e,n,t,r){this.logger.debug(p,m,"renderPageRect",e,n,t,r),this.logger.perf(p,m,"RenderPageRect","Begin",`${e.id}-${n.index}`);const o=this.renderRectEncoded(e,n,t,r);return this.logger.perf(p,m,"RenderPageRect","End",`${e.id}-${n.index}`),o}getDocumentJavaScriptActions(e){this.logger.debug(p,m,"getDocumentJavaScriptActions",e);const n=this.cache.getContext(e.id);if(!n)return P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.FPDFDoc_GetJavaScriptActionCount(n.docPtr);if(t<0)return P.reject({code:F.Unknown,message:"failed to read document javascript actions"});const r=[];for(let o=0;o<t;o++){const i=this.pdfiumModule.FPDFDoc_GetJavaScriptAction(n.docPtr,o);if(i)try{const s=H(this.pdfiumModule.pdfium,(l,u)=>this.pdfiumModule.FPDFJavaScriptAction_GetName(i,l,u),this.pdfiumModule.pdfium.UTF16ToString)??"",d=H(this.pdfiumModule.pdfium,(l,u)=>this.pdfiumModule.FPDFJavaScriptAction_GetScript(i,l,u),this.pdfiumModule.pdfium.UTF16ToString)??"";if(!d)continue;r.push({id:`document:${o}:${s}`,trigger:_e.DocumentNamed,name:s,script:d})}finally{this.pdfiumModule.FPDFDoc_CloseJavaScriptAction(i)}}return P.resolve(r)}getPageAnnoWidgets(e,n){this.logger.debug(p,m,"getPageAnnoWidgets",e,n),this.logger.perf(p,m,"GetPageAnnoWidgets","Begin",`${e.id}-${n.index}`);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"GetPageAnnoWidgets","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.readPageAnnoWidgets(e,t,n);return this.logger.perf(p,m,"GetPageAnnoWidgets","End",`${e.id}-${n.index}`),this.logger.debug(p,m,"GetPageAnnoWidgets",`${e.id}-${n.index}`,r),P.resolve(r)}getPageWidgetJavaScriptActions(e,n){this.logger.debug(p,m,"getPageWidgetJavaScriptActions",e,n);const t=this.cache.getContext(e.id);if(!t)return P.reject({code:F.DocNotOpen,message:"document does not open"});const r=[];return t.borrowPage(n.index,o=>{o.withFormHandle(i=>{const s=this.pdfiumModule.FPDFPage_GetAnnotCount(o.pagePtr);for(let d=0;d<s;d++)o.withAnnotation(d,l=>{if(this.pdfiumModule.FPDFAnnot_GetSubtype(l)!==D.WIDGET)return;let c=this.getAnnotString(l,"NM");c||(c=ye(),this.setAnnotString(l,"NM",c));const g=H(this.pdfiumModule.pdfium,(f,_)=>this.pdfiumModule.FPDFAnnot_GetFormFieldName(i,l,f,_),this.pdfiumModule.pdfium.UTF16ToString)??"",h=[{event:Ce.KEY_STROKE,eventType:Se.Keystroke,trigger:_e.WidgetKeystroke},{event:Ce.FORMAT,eventType:Se.Format,trigger:_e.WidgetFormat},{event:Ce.VALIDATE,eventType:Se.Validate,trigger:_e.WidgetValidate},{event:Ce.CALCULATE,eventType:Se.Calculate,trigger:_e.WidgetCalculate}];for(const f of h){const _=H(this.pdfiumModule.pdfium,(b,E)=>this.pdfiumModule.FPDFAnnot_GetFormAdditionalActionJavaScript(i,l,f.event,b,E),this.pdfiumModule.pdfium.UTF16ToString)??"";_&&r.push({id:`widget:${n.index}:${c}:${f.eventType}`,trigger:f.trigger,eventType:f.eventType,pageIndex:n.index,annotationId:c,fieldName:g,script:_})}})})}),P.resolve(r)}regenerateWidgetAppearances(e,n,t){const r=this.cache.getContext(e.id);if(!r)return P.reject({code:F.DocNotOpen,message:"document does not open"});const o=new Set(t);let i=0;return r.borrowPage(n.index,s=>{const d=this.pdfiumModule.FPDFPage_GetAnnotCount(s.pagePtr);for(let l=0;l<d;l++)s.withAnnotation(l,u=>{const c=this.getAnnotString(u,"NM");c&&o.has(c)&&(this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(u),i++)});i>0&&this.pdfiumModule.FPDFPage_GenerateContent(s.pagePtr)}),P.resolve(i>0)}getPageAnnotations(e,n){this.logger.debug(p,m,"getPageAnnotations",e,n),this.logger.perf(p,m,"GetPageAnnotations","Begin",`${e.id}-${n.index}`);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"GetPageAnnotations","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.readPageAnnotations(e,t,n);return this.logger.perf(p,m,"GetPageAnnotations","End",`${e.id}-${n.index}`),this.logger.debug(p,m,"GetPageAnnotations",`${e.id}-${n.index}`,r),P.resolve(r)}createPageAnnotation(e,n,t,r){var o;this.logger.debug(p,m,"createPageAnnotation",e,n,t),this.logger.perf(p,m,"CreatePageAnnotation","Begin",`${e.id}-${n.index}`);const i=this.cache.getContext(e.id);if(!i)return this.logger.perf(p,m,"CreatePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const s=i.acquirePage(n.index);let d,l,u;if(t.type===D.WIDGET){const h=t;l=this.pdfiumModule.PDFiumExt_OpenFormFillInfo(),u=this.pdfiumModule.PDFiumExt_InitFormFillEnvironment(i.docPtr,l),this.pdfiumModule.FORM_OnAfterLoadPage(s.pagePtr,u);const f=((o=h.field)==null?void 0:o.name)??"";d=this.withWString(f,_=>this.pdfiumModule.EPDFPage_CreateFormField(s.pagePtr,u,h.field.type,_))}else d=this.pdfiumModule.EPDFPage_CreateAnnot(s.pagePtr,t.type);if(!d)return this.logger.perf(p,m,"CreatePageAnnotation","End",`${e.id}-${n.index}`),s.release(),P.reject({code:F.CantCreateAnnot,message:"can not create annotation with specified type"});if(t.id||(t.id=ye()),!this.setAnnotString(d,"NM",t.id))return this.pdfiumModule.FPDFPage_CloseAnnot(d),s.release(),P.reject({code:F.CantSetAnnotString,message:"can not set the name of the annotation"});if(!this.setPageAnnoRect(e,n,d,t.rect))return this.pdfiumModule.FPDFPage_CloseAnnot(d),s.release(),this.logger.perf(p,m,"CreatePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.CantSetAnnotRect,message:"can not set the rect of the annotation"});const c=this.prepareAnnotationForSave(t);let g=!1;switch(c.type){case D.INK:g=this.addInkStroke(e,n,s.pagePtr,d,c);break;case D.STAMP:g=this.addStampContent(e,i.docPtr,n,s.pagePtr,d,c,r);break;case D.TEXT:g=this.addTextContent(e,n,s.pagePtr,d,c);break;case D.FREETEXT:g=this.addFreeTextContent(e,n,s.pagePtr,d,c);break;case D.LINE:g=this.addLineContent(e,n,s.pagePtr,d,c);break;case D.POLYLINE:case D.POLYGON:g=this.addPolyContent(e,n,s.pagePtr,d,c);break;case D.CIRCLE:case D.SQUARE:g=this.addShapeContent(e,n,s.pagePtr,d,c);break;case D.UNDERLINE:case D.STRIKEOUT:case D.SQUIGGLY:case D.HIGHLIGHT:g=this.addTextMarkupContent(e,n,s.pagePtr,d,c);break;case D.LINK:g=this.addLinkContent(e,n,i.docPtr,s.pagePtr,d,c);break;case D.CARET:g=this.addCaretContent(e,n,s.pagePtr,d,c);break;case D.REDACT:g=this.addRedactContent(e,n,s.pagePtr,d,c);break;case D.WIDGET:{const h=c;if(u!==void 0)switch(h.field.type){case I.TEXTFIELD:g=this.addTextFieldContent(u,d,h);break;case I.CHECKBOX:case I.RADIOBUTTON:g=this.addToggleFieldContent(u,d,h);break;case I.COMBOBOX:case I.LISTBOX:g=this.addChoiceFieldContent(u,d,h);break}break}}return u!==void 0&&(this.pdfiumModule.FORM_OnBeforeClosePage(s.pagePtr,u),this.pdfiumModule.PDFiumExt_ExitFormFillEnvironment(u)),l!==void 0&&this.pdfiumModule.PDFiumExt_CloseFormFillInfo(l),g?(t.type===D.WIDGET?this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(d):t.blendMode!==void 0?this.pdfiumModule.EPDFAnnot_GenerateAppearanceWithBlend(d,t.blendMode):this.pdfiumModule.EPDFAnnot_GenerateAppearance(d),this.pdfiumModule.FPDFPage_GenerateContent(s.pagePtr),this.pdfiumModule.FPDFPage_CloseAnnot(d),s.release(),this.logger.perf(p,m,"CreatePageAnnotation","End",`${e.id}-${n.index}`),P.resolve(t.id)):(this.removeAnnotationByName(s.pagePtr,t.id),this.pdfiumModule.FPDFPage_CloseAnnot(d),s.release(),this.logger.perf(p,m,"CreatePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.CantSetAnnotContent,message:"can not add content of the annotation"}))}updatePageAnnotation(e,n,t,r){this.logger.debug(p,m,"updatePageAnnotation",e,n,t),this.logger.perf(p,m,"UpdatePageAnnotation","Begin",`${e.id}-${n.index}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,"UpdatePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index),s=this.getAnnotationByName(i.pagePtr,t.id);if(!s)return i.release(),this.logger.perf(p,m,"UpdatePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.NotFound,message:"annotation not found"});if(!this.setPageAnnoRect(e,n,s,t.rect))return this.pdfiumModule.FPDFPage_CloseAnnot(s),i.release(),this.logger.perf(p,m,"UpdatePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.CantSetAnnotRect,message:"failed to move annotation"});const d=this.prepareAnnotationForSave(t);let l=!1;switch(d.type){case D.INK:{if(!this.pdfiumModule.FPDFAnnot_RemoveInkList(s))break;l=this.addInkStroke(e,n,i.pagePtr,s,d);break}case D.STAMP:{l=this.addStampContent(e,o.docPtr,n,i.pagePtr,s,d);break}case D.TEXT:{l=this.addTextContent(e,n,i.pagePtr,s,d);break}case D.FREETEXT:{l=this.addFreeTextContent(e,n,i.pagePtr,s,d);break}case D.CIRCLE:case D.SQUARE:{l=this.addShapeContent(e,n,i.pagePtr,s,d);break}case D.LINE:{l=this.addLineContent(e,n,i.pagePtr,s,d);break}case D.POLYGON:case D.POLYLINE:{l=this.addPolyContent(e,n,i.pagePtr,s,d);break}case D.HIGHLIGHT:case D.UNDERLINE:case D.STRIKEOUT:case D.SQUIGGLY:{l=this.addTextMarkupContent(e,n,i.pagePtr,s,d);break}case D.LINK:{l=this.addLinkContent(e,n,o.docPtr,i.pagePtr,s,d);break}case D.CARET:{l=this.addCaretContent(e,n,i.pagePtr,s,d);break}case D.REDACT:{l=this.addRedactContent(e,n,i.pagePtr,s,d);break}case D.WIDGET:{const u=d;i.withFormHandle(c=>{switch(u.field.type){case I.TEXTFIELD:l=this.addTextFieldContent(c,s,u);break;case I.CHECKBOX:case I.RADIOBUTTON:l=this.addToggleFieldContent(c,s,u);break;case I.COMBOBOX:case I.LISTBOX:l=this.addChoiceFieldContent(c,s,u);break}});break}default:l=!1}return l&&(r==null?void 0:r.regenerateAppearance)!==!1&&(t.type===D.WIDGET?this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(s):t.blendMode!==void 0?this.pdfiumModule.EPDFAnnot_GenerateAppearanceWithBlend(s,t.blendMode):this.pdfiumModule.EPDFAnnot_GenerateAppearance(s),this.pdfiumModule.FPDFPage_GenerateContent(i.pagePtr)),this.pdfiumModule.FPDFPage_CloseAnnot(s),i.release(),this.logger.perf(p,m,"UpdatePageAnnotation","End",`${e.id}-${n.index}`),l?P.resolve(!0):P.reject({code:F.CantSetAnnotContent,message:"failed to update annotation"})}removePageAnnotation(e,n,t){this.logger.debug(p,m,"removePageAnnotation",e,n,t),this.logger.perf(p,m,"RemovePageAnnotation","Begin",`${e.id}-${n.index}`);const r=this.cache.getContext(e.id);if(!r)return this.logger.perf(p,m,"RemovePageAnnotation","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const o=r.acquirePage(n.index);let i=!1;return i=this.removeAnnotationByName(o.pagePtr,t.id),i?(i=this.pdfiumModule.FPDFPage_GenerateContent(o.pagePtr),i||this.logger.error(p,m,"FPDFPage_GenerateContent Failed",`${e.id}-${n.index}`)):this.logger.error(p,m,"FPDFPage_RemoveAnnot Failed",`${e.id}-${n.index}`),o.release(),this.logger.perf(p,m,"RemovePageAnnotation","End",`${e.id}-${n.index}`),P.resolve(i)}getPageTextRects(e,n){this.logger.debug(p,m,"getPageTextRects",e,n),this.logger.perf(p,m,"GetPageTextRects","Begin",`${e.id}-${n.index}`);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"GetPageTextRects","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=t.acquirePage(n.index),o=this.pdfiumModule.FPDFText_LoadPage(r.pagePtr),i=this.readPageTextRects(n,r.docPtr,r.pagePtr,o);return this.pdfiumModule.FPDFText_ClosePage(o),r.release(),this.logger.perf(p,m,"GetPageTextRects","End",`${e.id}-${n.index}`),P.resolve(i)}renderThumbnailRaw(e,n,t){const{scaleFactor:r=1,...o}=t??{};if(this.logger.debug(p,m,"renderThumbnail",e,n,t),this.logger.perf(p,m,"RenderThumbnail","Begin",`${e.id}-${n.index}`),!this.cache.getContext(e.id))return this.logger.perf(p,m,"RenderThumbnail","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const s=this.renderPageRaw(e,n,{scaleFactor:Math.max(r,.5),...o});return this.logger.perf(p,m,"RenderThumbnail","End",`${e.id}-${n.index}`),s}getAttachments(e){this.logger.debug(p,m,"getAttachments",e),this.logger.perf(p,m,"GetAttachments","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"GetAttachments","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=[],r=this.pdfiumModule.FPDFDoc_GetAttachmentCount(n.docPtr);for(let o=0;o<r;o++){const i=this.readPdfAttachment(n.docPtr,o);t.push(i)}return this.logger.perf(p,m,"GetAttachments","End",e.id),P.resolve(t)}addAttachment(e,n){this.logger.debug(p,m,"addAttachment",e,n==null?void 0:n.name),this.logger.perf(p,m,"AddAttachment","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"AddAttachment","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const{name:r,description:o,mimeType:i,data:s}=n??{};if(!r)return this.logger.perf(p,m,"AddAttachment","End",e.id),P.reject({code:F.NotFound,message:"attachment name is required"});if(!s||(s instanceof Uint8Array,s.byteLength===0))return this.logger.perf(p,m,"AddAttachment","End",e.id),P.reject({code:F.NotFound,message:"attachment data is empty"});const d=this.withWString(r,g=>this.pdfiumModule.FPDFDoc_AddAttachment(t.docPtr,g));if(!d)return this.logger.perf(p,m,"AddAttachment","End",e.id),P.reject({code:F.Unknown,message:`An attachment named "${r}" already exists`});this.withWString(o,g=>this.pdfiumModule.EPDFAttachment_SetDescription(d,g)),this.pdfiumModule.EPDFAttachment_SetSubtype(d,i);const l=s instanceof Uint8Array?s:new Uint8Array(s),u=l.byteLength,c=this.memoryManager.malloc(u);try{if(this.pdfiumModule.pdfium.HEAPU8.set(l,c),!this.pdfiumModule.FPDFAttachment_SetFile(d,t.docPtr,c,u))return this.logger.perf(p,m,"AddAttachment","End",e.id),P.reject({code:F.Unknown,message:"failed to write attachment bytes"})}finally{this.memoryManager.free(c)}return this.logger.perf(p,m,"AddAttachment","End",e.id),P.resolve(!0)}removeAttachment(e,n){this.logger.debug(p,m,"deleteAttachment",e,n),this.logger.perf(p,m,"DeleteAttachment","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"DeleteAttachment","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.pdfiumModule.FPDFDoc_GetAttachmentCount(t.docPtr);if(n.index<0||n.index>=r)return this.logger.perf(p,m,"DeleteAttachment","End",e.id),P.reject({code:F.Unknown,message:`attachment index ${n.index} out of range`});const o=this.pdfiumModule.FPDFDoc_DeleteAttachment(t.docPtr,n.index);return this.logger.perf(p,m,"DeleteAttachment","End",e.id),o?P.resolve(!0):P.reject({code:F.Unknown,message:"failed to delete attachment"})}readAttachmentContent(e,n){this.logger.debug(p,m,"readAttachmentContent",e,n),this.logger.perf(p,m,"ReadAttachmentContent","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"ReadAttachmentContent","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.pdfiumModule.FPDFDoc_GetAttachment(t.docPtr,n.index),o=this.memoryManager.malloc(4);if(!this.pdfiumModule.FPDFAttachment_GetFile(r,0,0,o))return this.memoryManager.free(o),this.logger.perf(p,m,"ReadAttachmentContent","End",e.id),P.reject({code:F.CantReadAttachmentSize,message:"can not read attachment size"});const i=this.pdfiumModule.pdfium.getValue(o,"i32")>>>0,s=this.memoryManager.malloc(i);if(!this.pdfiumModule.FPDFAttachment_GetFile(r,s,i,o))return this.memoryManager.free(o),this.memoryManager.free(s),this.logger.perf(p,m,"ReadAttachmentContent","End",e.id),P.reject({code:F.CantReadAttachmentContent,message:"can not read attachment content"});const d=new ArrayBuffer(i),l=new DataView(d);for(let u=0;u<i;u++)l.setInt8(u,this.pdfiumModule.pdfium.getValue(s+u,"i8"));return this.memoryManager.free(o),this.memoryManager.free(s),this.logger.perf(p,m,"ReadAttachmentContent","End",e.id),P.resolve(d)}setFormFieldValue(e,n,t,r){this.logger.debug(p,m,"SetFormFieldValue",e,t,r),this.logger.perf(p,m,"SetFormFieldValue","Begin",`${e.id}-${t.id}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.debug(p,m,"SetFormFieldValue","document is not opened"),this.logger.perf(p,m,"SetFormFieldValue","End",`${e.id}-${t.id}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index);try{return i.withFormHandle(s=>{const d=this.getAnnotationByName(i.pagePtr,t.id);if(!d)return P.reject({code:F.NotFound,message:"annotation not found"});try{if(!this.pdfiumModule.FORM_SetFocusedAnnot(s,d))return P.reject({code:F.CantFocusAnnot,message:"failed to set focused annotation"});switch(r.kind){case"text":{if(!this.pdfiumModule.FORM_SelectAllText(s,i.pagePtr))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantSelectText,message:"failed to select all text"});const l=2*(r.text.length+1),u=this.memoryManager.malloc(l);this.pdfiumModule.pdfium.stringToUTF16(r.text,u,l),this.pdfiumModule.FORM_ReplaceSelection(s,i.pagePtr,u),this.memoryManager.free(u);break}case"selection":{if(!this.pdfiumModule.FORM_SetIndexSelected(s,i.pagePtr,r.index,r.isSelected))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantSelectOption,message:"failed to set index selected"});break}case"checked":{if(!!this.pdfiumModule.FPDFAnnot_IsChecked(s,d)!==r.checked&&!this.pdfiumModule.FORM_OnChar(s,i.pagePtr,13,0))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantCheckField,message:"failed to set field checked"});break}}return this.pdfiumModule.FORM_ForceToKillFocus(s),this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(d),P.resolve(!0)}finally{this.pdfiumModule.FPDFPage_CloseAnnot(d)}})}finally{i.release()}}setFormFieldState(e,n,t,r){this.logger.debug(p,m,"SetFormFieldState",e,t,r),this.logger.perf(p,m,"SetFormFieldState","Begin",`${e.id}-${t.id}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.debug(p,m,"SetFormFieldState","document is not opened"),this.logger.perf(p,m,"SetFormFieldState","End",`${e.id}-${t.id}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index);try{return i.withFormHandle(s=>{const d=this.getAnnotationByName(i.pagePtr,t.id);if(!d)return P.reject({code:F.NotFound,message:"annotation not found"});try{if(!this.pdfiumModule.FORM_SetFocusedAnnot(s,d))return P.reject({code:F.CantFocusAnnot,message:"failed to set focused annotation"});switch(r.type){case I.TEXTFIELD:{if(!this.pdfiumModule.FORM_SelectAllText(s,i.pagePtr))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantSelectText,message:"failed to select all text"});const l=2*(r.value.length+1),u=this.memoryManager.malloc(l);this.pdfiumModule.pdfium.stringToUTF16(r.value,u,l),this.pdfiumModule.FORM_ReplaceSelection(s,i.pagePtr,u),this.memoryManager.free(u);break}case I.CHECKBOX:case I.RADIOBUTTON:{const l=!!this.pdfiumModule.FPDFAnnot_IsChecked(s,d),u=t.exportValue!=null&&r.value===t.exportValue;if(l!==u&&!this.pdfiumModule.FORM_OnChar(s,i.pagePtr,13,0))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantCheckField,message:"failed to set field checked"});break}case I.COMBOBOX:{const l=r.options.findIndex(u=>u.isSelected);if(l>=0&&!this.pdfiumModule.FORM_SetIndexSelected(s,i.pagePtr,l,!0))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantSelectOption,message:"failed to set index selected"});break}case I.LISTBOX:{for(let l=0;l<r.options.length;l++)if(!this.pdfiumModule.FORM_SetIndexSelected(s,i.pagePtr,l,r.options[l].isSelected))return this.pdfiumModule.FORM_ForceToKillFocus(s),P.reject({code:F.CantSelectOption,message:"failed to set index selected"});break}default:break}return this.pdfiumModule.FORM_ForceToKillFocus(s),r.type!==I.CHECKBOX&&r.type!==I.RADIOBUTTON&&this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(d),this.logger.perf(p,m,"SetFormFieldState","End",`${e.id}-${t.id}`),P.resolve(!0)}finally{this.pdfiumModule.FPDFPage_CloseAnnot(d)}})}finally{i.release()}}renameWidgetField(e,n,t,r){this.logger.debug(p,m,"RenameWidgetField",e,t,r),this.logger.perf(p,m,"RenameWidgetField","Begin",`${e.id}-${t.id}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,"RenameWidgetField","End",`${e.id}-${t.id}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index);try{return i.withFormHandle(s=>{const d=this.getAnnotationByName(i.pagePtr,t.id);if(!d)return P.reject({code:F.NotFound,message:"annotation not found"});try{return this.withWString(r,u=>this.pdfiumModule.EPDFAnnot_SetFormFieldName(s,d,u))?(this.logger.perf(p,m,"RenameWidgetField","End",`${e.id}-${t.id}`),P.resolve(!0)):P.reject({code:F.CantSetAnnotString,message:"failed to rename widget field"})}finally{this.pdfiumModule.FPDFPage_CloseAnnot(d)}})}finally{i.release()}}shareWidgetField(e,n,t,r,o){this.logger.debug(p,m,"ShareWidgetField",e,t,o),this.logger.perf(p,m,"ShareWidgetField","Begin",`${e.id}-${t.id}-${o.id}`);const i=this.cache.getContext(e.id);if(!i)return this.logger.perf(p,m,"ShareWidgetField","End",`${e.id}-${t.id}-${o.id}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const s=i.acquirePage(n.index),d=r.index===n.index?s:i.acquirePage(r.index);try{return s.withFormHandle(l=>{let u=!1;d!==s&&(this.pdfiumModule.FORM_OnAfterLoadPage(d.pagePtr,l),u=!0);const c=this.getAnnotationByName(s.pagePtr,t.id),g=this.getAnnotationByName(d.pagePtr,o.id);if(!c||!g)return c&&this.pdfiumModule.FPDFPage_CloseAnnot(c),g&&this.pdfiumModule.FPDFPage_CloseAnnot(g),u&&this.pdfiumModule.FORM_OnBeforeClosePage(d.pagePtr,l),P.reject({code:F.NotFound,message:"annotation not found"});try{return this.pdfiumModule.EPDFAnnot_ShareFormField(l,c,g)?(this.logger.perf(p,m,"ShareWidgetField","End",`${e.id}-${t.id}-${o.id}`),P.resolve(!0)):P.reject({code:F.Unknown,message:"failed to share widget field"})}finally{this.pdfiumModule.FPDFPage_CloseAnnot(c),this.pdfiumModule.FPDFPage_CloseAnnot(g),u&&this.pdfiumModule.FORM_OnBeforeClosePage(d.pagePtr,l)}})}finally{s.release(),d!==s&&d.release()}}flattenPage(e,n,t){const{flag:r=Fn.Display}=t??{};this.logger.debug(p,m,"flattenPage",e,n,r),this.logger.perf(p,m,"flattenPage","Begin",e.id);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,"flattenPage","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index),s=this.pdfiumModule.FPDFPage_Flatten(i.pagePtr,r);return i.release(),this.logger.perf(p,m,"flattenPage","End",e.id),P.resolve(s)}extractPages(e,n){this.logger.debug(p,m,"extractPages",e,n),this.logger.perf(p,m,"ExtractPages","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"ExtractPages","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.pdfiumModule.FPDF_CreateNewDocument();if(!r)return this.logger.perf(p,m,"ExtractPages","End",e.id),P.reject({code:F.CantCreateNewDoc,message:"can not create new document"});const o=this.memoryManager.malloc(n.length*4);for(let s=0;s<n.length;s++)this.pdfiumModule.pdfium.setValue(o+s*4,n[s],"i32");if(!this.pdfiumModule.FPDF_ImportPagesByIndex(r,t.docPtr,o,n.length,0))return this.pdfiumModule.FPDF_CloseDocument(r),this.logger.perf(p,m,"ExtractPages","End",e.id),P.reject({code:F.CantImportPages,message:"can not import pages to new document"});const i=this.saveDocument(r);return this.pdfiumModule.FPDF_CloseDocument(r),this.logger.perf(p,m,"ExtractPages","End",e.id),P.resolve(i)}importPages(e,n,t,r){this.logger.debug(p,m,"importPages",e.id,n.id,t),this.logger.perf(p,m,"ImportPages","Begin",e.id);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,"ImportPages","End",e.id),P.reject({code:F.DocNotOpen,message:"destination document is not open"});const i=this.cache.getContext(n.id);if(!i)return this.logger.perf(p,m,"ImportPages","End",e.id),P.reject({code:F.DocNotOpen,message:"source document is not open"});const s=r??this.pdfiumModule.FPDF_GetPageCount(o.docPtr),d=this.memoryManager.malloc(t.length*4);for(let g=0;g<t.length;g++)this.pdfiumModule.pdfium.setValue(d+g*4,t[g],"i32");if(!this.pdfiumModule.FPDF_ImportPagesByIndex(o.docPtr,i.docPtr,d,t.length,s))return this.memoryManager.free(d),this.logger.perf(p,m,"ImportPages","End",e.id),P.reject({code:F.CantImportPages,message:"can not import pages into destination document"});this.memoryManager.free(d);const l=[],u=this.memoryManager.malloc(8),c=o.normalizeRotation;for(let g=0;g<t.length;g++){const h=s+g;if(!(c?this.pdfiumModule.EPDF_GetPageSizeByIndexNormalized(o.docPtr,h,u):this.pdfiumModule.FPDF_GetPageSizeByIndexF(o.docPtr,h,u)))return this.memoryManager.free(u),this.logger.perf(p,m,"ImportPages","End",e.id),P.reject({code:F.Unknown,message:`failed to read metadata for imported page ${h}`});const _=this.pdfiumModule.EPDF_GetPageRotationByIndex(o.docPtr,h),b=this.pdfiumModule.EPDFDoc_GetPageObjectNumberByIndex(o.docPtr,h);l.push({index:h,size:{width:this.pdfiumModule.pdfium.getValue(u,"float"),height:this.pdfiumModule.pdfium.getValue(u+4,"float")},rotation:_,objectNumber:b})}return this.memoryManager.free(u),this.logger.perf(p,m,"ImportPages","End",e.id),P.resolve(l)}deletePage(e,n){this.logger.debug(p,m,"deletePage",e.id,n),this.logger.perf(p,m,"DeletePage","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"DeletePage","End",e.id),P.reject({code:F.DocNotOpen,message:"document is not open"});const r=this.pdfiumModule.FPDF_GetPageCount(t.docPtr);return n<0||n>=r?(this.logger.perf(p,m,"DeletePage","End",e.id),P.reject({code:F.CantDeletePage,message:`page index ${n} out of range (0..${r-1})`})):(this.pdfiumModule.FPDFPage_Delete(t.docPtr,n),this.logger.perf(p,m,"DeletePage","End",e.id),P.resolve(!0))}extractText(e,n){this.logger.debug(p,m,"extractText",e,n),this.logger.perf(p,m,"ExtractText","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"ExtractText","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=[];for(let i=0;i<n.length;i++){const s=t.acquirePage(n[i]),d=this.pdfiumModule.FPDFText_LoadPage(s.pagePtr),l=this.pdfiumModule.FPDFText_CountChars(d),u=this.memoryManager.malloc((l+1)*2);this.pdfiumModule.FPDFText_GetText(d,0,l,u);const c=this.pdfiumModule.pdfium.UTF16ToString(u);this.memoryManager.free(u),r.push(c),this.pdfiumModule.FPDFText_ClosePage(d),s.release()}const o=r.join(`

`);return this.logger.perf(p,m,"ExtractText","End",e.id),P.resolve(o)}getTextSlices(e,n){if(this.logger.debug(p,m,"getTextSlices",e,n),this.logger.perf(p,m,"GetTextSlices","Begin",e.id),n.length===0)return this.logger.perf(p,m,"GetTextSlices","End",e.id),P.resolve([]);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"GetTextSlices","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});try{const r=new Array(n.length),o=new Map;n.forEach((i,s)=>{(o.get(i.pageIndex)??o.set(i.pageIndex,[]).get(i.pageIndex)).push({slice:i,pos:s})});for(const[i,s]of o){const d=t.acquirePage(i),l=d.getTextPage();for(const{slice:u,pos:c}of s){const g=this.memoryManager.malloc(2*(u.charCount+1));this.pdfiumModule.FPDFText_GetText(l,u.charIndex,u.charCount,g),r[c]=pn(this.pdfiumModule.pdfium.UTF16ToString(g)),this.memoryManager.free(g)}d.release()}return this.logger.perf(p,m,"GetTextSlices","End",e.id),P.resolve(r)}catch(r){return this.logger.error(p,m,"getTextSlices error",r),this.logger.perf(p,m,"GetTextSlices","End",e.id),P.reject({code:F.Unknown,message:String(r)})}}merge(e){this.logger.debug(p,m,"merge",e);const n=e.map(s=>s.id).join(".");this.logger.perf(p,m,"Merge","Begin",n);const t=this.pdfiumModule.FPDF_CreateNewDocument();if(!t)return this.logger.perf(p,m,"Merge","End",n),P.reject({code:F.CantCreateNewDoc,message:"can not create new document"});const r=[];for(const s of e.reverse()){const d=new Uint8Array(s.content),l=d.length,u=this.memoryManager.malloc(l);this.pdfiumModule.pdfium.HEAPU8.set(d,u);const c=this.pdfiumModule.FPDF_LoadMemDocument(u,l,"");if(!c){const g=this.pdfiumModule.FPDF_GetLastError();this.logger.error(p,m,`FPDF_LoadMemDocument failed with ${g}`),this.memoryManager.free(u);for(const h of r)this.pdfiumModule.FPDF_CloseDocument(h.docPtr),this.memoryManager.free(h.filePtr);return this.logger.perf(p,m,"Merge","End",n),P.reject({code:g,message:"FPDF_LoadMemDocument failed"})}if(r.push({filePtr:u,docPtr:c}),!this.pdfiumModule.FPDF_ImportPages(t,c,"",0)){this.pdfiumModule.FPDF_CloseDocument(t);for(const g of r)this.pdfiumModule.FPDF_CloseDocument(g.docPtr),this.memoryManager.free(g.filePtr);return this.logger.perf(p,m,"Merge","End",n),P.reject({code:F.CantImportPages,message:"can not import pages to new document"})}}const o=this.saveDocument(t);this.pdfiumModule.FPDF_CloseDocument(t);for(const s of r)this.pdfiumModule.FPDF_CloseDocument(s.docPtr),this.memoryManager.free(s.filePtr);const i={id:`${Math.random()}`,content:o};return this.logger.perf(p,m,"Merge","End",n),P.resolve(i)}mergePages(e){const n=e.map(r=>`${r.docId}:${r.pageIndices.join(",")}`).join("|");this.logger.debug(p,m,"mergePages",e),this.logger.perf(p,m,"MergePages","Begin",n);const t=this.pdfiumModule.FPDF_CreateNewDocument();if(!t)return this.logger.perf(p,m,"MergePages","End",n),P.reject({code:F.CantCreateNewDoc,message:"Cannot create new document"});try{for(const i of[...e].reverse()){const s=this.cache.getContext(i.docId);if(!s){this.logger.warn(p,m,`Document ${i.docId} is not open, skipping`);continue}const d=this.pdfiumModule.FPDF_GetPageCount(s.docPtr),l=i.pageIndices.filter(c=>c>=0&&c<d);if(l.length===0)continue;const u=l.map(c=>c+1).join(",");try{if(!this.pdfiumModule.FPDF_ImportPages(t,s.docPtr,u,0))throw new Error(`Failed to import pages ${u} from document ${i.docId}`)}finally{}}const r=this.saveDocument(t),o={id:`${Math.random()}`,content:r};return this.logger.perf(p,m,"MergePages","End",n),P.resolve(o)}catch(r){return this.logger.error(p,m,"mergePages failed",r),this.logger.perf(p,m,"MergePages","End",n),P.reject({code:F.CantImportPages,message:r instanceof Error?r.message:"Failed to merge pages"})}finally{t&&this.pdfiumModule.FPDF_CloseDocument(t)}}setDocumentEncryption(e,n,t,r){this.logger.debug(p,m,"setDocumentEncryption",e,r);const o=this.cache.getContext(e.id);if(!o)return P.reject({code:F.DocNotOpen,message:"document does not open"});const i=this.pdfiumModule.EPDF_SetEncryption(o.docPtr,n,t,r);return P.resolve(i)}removeEncryption(e){this.logger.debug(p,m,"removeEncryption",e);const n=this.cache.getContext(e.id);if(!n)return P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.EPDF_RemoveEncryption(n.docPtr);return P.resolve(t)}unlockOwnerPermissions(e,n){this.logger.debug(p,m,"unlockOwnerPermissions",e.id);const t=this.cache.getContext(e.id);if(!t)return P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.pdfiumModule.EPDF_UnlockOwnerPermissions(t.docPtr,n);return P.resolve(r)}isEncrypted(e){this.logger.debug(p,m,"isEncrypted",e.id);const n=this.cache.getContext(e.id);if(!n)return P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.EPDF_IsEncrypted(n.docPtr);return P.resolve(t)}isOwnerUnlocked(e){this.logger.debug(p,m,"isOwnerUnlocked",e.id);const n=this.cache.getContext(e.id);if(!n)return P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.pdfiumModule.EPDF_IsOwnerUnlocked(n.docPtr);return P.resolve(t)}saveAsCopy(e){this.logger.debug(p,m,"saveAsCopy",e),this.logger.perf(p,m,"SaveAsCopy","Begin",e.id);const n=this.cache.getContext(e.id);if(!n)return this.logger.perf(p,m,"SaveAsCopy","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const t=this.saveDocument(n.docPtr);return this.logger.perf(p,m,"SaveAsCopy","End",e.id),P.resolve(t)}closeDocument(e){return this.logger.debug(p,m,"closeDocument",e),this.logger.perf(p,m,"CloseDocument","Begin",e.id),this.cache.closeDocument(e.id),this.logger.perf(p,m,"CloseDocument","End",e.id),P.resolve(!0)}closeAllDocuments(){return this.logger.debug(p,m,"closeAllDocuments"),this.logger.perf(p,m,"CloseAllDocuments","Begin"),this.cache.closeAllDocuments(),this.logger.perf(p,m,"CloseAllDocuments","End"),P.resolve(!0)}addTextContent(e,n,t,r,o){if(!this.setAnnotationName(r,o.name??o.icon??Pn.Comment)||o.state&&!this.setAnnotString(r,"State",o.state)||o.stateModel&&!this.setAnnotString(r,"StateModel",o.stateModel)||!this.setAnnotationOpacity(r,o.opacity??1))return!1;const i=o.strokeColor??o.color??"#FFFF00";return!this.setAnnotationColor(r,i,T.Color)||!o.flags&&!this.setAnnotationFlags(r,["print","noZoom","noRotate"])?!1:this.applyBaseAnnotationProperties(e,n,t,r,o)}addCaretContent(e,n,t,r,o){return o.strokeColor&&this.setAnnotationColor(r,o.strokeColor,T.Color),o.opacity!==void 0&&this.setAnnotationOpacity(r,o.opacity),o.intent&&this.setAnnotIntent(r,o.intent),this.setRectangleDifferences(r,o.rectangleDifferences),this.applyBaseAnnotationProperties(e,n,t,r,o)}addFreeTextContent(e,n,t,r,o){if(!this.setBorderStyle(r,Y.SOLID,o.strokeWidth??0)||!this.setAnnotationOpacity(r,o.opacity??1)||!this.setAnnotationTextAlignment(r,o.textAlign)||!this.setAnnotationVerticalAlignment(r,o.verticalAlign))return!1;const i=o.strokeColor??o.fontColor;if(!this.setAnnotationDefaultAppearance(r,o.fontFamily===W.Unknown?W.Helvetica:o.fontFamily,o.fontSize,i)||(o.strokeColor&&o.strokeColor!==o.fontColor&&this.setAnnotationColor(r,o.fontColor,T.TextColor),o.intent&&!this.setAnnotIntent(r,o.intent))||o.calloutLine&&o.calloutLine.length>=2&&!this.setCalloutLine(e,n,r,o.calloutLine)||o.lineEnding!==void 0&&!this.setLineEndings(r,pe.None,o.lineEnding))return!1;const s=o.color??o.backgroundColor;if(!s||s==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.Color))return!1}else if(!this.setAnnotationColor(r,s??"#FFFFFF",T.Color))return!1;return this.setRectangleDifferences(r,o.rectangleDifferences),this.applyBaseAnnotationProperties(e,n,t,r,o)}addTextFieldContent(e,n,t){if(!this.setAnnotationDefaultAppearance(n,t.fontFamily,t.fontSize,t.fontColor)||!this.setBorderStyle(n,Y.SOLID,t.strokeWidth??1))return!1;t.strokeColor&&t.strokeColor!=="transparent"?this.setMKColor(n,0,t.strokeColor):this.clearMKColor(n,0),t.color&&t.color!=="transparent"?this.setMKColor(n,1,t.color):this.clearMKColor(n,1);const r=t.field.flag??Fe.NONE;this.pdfiumModule.FPDFAnnot_SetFormFieldFlags(e,n,r),t.field.name&&this.withWString(t.field.name,i=>this.pdfiumModule.EPDFAnnot_SetFormFieldName(e,n,i)),this.withWString(t.field.value??"",i=>this.pdfiumModule.EPDFAnnot_SetFormFieldValue(e,n,i));const o=t.field;return o.maxLen!=null&&o.maxLen>0&&this.pdfiumModule.EPDFAnnot_SetNumberValue(n,"MaxLen",o.maxLen),!0}addToggleFieldContent(e,n,t){if(!this.setBorderStyle(n,Y.SOLID,t.strokeWidth??1))return!1;t.strokeColor&&t.strokeColor!=="transparent"?this.setMKColor(n,0,t.strokeColor):this.clearMKColor(n,0),t.color&&t.color!=="transparent"?this.setMKColor(n,1,t.color):this.clearMKColor(n,1);let r=t.field.flag??Fe.NONE;return t.field.type===I.RADIOBUTTON&&(r|=Fe.BUTTON_RADIO|Fe.BUTTON_NOTOGGLETOOFF),this.pdfiumModule.FPDFAnnot_SetFormFieldFlags(e,n,r),t.field.name&&this.withWString(t.field.name,o=>this.pdfiumModule.EPDFAnnot_SetFormFieldName(e,n,o)),!0}addChoiceFieldContent(e,n,t){if(!this.setAnnotationDefaultAppearance(n,t.fontFamily,t.fontSize,t.fontColor)||!this.setBorderStyle(n,Y.SOLID,t.strokeWidth??1))return!1;t.strokeColor&&t.strokeColor!=="transparent"?this.setMKColor(n,0,t.strokeColor):this.clearMKColor(n,0),t.color&&t.color!=="transparent"?this.setMKColor(n,1,t.color):this.clearMKColor(n,1);let r=t.field.flag??Fe.NONE;t.field.type===I.COMBOBOX&&(r|=1<<17),this.pdfiumModule.FPDFAnnot_SetFormFieldFlags(e,n,r),t.field.name&&this.withWString(t.field.name,l=>this.pdfiumModule.EPDFAnnot_SetFormFieldName(e,n,l));const i=t.field.options??[];if(i.length>0){const u=this.memoryManager.malloc(i.length*4),c=[];try{for(let g=0;g<i.length;g++){const h=i[g].label,f=(h.length+1)*2,_=this.memoryManager.malloc(f);this.pdfiumModule.pdfium.stringToUTF16(h,_,f),c.push(_),this.pdfiumModule.pdfium.setValue(u+g*4,_,"*")}this.pdfiumModule.EPDFAnnot_SetFormFieldOptions(e,n,u,i.length)}finally{for(const g of c)this.memoryManager.free(Oe(g));this.memoryManager.free(u)}}const s=i.find(l=>l.isSelected),d=(s==null?void 0:s.label)??t.field.value??"";return this.withWString(d,l=>this.pdfiumModule.EPDFAnnot_SetFormFieldValue(e,n,l)),!0}setMKColor(e,n,t){const{red:r,green:o,blue:i}=Be(t);return this.pdfiumModule.EPDFAnnot_SetMKColor(e,n,r&255,o&255,i&255)}clearMKColor(e,n){return this.pdfiumModule.EPDFAnnot_ClearMKColor(e,n)}getMKColor(e,n){const t=this.memoryManager.malloc(4),r=this.memoryManager.malloc(4),o=this.memoryManager.malloc(4);try{if(!this.pdfiumModule.EPDFAnnot_GetMKColor(e,n,t,r,o))return;const s=this.pdfiumModule.pdfium.getValue(t,"i32")&255,d=this.pdfiumModule.pdfium.getValue(r,"i32")&255,l=this.pdfiumModule.pdfium.getValue(o,"i32")&255;return Ne({red:s,green:d,blue:l})}finally{this.memoryManager.free(o),this.memoryManager.free(r),this.memoryManager.free(t)}}addInkStroke(e,n,t,r,o){if(!this.setBorderStyle(r,Y.SOLID,o.strokeWidth)||!this.setInkList(e,n,r,o.inkList)||!this.setAnnotationOpacity(r,o.opacity??1))return!1;const i=o.strokeColor??o.color??"#FFFF00";return this.setAnnotationColor(r,i,T.Color)?this.applyBaseAnnotationProperties(e,n,t,r,o):!1}addLineContent(e,n,t,r,o){var i,s;if(!this.setLinePoints(e,n,r,o.linePoints.start,o.linePoints.end)||!this.setLineEndings(r,((i=o.lineEndings)==null?void 0:i.start)??pe.None,((s=o.lineEndings)==null?void 0:s.end)??pe.None)||!this.setBorderStyle(r,o.strokeStyle,o.strokeWidth)||!this.setBorderDashPattern(r,o.strokeDashArray??[])||o.intent&&!this.setAnnotIntent(r,o.intent))return!1;if(!o.color||o.color==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.InteriorColor))return!1}else if(!this.setAnnotationColor(r,o.color??"#FFFF00",T.InteriorColor))return!1;return!this.setAnnotationOpacity(r,o.opacity??1)||!this.setAnnotationColor(r,o.strokeColor??"#FFFF00",T.Color)?!1:this.applyBaseAnnotationProperties(e,n,t,r,o)}addPolyContent(e,n,t,r,o){var i,s;if(o.type===D.POLYLINE&&!this.setLineEndings(r,((i=o.lineEndings)==null?void 0:i.start)??pe.None,((s=o.lineEndings)==null?void 0:s.end)??pe.None)||!this.setPdfAnnoVertices(e,n,r,o.vertices)||!this.setBorderStyle(r,o.strokeStyle,o.strokeWidth)||!this.setBorderDashPattern(r,o.strokeDashArray??[])||o.intent&&!this.setAnnotIntent(r,o.intent))return!1;if(!o.color||o.color==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.InteriorColor))return!1}else if(!this.setAnnotationColor(r,o.color??"#FFFF00",T.InteriorColor))return!1;if(!this.setAnnotationOpacity(r,o.opacity??1)||!this.setAnnotationColor(r,o.strokeColor??"#FFFF00",T.Color))return!1;if(o.type===D.POLYGON){const d=o;this.setRectangleDifferences(r,d.rectangleDifferences),this.setBorderEffect(r,d.cloudyBorderIntensity)}return this.applyBaseAnnotationProperties(e,n,t,r,o)}addLinkContent(e,n,t,r,o,i){const s=i.strokeStyle??Y.UNDERLINE,d=i.strokeWidth??2;return!this.setBorderStyle(o,s,d)||i.strokeDashArray&&!this.setBorderDashPattern(o,i.strokeDashArray)||i.strokeColor&&!this.setAnnotationColor(o,i.strokeColor,T.Color)||i.target&&!this.applyLinkTarget(t,o,i.target)?!1:this.applyBaseAnnotationProperties(e,n,r,o,i)}addShapeContent(e,n,t,r,o){if(!this.setBorderStyle(r,o.strokeStyle,o.strokeWidth)||!this.setBorderDashPattern(r,o.strokeDashArray??[]))return!1;if(!o.color||o.color==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.InteriorColor))return!1}else if(!this.setAnnotationColor(r,o.color??"#FFFF00",T.InteriorColor))return!1;return!this.setAnnotationOpacity(r,o.opacity??1)||!this.setAnnotationColor(r,o.strokeColor??"#FFFF00",T.Color)?!1:(this.setRectangleDifferences(r,o.rectangleDifferences),this.setBorderEffect(r,o.cloudyBorderIntensity),this.applyBaseAnnotationProperties(e,n,t,r,o))}addTextMarkupContent(e,n,t,r,o){if(!this.syncQuadPointsAnno(e,n,r,o.segmentRects)||!this.setAnnotationOpacity(r,o.opacity??1))return!1;const i=o.strokeColor??o.color??"#FFFF00";return this.setAnnotationColor(r,i,T.Color)?this.applyBaseAnnotationProperties(e,n,t,r,o):!1}addRedactContent(e,n,t,r,o){if(!this.syncQuadPointsAnno(e,n,r,o.segmentRects)||!this.setAnnotationOpacity(r,o.opacity??1))return!1;if(!o.color||o.color==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.InteriorColor))return!1}else if(!this.setAnnotationColor(r,o.color,T.InteriorColor))return!1;if(!o.overlayColor||o.overlayColor==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.OverlayColor))return!1}else if(!this.setAnnotationColor(r,o.overlayColor,T.OverlayColor))return!1;if(!o.strokeColor||o.strokeColor==="transparent"){if(!this.pdfiumModule.EPDFAnnot_ClearColor(r,T.Color))return!1}else if(!this.setAnnotationColor(r,o.strokeColor,T.Color))return!1;if(!this.setOverlayText(r,o.overlayText)||o.overlayTextRepeat!==void 0&&!this.setOverlayTextRepeat(r,o.overlayTextRepeat))return!1;if(o.fontFamily!==void 0||o.fontSize!==void 0){const i=o.fontFamily==null||o.fontFamily===W.Unknown?W.Helvetica:o.fontFamily;if(!this.setAnnotationDefaultAppearance(r,i,o.fontSize??12,o.fontColor??"#000000"))return!1}return o.textAlign!==void 0&&!this.setAnnotationTextAlignment(r,o.textAlign)?!1:this.applyBaseAnnotationProperties(e,n,t,r,o)}addStampContent(e,n,t,r,o,i,s){const d=i.name??i.icon;if(d&&!this.setAnnotationName(o,d))return!1;if(s&&"data"in s&&s.data){const l=rt(s.data);if(!l)return!1;if(l.mimeType==="application/pdf"){if(!this.setAppearanceFromPdf(n,o,s.data))return!1}else{for(let u=this.pdfiumModule.FPDFAnnot_GetObjectCount(o)-1;u>=0;u--)this.pdfiumModule.FPDFAnnot_RemoveObject(o,u);if(l.mimeType==="image/png"){if(!this.addPngImageObject(e,n,t,r,o,i.rect,s.data))return!1}else if(l.mimeType==="image/jpeg"&&!this.addJpegImageObject(e,n,t,r,o,i.rect,s.data))return!1}}else if(s&&"imageData"in s&&s.imageData){for(let l=this.pdfiumModule.FPDFAnnot_GetObjectCount(o)-1;l>=0;l--)this.pdfiumModule.FPDFAnnot_RemoveObject(o,l);if(!this.addImageObject(e,n,t,r,o,i.rect,s.imageData))return!1}else if(s&&"appearance"in s&&s.appearance&&!this.setAppearanceFromPdf(n,o,s.appearance))return!1;return this.applyBaseAnnotationProperties(e,t,r,o,i)?!!this.pdfiumModule.EPDFAnnot_UpdateAppearanceToRect(o,hn.Cover):!1}setAppearanceFromPdf(e,n,t){const r=new Uint8Array(t),o=this.memoryManager.malloc(r.byteLength);this.pdfiumModule.pdfium.HEAPU8.set(r,o);const i=this.pdfiumModule.FPDF_LoadMemDocument(o,r.byteLength,"");if(!i)return this.memoryManager.free(o),!1;const s=this.pdfiumModule.EPDFAnnot_SetAppearanceFromPage(n,i,0);return this.pdfiumModule.FPDF_CloseDocument(i),this.memoryManager.free(o),!!s}addImageObject(e,n,t,r,o,i,s){const l=s.width*s.height,u=this.memoryManager.malloc(4*l);if(!u)return!1;for(let b=0;b<l;b++){const E=s.data[b*4],S=s.data[b*4+1],O=s.data[b*4+2],R=s.data[b*4+3];this.pdfiumModule.pdfium.setValue(u+b*4,O,"i8"),this.pdfiumModule.pdfium.setValue(u+b*4+1,S,"i8"),this.pdfiumModule.pdfium.setValue(u+b*4+2,E,"i8"),this.pdfiumModule.pdfium.setValue(u+b*4+3,R,"i8")}const g=this.pdfiumModule.FPDFBitmap_CreateEx(s.width,s.height,4,u,0);if(!g)return this.memoryManager.free(u),!1;const h=this.pdfiumModule.FPDFPageObj_NewImageObj(n);if(!h)return this.pdfiumModule.FPDFBitmap_Destroy(g),this.memoryManager.free(u),!1;if(!this.pdfiumModule.FPDFImageObj_SetBitmap(r,0,h,g))return this.pdfiumModule.FPDFBitmap_Destroy(g),this.pdfiumModule.FPDFPageObj_Destroy(h),this.memoryManager.free(u),!1;const f=this.memoryManager.malloc(6*4);if(this.pdfiumModule.pdfium.setValue(f,i.size.width,"float"),this.pdfiumModule.pdfium.setValue(f+4,0,"float"),this.pdfiumModule.pdfium.setValue(f+8,0,"float"),this.pdfiumModule.pdfium.setValue(f+12,i.size.height,"float"),this.pdfiumModule.pdfium.setValue(f+16,0,"float"),this.pdfiumModule.pdfium.setValue(f+20,0,"float"),!this.pdfiumModule.FPDFPageObj_SetMatrix(h,f))return this.memoryManager.free(f),this.pdfiumModule.FPDFBitmap_Destroy(g),this.pdfiumModule.FPDFPageObj_Destroy(h),this.memoryManager.free(u),!1;this.memoryManager.free(f);const _=this.convertDevicePointToPagePoint(e,t,{x:i.origin.x,y:i.origin.y+i.size.height});return this.pdfiumModule.FPDFPageObj_Transform(h,1,0,0,1,_.x,_.y),this.pdfiumModule.FPDFAnnot_AppendObject(o,h)?(this.pdfiumModule.FPDFBitmap_Destroy(g),this.memoryManager.free(u),!0):(this.pdfiumModule.FPDFBitmap_Destroy(g),this.pdfiumModule.FPDFPageObj_Destroy(h),this.memoryManager.free(u),!1)}addPngImageObject(e,n,t,r,o,i,s){const d=this.pdfiumModule.FPDFPageObj_NewImageObj(n);if(!d)return!1;const l=new Uint8Array(s),u=this.memoryManager.malloc(l.byteLength);if(!u)return this.pdfiumModule.FPDFPageObj_Destroy(d),!1;if(this.pdfiumModule.pdfium.HEAPU8.set(l,u),!this.pdfiumModule.EPDFImageObj_SetPng(r,0,d,u,l.byteLength))return this.memoryManager.free(u),this.pdfiumModule.FPDFPageObj_Destroy(d),!1;this.memoryManager.free(u);const c=this.memoryManager.malloc(6*4);if(this.pdfiumModule.pdfium.setValue(c,i.size.width,"float"),this.pdfiumModule.pdfium.setValue(c+4,0,"float"),this.pdfiumModule.pdfium.setValue(c+8,0,"float"),this.pdfiumModule.pdfium.setValue(c+12,i.size.height,"float"),this.pdfiumModule.pdfium.setValue(c+16,0,"float"),this.pdfiumModule.pdfium.setValue(c+20,0,"float"),!this.pdfiumModule.FPDFPageObj_SetMatrix(d,c))return this.memoryManager.free(c),this.pdfiumModule.FPDFPageObj_Destroy(d),!1;this.memoryManager.free(c);const g=this.convertDevicePointToPagePoint(e,t,{x:i.origin.x,y:i.origin.y+i.size.height});return this.pdfiumModule.FPDFPageObj_Transform(d,1,0,0,1,g.x,g.y),this.pdfiumModule.FPDFAnnot_AppendObject(o,d)?!0:(this.pdfiumModule.FPDFPageObj_Destroy(d),!1)}addJpegImageObject(e,n,t,r,o,i,s){const d=this.pdfiumModule.FPDFPageObj_NewImageObj(n);if(!d)return!1;const l=new Uint8Array(s),u=this.memoryManager.malloc(l.byteLength);if(!u)return this.pdfiumModule.FPDFPageObj_Destroy(d),!1;if(this.pdfiumModule.pdfium.HEAPU8.set(l,u),!this.pdfiumModule.EPDFImageObj_SetJpeg(r,0,d,u,l.byteLength))return this.memoryManager.free(u),this.pdfiumModule.FPDFPageObj_Destroy(d),!1;this.memoryManager.free(u);const c=this.memoryManager.malloc(6*4);if(this.pdfiumModule.pdfium.setValue(c,i.size.width,"float"),this.pdfiumModule.pdfium.setValue(c+4,0,"float"),this.pdfiumModule.pdfium.setValue(c+8,0,"float"),this.pdfiumModule.pdfium.setValue(c+12,i.size.height,"float"),this.pdfiumModule.pdfium.setValue(c+16,0,"float"),this.pdfiumModule.pdfium.setValue(c+20,0,"float"),!this.pdfiumModule.FPDFPageObj_SetMatrix(d,c))return this.memoryManager.free(c),this.pdfiumModule.FPDFPageObj_Destroy(d),!1;this.memoryManager.free(c);const g=this.convertDevicePointToPagePoint(e,t,{x:i.origin.x,y:i.origin.y+i.size.height});return this.pdfiumModule.FPDFPageObj_Transform(d,1,0,0,1,g.x,g.y),this.pdfiumModule.FPDFAnnot_AppendObject(o,d)?!0:(this.pdfiumModule.FPDFPageObj_Destroy(d),!1)}saveDocument(e){const n=this.pdfiumModule.PDFiumExt_OpenFileWriter();this.pdfiumModule.PDFiumExt_SaveAsCopy(e,n);const t=this.pdfiumModule.PDFiumExt_GetFileWriterSize(n),r=this.memoryManager.malloc(t);this.pdfiumModule.PDFiumExt_GetFileWriterData(n,r,t);const o=new ArrayBuffer(t),i=new DataView(o);for(let s=0;s<t;s++)i.setInt8(s,this.pdfiumModule.pdfium.getValue(r+s,"i8"));return this.memoryManager.free(r),this.pdfiumModule.PDFiumExt_CloseFileWriter(n),o}readCatalogLanguage(e){const n=this.pdfiumModule.EPDFCatalog_GetLanguage(e,0,0)>>>0;return n===0?null:n===2?"":H(this.pdfiumModule.pdfium,(t,r)=>this.pdfiumModule.EPDFCatalog_GetLanguage(e,t,r),this.pdfiumModule.pdfium.UTF16ToString,n)}readMetaText(e,n){if(!!!this.pdfiumModule.EPDF_HasMetaText(e,n))return null;const r=this.pdfiumModule.FPDF_GetMetaText(e,n,0,0);return r===2?"":H(this.pdfiumModule.pdfium,(o,i)=>this.pdfiumModule.FPDF_GetMetaText(e,n,o,i),this.pdfiumModule.pdfium.UTF16ToString,r)}setMetaText(e,n,t){if(t==null||t.length===0)return!!this.pdfiumModule.EPDF_SetMetaText(e,n,0);const r=2*(t.length+1),o=this.memoryManager.malloc(r);try{return this.pdfiumModule.pdfium.stringToUTF16(t,o,r),!!this.pdfiumModule.EPDF_SetMetaText(e,n,o)}finally{this.memoryManager.free(o)}}getMetaTrapped(e){const n=Number(this.pdfiumModule.EPDF_GetMetaTrapped(e));switch(n){case Q.NotSet:case Q.True:case Q.False:case Q.Unknown:return n;default:return Q.Unknown}}setMetaTrapped(e,n){const t=n==null||n===void 0?Q.NotSet:n;return t===Q.NotSet||t===Q.True||t===Q.False||t===Q.Unknown?!!this.pdfiumModule.EPDF_SetMetaTrapped(e,t):!1}getMetaKeyCount(e,n){return Number(this.pdfiumModule.EPDF_GetMetaKeyCount(e,n))|0}getMetaKeyName(e,n,t){const r=this.pdfiumModule.EPDF_GetMetaKeyName(e,n,t,0,0);return r?H(this.pdfiumModule.pdfium,(o,i)=>this.pdfiumModule.EPDF_GetMetaKeyName(e,n,t,o,i),this.pdfiumModule.pdfium.UTF8ToString,r):null}readAllMeta(e,n=!0){const t=this.getMetaKeyCount(e,n),r={};for(let o=0;o<t;o++){const i=this.getMetaKeyName(e,o,n);i&&(r[i]=this.readMetaText(e,i))}return r}readPdfBookmarks(e,n=0){let t=this.pdfiumModule.FPDFBookmark_GetFirstChild(e,n);const r=[];for(;t;){const o=this.readPdfBookmark(e,t);r.push(o),t=this.pdfiumModule.FPDFBookmark_GetNextSibling(e,t)}return r}readPdfBookmark(e,n){const t=H(this.pdfiumModule.pdfium,(i,s)=>this.pdfiumModule.FPDFBookmark_GetTitle(n,i,s),this.pdfiumModule.pdfium.UTF16ToString),r=this.readPdfBookmarks(e,n),o=this.readPdfBookmarkTarget(e,()=>this.pdfiumModule.FPDFBookmark_GetAction(n),()=>this.pdfiumModule.FPDFBookmark_GetDest(e,n));return{title:t,target:o,children:r}}readPageTextRects(e,n,t,r){const o=this.pdfiumModule.FPDFText_CountRects(r,0,-1),i=[];for(let s=0;s<o;s++){const d=this.memoryManager.malloc(8),l=this.memoryManager.malloc(8),u=this.memoryManager.malloc(8),c=this.memoryManager.malloc(8);if(!this.pdfiumModule.FPDFText_GetRect(r,s,l,d,u,c)){this.memoryManager.free(l),this.memoryManager.free(d),this.memoryManager.free(u),this.memoryManager.free(c);continue}const h=this.pdfiumModule.pdfium.getValue(l,"double"),f=this.pdfiumModule.pdfium.getValue(d,"double"),_=this.pdfiumModule.pdfium.getValue(u,"double"),b=this.pdfiumModule.pdfium.getValue(c,"double");this.memoryManager.free(l),this.memoryManager.free(d),this.memoryManager.free(u),this.memoryManager.free(c);const E=this.memoryManager.malloc(4),S=this.memoryManager.malloc(4);this.pdfiumModule.FPDF_PageToDevice(t,0,0,e.size.width,e.size.height,0,h,f,E,S);const O=this.pdfiumModule.pdfium.getValue(E,"i32"),R=this.pdfiumModule.pdfium.getValue(S,"i32");this.memoryManager.free(E),this.memoryManager.free(S);const v={origin:{x:O,y:R},size:{width:Math.ceil(Math.abs(_-h)),height:Math.ceil(Math.abs(f-b))}},k=this.pdfiumModule.FPDFText_GetBoundedText(r,h,f,_,b,0,0),G=(k+1)*2,L=this.memoryManager.malloc(G);this.pdfiumModule.FPDFText_GetBoundedText(r,h,f,_,b,L,k);const q=this.pdfiumModule.pdfium.UTF16ToString(L);this.memoryManager.free(L);const w=this.pdfiumModule.FPDFText_GetCharIndexAtPos(r,h,f,2,2);let z="",B=v.size.height;if(w>=0){B=this.pdfiumModule.FPDFText_GetFontSize(r,w);const J=this.pdfiumModule.FPDFText_GetFontInfo(r,w,0,0,0)+1,Z=this.memoryManager.malloc(J),le=this.memoryManager.malloc(4);this.pdfiumModule.FPDFText_GetFontInfo(r,w,Z,J,le),z=this.pdfiumModule.pdfium.UTF8ToString(Z),this.memoryManager.free(Z),this.memoryManager.free(le)}const X={content:q,rect:v,font:{family:z,size:B}};i.push(X)}return i}getPageGeometry(e,n){const t="getPageGeometry";this.logger.perf(p,m,t,"Begin",e.id);const r=this.cache.getContext(e.id);if(!r)return this.logger.perf(p,m,t,"End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const o=r.acquirePage(n.index),i=o.getTextPage(),s=this.pdfiumModule.FPDFText_CountChars(i),d=[];for(let u=0;u<s;u++){const c=this.readGlyphInfo(n,o.pagePtr,i,u);d.push(c)}const l=this.buildRunsFromGlyphs(d,i);return o.release(),this.logger.perf(p,m,t,"End",e.id),P.resolve({runs:l})}buildRunsFromGlyphs(e,n){const t=[];let r=null,o=null,i=null;for(let s=0;s<e.length;s++){const d=e[s],l=this.pdfiumModule.FPDFText_GetTextObject(n,s);if(l!==o&&(o=l,r={rect:{x:d.origin.x,y:d.origin.y,width:d.size.width,height:d.size.height},charStart:s,glyphs:[],fontSize:this.pdfiumModule.FPDFText_GetFontSize(n,s)},i={minX:d.origin.x,minY:d.origin.y,maxX:d.origin.x+d.size.width,maxY:d.origin.y+d.size.height},t.push(r)),r.glyphs.push({x:d.origin.x,y:d.origin.y,width:d.size.width,height:d.size.height,flags:d.isEmpty?2:d.isSpace?1:0,...d.tightOrigin&&{tightX:d.tightOrigin.x,tightY:d.tightOrigin.y},...d.tightSize&&{tightWidth:d.tightSize.width,tightHeight:d.tightSize.height}}),d.isEmpty)continue;const u=d.origin.x+d.size.width,c=d.origin.y+d.size.height;i.minX=Math.min(i.minX,d.origin.x),i.minY=Math.min(i.minY,d.origin.y),i.maxX=Math.max(i.maxX,u),i.maxY=Math.max(i.maxY,c),r.rect.x=i.minX,r.rect.y=i.minY,r.rect.width=i.maxX-i.minX,r.rect.height=i.maxY-i.minY}return t}getPageTextRuns(e,n){const t="getPageTextRuns";this.logger.perf(p,m,t,"Begin",e.id);const r=this.cache.getContext(e.id);if(!r)return this.logger.perf(p,m,t,"End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const o=r.acquirePage(n.index),i=o.getTextPage(),s=this.pdfiumModule.FPDFText_CountChars(i),d=[];let l=0,u=null,c=null,g=0,h=null,f=null;const _=w=>{if(u===null||c===null||h===null||f===null)return;const z=w-l;if(z<=0)return;const B=this.memoryManager.malloc(2*(z+1));this.pdfiumModule.FPDFText_GetText(i,l,z,B);const X=pn(this.pdfiumModule.pdfium.UTF16ToString(B));this.memoryManager.free(B),d.push({text:X,rect:{origin:{x:f.minX,y:f.minY},size:{width:Math.max(1,f.maxX-f.minX),height:Math.max(1,f.maxY-f.minY)}},font:c,fontSize:g,color:h,charIndex:l,charCount:z})},b=this.memoryManager.malloc(4),E=this.memoryManager.malloc(4),S=this.memoryManager.malloc(4),O=this.memoryManager.malloc(4),R=this.memoryManager.malloc(16),v=this.memoryManager.malloc(4),k=this.memoryManager.malloc(4),G=this.memoryManager.malloc(4),L=this.memoryManager.malloc(4),q=this.memoryManager.malloc(4);for(let w=0;w<s;w++){const z=this.pdfiumModule.FPDFText_GetUnicode(i,w);if(z===65534||z===65533)continue;const B=this.pdfiumModule.FPDFText_GetTextObject(i,w);if(B===0)continue;const X=this.pdfiumModule.FPDFText_GetFontSize(i,w);this.pdfiumModule.FPDFText_GetFillColor(i,w,b,E,S,O);const de=this.pdfiumModule.pdfium.getValue(b,"i32")&255,J=this.pdfiumModule.pdfium.getValue(E,"i32")&255,Z=this.pdfiumModule.pdfium.getValue(S,"i32")&255,le=this.pdfiumModule.pdfium.getValue(O,"i32")&255,Pe=this.readFontInfoFromTextObject(B,q);if((u===null||B!==u||Pe.name!==c.name||Math.abs(X-g)>.01||de!==h.red||J!==h.green||Z!==h.blue)&&(_(w),u=B,c=Pe,g=X,h={red:de,green:J,blue:Z,alpha:le},l=w,f=null),this.pdfiumModule.FPDFText_GetLooseCharBox(i,w,R)){const ge=this.pdfiumModule.pdfium.getValue(R,"float"),De=this.pdfiumModule.pdfium.getValue(R+4,"float"),Ee=this.pdfiumModule.pdfium.getValue(R+8,"float"),en=this.pdfiumModule.pdfium.getValue(R+12,"float");if(ge!==Ee&&De!==en){this.pdfiumModule.FPDF_PageToDevice(o.pagePtr,0,0,n.size.width,n.size.height,0,ge,De,v,k),this.pdfiumModule.FPDF_PageToDevice(o.pagePtr,0,0,n.size.width,n.size.height,0,Ee,en,G,L);const nn=this.pdfiumModule.pdfium.getValue(v,"i32"),tn=this.pdfiumModule.pdfium.getValue(k,"i32"),rn=this.pdfiumModule.pdfium.getValue(G,"i32"),on=this.pdfiumModule.pdfium.getValue(L,"i32"),Re=Math.min(nn,rn),ke=Math.min(tn,on),an=Math.abs(rn-nn),sn=Math.abs(on-tn);f===null?f={minX:Re,minY:ke,maxX:Re+an,maxY:ke+sn}:(f.minX=Math.min(f.minX,Re),f.minY=Math.min(f.minY,ke),f.maxX=Math.max(f.maxX,Re+an),f.maxY=Math.max(f.maxY,ke+sn))}}}return _(s),[b,E,S,O,R,v,k,G,L,q].forEach(w=>this.memoryManager.free(w)),o.release(),this.logger.perf(p,m,t,"End",e.id),P.resolve({runs:d})}readFontInfoFromTextObject(e,n){const t=this.pdfiumModule.FPDFTextObj_GetFont(e);let r="",o="",i=400,s=!1,d=!1,l=!1;if(t){const u=this.pdfiumModule.FPDFFont_GetBaseFontName(t,0,0);if(u>0){const h=this.memoryManager.malloc(u+1);this.pdfiumModule.FPDFFont_GetBaseFontName(t,h,u+1),r=this.pdfiumModule.pdfium.UTF8ToString(h),this.memoryManager.free(h)}const c=this.pdfiumModule.FPDFFont_GetFamilyName(t,0,0);if(c>0){const h=this.memoryManager.malloc(c+1);this.pdfiumModule.FPDFFont_GetFamilyName(t,h,c+1),o=this.pdfiumModule.pdfium.UTF8ToString(h),this.memoryManager.free(h)}i=this.pdfiumModule.FPDFFont_GetWeight(t),l=this.pdfiumModule.FPDFFont_GetIsEmbedded(t)!==0,this.pdfiumModule.FPDFFont_GetItalicAngle(t,n)&&(s=this.pdfiumModule.pdfium.getValue(n,"i32")!==0),d=(this.pdfiumModule.FPDFFont_GetFlags(t)&1)!==0}return{name:r,familyName:o,weight:i,italic:s,monospaced:d,embedded:l}}readGlyphInfo(e,n,t,r){const o=this.memoryManager.malloc(4),i=this.memoryManager.malloc(4),s=this.memoryManager.malloc(4),d=this.memoryManager.malloc(4),l=this.memoryManager.malloc(16),u=this.memoryManager.malloc(8),c=this.memoryManager.malloc(8),g=this.memoryManager.malloc(8),h=this.memoryManager.malloc(8),f=[l,o,i,s,d,u,c,g,h];let _=0,b=0,E=0,S=0,O=!1,R,v;if(this.pdfiumModule.FPDFText_GetLooseCharBox(t,r,l)){const k=this.pdfiumModule.pdfium.getValue(l,"float"),G=this.pdfiumModule.pdfium.getValue(l+4,"float"),L=this.pdfiumModule.pdfium.getValue(l+8,"float"),q=this.pdfiumModule.pdfium.getValue(l+12,"float");if(k===L||G===q)return f.forEach(J=>this.memoryManager.free(J)),{origin:{x:0,y:0},size:{width:0,height:0},isEmpty:!0};this.pdfiumModule.FPDF_PageToDevice(n,0,0,e.size.width,e.size.height,0,k,G,o,i),this.pdfiumModule.FPDF_PageToDevice(n,0,0,e.size.width,e.size.height,0,L,q,s,d);const w=this.pdfiumModule.pdfium.getValue(o,"i32"),z=this.pdfiumModule.pdfium.getValue(i,"i32"),B=this.pdfiumModule.pdfium.getValue(s,"i32"),X=this.pdfiumModule.pdfium.getValue(d,"i32");if(_=Math.min(w,B),b=Math.min(z,X),E=Math.max(1,Math.abs(B-w)),S=Math.max(1,Math.abs(X-z)),this.pdfiumModule.FPDFText_GetCharBox(t,r,u,c,g,h)){const J=this.pdfiumModule.pdfium.getValue(u,"double"),Z=this.pdfiumModule.pdfium.getValue(c,"double"),le=this.pdfiumModule.pdfium.getValue(g,"double"),Pe=this.pdfiumModule.pdfium.getValue(h,"double");this.pdfiumModule.FPDF_PageToDevice(n,0,0,e.size.width,e.size.height,0,J,Pe,o,i),this.pdfiumModule.FPDF_PageToDevice(n,0,0,e.size.width,e.size.height,0,Z,le,s,d);const be=this.pdfiumModule.pdfium.getValue(o,"i32"),ge=this.pdfiumModule.pdfium.getValue(i,"i32"),De=this.pdfiumModule.pdfium.getValue(s,"i32"),Ee=this.pdfiumModule.pdfium.getValue(d,"i32");R={x:Math.min(be,De),y:Math.min(ge,Ee)},v={width:Math.max(1,Math.abs(De-be)),height:Math.max(1,Math.abs(Ee-ge))}}O=this.pdfiumModule.FPDFText_GetUnicode(t,r)===32}return f.forEach(k=>this.memoryManager.free(k)),{origin:{x:_,y:b},size:{width:E,height:S},...R&&{tightOrigin:R},...v&&{tightSize:v},...O&&{isSpace:O}}}getPageGlyphs(e,n){this.logger.debug(p,m,"getPageGlyphs",e,n),this.logger.perf(p,m,"getPageGlyphs","Begin",e.id);const t=this.cache.getContext(e.id);if(!t)return this.logger.perf(p,m,"getPageGlyphs","End",e.id),P.reject({code:F.DocNotOpen,message:"document does not open"});const r=t.acquirePage(n.index),o=r.getTextPage(),i=this.pdfiumModule.FPDFText_CountChars(o),s=new Array(i);for(let d=0;d<i;d++){const l=this.readGlyphInfo(n,r.pagePtr,o,d);l.isEmpty||(s[d]={...l})}return r.release(),this.logger.perf(p,m,"getPageGlyphs","End",e.id),P.resolve(s)}readCharBox(e,n,t,r){const o=this.memoryManager.malloc(8),i=this.memoryManager.malloc(8),s=this.memoryManager.malloc(8),d=this.memoryManager.malloc(8);let l=0,u=0,c=0,g=0;if(this.pdfiumModule.FPDFText_GetCharBox(t,r,i,d,s,o)){const h=this.pdfiumModule.pdfium.getValue(o,"double"),f=this.pdfiumModule.pdfium.getValue(i,"double"),_=this.pdfiumModule.pdfium.getValue(s,"double"),b=this.pdfiumModule.pdfium.getValue(d,"double"),E=this.memoryManager.malloc(4),S=this.memoryManager.malloc(4);this.pdfiumModule.FPDF_PageToDevice(n,0,0,e.size.width,e.size.height,0,f,h,E,S),l=this.pdfiumModule.pdfium.getValue(E,"i32"),u=this.pdfiumModule.pdfium.getValue(S,"i32"),this.memoryManager.free(E),this.memoryManager.free(S),c=Math.ceil(Math.abs(b-f)),g=Math.ceil(Math.abs(h-_))}return this.memoryManager.free(o),this.memoryManager.free(i),this.memoryManager.free(s),this.memoryManager.free(d),{origin:{x:l,y:u},size:{width:c,height:g}}}readPageAnnotations(e,n,t){return n.borrowPage(t.index,r=>r.withFormHandle(o=>{const i=this.pdfiumModule.FPDFPage_GetAnnotCount(r.pagePtr),s=[];for(let d=0;d<i;d++)r.withAnnotation(d,l=>{const u=this.readPageAnnotation(e,n.docPtr,t,l,o);u&&s.push(u)});return s}))}readPageAnnoWidgets(e,n,t){return n.borrowPage(t.index,r=>r.withFormHandle(o=>{const i=this.pdfiumModule.FPDFPage_GetAnnotCount(r.pagePtr),s=[];for(let d=0;d<i;d++)r.withAnnotation(d,l=>{const u=this.readPageAnnoWidget(e,t,l,o);u&&s.push(u)});return s}))}readPageAnnotationsRaw(e,n,t,r){const o=this.pdfiumModule.EPDFPage_GetAnnotCountRaw(n.docPtr,t.index);if(o<=0)return[];const i=[];for(let s=0;s<o;++s){const d=this.pdfiumModule.EPDFPage_GetAnnotRaw(n.docPtr,t.index,s);if(d)try{const l=this.readPageAnnotation(e,n.docPtr,t,d,r);l&&i.push(l)}finally{this.pdfiumModule.FPDFPage_CloseAnnot(d)}}return i}readPageAnnoWidget(e,n,t,r){let o=this.getAnnotString(t,"NM");if(o||(o=ye(),this.setAnnotString(t,"NM",o)),this.pdfiumModule.FPDFAnnot_GetSubtype(t)===D.WIDGET)return this.readPdfWidgetAnno(e,n,t,r,o)}getPageAnnotationsRaw(e,n){this.logger.debug(p,m,"getPageAnnotationsRaw",e,n),this.logger.perf(p,m,"GetPageAnnotationsRaw","Begin",`${e.id}-${n.index}`);const t=this.cache.getContext(e.id);if(!t)return P.reject({code:F.DocNotOpen,message:"document does not open"});const r=this.pdfiumModule.PDFiumExt_OpenFormFillInfo(),o=this.pdfiumModule.PDFiumExt_InitFormFillEnvironment(t.docPtr,r);try{const i=this.readPageAnnotationsRaw(e,t,n,o);return this.logger.perf(p,m,"GetPageAnnotationsRaw","End",`${e.id}-${n.index}`),this.logger.debug(p,m,"getPageAnnotationsRaw",`${e.id}-${n.index}`,i),P.resolve(i)}finally{this.pdfiumModule.PDFiumExt_ExitFormFillEnvironment(o),this.pdfiumModule.PDFiumExt_CloseFormFillInfo(r)}}readPageAnnotation(e,n,t,r,o){let i=this.getAnnotString(r,"NM");i||(i=ye(),this.setAnnotString(r,"NM",i));const s=this.pdfiumModule.FPDFAnnot_GetSubtype(r);let d;switch(s){case D.TEXT:d=this.readPdfTextAnno(e,t,r,i);break;case D.FREETEXT:d=this.readPdfFreeTextAnno(e,t,r,i);break;case D.LINK:d=this.readPdfLinkAnno(e,t,n,r,i);break;case D.WIDGET:if(o!==void 0)return this.readPdfWidgetAnno(e,t,r,o,i);break;case D.FILEATTACHMENT:d=this.readPdfFileAttachmentAnno(e,t,r,i);break;case D.INK:d=this.readPdfInkAnno(e,t,r,i);break;case D.POLYGON:d=this.readPdfPolygonAnno(e,t,r,i);break;case D.POLYLINE:d=this.readPdfPolylineAnno(e,t,r,i);break;case D.LINE:d=this.readPdfLineAnno(e,t,r,i);break;case D.HIGHLIGHT:d=this.readPdfHighlightAnno(e,t,r,i);break;case D.STAMP:d=this.readPdfStampAnno(e,t,r,i);break;case D.SQUARE:d=this.readPdfSquareAnno(e,t,r,i);break;case D.CIRCLE:d=this.readPdfCircleAnno(e,t,r,i);break;case D.UNDERLINE:d=this.readPdfUnderlineAnno(e,t,r,i);break;case D.SQUIGGLY:d=this.readPdfSquigglyAnno(e,t,r,i);break;case D.STRIKEOUT:d=this.readPdfStrikeOutAnno(e,t,r,i);break;case D.CARET:d=this.readPdfCaretAnno(e,t,r,i);break;case D.REDACT:d=this.readPdfRedactAnno(e,t,r,i);break;default:d=this.readPdfAnno(e,t,s,r,i);break}if(d){d=this.reverseRotateAnnotationOnLoad(d);const l=this.pdfiumModule.EPDFAnnot_GetAvailableAppearanceModes(r);l&&(d.appearanceModes=l)}return d}reverseRotateAnnotationOnLoad(e){const n=e.rotation,t=e.unrotatedRect;if(!n||n===0||!t)return e;const r={x:t.origin.x+t.size.width/2,y:t.origin.y+t.size.height/2};switch(e.type){case D.INK:{const o=e,i=o.inkList.map(s=>({points:s.points.map(d=>this.rotatePointForSave(d,r,-n))}));return{...o,inkList:i}}case D.LINE:{const o=e;return{...o,linePoints:{start:this.rotatePointForSave(o.linePoints.start,r,-n),end:this.rotatePointForSave(o.linePoints.end,r,-n)}}}case D.POLYGON:{const o=e;return{...o,vertices:o.vertices.map(i=>this.rotatePointForSave(i,r,-n))}}case D.POLYLINE:{const o=e;return{...o,vertices:o.vertices.map(i=>this.rotatePointForSave(i,r,-n))}}default:return e}}readAnnotationColor(e,n=T.Color){const t=this.memoryManager.malloc(4),r=this.memoryManager.malloc(4),o=this.memoryManager.malloc(4),i=this.pdfiumModule.EPDFAnnot_GetColor(e,n,t,r,o);let s;return i&&(s={red:this.pdfiumModule.pdfium.getValue(t,"i32")&255,green:this.pdfiumModule.pdfium.getValue(r,"i32")&255,blue:this.pdfiumModule.pdfium.getValue(o,"i32")&255}),this.memoryManager.free(t),this.memoryManager.free(r),this.memoryManager.free(o),s}getAnnotationColor(e,n=T.Color){const t=this.readAnnotationColor(e,n);return t?Ne(t):void 0}setAnnotationColor(e,n,t=T.Color){const r=Be(n);return this.pdfiumModule.EPDFAnnot_SetColor(e,t,r.red&255,r.green&255,r.blue&255)}getAnnotationOpacity(e){const n=this.memoryManager.malloc(4),r=this.pdfiumModule.EPDFAnnot_GetOpacity(e,n)?this.pdfiumModule.pdfium.getValue(n,"i32"):255;return this.memoryManager.free(n),Qn(r)}setAnnotationOpacity(e,n){const t=Zn(n);return this.pdfiumModule.EPDFAnnot_SetOpacity(e,t&255)}getAnnotationRotation(e){const n=this.memoryManager.malloc(4);if(!this.pdfiumModule.EPDFAnnot_GetRotate(e,n))return this.memoryManager.free(n),0;const r=this.pdfiumModule.pdfium.getValue(n,"float");return this.memoryManager.free(n),r}setAnnotationRotation(e,n){return!!this.pdfiumModule.EPDFAnnot_SetRotate(e,n)}getAnnotExtendedRotation(e){const n=this.memoryManager.malloc(4);if(!this.pdfiumModule.EPDFAnnot_GetExtendedRotation(e,n))return this.memoryManager.free(n),0;const r=this.pdfiumModule.pdfium.getValue(n,"float");return this.memoryManager.free(n),r}setAnnotExtendedRotation(e,n){return!!this.pdfiumModule.EPDFAnnot_SetExtendedRotation(e,n)}readAnnotUnrotatedRect(e){const n=this.memoryManager.malloc(16);if(!this.pdfiumModule.EPDFAnnot_GetUnrotatedRect(e,n))return this.memoryManager.free(n),null;const r=this.pdfiumModule.pdfium.getValue(n,"float"),o=this.pdfiumModule.pdfium.getValue(n+4,"float"),i=this.pdfiumModule.pdfium.getValue(n+8,"float"),s=this.pdfiumModule.pdfium.getValue(n+12,"float");return this.memoryManager.free(n),r===0&&o===0&&i===0&&s===0?null:{left:r,top:o,right:i,bottom:s}}setAnnotUnrotatedRect(e,n,t,r){const o=r.origin.x,i=r.origin.y,s=r.origin.x+r.size.width,d=r.origin.y+r.size.height,l=this.convertDevicePointToPagePoint(e,n,{x:o,y:i}),u=this.convertDevicePointToPagePoint(e,n,{x:s,y:i}),c=this.convertDevicePointToPagePoint(e,n,{x:s,y:d}),g=this.convertDevicePointToPagePoint(e,n,{x:o,y:d});let h=Math.min(l.x,u.x,c.x,g.x),f=Math.max(l.x,u.x,c.x,g.x),_=Math.min(l.y,u.y,c.y,g.y),b=Math.max(l.y,u.y,c.y,g.y);h>f&&([h,f]=[f,h]),_>b&&([_,b]=[b,_]);const E=this.memoryManager.malloc(16),S=this.pdfiumModule.pdfium;S.setValue(E+0,h,"float"),S.setValue(E+4,b,"float"),S.setValue(E+8,f,"float"),S.setValue(E+12,_,"float");const O=this.pdfiumModule.EPDFAnnot_SetUnrotatedRect(t,E);return this.memoryManager.free(E),!!O}getAnnotationTextAlignment(e){return this.pdfiumModule.EPDFAnnot_GetTextAlignment(e)}setAnnotationTextAlignment(e,n){return!!this.pdfiumModule.EPDFAnnot_SetTextAlignment(e,n)}getAnnotationVerticalAlignment(e){return this.pdfiumModule.EPDFAnnot_GetVerticalAlignment(e)}setAnnotationVerticalAlignment(e,n){return!!this.pdfiumModule.EPDFAnnot_SetVerticalAlignment(e,n)}getOverlayText(e){const n=this.pdfiumModule.EPDFAnnot_GetOverlayText(e,0,0);if(n===0)return;const t=(n+1)*2,r=this.memoryManager.malloc(t);this.pdfiumModule.EPDFAnnot_GetOverlayText(e,r,t);const o=this.pdfiumModule.pdfium.UTF16ToString(r);return this.memoryManager.free(r),o||void 0}setOverlayText(e,n){return n?this.withWString(n,t=>this.pdfiumModule.EPDFAnnot_SetOverlayText(e,t)):this.pdfiumModule.EPDFAnnot_SetOverlayText(e,0)}getOverlayTextRepeat(e){return this.pdfiumModule.EPDFAnnot_GetOverlayTextRepeat(e)}setOverlayTextRepeat(e,n){return this.pdfiumModule.EPDFAnnot_SetOverlayTextRepeat(e,n)}getAnnotationDefaultAppearance(e){const n=this.memoryManager.malloc(4),t=this.memoryManager.malloc(4),r=this.memoryManager.malloc(4),o=this.memoryManager.malloc(4),i=this.memoryManager.malloc(4);if(!!!this.pdfiumModule.EPDFAnnot_GetDefaultAppearance(e,n,t,r,o,i)){[n,t,r,o,i].forEach(f=>this.memoryManager.free(f));return}const d=this.pdfiumModule.pdfium,l=d.getValue(n,"i32"),u=d.getValue(t,"float"),c=d.getValue(r,"i32")&255,g=d.getValue(o,"i32")&255,h=d.getValue(i,"i32")&255;return[n,t,r,o,i].forEach(f=>this.memoryManager.free(f)),{fontFamily:l,fontSize:u,fontColor:Ne({red:c,green:g,blue:h})}}setAnnotationDefaultAppearance(e,n,t,r){const{red:o,green:i,blue:s}=Be(r);return!!this.pdfiumModule.EPDFAnnot_SetDefaultAppearance(e,n,t,o&255,i&255,s&255)}getBorderStyle(e){const n=this.memoryManager.malloc(4);let t=0,r=Y.UNKNOWN,o=!1;return r=this.pdfiumModule.EPDFAnnot_GetBorderStyle(e,n),t=this.pdfiumModule.pdfium.getValue(n,"float"),o=r!==Y.UNKNOWN,this.memoryManager.free(n),{ok:o,style:r,width:t}}setBorderStyle(e,n,t){const r=n===Y.CLOUDY?Y.SOLID:n;return this.pdfiumModule.EPDFAnnot_SetBorderStyle(e,r,t)}getAnnotationName(e){return this.pdfiumModule.EPDFAnnot_GetName(e)}setAnnotationName(e,n){return this.pdfiumModule.EPDFAnnot_SetName(e,n)}getReplyType(e){return this.pdfiumModule.EPDFAnnot_GetReplyType(e)}setReplyType(e,n){return this.pdfiumModule.EPDFAnnot_SetReplyType(e,n??Ye.Unknown)}getBorderEffect(e){const n=this.memoryManager.malloc(4),t=!!this.pdfiumModule.EPDFAnnot_GetBorderEffect(e,n),r=t?this.pdfiumModule.pdfium.getValue(n,"float"):0;return this.memoryManager.free(n),{ok:t,intensity:r}}getRectangleDifferences(e){const n=this.memoryManager.malloc(4),t=this.memoryManager.malloc(4),r=this.memoryManager.malloc(4),o=this.memoryManager.malloc(4),i=!!this.pdfiumModule.EPDFAnnot_GetRectangleDifferences(e,n,t,r,o),s=this.pdfiumModule.pdfium,d=s.getValue(n,"float"),l=s.getValue(t,"float"),u=s.getValue(r,"float"),c=s.getValue(o,"float");return this.memoryManager.free(n),this.memoryManager.free(t),this.memoryManager.free(r),this.memoryManager.free(o),{ok:i,left:d,top:c,right:u,bottom:l}}setRectangleDifferences(e,n){return n?this.pdfiumModule.EPDFAnnot_SetRectangleDifferences(e,n.left,n.bottom,n.right,n.top):this.pdfiumModule.EPDFAnnot_ClearRectangleDifferences(e)}setBorderEffect(e,n){return n===void 0||n<=0?this.pdfiumModule.EPDFAnnot_ClearBorderEffect(e):this.pdfiumModule.EPDFAnnot_SetBorderEffect(e,n)}getAnnotationDate(e,n){const t=this.getAnnotString(e,n);return t?ve(t):void 0}setAnnotationDate(e,n,t){const r=Ue(t);return this.setAnnotString(e,n,r)}getAttachmentDate(e,n){const t=this.getAttachmentString(e,n);return t?ve(t):void 0}setAttachmentDate(e,n,t){const r=Ue(t);return this.setAttachmentString(e,n,r)}getBorderDashPattern(e){const n=this.pdfiumModule.EPDFAnnot_GetBorderDashPatternCount(e);if(n===0)return{ok:!1,pattern:[]};const t=this.memoryManager.malloc(4*n),r=!!this.pdfiumModule.EPDFAnnot_GetBorderDashPattern(e,t,n),o=[];if(r){const i=this.pdfiumModule.pdfium;for(let s=0;s<n;s++)o.push(i.getValue(t+4*s,"float"))}return this.memoryManager.free(t),{ok:r,pattern:o}}setBorderDashPattern(e,n){if(!n||n.length===0)return this.pdfiumModule.EPDFAnnot_SetBorderDashPattern(e,0,0);const t=n.map(s=>Number.isFinite(s)&&s>0?s:0).filter(s=>s>0);if(t.length===0)return this.pdfiumModule.EPDFAnnot_SetBorderDashPattern(e,0,0);const r=4*t.length,o=this.memoryManager.malloc(r);for(let s=0;s<t.length;s++)this.pdfiumModule.pdfium.setValue(o+4*s,t[s],"float");const i=!!this.pdfiumModule.EPDFAnnot_SetBorderDashPattern(e,o,t.length);return this.memoryManager.free(o),i}getLineEndings(e){const n=this.memoryManager.malloc(4),t=this.memoryManager.malloc(4);if(!!!this.pdfiumModule.EPDFAnnot_GetLineEndings(e,n,t)){this.memoryManager.free(n),this.memoryManager.free(t);return}const o=this.pdfiumModule.pdfium.getValue(n,"i32"),i=this.pdfiumModule.pdfium.getValue(t,"i32");return this.memoryManager.free(n),this.memoryManager.free(t),{start:o,end:i}}setLineEndings(e,n,t){return!!this.pdfiumModule.EPDFAnnot_SetLineEndings(e,n,t)}getLinePoints(e,n,t){const r=this.memoryManager.malloc(8),o=this.memoryManager.malloc(8);if(!this.pdfiumModule.FPDFAnnot_GetLine(t,r,o)){this.memoryManager.free(r),this.memoryManager.free(o);return}const s=this.pdfiumModule.pdfium,d=s.getValue(r+0,"float"),l=s.getValue(r+4,"float"),u=s.getValue(o+0,"float"),c=s.getValue(o+4,"float");this.memoryManager.free(r),this.memoryManager.free(o);const g=this.convertPagePointToDevicePoint(e,n,{x:d,y:l}),h=this.convertPagePointToDevicePoint(e,n,{x:u,y:c});return{start:g,end:h}}setLinePoints(e,n,t,r,o){const i=this.convertDevicePointToPagePoint(e,n,r),s=this.convertDevicePointToPagePoint(e,n,o);if(!i||!s)return!1;const d=this.memoryManager.malloc(16),l=this.pdfiumModule.pdfium;l.setValue(d+0,i.x,"float"),l.setValue(d+4,i.y,"float"),l.setValue(d+8,s.x,"float"),l.setValue(d+12,s.y,"float");const u=this.pdfiumModule.EPDFAnnot_SetLine(t,d,d+8);return this.memoryManager.free(d),!!u}getQuadPointsAnno(e,n,t){const r=this.pdfiumModule.FPDFAnnot_CountAttachmentPoints(t);if(r===0)return[];const o=8*4,i=[];for(let s=0;s<r;s++){const d=this.memoryManager.malloc(o);if(this.pdfiumModule.FPDFAnnot_GetAttachmentPoints(t,s,d)){const u=[],c=[];for(let b=0;b<4;b++){const E=d+b*8;u.push(this.pdfiumModule.pdfium.getValue(E,"float")),c.push(this.pdfiumModule.pdfium.getValue(E+4,"float"))}const g=this.convertPagePointToDevicePoint(e,n,{x:u[0],y:c[0]}),h=this.convertPagePointToDevicePoint(e,n,{x:u[1],y:c[1]}),f=this.convertPagePointToDevicePoint(e,n,{x:u[2],y:c[2]}),_=this.convertPagePointToDevicePoint(e,n,{x:u[3],y:c[3]});i.push({p1:g,p2:h,p3:f,p4:_})}this.memoryManager.free(d)}return i.map(Tn)}syncQuadPointsAnno(e,n,t,r){const i=this.pdfiumModule.pdfium,s=this.pdfiumModule.FPDFAnnot_CountAttachmentPoints(t),d=this.memoryManager.malloc(32),l=c=>{const g=un(c),h=this.convertDevicePointToPagePoint(e,n,g.p1),f=this.convertDevicePointToPagePoint(e,n,g.p2),_=this.convertDevicePointToPagePoint(e,n,g.p3),b=this.convertDevicePointToPagePoint(e,n,g.p4);i.setValue(d+0,h.x,"float"),i.setValue(d+4,h.y,"float"),i.setValue(d+8,f.x,"float"),i.setValue(d+12,f.y,"float"),i.setValue(d+16,b.x,"float"),i.setValue(d+20,b.y,"float"),i.setValue(d+24,_.x,"float"),i.setValue(d+28,_.y,"float")},u=Math.min(s,r.length);for(let c=0;c<u;c++)if(l(r[c]),!this.pdfiumModule.FPDFAnnot_SetAttachmentPoints(t,c,d))return this.memoryManager.free(d),!1;for(let c=s;c<r.length;c++)if(l(r[c]),!this.pdfiumModule.FPDFAnnot_AppendAttachmentPoints(t,d))return this.memoryManager.free(d),!1;return this.memoryManager.free(d),!0}redactTextInRects(e,n,t,r){const{recurseForms:o=!0,drawBlackBoxes:i=!1}=r??{};this.logger.debug("PDFiumEngine","Engine","redactTextInQuads",e.id,n.index,t.length);const s="RedactTextInQuads";this.logger.perf("PDFiumEngine","Engine",s,"Begin",`${e.id}-${n.index}`);const d=this.cache.getContext(e.id);if(!d)return this.logger.perf("PDFiumEngine","Engine",s,"End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const l=(t??[]).filter(f=>{var _,b,E,S;return f&&Number.isFinite((_=f.origin)==null?void 0:_.x)&&Number.isFinite((b=f.origin)==null?void 0:b.y)&&Number.isFinite((E=f.size)==null?void 0:E.width)&&Number.isFinite((S=f.size)==null?void 0:S.height)&&f.size.width>0&&f.size.height>0});if(l.length===0)return this.logger.perf("PDFiumEngine","Engine",s,"End",`${e.id}-${n.index}`),P.resolve(!1);const u=d.acquirePage(n.index),{ptr:c,count:g}=this.allocFSQuadsBufferFromRects(e,n,l);let h=!1;try{h=!!this.pdfiumModule.EPDFText_RedactInQuads(u.pagePtr,c,g,!!o,!1)}finally{this.memoryManager.free(c)}return h&&(h=!!this.pdfiumModule.FPDFPage_GenerateContent(u.pagePtr)),u.disposeImmediate(),this.logger.perf("PDFiumEngine","Engine",s,"End",`${e.id}-${n.index}`),P.resolve(!!h)}applyRedaction(e,n,t){this.logger.debug(p,m,"applyRedaction",e.id,n.index,t.id);const r="ApplyRedaction";this.logger.perf(p,m,r,"Begin",`${e.id}-${n.index}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index),s=this.getAnnotationByName(i.pagePtr,t.id);if(!s)return i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.NotFound,message:"annotation not found"});const d=this.pdfiumModule.EPDFAnnot_ApplyRedaction(i.pagePtr,s);return this.pdfiumModule.FPDFPage_CloseAnnot(s),d&&this.pdfiumModule.FPDFPage_GenerateContent(i.pagePtr),i.disposeImmediate(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.resolve(!!d)}applyAllRedactions(e,n){this.logger.debug(p,m,"applyAllRedactions",e.id,n.index);const t="ApplyAllRedactions";this.logger.perf(p,m,t,"Begin",`${e.id}-${n.index}`);const r=this.cache.getContext(e.id);if(!r)return this.logger.perf(p,m,t,"End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const o=r.acquirePage(n.index),i=this.pdfiumModule.EPDFPage_ApplyRedactions(o.pagePtr);return i&&this.pdfiumModule.FPDFPage_GenerateContent(o.pagePtr),o.disposeImmediate(),this.logger.perf(p,m,t,"End",`${e.id}-${n.index}`),P.resolve(!!i)}flattenAnnotation(e,n,t){this.logger.debug(p,m,"flattenAnnotation",e.id,n.index,t.id);const r="FlattenAnnotation";this.logger.perf(p,m,r,"Begin",`${e.id}-${n.index}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index),s=this.getAnnotationByName(i.pagePtr,t.id);if(!s)return i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.NotFound,message:"annotation not found"});const d=this.pdfiumModule.EPDFAnnot_Flatten(i.pagePtr,s);return this.pdfiumModule.FPDFPage_CloseAnnot(s),d&&this.pdfiumModule.FPDFPage_GenerateContent(i.pagePtr),i.disposeImmediate(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.resolve(!!d)}exportAnnotationAppearanceAsPdf(e,n,t){this.logger.debug(p,m,"exportAnnotationAppearanceAsPdf",e.id,n.index,t.id);const r="ExportAnnotationAppearanceAsPdf";this.logger.perf(p,m,r,"Begin",`${e.id}-${n.index}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const i=o.acquirePage(n.index),s=this.getAnnotationByName(i.pagePtr,t.id);if(!s)return i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.NotFound,message:"annotation not found"});const d=this.pdfiumModule.EPDFAnnot_ExportAppearanceAsDocument(s);if(this.pdfiumModule.FPDFPage_CloseAnnot(s),!d)return i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.CantCreateNewDoc,message:"can not export annotation as pdf"});try{return P.resolve(this.saveDocument(d))}finally{this.pdfiumModule.FPDF_CloseDocument(d),i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`)}}exportAnnotationsAppearanceAsPdf(e,n,t){this.logger.debug(p,m,"exportAnnotationsAppearanceAsPdf",e.id,n.index,t.map(c=>c.id));const r="ExportAnnotationsAppearanceAsPdf";this.logger.perf(p,m,r,"Begin",`${e.id}-${n.index}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});if(t.length===0)return this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.NotFound,message:"no annotations provided"});const i=o.acquirePage(n.index),s=[];for(const c of t){const g=this.getAnnotationByName(i.pagePtr,c.id);if(!g){for(const h of s)this.pdfiumModule.FPDFPage_CloseAnnot(h);return i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.NotFound,message:`annotation not found: ${c.id}`})}s.push(g)}const d=s.length*4,l=this.memoryManager.malloc(d);for(let c=0;c<s.length;c++)this.pdfiumModule.pdfium.setValue(l+c*4,s[c],"i32");const u=this.pdfiumModule.EPDFAnnot_ExportMultipleAppearancesAsDocument(l,s.length);this.memoryManager.free(l);for(const c of s)this.pdfiumModule.FPDFPage_CloseAnnot(c);if(!u)return i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`),P.reject({code:F.CantCreateNewDoc,message:"can not export annotations as pdf"});try{return P.resolve(this.saveDocument(u))}finally{this.pdfiumModule.FPDF_CloseDocument(u),i.release(),this.logger.perf(p,m,r,"End",`${e.id}-${n.index}`)}}allocFSQuadsBufferFromRects(e,n,t){const o=t.length,i=this.memoryManager.malloc(32*o),s=this.pdfiumModule.pdfium;for(let d=0;d<o;d++){const l=t[d],u=un(l),c=this.convertDevicePointToPagePoint(e,n,u.p1),g=this.convertDevicePointToPagePoint(e,n,u.p2),h=this.convertDevicePointToPagePoint(e,n,u.p3),f=this.convertDevicePointToPagePoint(e,n,u.p4),_=i+d*32;s.setValue(_+0,c.x,"float"),s.setValue(_+4,c.y,"float"),s.setValue(_+8,g.x,"float"),s.setValue(_+12,g.y,"float"),s.setValue(_+16,f.x,"float"),s.setValue(_+20,f.y,"float"),s.setValue(_+24,h.x,"float"),s.setValue(_+28,h.y,"float")}return{ptr:i,count:o}}getInkList(e,n,t){const r=[],o=this.pdfiumModule.FPDFAnnot_GetInkListCount(t);if(o<=0)return r;const i=this.pdfiumModule.pdfium,s=8;for(let d=0;d<o;d++){const l=[],u=this.pdfiumModule.FPDFAnnot_GetInkListPath(t,d,0,0);if(u>0){const c=this.memoryManager.malloc(u*s);this.pdfiumModule.FPDFAnnot_GetInkListPath(t,d,c,u);for(let g=0;g<u;g++){const h=c+g*s,f=i.getValue(h+0,"float"),_=i.getValue(h+4,"float"),b=this.convertPagePointToDevicePoint(e,n,{x:f,y:_});l.push({x:b.x,y:b.y})}this.memoryManager.free(c)}r.push({points:l})}return r}setInkList(e,n,t,r){const o=this.pdfiumModule.pdfium,i=8;for(const s of r){const d=s.points.length;if(d===0)continue;const l=this.memoryManager.malloc(d*i);for(let c=0;c<d;c++){const g=s.points[c],h=this.convertDevicePointToPagePoint(e,n,g);o.setValue(l+c*i+0,h.x,"float"),o.setValue(l+c*i+4,h.y,"float")}const u=this.pdfiumModule.FPDFAnnot_AddInkStroke(t,l,d);if(this.memoryManager.free(l),u===-1)return!1}return!0}readPdfTextAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotString(t,"State"),d=this.getAnnotString(t,"StateModel"),l=this.getAnnotationColor(t),u=this.getAnnotationOpacity(t),c=this.getAnnotationName(t);return{pageIndex:n.index,id:r,type:D.TEXT,rect:i,strokeColor:l??"#FFFF00",color:l??"#FFFF00",opacity:u,state:s,stateModel:d,name:c,icon:c,...this.readBaseAnnotationProperties(e,n,t)}}readPdfFreeTextAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotString(t,"DS"),d=this.getAnnotationDefaultAppearance(t),l=this.getAnnotationColor(t),u=this.getAnnotationColor(t,T.TextColor),c=this.getBorderStyle(t),g=this.getAnnotationTextAlignment(t),h=this.getAnnotationVerticalAlignment(t),f=this.getAnnotationOpacity(t),_=this.getAnnotRichContent(t),b=this.getRectangleDifferences(t),E=this.getAnnotIntent(t),S=this.getCalloutLine(e,n,t),O=this.getLineEndings(t);return{pageIndex:n.index,id:r,type:D.FREETEXT,rect:i,fontFamily:(d==null?void 0:d.fontFamily)??W.Unknown,fontSize:(d==null?void 0:d.fontSize)??12,fontColor:u??(d==null?void 0:d.fontColor)??"#000000",verticalAlign:h,color:l,backgroundColor:l,opacity:f,textAlign:g,defaultStyle:s,richContent:_,...b.ok&&{rectangleDifferences:{left:b.left,top:b.top,right:b.right,bottom:b.bottom}},...E&&{intent:E},...S&&{calloutLine:S},...O&&{lineEnding:O.end},...c.width>0?{strokeWidth:c.width,strokeColor:(d==null?void 0:d.fontColor)??"#000000"}:E==="FreeTextCallout"?{strokeWidth:1,strokeColor:(d==null?void 0:d.fontColor)??"#000000"}:{},...this.readBaseAnnotationProperties(e,n,t)}}readPdfLinkAnno(e,n,t,r,o){const i=this.pdfiumModule.FPDFAnnot_GetLink(r);if(!i)return;const s=this.readPageAnnoRect(r),d=this.convertPageRectToDeviceRect(e,n,s),{style:l,width:u}=this.getBorderStyle(r),c=this.getAnnotationColor(r,T.Color);let g;if(l===Y.DASHED){const{ok:f,pattern:_}=this.getBorderDashPattern(r);f&&(g=_)}const h=this.readPdfLinkAnnoTarget(t,()=>this.pdfiumModule.FPDFLink_GetAction(i),()=>this.pdfiumModule.FPDFLink_GetDest(t,i));return{pageIndex:n.index,id:o,type:D.LINK,rect:d,target:h,strokeColor:c,strokeWidth:u,strokeStyle:l,strokeDashArray:g,...this.readBaseAnnotationProperties(e,n,r)}}readPdfWidgetAnno(e,n,t,r,o){const i=this.readPageAnnoRect(t);this.getAnnotationFlags(t);const s=this.getAnnotationDefaultAppearance(t),d=this.convertPageRectToDeviceRect(e,n,i),l=this.readPdfWidgetAnnoField(r,t),u=this.readButtonExportValue(t),c=this.getMKColor(t,0),g=this.getMKColor(t,1),{width:h}=this.getBorderStyle(t);return{pageIndex:n.index,id:o,type:D.WIDGET,fontFamily:(s==null?void 0:s.fontFamily)??W.Unknown,fontSize:(s==null?void 0:s.fontSize)??12,fontColor:(s==null?void 0:s.fontColor)??"#000000",rect:d,field:l,...u!==void 0&&{exportValue:u},strokeWidth:h,strokeColor:c??"transparent",color:g??"transparent",...this.readBaseAnnotationProperties(e,n,t)}}readPdfFileAttachmentAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o);return{pageIndex:n.index,id:r,type:D.FILEATTACHMENT,rect:i,...this.readBaseAnnotationProperties(e,n,t)}}readPdfInkAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotationColor(t)??"#FF0000",d=this.getAnnotationOpacity(t),{width:l}=this.getBorderStyle(t),u=this.getInkList(e,n,t),c=this.getAnnotIntent(t);return{pageIndex:n.index,id:r,type:D.INK,rect:i,...c&&{intent:c},strokeColor:s,color:s,opacity:d,strokeWidth:l===0?1:l,inkList:u,...this.readBaseAnnotationProperties(e,n,t)}}readPdfPolygonAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.readPdfAnnoVertices(e,n,t),d=this.getAnnotationColor(t),l=this.getAnnotationColor(t,T.InteriorColor),u=this.getAnnotationOpacity(t),{style:c,width:g}=this.getBorderStyle(t);let h;if(c===Y.DASHED){const{ok:b,pattern:E}=this.getBorderDashPattern(t);b&&(h=E)}if(s.length>1){const b=s[0],E=s[s.length-1];b.x===E.x&&b.y===E.y&&s.pop()}const f=this.getRectangleDifferences(t),_=this.getBorderEffect(t);return{pageIndex:n.index,id:r,type:D.POLYGON,rect:i,strokeColor:d??"#FF0000",color:l??"transparent",opacity:u,strokeWidth:g===0?1:g,strokeStyle:c,strokeDashArray:h,vertices:s,..._.ok&&{cloudyBorderIntensity:_.intensity},...f.ok&&{rectangleDifferences:{left:f.left,top:f.top,right:f.right,bottom:f.bottom}},...this.readBaseAnnotationProperties(e,n,t)}}readPdfPolylineAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.readPdfAnnoVertices(e,n,t),d=this.getAnnotationColor(t),l=this.getAnnotationColor(t,T.InteriorColor),u=this.getAnnotationOpacity(t),{style:c,width:g}=this.getBorderStyle(t);let h;if(c===Y.DASHED){const{ok:_,pattern:b}=this.getBorderDashPattern(t);_&&(h=b)}const f=this.getLineEndings(t);return{pageIndex:n.index,id:r,type:D.POLYLINE,rect:i,strokeColor:d??"#FF0000",color:l??"transparent",opacity:u,strokeWidth:g===0?1:g,strokeStyle:c,strokeDashArray:h,lineEndings:f,vertices:s,...this.readBaseAnnotationProperties(e,n,t)}}readPdfLineAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getLinePoints(e,n,t),d=this.getLineEndings(t),l=this.getAnnotationColor(t),u=this.getAnnotationColor(t,T.InteriorColor),c=this.getAnnotationOpacity(t),{style:g,width:h}=this.getBorderStyle(t);let f;if(g===Y.DASHED){const{ok:_,pattern:b}=this.getBorderDashPattern(t);_&&(f=b)}return{pageIndex:n.index,id:r,type:D.LINE,rect:i,strokeWidth:h===0?1:h,strokeStyle:g,strokeDashArray:f,strokeColor:l??"#FF0000",color:u??"transparent",opacity:c,linePoints:s||{start:{x:0,y:0},end:{x:0,y:0}},lineEndings:d||{start:pe.None,end:pe.None},...this.readBaseAnnotationProperties(e,n,t)}}readPdfHighlightAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getQuadPointsAnno(e,n,t),d=this.getAnnotationColor(t)??"#FFFF00",l=this.getAnnotationOpacity(t);return{pageIndex:n.index,id:r,type:D.HIGHLIGHT,rect:i,segmentRects:s,strokeColor:d,color:d,opacity:l,...this.readBaseAnnotationProperties(e,n,t)}}readPdfUnderlineAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getQuadPointsAnno(e,n,t),d=this.getAnnotationColor(t)??"#FF0000",l=this.getAnnotationOpacity(t);return{pageIndex:n.index,id:r,type:D.UNDERLINE,rect:i,segmentRects:s,strokeColor:d,color:d,opacity:l,...this.readBaseAnnotationProperties(e,n,t)}}readPdfStrikeOutAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getQuadPointsAnno(e,n,t),d=this.getAnnotationColor(t)??"#FF0000",l=this.getAnnotationOpacity(t);return{pageIndex:n.index,id:r,type:D.STRIKEOUT,rect:i,segmentRects:s,strokeColor:d,color:d,opacity:l,...this.readBaseAnnotationProperties(e,n,t)}}readPdfSquigglyAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getQuadPointsAnno(e,n,t),d=this.getAnnotationColor(t)??"#FF0000",l=this.getAnnotationOpacity(t);return{pageIndex:n.index,id:r,type:D.SQUIGGLY,rect:i,segmentRects:s,strokeColor:d,color:d,opacity:l,...this.readBaseAnnotationProperties(e,n,t)}}readPdfCaretAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotationColor(t),d=this.getAnnotationOpacity(t),l=this.getAnnotIntent(t),u=this.getRectangleDifferences(t);return{pageIndex:n.index,id:r,type:D.CARET,rect:i,strokeColor:s,opacity:d,intent:l,...u.ok&&{rectangleDifferences:{left:u.left,top:u.top,right:u.right,bottom:u.bottom}},...this.readBaseAnnotationProperties(e,n,t)}}readPdfRedactAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getQuadPointsAnno(e,n,t),d=this.getAnnotationColor(t,T.InteriorColor),l=this.getAnnotationColor(t,T.OverlayColor),u=this.getAnnotationColor(t,T.Color),c=this.getAnnotationOpacity(t),g=this.getOverlayText(t),h=this.getOverlayTextRepeat(t),f=this.getAnnotationDefaultAppearance(t),_=this.getAnnotationTextAlignment(t);return{pageIndex:n.index,id:r,type:D.REDACT,rect:i,segmentRects:s,color:d,overlayColor:l,strokeColor:u,opacity:c,overlayText:g,overlayTextRepeat:h,fontFamily:f==null?void 0:f.fontFamily,fontSize:f==null?void 0:f.fontSize,fontColor:f==null?void 0:f.fontColor,textAlign:_,...this.readBaseAnnotationProperties(e,n,t)}}readPdfStampAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotationName(t);return{pageIndex:n.index,id:r,type:D.STAMP,rect:i,name:s,icon:s,...this.readBaseAnnotationProperties(e,n,t)}}readPdfPageObject(e){switch(this.pdfiumModule.FPDFPageObj_GetType(e)){case fe.PATH:return this.readPathObject(e);case fe.IMAGE:return this.readImageObject(e);case fe.FORM:return this.readFormObject(e)}}readPathObject(e){const n=this.pdfiumModule.FPDFPath_CountSegments(e),t=this.memoryManager.malloc(4),r=this.memoryManager.malloc(4),o=this.memoryManager.malloc(4),i=this.memoryManager.malloc(4);this.pdfiumModule.FPDFPageObj_GetBounds(e,t,r,o,i);const s=this.pdfiumModule.pdfium.getValue(t,"float"),d=this.pdfiumModule.pdfium.getValue(r,"float"),l=this.pdfiumModule.pdfium.getValue(o,"float"),u=this.pdfiumModule.pdfium.getValue(i,"float"),c={left:s,bottom:d,right:l,top:u};this.memoryManager.free(t),this.memoryManager.free(r),this.memoryManager.free(o),this.memoryManager.free(i);const g=[];for(let f=0;f<n;f++){const _=this.readPdfSegment(e,f);g.push(_)}const h=this.readPdfPageObjectTransformMatrix(e);return{type:fe.PATH,bounds:c,segments:g,matrix:h}}readPdfSegment(e,n){const t=this.pdfiumModule.FPDFPath_GetPathSegment(e,n),r=this.pdfiumModule.FPDFPathSegment_GetType(t),o=this.pdfiumModule.FPDFPathSegment_GetClose(t),i=this.memoryManager.malloc(4),s=this.memoryManager.malloc(4);this.pdfiumModule.FPDFPathSegment_GetPoint(t,i,s);const d=this.pdfiumModule.pdfium.getValue(i,"float"),l=this.pdfiumModule.pdfium.getValue(s,"float");return this.memoryManager.free(i),this.memoryManager.free(s),{type:r,point:{x:d,y:l},isClosed:o}}readImageObject(e){const n=this.pdfiumModule.FPDFImageObj_GetBitmap(e),t=this.pdfiumModule.FPDFBitmap_GetBuffer(n),r=this.pdfiumModule.FPDFBitmap_GetWidth(n),o=this.pdfiumModule.FPDFBitmap_GetHeight(n),i=this.pdfiumModule.FPDFBitmap_GetFormat(n),s=r*o,d=4,l=new Uint8ClampedArray(s*d);for(let g=0;g<s;g++)switch(i){case 2:{const h=this.pdfiumModule.pdfium.getValue(t+g*3,"i8"),f=this.pdfiumModule.pdfium.getValue(t+g*3+1,"i8"),_=this.pdfiumModule.pdfium.getValue(t+g*3+2,"i8");l[g*d]=_,l[g*d+1]=f,l[g*d+2]=h,l[g*d+3]=100}break}const u={data:l,width:r,height:o},c=this.readPdfPageObjectTransformMatrix(e);return{type:fe.IMAGE,imageData:u,matrix:c}}readFormObject(e){const n=this.pdfiumModule.FPDFFormObj_CountObjects(e),t=[];for(let o=0;o<n;o++){const i=this.pdfiumModule.FPDFFormObj_GetObject(e,o),s=this.readPdfPageObject(i);s&&t.push(s)}const r=this.readPdfPageObjectTransformMatrix(e);return{type:fe.FORM,objects:t,matrix:r}}readPdfPageObjectTransformMatrix(e){const n=this.memoryManager.malloc(24);if(this.pdfiumModule.FPDFPageObj_GetMatrix(e,n)){const t=this.pdfiumModule.pdfium.getValue(n,"float"),r=this.pdfiumModule.pdfium.getValue(n+4,"float"),o=this.pdfiumModule.pdfium.getValue(n+8,"float"),i=this.pdfiumModule.pdfium.getValue(n+12,"float"),s=this.pdfiumModule.pdfium.getValue(n+16,"float"),d=this.pdfiumModule.pdfium.getValue(n+20,"float");return this.memoryManager.free(n),{a:t,b:r,c:o,d:i,e:s,f:d}}return this.memoryManager.free(n),{a:1,b:0,c:0,d:1,e:0,f:0}}readStampAnnotationContents(e){const n=[],t=this.pdfiumModule.FPDFAnnot_GetObjectCount(e);for(let r=0;r<t;r++){const o=this.pdfiumModule.FPDFAnnot_GetObject(e,r),i=this.readPdfPageObject(o);i&&n.push(i)}return n}getStrokeWidth(e){const n=this.memoryManager.malloc(4),t=this.memoryManager.malloc(4),r=this.memoryManager.malloc(4),i=this.pdfiumModule.FPDFAnnot_GetBorder(e,n,t,r)?this.pdfiumModule.pdfium.getValue(r,"float"):1;return this.memoryManager.free(n),this.memoryManager.free(t),this.memoryManager.free(r),i}getAnnotationFlags(e){const n=this.pdfiumModule.FPDFAnnot_GetFlags(e);return Kn(n)}setAnnotationFlags(e,n){const t=Jn(n);return this.pdfiumModule.FPDFAnnot_SetFlags(e,t)}readPdfCircleAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotationColor(t,T.InteriorColor),d=this.getAnnotationColor(t),l=this.getAnnotationOpacity(t),{style:u,width:c}=this.getBorderStyle(t);let g;if(u===Y.DASHED){const{ok:_,pattern:b}=this.getBorderDashPattern(t);_&&(g=b)}const h=this.getRectangleDifferences(t),f=this.getBorderEffect(t);return{pageIndex:n.index,id:r,type:D.CIRCLE,rect:i,color:s??"transparent",opacity:l,strokeWidth:c,strokeColor:d??"#FF0000",strokeStyle:u,...g!==void 0&&{strokeDashArray:g},...f.ok&&{cloudyBorderIntensity:f.intensity},...h.ok&&{rectangleDifferences:{left:h.left,top:h.top,right:h.right,bottom:h.bottom}},...this.readBaseAnnotationProperties(e,n,t)}}readPdfSquareAnno(e,n,t,r){const o=this.readPageAnnoRect(t),i=this.convertPageRectToDeviceRect(e,n,o),s=this.getAnnotationColor(t,T.InteriorColor),d=this.getAnnotationColor(t),l=this.getAnnotationOpacity(t),{style:u,width:c}=this.getBorderStyle(t);let g;if(u===Y.DASHED){const{ok:_,pattern:b}=this.getBorderDashPattern(t);_&&(g=b)}const h=this.getRectangleDifferences(t),f=this.getBorderEffect(t);return{pageIndex:n.index,id:r,type:D.SQUARE,rect:i,color:s??"transparent",opacity:l,strokeColor:d??"#FF0000",strokeWidth:c,strokeStyle:u,...g!==void 0&&{strokeDashArray:g},...f.ok&&{cloudyBorderIntensity:f.intensity},...h.ok&&{rectangleDifferences:{left:h.left,top:h.top,right:h.right,bottom:h.bottom}},...this.readBaseAnnotationProperties(e,n,t)}}readPdfAnno(e,n,t,r,o){const i=this.readPageAnnoRect(r),s=this.convertPageRectToDeviceRect(e,n,i);return{pageIndex:n.index,id:o,type:t,rect:s,...this.readBaseAnnotationProperties(e,n,r)}}getInReplyToId(e){const n=this.pdfiumModule.FPDFAnnot_GetLinkedAnnot(e,"IRT");if(!n)return;let t=this.getAnnotString(n,"NM");return t||(t=ye(),this.setAnnotString(n,"NM",t)),this.pdfiumModule.FPDFPage_CloseAnnot(n),t}setInReplyToId(e,n,t){if(!t)return this.pdfiumModule.EPDFAnnot_SetLinkedAnnot(n,"IRT",0);const r=this.getAnnotationByName(e,t);return r?this.pdfiumModule.EPDFAnnot_SetLinkedAnnot(n,"IRT",r):!1}rotatePointForSave(e,n,t){const r=t*Math.PI/180,o=Math.cos(r),i=Math.sin(r),s=e.x-n.x,d=e.y-n.y;return{x:n.x+s*o-d*i,y:n.y+s*i+d*o}}prepareAnnotationForSave(e){const n=e.rotation,t=e.unrotatedRect;if(!n||n===0||!t)return e;const r={x:t.origin.x+t.size.width/2,y:t.origin.y+t.size.height/2};switch(e.type){case D.INK:{const o=e,i=o.inkList.map(s=>({points:s.points.map(d=>this.rotatePointForSave(d,r,n))}));return{...o,inkList:i}}case D.LINE:{const o=e;return{...o,linePoints:{start:this.rotatePointForSave(o.linePoints.start,r,n),end:this.rotatePointForSave(o.linePoints.end,r,n)}}}case D.POLYGON:{const o=e;return{...o,vertices:o.vertices.map(i=>this.rotatePointForSave(i,r,n))}}case D.POLYLINE:{const o=e;return{...o,vertices:o.vertices.map(i=>this.rotatePointForSave(i,r,n))}}default:return e}}applyBaseAnnotationProperties(e,n,t,r,o){if(!this.setAnnotString(r,"T",o.author||"")||!this.setAnnotString(r,"Contents",o.contents??"")||o.subject&&!this.setAnnotString(r,"Subj",o.subject)||o.modified&&!this.setAnnotationDate(r,"M",o.modified)||o.created&&!this.setAnnotationDate(r,"CreationDate",o.created)||o.flags&&!this.setAnnotationFlags(r,o.flags))return!1;const i=this.getAnnotCustom(r)??{},s={...i,...o.custom??{}};if(delete s.unrotatedRect,delete s.rotation,Object.keys(s).length>0){if(!this.setAnnotCustom(r,s))return!1}else if(Object.keys(i).length>0&&!this.setAnnotCustom(r,null))return!1;if(o.rotation!==void 0){const l=o.rotation?(360-o.rotation)%360:0;this.setAnnotExtendedRotation(r,l)}return o.unrotatedRect?this.setAnnotUnrotatedRect(e,n,r,o.unrotatedRect):o.rotation&&o.rotation!==0&&this.setAnnotUnrotatedRect(e,n,r,o.rect),!(!this.setInReplyToId(t,r,o.inReplyToId)||!this.setReplyType(r,o.replyType))}readBaseAnnotationProperties(e,n,t){const r=this.getAnnotString(t,"T"),o=this.getAnnotString(t,"Contents")||"",i=this.getAnnotationDate(t,"M"),s=this.getAnnotationDate(t,"CreationDate"),d=this.getAnnotString(t,"Subj"),l=this.getAnnotationFlags(t),u=this.getAnnotCustom(t),c=this.getInReplyToId(t),g=this.getReplyType(t),h=this.pdfiumModule.EPDFAnnot_GetBlendMode(t),f=this.getAnnotExtendedRotation(t),_=f!==0?(360-f)%360:0,b=this.readAnnotUnrotatedRect(t),E=b?this.convertPageRectToDeviceRect(e,n,b):void 0;return{author:r,contents:o,modified:i,created:s,flags:l,custom:u,blendMode:h,...d&&{subject:d},...c&&{inReplyToId:c},...g&&g!==Ye.Reply&&{replyType:g},..._!==0&&{rotation:_},...E!==void 0&&{unrotatedRect:E}}}getAnnotString(e,n){const t=this.pdfiumModule.FPDFAnnot_GetStringValue(e,n,0,0);if(t===0)return;const r=(t+1)*2,o=this.memoryManager.malloc(r);this.pdfiumModule.FPDFAnnot_GetStringValue(e,n,o,r);const i=this.pdfiumModule.pdfium.UTF16ToString(o);return this.memoryManager.free(o),i||void 0}readButtonExportValue(e){const n=this.pdfiumModule.EPDFAnnot_GetButtonExportValue(e,0,0);if(n===0)return;const t=(n+1)*2,r=this.memoryManager.malloc(t);this.pdfiumModule.EPDFAnnot_GetButtonExportValue(e,r,t);const o=this.pdfiumModule.pdfium.UTF16ToString(r);return this.memoryManager.free(r),o||void 0}getAttachmentString(e,n){const t=this.pdfiumModule.FPDFAttachment_GetStringValue(e,n,0,0);if(t===0)return;const r=(t+1)*2,o=this.memoryManager.malloc(r);this.pdfiumModule.FPDFAttachment_GetStringValue(e,n,o,r);const i=this.pdfiumModule.pdfium.UTF16ToString(o);return this.memoryManager.free(o),i||void 0}getAttachmentNumber(e,n){const t=this.memoryManager.malloc(4);try{return this.pdfiumModule.EPDFAttachment_GetIntegerValue(e,n,t)?this.pdfiumModule.pdfium.getValue(t,"i32")>>>0:void 0}finally{this.memoryManager.free(t)}}getAnnotCustom(e){const n=this.getAnnotString(e,"EPDFCustom");if(n)try{return JSON.parse(n)}catch(t){console.warn("Failed to parse annotation custom data as JSON:",t),console.warn("Invalid JSON string:",n);return}}setAnnotCustom(e,n){if(n==null)return this.setAnnotString(e,"EPDFCustom","");try{const t=JSON.stringify(n);return this.setAnnotString(e,"EPDFCustom",t)}catch(t){return console.warn("Failed to stringify annotation custom data as JSON:",t),console.warn("Invalid data object:",n),!1}}getAnnotIntent(e){const n=this.pdfiumModule.EPDFAnnot_GetIntent(e,0,0);if(n===0)return;const r=(n+1)*2,o=this.memoryManager.malloc(r);this.pdfiumModule.EPDFAnnot_GetIntent(e,o,r);const i=this.pdfiumModule.pdfium.UTF16ToString(o);return this.memoryManager.free(o),i&&i!=="undefined"?i:void 0}setAnnotIntent(e,n){return this.pdfiumModule.EPDFAnnot_SetIntent(e,n)}getAnnotRichContent(e){const n=this.pdfiumModule.EPDFAnnot_GetRichContent(e,0,0);if(n===0)return;const r=(n+1)*2,o=this.memoryManager.malloc(r);this.pdfiumModule.EPDFAnnot_GetRichContent(e,o,r);const i=this.pdfiumModule.pdfium.UTF16ToString(o);return this.memoryManager.free(o),i||void 0}getAnnotationByName(e,n){return this.withWString(n,t=>this.pdfiumModule.EPDFPage_GetAnnotByName(e,t))}removeAnnotationByName(e,n){return this.withWString(n,t=>this.pdfiumModule.EPDFPage_RemoveAnnotByName(e,t))}setAnnotString(e,n,t){return this.withWString(t,r=>this.pdfiumModule.FPDFAnnot_SetStringValue(e,n,r))}setAttachmentString(e,n,t){return this.withWString(t,r=>this.pdfiumModule.FPDFAttachment_SetStringValue(e,n,r))}readPdfAnnoVertices(e,n,t){const r=[],o=this.pdfiumModule.FPDFAnnot_GetVertices(t,0,0),i=8,s=this.memoryManager.malloc(o*i);this.pdfiumModule.FPDFAnnot_GetVertices(t,s,o);for(let d=0;d<o;d++){const l=this.pdfiumModule.pdfium.getValue(s+d*i,"float"),u=this.pdfiumModule.pdfium.getValue(s+d*i+4,"float"),{x:c,y:g}=this.convertPagePointToDevicePoint(e,n,{x:l,y:u}),h=r[r.length-1];(!h||h.x!==c||h.y!==g)&&r.push({x:c,y:g})}return this.memoryManager.free(s),r}setPdfAnnoVertices(e,n,t,r){const o=this.pdfiumModule.pdfium,i=8,s=this.memoryManager.malloc(i*r.length);r.forEach((l,u)=>{const c=this.convertDevicePointToPagePoint(e,n,l);o.setValue(s+u*i+0,c.x,"float"),o.setValue(s+u*i+4,c.y,"float")});const d=this.pdfiumModule.EPDFAnnot_SetVertices(t,s,r.length);return this.memoryManager.free(s),d}getCalloutLine(e,n,t){const r=this.pdfiumModule.EPDFAnnot_GetCalloutLineCount(t);if(r===0)return;const o=8,i=this.memoryManager.malloc(r*o);if(this.pdfiumModule.EPDFAnnot_GetCalloutLine(t,i,r)===0){this.memoryManager.free(i);return}const d=[];for(let l=0;l<r;l++){const u=this.pdfiumModule.pdfium.getValue(i+l*o,"float"),c=this.pdfiumModule.pdfium.getValue(i+l*o+4,"float");d.push(this.convertPagePointToDevicePoint(e,n,{x:u,y:c}))}return this.memoryManager.free(i),d}setCalloutLine(e,n,t,r){const o=this.pdfiumModule.pdfium,i=8,s=this.memoryManager.malloc(i*r.length);r.forEach((l,u)=>{const c=this.convertDevicePointToPagePoint(e,n,l);o.setValue(s+u*i+0,c.x,"float"),o.setValue(s+u*i+4,c.y,"float")});const d=this.pdfiumModule.EPDFAnnot_SetCalloutLine(t,s,r.length);return this.memoryManager.free(s),d}readPdfBookmarkTarget(e,n,t){const r=n();if(r)return{type:"action",action:this.readPdfAction(e,r)};{const o=t();if(o)return{type:"destination",destination:this.readPdfDestination(e,o)}}}readPdfWidgetAnnoField(e,n){const t=this.pdfiumModule.FPDFAnnot_GetFormFieldFlags(e,n),r=this.pdfiumModule.FPDFAnnot_GetFormFieldType(e,n),o=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.FPDFAnnot_GetFormFieldName(e,n,u,c),this.pdfiumModule.pdfium.UTF16ToString),i=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.FPDFAnnot_GetFormFieldAlternateName(e,n,u,c),this.pdfiumModule.pdfium.UTF16ToString),s=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.EPDFAnnot_GetFormFieldRawValue(e,n,u,c),this.pdfiumModule.pdfium.UTF16ToString),d=this.pdfiumModule.EPDFAnnot_GetFormFieldObjectNumber(e,n),l={flag:t,name:o,alternateName:i,value:s,fieldObjectId:d>0?d:void 0};switch(r){case I.TEXTFIELD:{let u;const c=this.memoryManager.malloc(4);return this.pdfiumModule.FPDFAnnot_GetNumberValue(n,"MaxLen",c)&&(u=this.pdfiumModule.pdfium.getValue(c,"float")),this.memoryManager.free(c),{...l,type:r,maxLen:u}}case I.CHECKBOX:return{...l,type:r};case I.RADIOBUTTON:return{...l,type:r,options:this.readWidgetOptions(e,n)};case I.COMBOBOX:return{...l,type:r,options:this.readWidgetOptions(e,n)};case I.LISTBOX:return{...l,type:r,options:this.readWidgetOptions(e,n)};case I.PUSHBUTTON:return{...l,type:r};case I.SIGNATURE:return{...l,type:r};default:return{...l,type:r}}}readWidgetOptions(e,n){const t=[],r=this.pdfiumModule.FPDFAnnot_GetOptionCount(e,n);for(let o=0;o<r;o++){const i=H(this.pdfiumModule.pdfium,(d,l)=>this.pdfiumModule.FPDFAnnot_GetOptionLabel(e,n,o,d,l),this.pdfiumModule.pdfium.UTF16ToString),s=this.pdfiumModule.FPDFAnnot_IsOptionSelected(e,n,o);t.push({label:i,isSelected:s})}return t}renderPageAnnotationRaw(e,n,t,r){const{scaleFactor:o=1,rotation:i=me.Degree0,dpr:s=1,mode:d=te.Normal}=r??{};this.logger.debug(p,m,"renderPageAnnotation",e,n,t,r),this.logger.perf(p,m,"RenderPageAnnotation","Begin",`${e.id}-${n.index}-${t.id}`);const l=new N,u=this.cache.getContext(e.id);if(!u)return this.logger.perf(p,m,"RenderPageAnnotation","End",`${e.id}-${n.index}-${t.id}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const c=u.acquirePage(n.index),g=this.getAnnotationByName(c.pagePtr,t.id);if(!g)return this.logger.perf(p,m,"RenderPageAnnotation","End",`${e.id}-${n.index}-${t.id}`),c.release(),P.reject({code:F.NotFound,message:"annotation not found"});let h=!!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(g,d);if(!h&&t.type===D.WIDGET&&(this.pdfiumModule.FPDFAnnot_HasKey(g,"AP")||(this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(g),h=!!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(g,d))),!h)return this.pdfiumModule.FPDFPage_CloseAnnot(g),c.release(),this.logger.perf(p,m,"RenderPageAnnotation","End",`${e.id}-${n.index}-${t.id}`),l.resolve({data:new Uint8ClampedArray(4),width:1,height:1}),l;const f=Math.max(.01,o*s),_=!!(r!=null&&r.unrotated)&&!!t.unrotatedRect,b=_?t.unrotatedRect:t.rect,E=dn(cn(n.size,b,i,f)),S=Math.max(1,E.size.width),O=Math.max(1,E.size.height),R=S*4,v=R*O,k=this.memoryManager.malloc(v),G=this.pdfiumModule.FPDFBitmap_CreateEx(S,O,4,k,R);this.pdfiumModule.FPDFBitmap_FillRect(G,0,0,S,O,0);const L=Le(b,i,S,O),q=this.memoryManager.malloc(6*4);new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer,q,6).set([L.a,L.b,L.c,L.d,L.e,L.f]);const z=16;let B=!1;try{_?B=!!this.pdfiumModule.EPDF_RenderAnnotBitmapUnrotated(G,c.pagePtr,g,d,q,z):B=!!this.pdfiumModule.EPDF_RenderAnnotBitmap(G,c.pagePtr,g,d,q,z)}finally{this.memoryManager.free(q),this.pdfiumModule.FPDFBitmap_Destroy(G),this.pdfiumModule.FPDFPage_CloseAnnot(g),c.release()}if(!B)return this.memoryManager.free(k),this.logger.perf(p,m,"RenderPageAnnotation","End",`${e.id}-${n.index}-${t.id}`),P.reject({code:F.Unknown,message:"EPDF_RenderAnnotBitmap failed"});const X=this.pdfiumModule.pdfium.HEAPU8.subarray(k,k+v),de={data:new Uint8ClampedArray(X),width:S,height:O};return l.resolve(de),this.memoryManager.free(k),l}renderPageAnnotationsRaw(e,n,t){const{scaleFactor:r=1,rotation:o=me.Degree0,dpr:i=1}=t??{};this.logger.debug(p,m,"renderPageAnnotationsRaw",e,n,t),this.logger.perf(p,m,"RenderPageAnnotationsRaw","Begin",`${e.id}-${n.index}`);const s=this.cache.getContext(e.id);if(!s)return this.logger.perf(p,m,"RenderPageAnnotationsRaw","End",`${e.id}-${n.index}`),P.reject({code:F.DocNotOpen,message:"document does not open"});const d=s.acquirePage(n.index),l={},u=Math.max(.01,r*i),c=this.pdfiumModule.FPDFPage_GetAnnotCount(d.pagePtr);for(let h=0;h<c;h++){const f=this.pdfiumModule.FPDFPage_GetAnnot(d.pagePtr,h);if(f)try{const _=this.getAnnotString(f,"NM");if(!_||this.getAnnotExtendedRotation(f)!==0&&this.readAnnotUnrotatedRect(f))continue;const E=this.pdfiumModule.EPDFAnnot_GetAvailableAppearanceModes(f);if(!E)continue;const S={},O=[{bit:Vn,mode:te.Normal,key:"normal"},{bit:Yn,mode:te.Rollover,key:"rollover"},{bit:qn,mode:te.Down,key:"down"}];for(const{bit:R,mode:v,key:k}of O){if(!(E&R))continue;const G=this.renderSingleAnnotAppearance(e,n,d,f,v,o,u);G&&(S[k]=G)}(S.normal||S.rollover||S.down)&&(l[_]=S)}finally{this.pdfiumModule.FPDFPage_CloseAnnot(f)}}d.release(),this.logger.perf(p,m,"RenderPageAnnotationsRaw","End",`${e.id}-${n.index}`);const g=new N;return g.resolve(l),g}renderSingleAnnotAppearance(e,n,t,r,o,i,s){if(!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(r,o))if(this.pdfiumModule.FPDFAnnot_GetSubtype(r)===D.WIDGET&&!this.pdfiumModule.FPDFAnnot_HasKey(r,"AP")){if(this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(r),!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(r,o))return null}else return null;const d=this.readPageAnnoRect(r),l=this.convertPageRectToDeviceRect(e,n,d),u=dn(cn(n.size,l,i,s)),c=Math.max(1,u.size.width),g=Math.max(1,u.size.height),h=c*4,f=h*g,_=this.memoryManager.malloc(f),b=this.pdfiumModule.FPDFBitmap_CreateEx(c,g,4,_,h);this.pdfiumModule.FPDFBitmap_FillRect(b,0,0,c,g,0);const E=Le(l,i,c,g),S=this.memoryManager.malloc(6*4);new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer,S,6).set([E.a,E.b,E.c,E.d,E.e,E.f]);const R=16;let v=!1;try{v=!!this.pdfiumModule.EPDF_RenderAnnotBitmap(b,t.pagePtr,r,o,S,R)}finally{this.memoryManager.free(S),this.pdfiumModule.FPDFBitmap_Destroy(b)}if(!v)return this.memoryManager.free(_),null;const k=this.pdfiumModule.pdfium.HEAPU8.subarray(_,_+f),G={data:new Uint8ClampedArray(k),width:c,height:g};return this.memoryManager.free(_),{data:G,rect:l}}renderRectEncoded(e,n,t,r){const o=new N,i=(r==null?void 0:r.rotation)??me.Degree0,s=this.cache.getContext(e.id);if(!s)return P.reject({code:F.DocNotOpen,message:"document does not open"});const d=Math.max(.01,(r==null?void 0:r.scaleFactor)??1),l=Math.max(1,(r==null?void 0:r.dpr)??1),u=d*l,c=t.size.width,g=t.size.height,h=(i&1)===1,f=Math.max(1,Math.round((h?g:c)*u)),_=Math.max(1,Math.round((h?c:g)*u)),b=f*4,E=b*_,S=s.acquirePage(n.index),O=(r==null?void 0:r.withForms)??!1,R=this.memoryManager.malloc(E),v=this.pdfiumModule.FPDFBitmap_CreateEx(f,_,4,R,b),k=r!=null&&r.transparentBackground?0:4294967295;this.pdfiumModule.FPDFBitmap_FillRect(v,0,0,f,_,k);const G=Le(t,i,f,_),L=this.memoryManager.malloc(6*4);new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer,L,6).set([G.a,G.b,G.c,G.d,G.e,G.f]);const w=this.memoryManager.malloc(4*4);new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer,w,4).set([0,0,f,_]);let B=16;((r==null?void 0:r.withAnnotations)??!1)&&(B|=1);try{this.pdfiumModule.FPDF_RenderPageBitmapWithMatrix(v,S.pagePtr,L,w,B),O&&S.withFormHandle(J=>{const Z=ut(G,t,n.size,i),{startX:le,startY:Pe,formsWidth:be,formsHeight:ge}=Z;this.pdfiumModule.FPDF_FFLDraw(J,v,S.pagePtr,le,Pe,be,ge,i,B)})}finally{S.release(),this.memoryManager.free(L),this.memoryManager.free(w)}this.logger.perf(p,m,"RenderRectEncodedData","Begin",`${e.id}-${n.index}`);const X=this.pdfiumModule.pdfium.HEAPU8.subarray(R,R+E);this.logger.perf(p,m,"RenderRectEncodedData","End",`${e.id}-${n.index}`),this.logger.perf(p,m,"RenderRectEncodedImageData","Begin",`${e.id}-${n.index}`);const de={data:new Uint8ClampedArray(X),width:f,height:_};return this.logger.perf(p,m,"RenderRectEncodedImageData","End",`${e.id}-${n.index}`),o.resolve(de),this.pdfiumModule.FPDFBitmap_Destroy(v),this.memoryManager.free(R),o}readPdfLinkAnnoTarget(e,n,t){const r=t();if(r)return{type:"destination",destination:this.readPdfDestination(e,r)};{const o=n();if(o)return{type:"action",action:this.readPdfAction(e,o)}}}createLocalDestPtr(e,n){var t,r;const o=this.pdfiumModule.FPDF_LoadPage(e,n.pageIndex);if(!o)return 0;try{if(n.zoom.mode===K.XYZ){const{x:d,y:l,zoom:u}=n.zoom.params;return this.pdfiumModule.EPDFDest_CreateXYZ(o,!0,d,!0,l,!0,u)}let i,s=[];switch(n.zoom.mode){case K.FitPage:i=K.FitPage;break;case K.FitHorizontal:i=K.FitHorizontal,s=[((t=n.view)==null?void 0:t[0])??0];break;case K.FitVertical:i=K.FitVertical,s=[((r=n.view)==null?void 0:r[0])??0];break;case K.FitRectangle:{const d=n.view??[];s=[d[0]??0,d[1]??0,d[2]??0,d[3]??0],i=K.FitRectangle}break;case K.Unknown:default:return 0}return this.withFloatArray(s,(d,l)=>this.pdfiumModule.EPDFDest_CreateView(o,i,d,l))}finally{this.pdfiumModule.FPDF_ClosePage(o)}}applyBookmarkTarget(e,n,t){if(t.type==="destination"){const o=this.createLocalDestPtr(e,t.destination);return o?!!this.pdfiumModule.EPDFBookmark_SetDest(e,n,o):!1}const r=t.action;switch(r.type){case $.Goto:{const o=this.createLocalDestPtr(e,r.destination);if(!o)return!1;const i=this.pdfiumModule.EPDFAction_CreateGoTo(e,o);return i?!!this.pdfiumModule.EPDFBookmark_SetAction(e,n,i):!1}case $.URI:{const o=this.pdfiumModule.EPDFAction_CreateURI(e,r.uri);return o?!!this.pdfiumModule.EPDFBookmark_SetAction(e,n,o):!1}case $.LaunchAppOrOpenFile:{const o=this.withWString(r.path,i=>this.pdfiumModule.EPDFAction_CreateLaunch(e,i));return o?!!this.pdfiumModule.EPDFBookmark_SetAction(e,n,o):!1}case $.RemoteGoto:return!1;case $.Unsupported:default:return!1}}applyLinkTarget(e,n,t){if(t.type==="destination"){const o=this.createLocalDestPtr(e,t.destination);if(!o)return!1;const i=this.pdfiumModule.EPDFAction_CreateGoTo(e,o);return i?!!this.pdfiumModule.EPDFAnnot_SetAction(n,i):!1}const r=t.action;switch(r.type){case $.Goto:{const o=this.createLocalDestPtr(e,r.destination);if(!o)return!1;const i=this.pdfiumModule.EPDFAction_CreateGoTo(e,o);return i?!!this.pdfiumModule.EPDFAnnot_SetAction(n,i):!1}case $.URI:{const o=this.pdfiumModule.EPDFAction_CreateURI(e,r.uri);return o?!!this.pdfiumModule.EPDFAnnot_SetAction(n,o):!1}case $.LaunchAppOrOpenFile:{const o=this.withWString(r.path,i=>this.pdfiumModule.EPDFAction_CreateLaunch(e,i));return o?!!this.pdfiumModule.EPDFAnnot_SetAction(n,o):!1}case $.RemoteGoto:case $.Unsupported:default:return!1}}readPdfAction(e,n){const t=this.pdfiumModule.FPDFAction_GetType(n);let r;switch(t){case $.Unsupported:r={type:$.Unsupported};break;case $.Goto:{const o=this.pdfiumModule.FPDFAction_GetDest(e,n);if(o){const i=this.readPdfDestination(e,o);r={type:$.Goto,destination:i}}else r={type:$.Unsupported}}break;case $.RemoteGoto:r={type:$.Unsupported};break;case $.URI:{const o=H(this.pdfiumModule.pdfium,(i,s)=>this.pdfiumModule.FPDFAction_GetURIPath(e,n,i,s),this.pdfiumModule.pdfium.UTF8ToString);r={type:$.URI,uri:o}}break;case $.LaunchAppOrOpenFile:{const o=H(this.pdfiumModule.pdfium,(i,s)=>this.pdfiumModule.FPDFAction_GetFilePath(n,i,s),this.pdfiumModule.pdfium.UTF8ToString);r={type:$.LaunchAppOrOpenFile,path:o}}break}return r}readPdfDestination(e,n){const t=this.pdfiumModule.FPDFDest_GetDestPageIndex(e,n),r=4,o=this.memoryManager.malloc(r),i=this.memoryManager.malloc(r*4),s=this.pdfiumModule.FPDFDest_GetView(n,o,i),d=this.pdfiumModule.pdfium.getValue(o,"i32"),l=[];for(let u=0;u<d;u++){const c=i+u*4;l.push(this.pdfiumModule.pdfium.getValue(c,"float"))}if(this.memoryManager.free(o),this.memoryManager.free(i),s===K.XYZ){const u=this.memoryManager.malloc(1),c=this.memoryManager.malloc(1),g=this.memoryManager.malloc(1),h=this.memoryManager.malloc(4),f=this.memoryManager.malloc(4),_=this.memoryManager.malloc(4);if(this.pdfiumModule.FPDFDest_GetLocationInPage(n,u,c,g,h,f,_)){const E=this.pdfiumModule.pdfium.getValue(u,"i8"),S=this.pdfiumModule.pdfium.getValue(c,"i8"),O=this.pdfiumModule.pdfium.getValue(g,"i8"),R=E?this.pdfiumModule.pdfium.getValue(h,"float"):0,v=S?this.pdfiumModule.pdfium.getValue(f,"float"):0,k=O?this.pdfiumModule.pdfium.getValue(_,"float"):0;return this.memoryManager.free(u),this.memoryManager.free(c),this.memoryManager.free(g),this.memoryManager.free(h),this.memoryManager.free(f),this.memoryManager.free(_),{pageIndex:t,zoom:{mode:s,params:{x:R,y:v,zoom:k}},view:l}}return this.memoryManager.free(u),this.memoryManager.free(c),this.memoryManager.free(g),this.memoryManager.free(h),this.memoryManager.free(f),this.memoryManager.free(_),{pageIndex:t,zoom:{mode:s,params:{x:0,y:0,zoom:0}},view:l}}return{pageIndex:t,zoom:{mode:s},view:l}}readPdfAttachment(e,n){const t=this.pdfiumModule.FPDFDoc_GetAttachment(e,n),r=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.FPDFAttachment_GetName(t,u,c),this.pdfiumModule.pdfium.UTF16ToString),o=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.EPDFAttachment_GetDescription(t,u,c),this.pdfiumModule.pdfium.UTF16ToString),i=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.FPDFAttachment_GetSubtype(t,u,c),this.pdfiumModule.pdfium.UTF16ToString),s=this.getAttachmentDate(t,"CreationDate"),d=H(this.pdfiumModule.pdfium,(u,c)=>this.pdfiumModule.FPDFAttachment_GetStringValue(t,"Checksum",u,c),this.pdfiumModule.pdfium.UTF16ToString),l=this.getAttachmentNumber(t,"Size");return{index:n,name:r,description:o,mimeType:i,size:l,creationDate:s,checksum:d}}readPageBoxes(e,n,t){const r=c=>{if(this.pdfiumModule.EPDF_GetPageBoxByIndex(e,n,c,t))return{left:this.pdfiumModule.pdfium.getValue(t,"float"),top:this.pdfiumModule.pdfium.getValue(t+4,"float"),right:this.pdfiumModule.pdfium.getValue(t+8,"float"),bottom:this.pdfiumModule.pdfium.getValue(t+12,"float")}},o=r(0),i=r(1);if(!o||!i)return;const s={media:o,crop:i},d=r(2);d&&(s.bleed=d);const l=r(3);l&&(s.trim=l);const u=r(4);return u&&(s.art=u),s}getPageOrigin(e){var n;const t=(n=e.boxes)==null?void 0:n.crop;return t?{x:t.left,y:t.bottom}:{x:0,y:0}}convertDevicePointToPagePoint(e,n,t){const r=n.size.width,o=n.size.height,i=e.normalizedRotation?0:n.rotation&3,s=this.getPageOrigin(n);let d;return i===0?d={x:t.x,y:o-t.y}:i===1?d={x:t.y,y:t.x}:i===2?d={x:r-t.x,y:t.y}:d={x:o-t.y,y:r-t.x},{x:d.x+s.x,y:d.y+s.y}}convertPagePointToDevicePoint(e,n,t){const r=n.size.width,o=n.size.height,i=e.normalizedRotation?0:n.rotation&3,s=this.getPageOrigin(n),d=t.x-s.x,l=t.y-s.y;return i===0?{x:d,y:o-l}:i===1?{x:l,y:d}:i===2?{x:r-d,y:l}:{x:r-l,y:o-d}}convertPageRectToDeviceRect(e,n,t){const{x:r,y:o}=this.convertPagePointToDevicePoint(e,n,{x:t.left,y:t.top});return{origin:{x:r,y:o},size:{width:Math.abs(t.right-t.left),height:Math.abs(t.top-t.bottom)}}}readPageAnnoAppearanceStreams(e){return{normal:this.readPageAnnoAppearanceStream(e,te.Normal),rollover:this.readPageAnnoAppearanceStream(e,te.Rollover),down:this.readPageAnnoAppearanceStream(e,te.Down)}}readPageAnnoAppearanceStream(e,n=te.Normal){const r=(this.pdfiumModule.FPDFAnnot_GetAP(e,n,0,0)+1)*2,o=this.memoryManager.malloc(r);this.pdfiumModule.FPDFAnnot_GetAP(e,n,o,r);const i=this.pdfiumModule.pdfium.UTF16ToString(o);return this.memoryManager.free(o),i}setPageAnnoAppearanceStream(e,n=te.Normal,t){const r=2*(t.length+1),o=this.memoryManager.malloc(r);try{return this.pdfiumModule.pdfium.stringToUTF16(t,o,r),!!this.pdfiumModule.FPDFAnnot_SetAP(e,n,o)}finally{this.memoryManager.free(o)}}setPageAnnoRect(e,n,t,r){const o=r.origin.x,i=r.origin.y,s=r.origin.x+r.size.width,d=r.origin.y+r.size.height,l=this.convertDevicePointToPagePoint(e,n,{x:o,y:i}),u=this.convertDevicePointToPagePoint(e,n,{x:s,y:i}),c=this.convertDevicePointToPagePoint(e,n,{x:s,y:d}),g=this.convertDevicePointToPagePoint(e,n,{x:o,y:d});let h=Math.min(l.x,u.x,c.x,g.x),f=Math.max(l.x,u.x,c.x,g.x),_=Math.min(l.y,u.y,c.y,g.y),b=Math.max(l.y,u.y,c.y,g.y);h>f&&([h,f]=[f,h]),_>b&&([_,b]=[b,_]);const E=this.memoryManager.malloc(16),S=this.pdfiumModule.pdfium;S.setValue(E+0,h,"float"),S.setValue(E+4,b,"float"),S.setValue(E+8,f,"float"),S.setValue(E+12,_,"float");const O=this.pdfiumModule.FPDFAnnot_SetRect(t,E);return this.memoryManager.free(E),!!O}readPageAnnoRect(e){const n=this.memoryManager.malloc(16),t={left:0,top:0,right:0,bottom:0};return this.pdfiumModule.EPDFAnnot_GetRect(e,n)&&(t.left=this.pdfiumModule.pdfium.getValue(n,"float"),t.top=this.pdfiumModule.pdfium.getValue(n+4,"float"),t.right=this.pdfiumModule.pdfium.getValue(n+8,"float"),t.bottom=this.pdfiumModule.pdfium.getValue(n+12,"float")),this.memoryManager.free(n),t}getHighlightRects(e,n,t,r,o){const i=this.pdfiumModule.FPDFText_CountRects(t,r,o),s=[],d=this.memoryManager.malloc(8),l=this.memoryManager.malloc(8),u=this.memoryManager.malloc(8),c=this.memoryManager.malloc(8);for(let g=0;g<i;g++){if(!this.pdfiumModule.FPDFText_GetRect(t,g,d,l,u,c))continue;const f=this.pdfiumModule.pdfium.getValue(d,"double"),_=this.pdfiumModule.pdfium.getValue(l,"double"),b=this.pdfiumModule.pdfium.getValue(u,"double"),E=this.pdfiumModule.pdfium.getValue(c,"double"),S=this.convertPagePointToDevicePoint(e,n,{x:f,y:_}),O=this.convertPagePointToDevicePoint(e,n,{x:b,y:_}),R=this.convertPagePointToDevicePoint(e,n,{x:b,y:E}),v=this.convertPagePointToDevicePoint(e,n,{x:f,y:E}),k=[S.x,O.x,R.x,v.x],G=[S.y,O.y,R.y,v.y],L=Math.min(...k),q=Math.min(...G),w=Math.max(...k)-L,z=Math.max(...G)-q;s.push({origin:{x:L,y:q},size:{width:Math.ceil(w),height:Math.ceil(z)}})}return this.memoryManager.free(d),this.memoryManager.free(l),this.memoryManager.free(u),this.memoryManager.free(c),s}searchInPage(e,n,t,r){this.logger.debug(p,m,"searchInPage",e,n,t,r),this.logger.perf(p,m,"SearchInPage","Begin",`${e.id}-${n.index}`);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.reject({code:F.DocNotOpen,message:"Document is not open"});const i=2*(t.length+1),s=this.memoryManager.malloc(i);this.pdfiumModule.pdfium.stringToUTF16(t,s,i);try{const d=this.searchAllInPage(e,o,n,s,r);return P.resolve(d)}finally{this.memoryManager.free(s)}}getAnnotationsBatch(e,n){this.logger.debug(p,m,"getAnnotationsBatch",e.id,n.length);const t=new N;return queueMicrotask(()=>{this.logger.perf(p,m,"GetAnnotationsBatch","Begin",e.id);const r=this.cache.getContext(e.id);if(!r){t.reject({code:F.DocNotOpen,message:"Document is not open"});return}const o={},i=n.length,s=this.pdfiumModule.PDFiumExt_OpenFormFillInfo(),d=this.pdfiumModule.PDFiumExt_InitFormFillEnvironment(r.docPtr,s);try{for(let l=0;l<n.length;l++){const u=n[l],c=this.readPageAnnotationsRaw(e,r,u,d);o[u.index]=c,t.progress({pageIndex:u.index,result:c,completed:l+1,total:i})}}finally{this.pdfiumModule.PDFiumExt_ExitFormFillEnvironment(d),this.pdfiumModule.PDFiumExt_CloseFormFillInfo(s)}this.logger.perf(p,m,"GetAnnotationsBatch","End",e.id),t.resolve(o)}),t}searchBatch(e,n,t,r){this.logger.debug(p,m,"searchBatch",e.id,n.length,t);const o=new N;return queueMicrotask(()=>{this.logger.perf(p,m,"SearchBatch","Begin",e.id);const i=this.cache.getContext(e.id);if(!i){o.reject({code:F.DocNotOpen,message:"Document is not open"});return}const s=2*(t.length+1),d=this.memoryManager.malloc(s);this.pdfiumModule.pdfium.stringToUTF16(t,d,s);try{const l={},u=n.length;for(let c=0;c<n.length;c++){const g=n[c],h=this.searchAllInPage(e,i,g,d,r);l[g.index]=h,o.progress({pageIndex:g.index,result:h,completed:c+1,total:u})}this.logger.perf(p,m,"SearchBatch","End",e.id),o.resolve(l)}finally{this.memoryManager.free(d)}}),o}buildContext(e,n,t,r=30){const o=/[\s\u00A0.,;:!?()\[\]{}<>/\\\-"'`"”\u2013\u2014]/,i=f=>{for(;f>0&&!o.test(e[f-1]);)f--;return f},s=f=>{for(;f<e.length&&!o.test(e[f]);)f++;return f};let d=n;for(;d>0&&o.test(e[d-1]);)d--;let l=0;for(;d>0&&l<r;)d--,o.test(e[d])||l++;d=i(d);let u=n+t;for(;u<e.length&&o.test(e[u]);)u++;for(l=0;u<e.length&&l<r;)o.test(e[u])||l++,u++;u=s(u);const c=e.slice(d,n).replace(/\s+/g," ").trimStart(),g=e.slice(n,n+t),h=e.slice(n+t,u).replace(/\s+/g," ").trimEnd();return{before:this.tidy(c),match:this.tidy(g),after:this.tidy(h),truncatedLeft:d>0,truncatedRight:u<e.length}}tidy(e){return e.replace(/-\uFFFE\s*/g,"").replace(/[\uFFFE\u00AD\u200B\u2060\uFEFF]/g,"").replace(/\s+/g," ")}searchAllInPage(e,n,t,r,o){return n.borrowPage(t.index,i=>{const s=i.getTextPage(),d=this.pdfiumModule.FPDFText_CountChars(s),l=this.memoryManager.malloc(2*(d+1));this.pdfiumModule.FPDFText_GetText(s,0,d,l);const u=this.pdfiumModule.pdfium.UTF16ToString(l);this.memoryManager.free(l);const c=[],g=this.pdfiumModule.FPDFText_FindStart(s,r,o,0);for(;this.pdfiumModule.FPDFText_FindNext(g);){const h=this.pdfiumModule.FPDFText_GetSchResultIndex(g),f=this.pdfiumModule.FPDFText_GetSchCount(g),_=this.getHighlightRects(e,t,s,h,f),b=this.buildContext(u,h,f);c.push({pageIndex:t.index,charIndex:h,charCount:f,rects:_,context:b})}return this.pdfiumModule.FPDFText_FindClose(g),c})}preparePrintDocument(e,n){const{includeAnnotations:t=!0,pageRange:r=null}=n??{};this.logger.debug(p,m,"preparePrintDocument",e,n),this.logger.perf(p,m,"PreparePrintDocument","Begin",e.id);const o=this.cache.getContext(e.id);if(!o)return this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.reject({code:F.DocNotOpen,message:"Document is not open"});const i=this.pdfiumModule.FPDF_CreateNewDocument();if(!i)return this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.reject({code:F.CantCreateNewDoc,message:"Cannot create print document"});try{const s=this.sanitizePageRange(r,e.pageCount);if(!this.pdfiumModule.FPDF_ImportPages(i,o.docPtr,s??"",0))return this.pdfiumModule.FPDF_CloseDocument(i),this.logger.error(p,m,"Failed to import pages for printing"),this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.reject({code:F.CantImportPages,message:"Failed to import pages for printing"});if(!t){const l=this.removeAnnotationsFromPrintDocument(i);if(!l.success)return this.pdfiumModule.FPDF_CloseDocument(i),this.logger.error(p,m,`Failed to remove annotations: ${l.error}`),this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.reject({code:F.Unknown,message:`Failed to prepare print document: ${l.error}`});this.logger.debug(p,m,`Removed ${l.annotationsRemoved} annotations from ${l.pagesProcessed} pages`)}const d=this.saveDocument(i);return this.pdfiumModule.FPDF_CloseDocument(i),this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.resolve(d)}catch(s){return i&&this.pdfiumModule.FPDF_CloseDocument(i),this.logger.error(p,m,"preparePrintDocument failed",s),this.logger.perf(p,m,"PreparePrintDocument","End",e.id),P.reject({code:F.Unknown,message:s instanceof Error?s.message:"Failed to prepare print document"})}}removeAnnotationsFromPrintDocument(e){let n=0,t=0;try{const r=this.pdfiumModule.FPDF_GetPageCount(e);for(let o=0;o<r;o++){const i=this.pdfiumModule.EPDFPage_GetAnnotCountRaw(e,o);if(i<=0){t++;continue}let s=0;for(let d=i-1;d>=0;d--)this.pdfiumModule.EPDFPage_RemoveAnnotRaw(e,o,d)?(s++,n++):this.logger.warn(p,m,`Failed to remove annotation ${d} from page ${o}`);if(s>0){const d=this.pdfiumModule.FPDF_LoadPage(e,o);d&&(this.pdfiumModule.FPDFPage_GenerateContent(d),this.pdfiumModule.FPDF_ClosePage(d))}t++}return{success:!0,annotationsRemoved:n,pagesProcessed:t}}catch(r){return{success:!1,annotationsRemoved:n,pagesProcessed:t,error:r instanceof Error?r.message:"Unknown error during annotation removal"}}}sanitizePageRange(e,n){if(!e||e.trim()==="")return null;try{const t=[],r=e.split(",");for(const l of r){const u=l.trim();if(u.includes("-")){const[c,g]=u.split("-").map(E=>E.trim()),h=parseInt(c,10),f=parseInt(g,10);if(isNaN(h)||isNaN(f)){this.logger.warn(p,m,`Invalid range: ${u}`);continue}const _=Math.max(1,Math.min(h,n)),b=Math.max(1,Math.min(f,n));for(let E=_;E<=b;E++)t.includes(E)||t.push(E)}else{const c=parseInt(u,10);if(isNaN(c)){this.logger.warn(p,m,`Invalid page number: ${u}`);continue}const g=Math.max(1,Math.min(c,n));t.includes(g)||t.push(g)}}if(t.length===0)return this.logger.warn(p,m,"No valid pages in range, using all pages"),null;t.sort((l,u)=>l-u);const o=[];let i=t[0],s=t[0];for(let l=1;l<t.length;l++)t[l]===s+1||(i===s?o.push(i.toString()):s-i===1?(o.push(i.toString()),o.push(s.toString())):o.push(`${i}-${s}`),i=t[l]),s=t[l];i===s?o.push(i.toString()):s-i===1?(o.push(i.toString()),o.push(s.toString())):o.push(`${i}-${s}`);const d=o.join(",");return this.logger.debug(p,m,`Sanitized page range: "${e}" -> "${d}"`),d}catch(t){return this.logger.error(p,m,`Error sanitizing page range: ${t}`),null}}}async function Ht(a,e){const t=await(await fetch(a)).arrayBuffer(),r=await Mn({wasmBinary:t}),o=new Rt(r,{logger:e==null?void 0:e.logger,fontFallback:e==null?void 0:e.fontFallback});return new bn(o,{imageConverter:Dn,logger:e==null?void 0:e.logger})}const kt=[{file:"NotoSansJP-Thin.otf",weight:100},{file:"NotoSansJP-Light.otf",weight:300},{file:"NotoSansJP-DemiLight.otf",weight:350},{file:"NotoSansJP-Regular.otf",weight:400},{file:"NotoSansJP-Medium.otf",weight:500},{file:"NotoSansJP-Bold.otf",weight:700},{file:"NotoSansJP-Black.otf",weight:900}],vt=[{file:"NotoSansKR-Thin.otf",weight:100},{file:"NotoSansKR-Light.otf",weight:300},{file:"NotoSansKR-DemiLight.otf",weight:350},{file:"NotoSansKR-Regular.otf",weight:400},{file:"NotoSansKR-Medium.otf",weight:500},{file:"NotoSansKR-Bold.otf",weight:700},{file:"NotoSansKR-Black.otf",weight:900}],Gt=[{file:"NotoSansHans-Light.otf",weight:300},{file:"NotoSansHans-DemiLight.otf",weight:350},{file:"NotoSansHans-Regular.otf",weight:400},{file:"NotoSansHans-Medium.otf",weight:500},{file:"NotoSansHans-Bold.otf",weight:700}],wt=[{file:"NotoSansHant-Thin.otf",weight:100},{file:"NotoSansHant-Light.otf",weight:300},{file:"NotoSansHant-DemiLight.otf",weight:350},{file:"NotoSansHant-Regular.otf",weight:400},{file:"NotoSansHant-Medium.otf",weight:500},{file:"NotoSansHant-Bold.otf",weight:700},{file:"NotoSansHant-Black.otf",weight:900}],It=[{file:"NotoNaskhArabic-Regular.ttf",weight:400},{file:"NotoNaskhArabic-Bold.ttf",weight:700}],Lt=[{file:"NotoSansHebrew-Regular.ttf",weight:400},{file:"NotoSansHebrew-Bold.ttf",weight:700}],Ve=[{file:"NotoSans-Thin.ttf",weight:100},{file:"NotoSans-ThinItalic.ttf",weight:100,italic:!0},{file:"NotoSans-ExtraLight.ttf",weight:200},{file:"NotoSans-ExtraLightItalic.ttf",weight:200,italic:!0},{file:"NotoSans-Light.ttf",weight:300},{file:"NotoSans-LightItalic.ttf",weight:300,italic:!0},{file:"NotoSans-Regular.ttf",weight:400},{file:"NotoSans-Italic.ttf",weight:400,italic:!0},{file:"NotoSans-Medium.ttf",weight:500},{file:"NotoSans-MediumItalic.ttf",weight:500,italic:!0},{file:"NotoSans-SemiBold.ttf",weight:600},{file:"NotoSans-SemiBoldItalic.ttf",weight:600,italic:!0},{file:"NotoSans-Bold.ttf",weight:700},{file:"NotoSans-BoldItalic.ttf",weight:700,italic:!0},{file:"NotoSans-ExtraBold.ttf",weight:800},{file:"NotoSans-ExtraBoldItalic.ttf",weight:800,italic:!0},{file:"NotoSans-Black.ttf",weight:900},{file:"NotoSans-BlackItalic.ttf",weight:900,italic:!0}],ee="RemoteExecutor",ne="Worker",En=class we{constructor(e,n){this.worker=e,this.pendingRequests=new Map,this.requestCounter=0,this.handleMessage=t=>{const r=t.data;if(r.type==="ready"){this.logger.debug(ee,ne,"Worker is ready"),this.readyTask.resolve(!0);return}const o=this.pendingRequests.get(r.id);if(!o){this.logger.warn(ee,ne,`Received response for unknown request: ${r.id}`);return}switch(r.type){case"result":this.logger.debug(ee,ne,`Received result for ${r.id}`),o.resolve(r.data),this.pendingRequests.delete(r.id);break;case"error":this.logger.debug(ee,ne,`Received error for ${r.id}:`,r.error),r.error?o.fail(r.error):o.reject({code:F.Unknown,message:"Unknown error"}),this.pendingRequests.delete(r.id);break;case"progress":this.logger.debug(ee,ne,`Received progress for ${r.id}`),o.progress(r.progress);break}},this.logger=n.logger??new se,this.worker.addEventListener("message",this.handleMessage),this.readyTask=new N,this.pendingRequests.set(we.READY_TASK_ID,this.readyTask),this.worker.postMessage({id:we.READY_TASK_ID,type:"wasmInit",wasmUrl:n.wasmUrl,logger:n.logger?Xe(n.logger):void 0,fontFallback:n.fontFallback}),this.logger.debug(ee,ne,"RemoteExecutor created")}generateId(){return`req-${Date.now()}-${this.requestCounter++}`}send(e,n){const t=this.generateId(),r=new N,o={id:t,type:"execute",method:e,args:n};return this.readyTask.wait(()=>{this.pendingRequests.set(t,r),this.logger.debug(ee,ne,`Sending ${e} request:`,t),this.worker.postMessage(o)},i=>{this.logger.error(ee,ne,`Worker init failed, rejecting ${e}:`,i),r.reject({code:F.Initialization,message:"Worker initialization failed"})}),r}destroy(){this.worker.removeEventListener("message",this.handleMessage),this.pendingRequests.forEach((e,n)=>{n!==we.READY_TASK_ID&&(e.abort("Worker destroyed"),this.logger.debug(ee,ne,`Aborted pending request: ${n}`))}),this.pendingRequests.clear(),this.worker.terminate(),this.logger.debug(ee,ne,"RemoteExecutor destroyed")}openDocumentBuffer(e,n){return this.send("openDocumentBuffer",[e,n])}getMetadata(e){return this.send("getMetadata",[e])}setMetadata(e,n){return this.send("setMetadata",[e,n])}getDocPermissions(e){return this.send("getDocPermissions",[e])}getDocUserPermissions(e){return this.send("getDocUserPermissions",[e])}getSignatures(e){return this.send("getSignatures",[e])}getBookmarks(e){return this.send("getBookmarks",[e])}setBookmarks(e,n){return this.send("setBookmarks",[e,n])}deleteBookmarks(e){return this.send("deleteBookmarks",[e])}renderPageRaw(e,n,t){return this.send("renderPageRaw",[e,n,t])}renderPageRect(e,n,t,r){return this.send("renderPageRect",[e,n,t,r])}renderThumbnailRaw(e,n,t){return this.send("renderThumbnailRaw",[e,n,t])}renderPageAnnotationRaw(e,n,t,r){return this.send("renderPageAnnotationRaw",[e,n,t,r])}renderPageAnnotationsRaw(e,n,t){return this.send("renderPageAnnotationsRaw",[e,n,t])}getPageAnnotationsRaw(e,n){return this.send("getPageAnnotationsRaw",[e,n])}getPageAnnotations(e,n){return this.send("getPageAnnotations",[e,n])}createPageAnnotation(e,n,t,r){return this.send("createPageAnnotation",[e,n,t,r])}updatePageAnnotation(e,n,t,r){return this.send("updatePageAnnotation",[e,n,t,r])}removePageAnnotation(e,n,t){return this.send("removePageAnnotation",[e,n,t])}getPageTextRects(e,n){return this.send("getPageTextRects",[e,n])}searchInPage(e,n,t,r){return this.send("searchInPage",[e,n,t,r])}getAnnotationsBatch(e,n){return this.send("getAnnotationsBatch",[e,n])}searchBatch(e,n,t,r){return this.send("searchBatch",[e,n,t,r])}getAttachments(e){return this.send("getAttachments",[e])}addAttachment(e,n){return this.send("addAttachment",[e,n])}removeAttachment(e,n){return this.send("removeAttachment",[e,n])}readAttachmentContent(e,n){return this.send("readAttachmentContent",[e,n])}getDocumentJavaScriptActions(e){return this.send("getDocumentJavaScriptActions",[e])}getPageAnnoWidgets(e,n){return this.send("getPageAnnoWidgets",[e,n])}getPageWidgetJavaScriptActions(e,n){return this.send("getPageWidgetJavaScriptActions",[e,n])}setFormFieldValue(e,n,t,r){return this.send("setFormFieldValue",[e,n,t,r])}setFormFieldState(e,n,t,r){return this.send("setFormFieldState",[e,n,t,r])}renameWidgetField(e,n,t,r){return this.send("renameWidgetField",[e,n,t,r])}shareWidgetField(e,n,t,r,o){return this.send("shareWidgetField",[e,n,t,r,o])}regenerateWidgetAppearances(e,n,t){return this.send("regenerateWidgetAppearances",[e,n,t])}flattenPage(e,n,t){return this.send("flattenPage",[e,n,t])}extractPages(e,n){return this.send("extractPages",[e,n])}createDocument(e){return this.send("createDocument",[e])}importPages(e,n,t,r){return this.send("importPages",[e,n,t,r])}deletePage(e,n){return this.send("deletePage",[e,n])}extractText(e,n){return this.send("extractText",[e,n])}redactTextInRects(e,n,t,r){return this.send("redactTextInRects",[e,n,t,r])}applyRedaction(e,n,t){return this.send("applyRedaction",[e,n,t])}applyAllRedactions(e,n){return this.send("applyAllRedactions",[e,n])}flattenAnnotation(e,n,t){return this.send("flattenAnnotation",[e,n,t])}exportAnnotationAppearanceAsPdf(e,n,t){return this.send("exportAnnotationAppearanceAsPdf",[e,n,t])}exportAnnotationsAppearanceAsPdf(e,n,t){return this.send("exportAnnotationsAppearanceAsPdf",[e,n,t])}getTextSlices(e,n){return this.send("getTextSlices",[e,n])}getPageGlyphs(e,n){return this.send("getPageGlyphs",[e,n])}getPageGeometry(e,n){return this.send("getPageGeometry",[e,n])}getPageTextRuns(e,n){return this.send("getPageTextRuns",[e,n])}merge(e){return this.send("merge",[e])}mergePages(e){return this.send("mergePages",[e])}preparePrintDocument(e,n){return this.send("preparePrintDocument",[e,n])}saveAsCopy(e){return this.send("saveAsCopy",[e])}closeDocument(e){return this.send("closeDocument",[e])}closeAllDocuments(){return this.send("closeAllDocuments",[])}setDocumentEncryption(e,n,t,r){return this.send("setDocumentEncryption",[e,n,t,r])}removeEncryption(e){return this.send("removeEncryption",[e])}unlockOwnerPermissions(e,n){return this.send("unlockOwnerPermissions",[e,n])}isEncrypted(e){return this.send("isEncrypted",[e])}isOwnerUnlocked(e){return this.send("isOwnerUnlocked",[e])}};En.READY_TASK_ID="0";let Nt=En;const oe="ImageEncoderPool",ae="Encoder";class Bt{constructor(e=2,n,t){this.poolSize=e,this.workerUrl=n,this.workers=[],this.pendingTasks=new Map,this.nextWorkerId=0,this.requestCounter=0,this.logger=t??new se,this.initialize()}initialize(){this.logger.debug(oe,ae,`Creating worker pool with ${this.poolSize} workers`);for(let e=0;e<this.poolSize;e++)try{const n=new Worker(this.workerUrl,{type:"module"});n.onmessage=this.handleWorkerMessage.bind(this),n.onerror=this.handleWorkerError.bind(this),this.workers.push(n),this.logger.debug(oe,ae,`Worker ${e} created successfully`)}catch(n){this.logger.error(oe,ae,`Failed to create worker ${e}:`,n)}}handleWorkerMessage(e){const n=e.data,t=this.pendingTasks.get(n.id);if(!t){this.logger.warn(oe,ae,`Received response for unknown task: ${n.id}`);return}if(this.pendingTasks.delete(n.id),n.type==="result")t.resolve(n.data);else{const r=n.data;t.reject(new Error(r.message))}}handleWorkerError(e){this.logger.error(oe,ae,"Worker error:",e.message)}getNextWorker(){if(this.workers.length===0)return null;const e=this.workers[this.nextWorkerId];return this.nextWorkerId=(this.nextWorkerId+1)%this.workers.length,e}encode(e,n="image/png",t){return new Promise((r,o)=>{const i=this.getNextWorker();if(!i){o(new Error("No workers available in the pool"));return}const s=`encode-${Date.now()}-${this.requestCounter++}`;this.pendingTasks.set(s,{resolve:r,reject:o});const d={id:s,type:"encode",data:{imageData:{data:e.data,width:e.width,height:e.height},imageType:n,quality:t}};this.logger.debug(oe,ae,`Sending encoding request ${s} (${e.width}x${e.height})`),i.postMessage(d,[e.data.buffer])})}destroy(){this.logger.debug(oe,ae,"Destroying worker pool"),this.pendingTasks.forEach((e,n)=>{e.reject(new Error("Worker pool destroyed")),this.logger.debug(oe,ae,`Rejected pending task: ${n}`)}),this.pendingTasks.clear(),this.workers.forEach((e,n)=>{e.terminate(),this.logger.debug(oe,ae,`Worker ${n} terminated`)}),this.workers=[]}get activeWorkers(){return this.workers.length}get pendingTasksCount(){return this.pendingTasks.size}}function zt(a,e){const n=e instanceof Object&&"debug"in e?{logger:e}:e||{},{logger:t,encoderPoolSize:r,fontFallback:o}=n,i=new Worker(URL.createObjectURL(new Blob([`var Rotation = /* @__PURE__ */ ((Rotation2) => {
  Rotation2[Rotation2["Degree0"] = 0] = "Degree0";
  Rotation2[Rotation2["Degree90"] = 1] = "Degree90";
  Rotation2[Rotation2["Degree180"] = 2] = "Degree180";
  Rotation2[Rotation2["Degree270"] = 3] = "Degree270";
  return Rotation2;
})(Rotation || {});
function toIntPos(p) {
  return { x: Math.floor(p.x), y: Math.floor(p.y) };
}
function toIntSize(s) {
  return { width: Math.ceil(s.width), height: Math.ceil(s.height) };
}
function toIntRect(r) {
  return {
    origin: toIntPos(r.origin),
    size: toIntSize(r.size)
  };
}
function swap(size) {
  const { width, height } = size;
  return {
    width: height,
    height: width
  };
}
function quadToRect(q) {
  const xs = [q.p1.x, q.p2.x, q.p3.x, q.p4.x];
  const ys = [q.p1.y, q.p2.y, q.p3.y, q.p4.y];
  return {
    origin: { x: Math.min(...xs), y: Math.min(...ys) },
    size: {
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys)
    }
  };
}
function rectToQuad(r) {
  return {
    p1: { x: r.origin.x, y: r.origin.y },
    p2: { x: r.origin.x + r.size.width, y: r.origin.y },
    p3: { x: r.origin.x + r.size.width, y: r.origin.y + r.size.height },
    p4: { x: r.origin.x, y: r.origin.y + r.size.height }
  };
}
function rotateRect(containerSize, rect, rotation) {
  let x = rect.origin.x;
  let y = rect.origin.y;
  let size = rect.size;
  switch (rotation) {
    case 0:
      break;
    case 1:
      x = containerSize.height - rect.origin.y - rect.size.height;
      y = rect.origin.x;
      size = swap(rect.size);
      break;
    case 2:
      x = containerSize.width - rect.origin.x - rect.size.width;
      y = containerSize.height - rect.origin.y - rect.size.height;
      break;
    case 3:
      x = rect.origin.y;
      y = containerSize.width - rect.origin.x - rect.size.width;
      size = swap(rect.size);
      break;
  }
  return {
    origin: {
      x,
      y
    },
    size: {
      width: size.width,
      height: size.height
    }
  };
}
function scaleRect(rect, scaleFactor) {
  return {
    origin: {
      x: rect.origin.x * scaleFactor,
      y: rect.origin.y * scaleFactor
    },
    size: {
      width: rect.size.width * scaleFactor,
      height: rect.size.height * scaleFactor
    }
  };
}
function transformRect(containerSize, rect, rotation, scaleFactor) {
  return scaleRect(rotateRect(containerSize, rect, rotation), scaleFactor);
}
function buildUserToDeviceMatrix(rect, rotation, outW, outH) {
  const L = rect.origin.x;
  const B = rect.origin.y;
  const W = rect.size.width;
  const H = rect.size.height;
  const sx0 = outW / W;
  const sy0 = outH / H;
  const sx90 = outW / H;
  const sy90 = outH / W;
  switch (rotation) {
    case 0:
      return { a: sx0, b: 0, c: 0, d: sy0, e: -sx0 * L, f: -sy0 * B };
    case 3:
      return { a: 0, b: -sy90, c: sx90, d: 0, e: -sx90 * B, f: sy90 * (L + W) };
    case 2:
      return { a: -sx0, b: 0, c: 0, d: -sy0, e: sx0 * (L + W), f: sy0 * (B + H) };
    case 1:
      return { a: 0, b: sy90, c: -sx90, d: 0, e: sx90 * (B + H), f: -sy90 * L };
  }
}
class NoopLogger {
  /** {@inheritDoc Logger.isEnabled} */
  isEnabled() {
    return false;
  }
  /** {@inheritDoc Logger.debug} */
  debug() {
  }
  /** {@inheritDoc Logger.info} */
  info() {
  }
  /** {@inheritDoc Logger.warn} */
  warn() {
  }
  /** {@inheritDoc Logger.error} */
  error() {
  }
  /** {@inheritDoc Logger.perf} */
  perf() {
  }
}
class ConsoleLogger {
  /** {@inheritDoc Logger.isEnabled} */
  isEnabled() {
    return true;
  }
  /** {@inheritDoc Logger.debug} */
  debug(source, category, ...args) {
    console.debug(\`\${source}.\${category}\`, ...args);
  }
  /** {@inheritDoc Logger.info} */
  info(source, category, ...args) {
    console.info(\`\${source}.\${category}\`, ...args);
  }
  /** {@inheritDoc Logger.warn} */
  warn(source, category, ...args) {
    console.warn(\`\${source}.\${category}\`, ...args);
  }
  /** {@inheritDoc Logger.error} */
  error(source, category, ...args) {
    console.error(\`\${source}.\${category}\`, ...args);
  }
  /** {@inheritDoc Logger.perf} */
  perf(source, category, event, phase, ...args) {
    console.info(\`\${source}.\${category}.\${event}.\${phase}\`, ...args);
  }
}
class LevelLogger {
  /**
   * create new LevelLogger
   * @param logger - the original logger
   * @param level - log level that used for filtering, all logs lower than this level will be filtered out
   */
  constructor(logger, level) {
    this.logger = logger;
    this.level = level;
  }
  /** {@inheritDoc Logger.isEnabled} */
  isEnabled(level) {
    const levelMap = {
      debug: 0,
      info: 1,
      warn: 2,
      error: 3
      /* Error */
    };
    return this.level <= levelMap[level];
  }
  /** {@inheritDoc Logger.debug} */
  debug(source, category, ...args) {
    if (this.level <= 0) {
      this.logger.debug(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.info} */
  info(source, category, ...args) {
    if (this.level <= 1) {
      this.logger.info(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.warn} */
  warn(source, category, ...args) {
    if (this.level <= 2) {
      this.logger.warn(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.error} */
  error(source, category, ...args) {
    if (this.level <= 3) {
      this.logger.error(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.perf} */
  perf(source, category, event, phase, ...args) {
    this.logger.perf(source, category, event, phase, ...args);
  }
}
class PerfLogger {
  /**
   * create new PerfLogger
   */
  constructor() {
    this.marks = /* @__PURE__ */ new Map();
  }
  /** {@inheritDoc Logger.isEnabled} */
  isEnabled() {
    return false;
  }
  /** {@inheritDoc Logger.debug} */
  debug(source, category, ...args) {
  }
  /** {@inheritDoc Logger.info} */
  info(source, category, ...args) {
  }
  /** {@inheritDoc Logger.warn} */
  warn(source, category, ...args) {
  }
  /** {@inheritDoc Logger.error} */
  error(source, category, ...args) {
  }
  /** {@inheritDoc Logger.perf} */
  perf(source, category, event, phase, identifier, ...args) {
    const markName = \`\${source}.\${category}.\${event}.\${phase}.\${identifier}\`;
    switch (phase) {
      case "Begin":
        globalThis.performance.mark(markName, { detail: args });
        this.marks.set(\`\${source}.\${category}.\${event}.\${identifier}\`, Date.now());
        break;
      case "End":
        globalThis.performance.mark(markName, { detail: args });
        const measureName = \`\${source}.\${category}.\${event}.Measure.\${identifier}\`;
        const beginMark = \`\${source}.\${category}.\${event}.Begin.\${identifier}\`;
        globalThis.performance.measure(measureName, beginMark, markName);
        const startTime = this.marks.get(\`\${source}.\${category}.\${event}.\${identifier}\`);
        if (startTime) {
          const duration = Date.now() - startTime;
          console.info(\`⏱️ \${source}.\${category}.\${event}.\${identifier}: \${duration}ms\`);
          this.marks.delete(\`\${source}.\${category}.\${event}.\${identifier}\`);
        }
        break;
    }
  }
}
class AllLogger {
  /**
   * create new PerfLogger
   */
  constructor(loggers) {
    this.loggers = loggers;
  }
  /** {@inheritDoc Logger.isEnabled} */
  isEnabled(level) {
    return this.loggers.some((logger) => logger.isEnabled(level));
  }
  /** {@inheritDoc Logger.debug} */
  debug(source, category, ...args) {
    for (const logger of this.loggers) {
      logger.debug(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.info} */
  info(source, category, ...args) {
    for (const logger of this.loggers) {
      logger.info(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.warn} */
  warn(source, category, ...args) {
    for (const logger of this.loggers) {
      logger.warn(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.error} */
  error(source, category, ...args) {
    for (const logger of this.loggers) {
      logger.error(source, category, ...args);
    }
  }
  /** {@inheritDoc Logger.perf} */
  perf(source, category, event, phase, ...args) {
    for (const logger of this.loggers) {
      logger.perf(source, category, event, phase, ...args);
    }
  }
}
class TaskAbortedError extends Error {
  constructor(reason) {
    super(\`Task aborted: \${JSON.stringify(reason)}\`);
    this.name = "TaskAbortedError";
    this.reason = reason;
  }
}
class TaskRejectedError extends Error {
  constructor(reason) {
    super(\`Task rejected: \${JSON.stringify(reason)}\`);
    this.name = "TaskRejectedError";
    this.reason = reason;
  }
}
class Task {
  constructor() {
    this.state = {
      stage: 0
      /* Pending */
    };
    this.resolvedCallbacks = [];
    this.rejectedCallbacks = [];
    this._promise = null;
    this.progressCbs = [];
  }
  /**
   * Convert task to promise
   * @returns promise that will be resolved when task is settled
   */
  toPromise() {
    if (!this._promise) {
      this._promise = new Promise((resolve, reject) => {
        this.wait(
          (result) => resolve(result),
          (error) => {
            if (error.type === "abort") {
              reject(new TaskAbortedError(error.reason));
            } else {
              reject(new TaskRejectedError(error.reason));
            }
          }
        );
      });
    }
    return this._promise;
  }
  /**
   * wait for task to be settled
   * @param resolvedCallback - callback for resolved value
   * @param rejectedCallback - callback for rejected value
   */
  wait(resolvedCallback, rejectedCallback) {
    switch (this.state.stage) {
      case 0:
        this.resolvedCallbacks.push(resolvedCallback);
        this.rejectedCallbacks.push(rejectedCallback);
        break;
      case 1:
        resolvedCallback(this.state.result);
        break;
      case 2:
        rejectedCallback({
          type: "reject",
          reason: this.state.reason
        });
        break;
      case 3:
        rejectedCallback({
          type: "abort",
          reason: this.state.reason
        });
        break;
    }
  }
  /**
   * resolve task with specific result
   * @param result - result value
   */
  resolve(result) {
    if (this.state.stage === 0) {
      this.state = {
        stage: 1,
        result
      };
      for (const resolvedCallback of this.resolvedCallbacks) {
        try {
          resolvedCallback(result);
        } catch (e) {
        }
      }
      this.resolvedCallbacks = [];
      this.rejectedCallbacks = [];
    }
  }
  /**
   * reject task with specific reason
   * @param reason - abort reason
   *
   */
  reject(reason) {
    if (this.state.stage === 0) {
      this.state = {
        stage: 2,
        reason
      };
      for (const rejectedCallback of this.rejectedCallbacks) {
        try {
          rejectedCallback({
            type: "reject",
            reason
          });
        } catch (e) {
        }
      }
      this.resolvedCallbacks = [];
      this.rejectedCallbacks = [];
    }
  }
  /**
   * abort task with specific reason
   * @param reason - abort reason
   */
  abort(reason) {
    if (this.state.stage === 0) {
      this.state = {
        stage: 3,
        reason
      };
      for (const rejectedCallback of this.rejectedCallbacks) {
        try {
          rejectedCallback({
            type: "abort",
            reason
          });
        } catch (e) {
        }
      }
      this.resolvedCallbacks = [];
      this.rejectedCallbacks = [];
    }
  }
  /**
   * fail task with a TaskError from another task
   * This is a convenience method for error propagation between tasks
   * @param error - TaskError from another task
   */
  fail(error) {
    if (error.type === "abort") {
      this.abort(error.reason);
    } else {
      this.reject(error.reason);
    }
  }
  /**
   * add a progress callback
   * @param cb - progress callback
   */
  onProgress(cb) {
    this.progressCbs.push(cb);
  }
  /**
   * call progress callback
   * @param p - progress value
   */
  progress(p) {
    for (const cb of this.progressCbs) cb(p);
  }
  /**
   * Static method to wait for all tasks to resolve
   * Returns a new task that resolves with an array of all results
   * Rejects immediately if any task fails
   *
   * @param tasks - array of tasks to wait for
   * @returns new task that resolves when all input tasks resolve
   * @public
   */
  static all(tasks) {
    const combinedTask = new Task();
    if (tasks.length === 0) {
      combinedTask.resolve([]);
      return combinedTask;
    }
    const results = new Array(tasks.length);
    let resolvedCount = 0;
    let isSettled = false;
    tasks.forEach((task, index) => {
      task.wait(
        (result) => {
          if (isSettled) return;
          results[index] = result;
          resolvedCount++;
          if (resolvedCount === tasks.length) {
            isSettled = true;
            combinedTask.resolve(results);
          }
        },
        (error) => {
          if (isSettled) return;
          isSettled = true;
          if (error.type === "abort") {
            combinedTask.abort(error.reason);
          } else {
            combinedTask.reject(error.reason);
          }
        }
      );
    });
    return combinedTask;
  }
  /**
   * Static method to wait for all tasks to settle (resolve, reject, or abort)
   * Always resolves with an array of settlement results
   *
   * @param tasks - array of tasks to wait for
   * @returns new task that resolves when all input tasks settle
   * @public
   */
  static allSettled(tasks) {
    const combinedTask = new Task();
    if (tasks.length === 0) {
      combinedTask.resolve([]);
      return combinedTask;
    }
    const results = new Array(tasks.length);
    let settledCount = 0;
    tasks.forEach((task, index) => {
      task.wait(
        (result) => {
          results[index] = { status: "resolved", value: result };
          settledCount++;
          if (settledCount === tasks.length) {
            combinedTask.resolve(results);
          }
        },
        (error) => {
          results[index] = {
            status: error.type === "abort" ? "aborted" : "rejected",
            reason: error.reason
          };
          settledCount++;
          if (settledCount === tasks.length) {
            combinedTask.resolve(results);
          }
        }
      );
    });
    return combinedTask;
  }
  /**
   * Static method that resolves/rejects with the first task that settles
   *
   * @param tasks - array of tasks to race
   * @returns new task that settles with the first input task that settles
   * @public
   */
  static race(tasks) {
    const combinedTask = new Task();
    if (tasks.length === 0) {
      combinedTask.reject("No tasks provided");
      return combinedTask;
    }
    let isSettled = false;
    tasks.forEach((task) => {
      task.wait(
        (result) => {
          if (isSettled) return;
          isSettled = true;
          combinedTask.resolve(result);
        },
        (error) => {
          if (isSettled) return;
          isSettled = true;
          if (error.type === "abort") {
            combinedTask.abort(error.reason);
          } else {
            combinedTask.reject(error.reason);
          }
        }
      );
    });
    return combinedTask;
  }
  /**
   * Utility to track progress of multiple tasks
   *
   * @param tasks - array of tasks to track
   * @param onProgress - callback called when any task completes
   * @returns new task that resolves when all input tasks resolve
   * @public
   */
  static withProgress(tasks, onProgress) {
    const combinedTask = Task.all(tasks);
    if (onProgress) {
      let completedCount = 0;
      tasks.forEach((task) => {
        task.wait(
          () => {
            completedCount++;
            onProgress(completedCount, tasks.length);
          },
          () => {
            completedCount++;
            onProgress(completedCount, tasks.length);
          }
        );
      });
    }
    return combinedTask;
  }
}
const PdfSoftHyphenMarker = "­";
const PdfZeroWidthSpace = "​";
const PdfWordJoiner = "⁠";
const PdfBomOrZwnbsp = "\\uFEFF";
const PdfNonCharacterFFFE = "￾";
const PdfNonCharacterFFFF = "￿";
const PdfUnwantedTextMarkers = Object.freeze([
  PdfSoftHyphenMarker,
  PdfZeroWidthSpace,
  PdfWordJoiner,
  PdfBomOrZwnbsp,
  PdfNonCharacterFFFE,
  PdfNonCharacterFFFF
]);
const PdfUnwantedTextRegex = new RegExp(\`[\${PdfUnwantedTextMarkers.join("")}]\`, "g");
function stripPdfUnwantedMarkers(text) {
  return text.replace(PdfUnwantedTextRegex, "");
}
var PdfZoomMode = /* @__PURE__ */ ((PdfZoomMode2) => {
  PdfZoomMode2[PdfZoomMode2["Unknown"] = 0] = "Unknown";
  PdfZoomMode2[PdfZoomMode2["XYZ"] = 1] = "XYZ";
  PdfZoomMode2[PdfZoomMode2["FitPage"] = 2] = "FitPage";
  PdfZoomMode2[PdfZoomMode2["FitHorizontal"] = 3] = "FitHorizontal";
  PdfZoomMode2[PdfZoomMode2["FitVertical"] = 4] = "FitVertical";
  PdfZoomMode2[PdfZoomMode2["FitRectangle"] = 5] = "FitRectangle";
  PdfZoomMode2[PdfZoomMode2["FitBoundingBox"] = 6] = "FitBoundingBox";
  PdfZoomMode2[PdfZoomMode2["FitBoundingBoxHorizontal"] = 7] = "FitBoundingBoxHorizontal";
  PdfZoomMode2[PdfZoomMode2["FitBoundingBoxVertical"] = 8] = "FitBoundingBoxVertical";
  return PdfZoomMode2;
})(PdfZoomMode || {});
var PdfTrappedStatus = /* @__PURE__ */ ((PdfTrappedStatus2) => {
  PdfTrappedStatus2[PdfTrappedStatus2["NotSet"] = 0] = "NotSet";
  PdfTrappedStatus2[PdfTrappedStatus2["True"] = 1] = "True";
  PdfTrappedStatus2[PdfTrappedStatus2["False"] = 2] = "False";
  PdfTrappedStatus2[PdfTrappedStatus2["Unknown"] = 3] = "Unknown";
  return PdfTrappedStatus2;
})(PdfTrappedStatus || {});
var PdfStandardFont = /* @__PURE__ */ ((PdfStandardFont2) => {
  PdfStandardFont2[PdfStandardFont2["Unknown"] = -1] = "Unknown";
  PdfStandardFont2[PdfStandardFont2["Courier"] = 0] = "Courier";
  PdfStandardFont2[PdfStandardFont2["Courier_Bold"] = 1] = "Courier_Bold";
  PdfStandardFont2[PdfStandardFont2["Courier_BoldOblique"] = 2] = "Courier_BoldOblique";
  PdfStandardFont2[PdfStandardFont2["Courier_Oblique"] = 3] = "Courier_Oblique";
  PdfStandardFont2[PdfStandardFont2["Helvetica"] = 4] = "Helvetica";
  PdfStandardFont2[PdfStandardFont2["Helvetica_Bold"] = 5] = "Helvetica_Bold";
  PdfStandardFont2[PdfStandardFont2["Helvetica_BoldOblique"] = 6] = "Helvetica_BoldOblique";
  PdfStandardFont2[PdfStandardFont2["Helvetica_Oblique"] = 7] = "Helvetica_Oblique";
  PdfStandardFont2[PdfStandardFont2["Times_Roman"] = 8] = "Times_Roman";
  PdfStandardFont2[PdfStandardFont2["Times_Bold"] = 9] = "Times_Bold";
  PdfStandardFont2[PdfStandardFont2["Times_BoldItalic"] = 10] = "Times_BoldItalic";
  PdfStandardFont2[PdfStandardFont2["Times_Italic"] = 11] = "Times_Italic";
  PdfStandardFont2[PdfStandardFont2["Symbol"] = 12] = "Symbol";
  PdfStandardFont2[PdfStandardFont2["ZapfDingbats"] = 13] = "ZapfDingbats";
  return PdfStandardFont2;
})(PdfStandardFont || {});
var PdfTextAlignment = /* @__PURE__ */ ((PdfTextAlignment2) => {
  PdfTextAlignment2[PdfTextAlignment2["Left"] = 0] = "Left";
  PdfTextAlignment2[PdfTextAlignment2["Center"] = 1] = "Center";
  PdfTextAlignment2[PdfTextAlignment2["Right"] = 2] = "Right";
  return PdfTextAlignment2;
})(PdfTextAlignment || {});
var PdfBlendMode = /* @__PURE__ */ ((PdfBlendMode2) => {
  PdfBlendMode2[PdfBlendMode2["Normal"] = 0] = "Normal";
  PdfBlendMode2[PdfBlendMode2["Multiply"] = 1] = "Multiply";
  PdfBlendMode2[PdfBlendMode2["Screen"] = 2] = "Screen";
  PdfBlendMode2[PdfBlendMode2["Overlay"] = 3] = "Overlay";
  PdfBlendMode2[PdfBlendMode2["Darken"] = 4] = "Darken";
  PdfBlendMode2[PdfBlendMode2["Lighten"] = 5] = "Lighten";
  PdfBlendMode2[PdfBlendMode2["ColorDodge"] = 6] = "ColorDodge";
  PdfBlendMode2[PdfBlendMode2["ColorBurn"] = 7] = "ColorBurn";
  PdfBlendMode2[PdfBlendMode2["HardLight"] = 8] = "HardLight";
  PdfBlendMode2[PdfBlendMode2["SoftLight"] = 9] = "SoftLight";
  PdfBlendMode2[PdfBlendMode2["Difference"] = 10] = "Difference";
  PdfBlendMode2[PdfBlendMode2["Exclusion"] = 11] = "Exclusion";
  PdfBlendMode2[PdfBlendMode2["Hue"] = 12] = "Hue";
  PdfBlendMode2[PdfBlendMode2["Saturation"] = 13] = "Saturation";
  PdfBlendMode2[PdfBlendMode2["Color"] = 14] = "Color";
  PdfBlendMode2[PdfBlendMode2["Luminosity"] = 15] = "Luminosity";
  return PdfBlendMode2;
})(PdfBlendMode || {});
var PdfStampFit = /* @__PURE__ */ ((PdfStampFit2) => {
  PdfStampFit2[PdfStampFit2["Contain"] = 0] = "Contain";
  PdfStampFit2[PdfStampFit2["Cover"] = 1] = "Cover";
  PdfStampFit2[PdfStampFit2["Stretch"] = 2] = "Stretch";
  return PdfStampFit2;
})(PdfStampFit || {});
var PdfActionType = /* @__PURE__ */ ((PdfActionType2) => {
  PdfActionType2[PdfActionType2["Unsupported"] = 0] = "Unsupported";
  PdfActionType2[PdfActionType2["Goto"] = 1] = "Goto";
  PdfActionType2[PdfActionType2["RemoteGoto"] = 2] = "RemoteGoto";
  PdfActionType2[PdfActionType2["URI"] = 3] = "URI";
  PdfActionType2[PdfActionType2["LaunchAppOrOpenFile"] = 4] = "LaunchAppOrOpenFile";
  return PdfActionType2;
})(PdfActionType || {});
const AP_MODE_NORMAL = 1;
const AP_MODE_ROLLOVER = 2;
const AP_MODE_DOWN = 4;
var PdfAnnotationSubtype = /* @__PURE__ */ ((PdfAnnotationSubtype2) => {
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["UNKNOWN"] = 0] = "UNKNOWN";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["TEXT"] = 1] = "TEXT";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["LINK"] = 2] = "LINK";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["FREETEXT"] = 3] = "FREETEXT";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["LINE"] = 4] = "LINE";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["SQUARE"] = 5] = "SQUARE";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["CIRCLE"] = 6] = "CIRCLE";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["POLYGON"] = 7] = "POLYGON";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["POLYLINE"] = 8] = "POLYLINE";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["HIGHLIGHT"] = 9] = "HIGHLIGHT";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["UNDERLINE"] = 10] = "UNDERLINE";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["SQUIGGLY"] = 11] = "SQUIGGLY";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["STRIKEOUT"] = 12] = "STRIKEOUT";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["STAMP"] = 13] = "STAMP";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["CARET"] = 14] = "CARET";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["INK"] = 15] = "INK";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["POPUP"] = 16] = "POPUP";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["FILEATTACHMENT"] = 17] = "FILEATTACHMENT";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["SOUND"] = 18] = "SOUND";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["MOVIE"] = 19] = "MOVIE";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["WIDGET"] = 20] = "WIDGET";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["SCREEN"] = 21] = "SCREEN";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["PRINTERMARK"] = 22] = "PRINTERMARK";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["TRAPNET"] = 23] = "TRAPNET";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["WATERMARK"] = 24] = "WATERMARK";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["THREED"] = 25] = "THREED";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["RICHMEDIA"] = 26] = "RICHMEDIA";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["XFAWIDGET"] = 27] = "XFAWIDGET";
  PdfAnnotationSubtype2[PdfAnnotationSubtype2["REDACT"] = 28] = "REDACT";
  return PdfAnnotationSubtype2;
})(PdfAnnotationSubtype || {});
var AppearanceMode = /* @__PURE__ */ ((AppearanceMode2) => {
  AppearanceMode2[AppearanceMode2["Normal"] = 0] = "Normal";
  AppearanceMode2[AppearanceMode2["Rollover"] = 1] = "Rollover";
  AppearanceMode2[AppearanceMode2["Down"] = 2] = "Down";
  return AppearanceMode2;
})(AppearanceMode || {});
var PdfAnnotationName = /* @__PURE__ */ ((PdfAnnotationName2) => {
  PdfAnnotationName2[PdfAnnotationName2["Unknown"] = -1] = "Unknown";
  PdfAnnotationName2[PdfAnnotationName2["Comment"] = 0] = "Comment";
  PdfAnnotationName2[PdfAnnotationName2["Key"] = 1] = "Key";
  PdfAnnotationName2[PdfAnnotationName2["Note"] = 2] = "Note";
  PdfAnnotationName2[PdfAnnotationName2["Help"] = 3] = "Help";
  PdfAnnotationName2[PdfAnnotationName2["NewParagraph"] = 4] = "NewParagraph";
  PdfAnnotationName2[PdfAnnotationName2["Paragraph"] = 5] = "Paragraph";
  PdfAnnotationName2[PdfAnnotationName2["Insert"] = 6] = "Insert";
  PdfAnnotationName2[PdfAnnotationName2["Graph"] = 7] = "Graph";
  PdfAnnotationName2[PdfAnnotationName2["PushPin"] = 8] = "PushPin";
  PdfAnnotationName2[PdfAnnotationName2["Paperclip"] = 9] = "Paperclip";
  PdfAnnotationName2[PdfAnnotationName2["Tag"] = 10] = "Tag";
  PdfAnnotationName2[PdfAnnotationName2["Speaker"] = 11] = "Speaker";
  PdfAnnotationName2[PdfAnnotationName2["Mic"] = 12] = "Mic";
  PdfAnnotationName2[PdfAnnotationName2["Approved"] = 13] = "Approved";
  PdfAnnotationName2[PdfAnnotationName2["Experimental"] = 14] = "Experimental";
  PdfAnnotationName2[PdfAnnotationName2["NotApproved"] = 15] = "NotApproved";
  PdfAnnotationName2[PdfAnnotationName2["AsIs"] = 16] = "AsIs";
  PdfAnnotationName2[PdfAnnotationName2["Expired"] = 17] = "Expired";
  PdfAnnotationName2[PdfAnnotationName2["NotForPublicRelease"] = 18] = "NotForPublicRelease";
  PdfAnnotationName2[PdfAnnotationName2["Confidential"] = 19] = "Confidential";
  PdfAnnotationName2[PdfAnnotationName2["Final"] = 20] = "Final";
  PdfAnnotationName2[PdfAnnotationName2["Sold"] = 21] = "Sold";
  PdfAnnotationName2[PdfAnnotationName2["Departmental"] = 22] = "Departmental";
  PdfAnnotationName2[PdfAnnotationName2["ForComment"] = 23] = "ForComment";
  PdfAnnotationName2[PdfAnnotationName2["TopSecret"] = 24] = "TopSecret";
  PdfAnnotationName2[PdfAnnotationName2["Draft"] = 25] = "Draft";
  PdfAnnotationName2[PdfAnnotationName2["ForPublicRelease"] = 26] = "ForPublicRelease";
  PdfAnnotationName2[PdfAnnotationName2["Completed"] = 27] = "Completed";
  PdfAnnotationName2[PdfAnnotationName2["Void"] = 28] = "Void";
  PdfAnnotationName2[PdfAnnotationName2["PreliminaryResults"] = 29] = "PreliminaryResults";
  PdfAnnotationName2[PdfAnnotationName2["InformationOnly"] = 30] = "InformationOnly";
  PdfAnnotationName2[PdfAnnotationName2["Rejected"] = 31] = "Rejected";
  PdfAnnotationName2[PdfAnnotationName2["Witness"] = 32] = "Witness";
  PdfAnnotationName2[PdfAnnotationName2["InitialHere"] = 33] = "InitialHere";
  PdfAnnotationName2[PdfAnnotationName2["SignHere"] = 34] = "SignHere";
  PdfAnnotationName2[PdfAnnotationName2["Accepted"] = 35] = "Accepted";
  PdfAnnotationName2[PdfAnnotationName2["Custom"] = 36] = "Custom";
  PdfAnnotationName2[PdfAnnotationName2["Image"] = 37] = "Image";
  return PdfAnnotationName2;
})(PdfAnnotationName || {});
var PdfAnnotationLineEnding = /* @__PURE__ */ ((PdfAnnotationLineEnding2) => {
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["None"] = 0] = "None";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["Square"] = 1] = "Square";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["Circle"] = 2] = "Circle";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["Diamond"] = 3] = "Diamond";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["OpenArrow"] = 4] = "OpenArrow";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["ClosedArrow"] = 5] = "ClosedArrow";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["Butt"] = 6] = "Butt";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["ROpenArrow"] = 7] = "ROpenArrow";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["RClosedArrow"] = 8] = "RClosedArrow";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["Slash"] = 9] = "Slash";
  PdfAnnotationLineEnding2[PdfAnnotationLineEnding2["Unknown"] = 10] = "Unknown";
  return PdfAnnotationLineEnding2;
})(PdfAnnotationLineEnding || {});
var PdfAnnotationReplyType = /* @__PURE__ */ ((PdfAnnotationReplyType2) => {
  PdfAnnotationReplyType2[PdfAnnotationReplyType2["Unknown"] = 0] = "Unknown";
  PdfAnnotationReplyType2[PdfAnnotationReplyType2["Reply"] = 1] = "Reply";
  PdfAnnotationReplyType2[PdfAnnotationReplyType2["Group"] = 2] = "Group";
  return PdfAnnotationReplyType2;
})(PdfAnnotationReplyType || {});
var PDF_FORM_FIELD_TYPE = /* @__PURE__ */ ((PDF_FORM_FIELD_TYPE2) => {
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["UNKNOWN"] = 0] = "UNKNOWN";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["PUSHBUTTON"] = 1] = "PUSHBUTTON";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["CHECKBOX"] = 2] = "CHECKBOX";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["RADIOBUTTON"] = 3] = "RADIOBUTTON";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["COMBOBOX"] = 4] = "COMBOBOX";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["LISTBOX"] = 5] = "LISTBOX";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["TEXTFIELD"] = 6] = "TEXTFIELD";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["SIGNATURE"] = 7] = "SIGNATURE";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA"] = 8] = "XFA";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_CHECKBOX"] = 9] = "XFA_CHECKBOX";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_COMBOBOX"] = 10] = "XFA_COMBOBOX";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_IMAGEFIELD"] = 11] = "XFA_IMAGEFIELD";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_LISTBOX"] = 12] = "XFA_LISTBOX";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_PUSHBUTTON"] = 13] = "XFA_PUSHBUTTON";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_SIGNATURE"] = 14] = "XFA_SIGNATURE";
  PDF_FORM_FIELD_TYPE2[PDF_FORM_FIELD_TYPE2["XFA_TEXTFIELD"] = 15] = "XFA_TEXTFIELD";
  return PDF_FORM_FIELD_TYPE2;
})(PDF_FORM_FIELD_TYPE || {});
var PdfAnnotationColorType = /* @__PURE__ */ ((PdfAnnotationColorType2) => {
  PdfAnnotationColorType2[PdfAnnotationColorType2["Color"] = 0] = "Color";
  PdfAnnotationColorType2[PdfAnnotationColorType2["InteriorColor"] = 1] = "InteriorColor";
  PdfAnnotationColorType2[PdfAnnotationColorType2["OverlayColor"] = 2] = "OverlayColor";
  PdfAnnotationColorType2[PdfAnnotationColorType2["TextColor"] = 3] = "TextColor";
  return PdfAnnotationColorType2;
})(PdfAnnotationColorType || {});
var PdfAnnotationBorderStyle = /* @__PURE__ */ ((PdfAnnotationBorderStyle2) => {
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["UNKNOWN"] = 0] = "UNKNOWN";
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["SOLID"] = 1] = "SOLID";
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["DASHED"] = 2] = "DASHED";
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["BEVELED"] = 3] = "BEVELED";
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["INSET"] = 4] = "INSET";
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["UNDERLINE"] = 5] = "UNDERLINE";
  PdfAnnotationBorderStyle2[PdfAnnotationBorderStyle2["CLOUDY"] = 6] = "CLOUDY";
  return PdfAnnotationBorderStyle2;
})(PdfAnnotationBorderStyle || {});
var PDF_FORM_FIELD_FLAG = /* @__PURE__ */ ((PDF_FORM_FIELD_FLAG2) => {
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["NONE"] = 0] = "NONE";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["READONLY"] = 1] = "READONLY";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["REQUIRED"] = 2] = "REQUIRED";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["NOEXPORT"] = 4] = "NOEXPORT";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_MULTIPLINE"] = 4096] = "TEXT_MULTIPLINE";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_PASSWORD"] = 8192] = "TEXT_PASSWORD";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_FILESELECT"] = 1048576] = "TEXT_FILESELECT";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_DONOTSPELLCHECK"] = 4194304] = "TEXT_DONOTSPELLCHECK";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_DONOTSCROLL"] = 8388608] = "TEXT_DONOTSCROLL";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_COMB"] = 16777216] = "TEXT_COMB";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["TEXT_RICHTEXT"] = 33554432] = "TEXT_RICHTEXT";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["BUTTON_NOTOGGLETOOFF"] = 16384] = "BUTTON_NOTOGGLETOOFF";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["BUTTON_RADIO"] = 32768] = "BUTTON_RADIO";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["BUTTON_PUSHBUTTON"] = 65536] = "BUTTON_PUSHBUTTON";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["BUTTON_RADIOSINUNISON"] = 33554432] = "BUTTON_RADIOSINUNISON";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["CHOICE_COMBO"] = 131072] = "CHOICE_COMBO";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["CHOICE_EDIT"] = 262144] = "CHOICE_EDIT";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["CHOICE_SORT"] = 524288] = "CHOICE_SORT";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["CHOICE_MULTL_SELECT"] = 2097152] = "CHOICE_MULTL_SELECT";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["CHOICE_DONOTSPELLCHECK"] = 4194304] = "CHOICE_DONOTSPELLCHECK";
  PDF_FORM_FIELD_FLAG2[PDF_FORM_FIELD_FLAG2["CHOICE_COMMITONSELCHANGE"] = 67108864] = "CHOICE_COMMITONSELCHANGE";
  return PDF_FORM_FIELD_FLAG2;
})(PDF_FORM_FIELD_FLAG || {});
var PdfPageObjectType = /* @__PURE__ */ ((PdfPageObjectType2) => {
  PdfPageObjectType2[PdfPageObjectType2["UNKNOWN"] = 0] = "UNKNOWN";
  PdfPageObjectType2[PdfPageObjectType2["TEXT"] = 1] = "TEXT";
  PdfPageObjectType2[PdfPageObjectType2["PATH"] = 2] = "PATH";
  PdfPageObjectType2[PdfPageObjectType2["IMAGE"] = 3] = "IMAGE";
  PdfPageObjectType2[PdfPageObjectType2["SHADING"] = 4] = "SHADING";
  PdfPageObjectType2[PdfPageObjectType2["FORM"] = 5] = "FORM";
  return PdfPageObjectType2;
})(PdfPageObjectType || {});
const PdfAnnotationFlagName = Object.freeze({
  [
    1
    /* INVISIBLE */
  ]: "invisible",
  [
    2
    /* HIDDEN */
  ]: "hidden",
  [
    4
    /* PRINT */
  ]: "print",
  [
    8
    /* NO_ZOOM */
  ]: "noZoom",
  [
    16
    /* NO_ROTATE */
  ]: "noRotate",
  [
    32
    /* NO_VIEW */
  ]: "noView",
  [
    64
    /* READ_ONLY */
  ]: "readOnly",
  [
    128
    /* LOCKED */
  ]: "locked",
  [
    256
    /* TOGGLE_NOVIEW */
  ]: "toggleNoView",
  [
    512
    /* LOCKED_CONTENTS */
  ]: "lockedContents"
});
const PdfAnnotationFlagValue = Object.entries(
  PdfAnnotationFlagName
).reduce(
  (acc, [bit, name]) => {
    acc[name] = Number(bit);
    return acc;
  },
  {}
);
function flagsToNames(raw) {
  return Object.keys(PdfAnnotationFlagName).filter((flag) => (raw & flag) !== 0).map((flag) => PdfAnnotationFlagName[flag]);
}
function namesToFlags(names) {
  return names.reduce(
    (mask, name) => mask | PdfAnnotationFlagValue[name],
    0
    /* NONE */
  );
}
var PDF_ANNOT_AACTION_EVENT = /* @__PURE__ */ ((PDF_ANNOT_AACTION_EVENT2) => {
  PDF_ANNOT_AACTION_EVENT2[PDF_ANNOT_AACTION_EVENT2["KEY_STROKE"] = 12] = "KEY_STROKE";
  PDF_ANNOT_AACTION_EVENT2[PDF_ANNOT_AACTION_EVENT2["FORMAT"] = 13] = "FORMAT";
  PDF_ANNOT_AACTION_EVENT2[PDF_ANNOT_AACTION_EVENT2["VALIDATE"] = 14] = "VALIDATE";
  PDF_ANNOT_AACTION_EVENT2[PDF_ANNOT_AACTION_EVENT2["CALCULATE"] = 15] = "CALCULATE";
  return PDF_ANNOT_AACTION_EVENT2;
})(PDF_ANNOT_AACTION_EVENT || {});
var PdfJavaScriptWidgetEventType = /* @__PURE__ */ ((PdfJavaScriptWidgetEventType2) => {
  PdfJavaScriptWidgetEventType2["Keystroke"] = "keystroke";
  PdfJavaScriptWidgetEventType2["Format"] = "format";
  PdfJavaScriptWidgetEventType2["Validate"] = "validate";
  PdfJavaScriptWidgetEventType2["Calculate"] = "calculate";
  return PdfJavaScriptWidgetEventType2;
})(PdfJavaScriptWidgetEventType || {});
var PdfJavaScriptActionTrigger = /* @__PURE__ */ ((PdfJavaScriptActionTrigger2) => {
  PdfJavaScriptActionTrigger2["DocumentNamed"] = "document_named";
  PdfJavaScriptActionTrigger2["WidgetKeystroke"] = "widget_keystroke";
  PdfJavaScriptActionTrigger2["WidgetFormat"] = "widget_format";
  PdfJavaScriptActionTrigger2["WidgetValidate"] = "widget_validate";
  PdfJavaScriptActionTrigger2["WidgetCalculate"] = "widget_calculate";
  return PdfJavaScriptActionTrigger2;
})(PdfJavaScriptActionTrigger || {});
var FontCharset = /* @__PURE__ */ ((FontCharset2) => {
  FontCharset2[FontCharset2["ANSI"] = 0] = "ANSI";
  FontCharset2[FontCharset2["DEFAULT"] = 1] = "DEFAULT";
  FontCharset2[FontCharset2["SYMBOL"] = 2] = "SYMBOL";
  FontCharset2[FontCharset2["SHIFTJIS"] = 128] = "SHIFTJIS";
  FontCharset2[FontCharset2["HANGEUL"] = 129] = "HANGEUL";
  FontCharset2[FontCharset2["GB2312"] = 134] = "GB2312";
  FontCharset2[FontCharset2["CHINESEBIG5"] = 136] = "CHINESEBIG5";
  FontCharset2[FontCharset2["GREEK"] = 161] = "GREEK";
  FontCharset2[FontCharset2["VIETNAMESE"] = 163] = "VIETNAMESE";
  FontCharset2[FontCharset2["HEBREW"] = 177] = "HEBREW";
  FontCharset2[FontCharset2["ARABIC"] = 178] = "ARABIC";
  FontCharset2[FontCharset2["CYRILLIC"] = 204] = "CYRILLIC";
  FontCharset2[FontCharset2["THAI"] = 222] = "THAI";
  FontCharset2[FontCharset2["EASTERNEUROPEAN"] = 238] = "EASTERNEUROPEAN";
  return FontCharset2;
})(FontCharset || {});
var PdfPageFlattenFlag = /* @__PURE__ */ ((PdfPageFlattenFlag2) => {
  PdfPageFlattenFlag2[PdfPageFlattenFlag2["Display"] = 0] = "Display";
  PdfPageFlattenFlag2[PdfPageFlattenFlag2["Print"] = 1] = "Print";
  return PdfPageFlattenFlag2;
})(PdfPageFlattenFlag || {});
var PdfErrorCode = /* @__PURE__ */ ((PdfErrorCode2) => {
  PdfErrorCode2[PdfErrorCode2["Ok"] = 0] = "Ok";
  PdfErrorCode2[PdfErrorCode2["Unknown"] = 1] = "Unknown";
  PdfErrorCode2[PdfErrorCode2["NotFound"] = 2] = "NotFound";
  PdfErrorCode2[PdfErrorCode2["WrongFormat"] = 3] = "WrongFormat";
  PdfErrorCode2[PdfErrorCode2["Password"] = 4] = "Password";
  PdfErrorCode2[PdfErrorCode2["Security"] = 5] = "Security";
  PdfErrorCode2[PdfErrorCode2["PageError"] = 6] = "PageError";
  PdfErrorCode2[PdfErrorCode2["XFALoad"] = 7] = "XFALoad";
  PdfErrorCode2[PdfErrorCode2["XFALayout"] = 8] = "XFALayout";
  PdfErrorCode2[PdfErrorCode2["Cancelled"] = 9] = "Cancelled";
  PdfErrorCode2[PdfErrorCode2["Initialization"] = 10] = "Initialization";
  PdfErrorCode2[PdfErrorCode2["NotReady"] = 11] = "NotReady";
  PdfErrorCode2[PdfErrorCode2["NotSupport"] = 12] = "NotSupport";
  PdfErrorCode2[PdfErrorCode2["LoadDoc"] = 13] = "LoadDoc";
  PdfErrorCode2[PdfErrorCode2["DocNotOpen"] = 14] = "DocNotOpen";
  PdfErrorCode2[PdfErrorCode2["CantCloseDoc"] = 15] = "CantCloseDoc";
  PdfErrorCode2[PdfErrorCode2["CantCreateNewDoc"] = 16] = "CantCreateNewDoc";
  PdfErrorCode2[PdfErrorCode2["CantImportPages"] = 17] = "CantImportPages";
  PdfErrorCode2[PdfErrorCode2["CantCreateAnnot"] = 18] = "CantCreateAnnot";
  PdfErrorCode2[PdfErrorCode2["CantSetAnnotRect"] = 19] = "CantSetAnnotRect";
  PdfErrorCode2[PdfErrorCode2["CantSetAnnotContent"] = 20] = "CantSetAnnotContent";
  PdfErrorCode2[PdfErrorCode2["CantRemoveInkList"] = 21] = "CantRemoveInkList";
  PdfErrorCode2[PdfErrorCode2["CantAddInkStoke"] = 22] = "CantAddInkStoke";
  PdfErrorCode2[PdfErrorCode2["CantReadAttachmentSize"] = 23] = "CantReadAttachmentSize";
  PdfErrorCode2[PdfErrorCode2["CantReadAttachmentContent"] = 24] = "CantReadAttachmentContent";
  PdfErrorCode2[PdfErrorCode2["CantFocusAnnot"] = 25] = "CantFocusAnnot";
  PdfErrorCode2[PdfErrorCode2["CantSelectText"] = 26] = "CantSelectText";
  PdfErrorCode2[PdfErrorCode2["CantSelectOption"] = 27] = "CantSelectOption";
  PdfErrorCode2[PdfErrorCode2["CantCheckField"] = 28] = "CantCheckField";
  PdfErrorCode2[PdfErrorCode2["CantSetAnnotString"] = 29] = "CantSetAnnotString";
  PdfErrorCode2[PdfErrorCode2["CantDeletePage"] = 30] = "CantDeletePage";
  return PdfErrorCode2;
})(PdfErrorCode || {});
class PdfTaskHelper {
  /**
   * Create a task
   * @returns new task
   */
  static create() {
    return new Task();
  }
  /**
   * Create a task that has been resolved with value
   * @param result - resolved value
   * @returns resolved task
   */
  static resolve(result) {
    const task = new Task();
    task.resolve(result);
    return task;
  }
  /**
   * Create a task that has been rejected with error
   * @param reason - rejected error
   * @returns rejected task
   */
  static reject(reason) {
    const task = new Task();
    task.reject(reason);
    return task;
  }
  /**
   * Create a task that has been aborted with error
   * @param reason - aborted error
   * @returns aborted task
   */
  static abort(reason) {
    const task = new Task();
    task.reject(reason);
    return task;
  }
}
function pdfColorToWebColor(c) {
  const clamp = (n) => Math.max(0, Math.min(255, n));
  const toHex = (n) => clamp(n).toString(16).padStart(2, "0");
  return \`#\${toHex(c.red)}\${toHex(c.green)}\${toHex(c.blue)}\`;
}
function webColorToPdfColor(color) {
  if (/^#?[0-9a-f]{3}$/i.test(color)) {
    color = color.replace(/^#?([0-9a-f])([0-9a-f])([0-9a-f])$/i, "#$1$1$2$2$3$3").toLowerCase();
  }
  const [, r, g, b] = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color) ?? (() => {
    throw new Error(\`Invalid hex colour: "\${color}"\`);
  })();
  return {
    red: parseInt(r, 16),
    green: parseInt(g, 16),
    blue: parseInt(b, 16)
  };
}
function pdfAlphaToWebOpacity(alpha) {
  const clamp = (n) => Math.max(0, Math.min(255, n));
  return clamp(alpha) / 255;
}
function webOpacityToPdfAlpha(opacity) {
  const clamp = (n, hi = 255) => Math.max(0, Math.min(hi, n));
  return clamp(Math.round(opacity * 255));
}
function pdfDateToDate(pdf) {
  if (!(pdf == null ? void 0 : pdf.startsWith("D:")) || pdf.length < 16) return;
  const y = +pdf.slice(2, 6);
  const mo = +pdf.slice(6, 8) - 1;
  const d = +pdf.slice(8, 10);
  const H = +pdf.slice(10, 12);
  const M = +pdf.slice(12, 14);
  const S = +pdf.slice(14, 16);
  return new Date(Date.UTC(y, mo, d, H, M, S));
}
function dateToPdfDate(date = /* @__PURE__ */ new Date()) {
  const z = (n, len = 2) => n.toString().padStart(len, "0");
  const YYYY = date.getUTCFullYear();
  const MM = z(date.getUTCMonth() + 1);
  const DD = z(date.getUTCDate());
  const HH = z(date.getUTCHours());
  const mm = z(date.getUTCMinutes());
  const SS = z(date.getUTCSeconds());
  return \`D:\${YYYY}\${MM}\${DD}\${HH}\${mm}\${SS}\`;
}
const TEXT_ALIGNMENT_INFOS = Object.freeze([
  { id: PdfTextAlignment.Left, label: "Left", css: "left" },
  { id: PdfTextAlignment.Center, label: "Center", css: "center" },
  { id: PdfTextAlignment.Right, label: "Right", css: "right" }
]);
TEXT_ALIGNMENT_INFOS.reduce(
  (m, info) => {
    m[info.id] = info;
    return m;
  },
  {}
);
TEXT_ALIGNMENT_INFOS.reduce(
  (m, info) => {
    m[info.css] = info.id;
    return m;
  },
  {}
);
TEXT_ALIGNMENT_INFOS.map((info) => ({
  value: info.id,
  label: info.label
}));
var PdfStandardFontFamily = /* @__PURE__ */ ((PdfStandardFontFamily2) => {
  PdfStandardFontFamily2["Courier"] = "Courier";
  PdfStandardFontFamily2["Helvetica"] = "Helvetica";
  PdfStandardFontFamily2["Times"] = "Times";
  PdfStandardFontFamily2["Symbol"] = "Symbol";
  PdfStandardFontFamily2["ZapfDingbats"] = "ZapfDingbats";
  PdfStandardFontFamily2["Unknown"] = "Unknown";
  return PdfStandardFontFamily2;
})(PdfStandardFontFamily || {});
PdfStandardFont.Helvetica;
const HELVETICA_DESC = {
  id: PdfStandardFont.Helvetica,
  family: "Helvetica",
  bold: false,
  italic: false,
  label: "Helvetica",
  css: "Helvetica, Arial, sans-serif"
};
const STANDARD_FONT_DESCRIPTORS = Object.freeze([
  {
    id: PdfStandardFont.Courier,
    family: "Courier",
    bold: false,
    italic: false,
    label: "Courier",
    css: "Courier, monospace"
  },
  {
    id: PdfStandardFont.Courier_Bold,
    family: "Courier",
    bold: true,
    italic: false,
    label: "Courier Bold",
    css: "Courier, monospace"
  },
  {
    id: PdfStandardFont.Courier_BoldOblique,
    family: "Courier",
    bold: true,
    italic: true,
    label: "Courier Bold Oblique",
    css: "Courier, monospace"
  },
  {
    id: PdfStandardFont.Courier_Oblique,
    family: "Courier",
    bold: false,
    italic: true,
    label: "Courier Oblique",
    css: "Courier, monospace"
  },
  HELVETICA_DESC,
  {
    id: PdfStandardFont.Helvetica_Bold,
    family: "Helvetica",
    bold: true,
    italic: false,
    label: "Helvetica Bold",
    css: "Helvetica, Arial, sans-serif"
  },
  {
    id: PdfStandardFont.Helvetica_BoldOblique,
    family: "Helvetica",
    bold: true,
    italic: true,
    label: "Helvetica Bold Oblique",
    css: "Helvetica, Arial, sans-serif"
  },
  {
    id: PdfStandardFont.Helvetica_Oblique,
    family: "Helvetica",
    bold: false,
    italic: true,
    label: "Helvetica Oblique",
    css: "Helvetica, Arial, sans-serif"
  },
  {
    id: PdfStandardFont.Times_Roman,
    family: "Times",
    bold: false,
    italic: false,
    label: "Times Roman",
    css: '"Times New Roman", Times, serif'
  },
  {
    id: PdfStandardFont.Times_Bold,
    family: "Times",
    bold: true,
    italic: false,
    label: "Times Bold",
    css: '"Times New Roman", Times, serif'
  },
  {
    id: PdfStandardFont.Times_BoldItalic,
    family: "Times",
    bold: true,
    italic: true,
    label: "Times Bold Italic",
    css: '"Times New Roman", Times, serif'
  },
  {
    id: PdfStandardFont.Times_Italic,
    family: "Times",
    bold: false,
    italic: true,
    label: "Times Italic",
    css: '"Times New Roman", Times, serif'
  },
  {
    id: PdfStandardFont.Symbol,
    family: "Symbol",
    bold: false,
    italic: false,
    label: "Symbol",
    css: "Symbol, serif"
  },
  {
    id: PdfStandardFont.ZapfDingbats,
    family: "ZapfDingbats",
    bold: false,
    italic: false,
    label: "Zapf Dingbats",
    css: "ZapfDingbats, serif"
  }
]);
STANDARD_FONT_DESCRIPTORS.reduce((m, d) => (m[d.id] = d, m), {});
const familyStyleToId = /* @__PURE__ */ new Map();
for (const d of STANDARD_FONT_DESCRIPTORS) {
  familyStyleToId.set(\`\${d.family}_\${d.bold}_\${d.italic}\`, d.id);
}
Object.values(PdfStandardFontFamily).filter(
  (f) => f !== "Unknown"
  /* Unknown */
).map((family) => ({ value: family, label: family }));
[
  ...new Set(STANDARD_FONT_DESCRIPTORS.map((d) => d.family))
];
const BLEND_MODE_INFOS = Object.freeze([
  { id: PdfBlendMode.Normal, label: "Normal", css: "normal" },
  { id: PdfBlendMode.Multiply, label: "Multiply", css: "multiply" },
  { id: PdfBlendMode.Screen, label: "Screen", css: "screen" },
  { id: PdfBlendMode.Overlay, label: "Overlay", css: "overlay" },
  { id: PdfBlendMode.Darken, label: "Darken", css: "darken" },
  { id: PdfBlendMode.Lighten, label: "Lighten", css: "lighten" },
  { id: PdfBlendMode.ColorDodge, label: "Color Dodge", css: "color-dodge" },
  { id: PdfBlendMode.ColorBurn, label: "Color Burn", css: "color-burn" },
  { id: PdfBlendMode.HardLight, label: "Hard Light", css: "hard-light" },
  { id: PdfBlendMode.SoftLight, label: "Soft Light", css: "soft-light" },
  { id: PdfBlendMode.Difference, label: "Difference", css: "difference" },
  { id: PdfBlendMode.Exclusion, label: "Exclusion", css: "exclusion" },
  { id: PdfBlendMode.Hue, label: "Hue", css: "hue" },
  { id: PdfBlendMode.Saturation, label: "Saturation", css: "saturation" },
  { id: PdfBlendMode.Color, label: "Color", css: "color" },
  { id: PdfBlendMode.Luminosity, label: "Luminosity", css: "luminosity" }
]);
BLEND_MODE_INFOS.reduce(
  (m, info) => {
    m[info.id] = info;
    return m;
  },
  {}
);
BLEND_MODE_INFOS.reduce(
  (m, info) => {
    m[info.css] = info.id;
    return m;
  },
  {}
);
BLEND_MODE_INFOS.map((info) => ({
  value: info.id,
  label: info.label
}));
BLEND_MODE_INFOS.map((info) => info.id);
function deserializeLogger(serialized) {
  var _a, _b, _c;
  switch (serialized.type) {
    case "noop":
      return new NoopLogger();
    case "console":
      return new ConsoleLogger();
    case "perf":
      return new PerfLogger();
    case "level":
      if (!((_a = serialized.config) == null ? void 0 : _a.logger) || ((_b = serialized.config) == null ? void 0 : _b.level) === void 0) {
        throw new Error("LevelLogger requires logger and level in config");
      }
      return new LevelLogger(deserializeLogger(serialized.config.logger), serialized.config.level);
    case "all":
      if (!((_c = serialized.config) == null ? void 0 : _c.loggers)) {
        throw new Error("AllLogger requires loggers array in config");
      }
      return new AllLogger(serialized.config.loggers.map(deserializeLogger));
    default:
      return new NoopLogger();
  }
}
function getRandomBytes(len) {
  var _a;
  if (typeof ((_a = globalThis.crypto) == null ? void 0 : _a.getRandomValues) === "function") {
    return globalThis.crypto.getRandomValues(new Uint8Array(len));
  }
  if (typeof require === "function") {
    try {
      const { randomBytes } = require("crypto");
      return randomBytes(len);
    } catch {
    }
  }
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = Math.floor(Math.random() * 256);
  return bytes;
}
function uuidV4() {
  var _a;
  if (typeof ((_a = globalThis.crypto) == null ? void 0 : _a.randomUUID) === "function") {
    return globalThis.crypto.randomUUID();
  }
  const bytes = getRandomBytes(16);
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return \`\${hex.slice(0, 8)}-\${hex.slice(8, 12)}-\${hex.slice(12, 16)}-\${hex.slice(16, 20)}-\${hex.slice(20)}\`;
}
function getImageMetadata(buffer) {
  if (buffer.byteLength < 4) return null;
  const bytes = new Uint8Array(buffer);
  if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) {
    return parsePng(buffer);
  }
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) {
    return parseJpeg(buffer);
  }
  if (bytes[0] === 37 && bytes[1] === 80 && bytes[2] === 68 && bytes[3] === 70) {
    return { mimeType: "application/pdf" };
  }
  return null;
}
function parsePng(buffer) {
  if (buffer.byteLength < 24) return null;
  const view = new DataView(buffer);
  const width = view.getUint32(16);
  const height = view.getUint32(20);
  if (width === 0 || height === 0) return null;
  return { mimeType: "image/png", width, height };
}
function parseJpeg(buffer) {
  const bytes = new Uint8Array(buffer);
  let offset = 2;
  while (offset + 4 < bytes.byteLength) {
    if (bytes[offset] !== 255) return null;
    const marker = bytes[offset + 1];
    if (marker >= 192 && marker <= 195) {
      if (offset + 9 > bytes.byteLength) return null;
      const view = new DataView(buffer, offset + 5);
      const height = view.getUint16(0);
      const width = view.getUint16(2);
      if (width === 0 || height === 0) return null;
      return { mimeType: "image/jpeg", width, height };
    }
    if (marker === 216 || marker === 217) {
      offset += 2;
    } else if (marker === 255) {
      offset += 1;
    } else {
      const segLen = bytes[offset + 2] << 8 | bytes[offset + 3];
      offset += 2 + segLen;
    }
  }
  return null;
}
var createPdfium = (() => {
  var _scriptName = import.meta.url;
  return (async function(moduleArg = {}) {
    var moduleRtn;
    var Module = moduleArg;
    var readyPromiseResolve, readyPromiseReject;
    var readyPromise = new Promise((resolve, reject) => {
      readyPromiseResolve = resolve;
      readyPromiseReject = reject;
    });
    ["_EPDF_GetMetaKeyCount", "_EPDF_GetMetaKeyName", "_EPDF_GetMetaTrapped", "_EPDF_GetPageBoxByIndex", "_EPDF_GetPageRotationByIndex", "_EPDF_GetPageSizeByIndexNormalized", "_EPDF_HasMetaText", "_EPDF_IsEncrypted", "_EPDF_IsOwnerUnlocked", "_EPDF_LoadPageNormalized", "_EPDF_PNG_EncodeRGBA", "_EPDF_RemoveEncryption", "_EPDF_RenderAnnotBitmap", "_EPDF_RenderAnnotBitmapUnrotated", "_EPDF_SetEncryption", "_EPDF_SetMetaText", "_EPDF_SetMetaTrapped", "_EPDF_UnlockOwnerPermissions", "_EPDFAction_CreateGoTo", "_EPDFAction_CreateGoToNamed", "_EPDFAction_CreateLaunch", "_EPDFAction_CreateRemoteGoToByName", "_EPDFAction_CreateRemoteGoToDest", "_EPDFAction_CreateURI", "_EPDFAnnot_ApplyRedaction", "_EPDFAnnot_ClearBorderEffect", "_EPDFAnnot_ClearColor", "_EPDFAnnot_ClearMKColor", "_EPDFAnnot_ClearRectangleDifferences", "_EPDFAnnot_ExportAppearanceAsDocument", "_EPDFAnnot_ExportMultipleAppearancesAsDocument", "_EPDFAnnot_Flatten", "_EPDFAnnot_GenerateAppearance", "_EPDFAnnot_GenerateAppearanceWithBlend", "_EPDFAnnot_GenerateFormFieldAP", "_EPDFAnnot_GetAPMatrix", "_EPDFAnnot_GetAvailableAppearanceModes", "_EPDFAnnot_GetBlendMode", "_EPDFAnnot_GetBorderDashPattern", "_EPDFAnnot_GetBorderDashPatternCount", "_EPDFAnnot_GetBorderEffect", "_EPDFAnnot_GetBorderStyle", "_EPDFAnnot_GetButtonExportValue", "_EPDFAnnot_GetCalloutLine", "_EPDFAnnot_GetCalloutLineCount", "_EPDFAnnot_GetColor", "_EPDFAnnot_GetDefaultAppearance", "_EPDFAnnot_GetExtendedRotation", "_EPDFAnnot_GetFormFieldObjectNumber", "_EPDFAnnot_GetFormFieldRawValue", "_EPDFAnnot_GetIntent", "_EPDFAnnot_GetLineEndings", "_EPDFAnnot_GetMKColor", "_EPDFAnnot_GetName", "_EPDFAnnot_GetObjectNumber", "_EPDFAnnot_GetOpacity", "_EPDFAnnot_GetOverlayText", "_EPDFAnnot_GetOverlayTextRepeat", "_EPDFAnnot_GetRect", "_EPDFAnnot_GetRectangleDifferences", "_EPDFAnnot_GetReplyType", "_EPDFAnnot_GetRichContent", "_EPDFAnnot_GetRotate", "_EPDFAnnot_GetTextAlignment", "_EPDFAnnot_GetUnrotatedRect", "_EPDFAnnot_GetVerticalAlignment", "_EPDFAnnot_HasAppearanceStream", "_EPDFAnnot_SetAction", "_EPDFAnnot_SetAPMatrix", "_EPDFAnnot_SetAppearanceFromPage", "_EPDFAnnot_SetBorderDashPattern", "_EPDFAnnot_SetBorderEffect", "_EPDFAnnot_SetBorderStyle", "_EPDFAnnot_SetCalloutLine", "_EPDFAnnot_SetColor", "_EPDFAnnot_SetDefaultAppearance", "_EPDFAnnot_SetExtendedRotation", "_EPDFAnnot_SetFormFieldName", "_EPDFAnnot_SetFormFieldOptions", "_EPDFAnnot_SetFormFieldValue", "_EPDFAnnot_SetIntent", "_EPDFAnnot_SetLine", "_EPDFAnnot_SetLineEndings", "_EPDFAnnot_SetLinkedAnnot", "_EPDFAnnot_SetMKColor", "_EPDFAnnot_SetName", "_EPDFAnnot_SetNumberValue", "_EPDFAnnot_SetOpacity", "_EPDFAnnot_SetOverlayText", "_EPDFAnnot_SetOverlayTextRepeat", "_EPDFAnnot_SetRectangleDifferences", "_EPDFAnnot_SetReplyType", "_EPDFAnnot_SetRotate", "_EPDFAnnot_SetTextAlignment", "_EPDFAnnot_SetUnrotatedRect", "_EPDFAnnot_SetVerticalAlignment", "_EPDFAnnot_SetVertices", "_EPDFAnnot_ShareFormField", "_EPDFAnnot_UpdateAppearanceToRect", "_EPDFAttachment_GetDescription", "_EPDFAttachment_GetIntegerValue", "_EPDFAttachment_SetDescription", "_EPDFAttachment_SetSubtype", "_EPDFBookmark_AppendChild", "_EPDFBookmark_Clear", "_EPDFBookmark_ClearTarget", "_EPDFBookmark_Create", "_EPDFBookmark_Delete", "_EPDFBookmark_InsertAfter", "_EPDFBookmark_SetAction", "_EPDFBookmark_SetDest", "_EPDFBookmark_SetTitle", "_EPDFCatalog_GetLanguage", "_EPDFDest_CreateRemoteView", "_EPDFDest_CreateRemoteXYZ", "_EPDFDest_CreateView", "_EPDFDest_CreateXYZ", "_EPDFDoc_GetPageObjectNumberByIndex", "_EPDFDoc_LoadPageByObjectNumber", "_EPDFImageObj_SetJpeg", "_EPDFImageObj_SetPng", "_EPDFNamedDest_Remove", "_EPDFNamedDest_SetDest", "_EPDFPage_ApplyRedactions", "_EPDFPage_CreateAnnot", "_EPDFPage_CreateFormField", "_EPDFPage_GetAnnotByName", "_EPDFPage_GetAnnotByObjectNumber", "_EPDFPage_GetAnnotCountRaw", "_EPDFPage_GetAnnotRaw", "_EPDFPage_GetObjectNumber", "_EPDFPage_MoveAnnots", "_EPDFPage_RemoveAnnot", "_EPDFPage_RemoveAnnotByName", "_EPDFPage_RemoveAnnotByObjectNumber", "_EPDFPage_RemoveAnnotRaw", "_EPDFText_RedactInQuads", "_EPDFText_RedactInRect", "_FORM_CanRedo", "_FORM_CanUndo", "_FORM_DoDocumentAAction", "_FORM_DoDocumentJSAction", "_FORM_DoDocumentOpenAction", "_FORM_DoPageAAction", "_FORM_ForceToKillFocus", "_FORM_GetFocusedAnnot", "_FORM_GetFocusedText", "_FORM_GetSelectedText", "_FORM_IsIndexSelected", "_FORM_OnAfterLoadPage", "_FORM_OnBeforeClosePage", "_FORM_OnChar", "_FORM_OnFocus", "_FORM_OnKeyDown", "_FORM_OnKeyUp", "_FORM_OnLButtonDoubleClick", "_FORM_OnLButtonDown", "_FORM_OnLButtonUp", "_FORM_OnMouseMove", "_FORM_OnMouseWheel", "_FORM_OnRButtonDown", "_FORM_OnRButtonUp", "_FORM_Redo", "_FORM_ReplaceAndKeepSelection", "_FORM_ReplaceSelection", "_FORM_SelectAllText", "_FORM_SetFocusedAnnot", "_FORM_SetIndexSelected", "_FORM_Undo", "_FPDF_AddInstalledFont", "_FPDF_CloseDocument", "_FPDF_ClosePage", "_FPDF_CloseXObject", "_FPDF_CopyViewerPreferences", "_FPDF_CountNamedDests", "_FPDF_CreateClipPath", "_FPDF_CreateNewDocument", "_FPDF_DestroyClipPath", "_FPDF_DestroyLibrary", "_FPDF_DeviceToPage", "_FPDF_DocumentHasValidCrossReferenceTable", "_FPDF_FFLDraw", "_FPDF_FreeDefaultSystemFontInfo", "_FPDF_GetDefaultSystemFontInfo", "_FPDF_GetDefaultTTFMap", "_FPDF_GetDefaultTTFMapCount", "_FPDF_GetDefaultTTFMapEntry", "_FPDF_GetDocPermissions", "_FPDF_GetDocUserPermissions", "_FPDF_GetFileIdentifier", "_FPDF_GetFileVersion", "_FPDF_GetFormType", "_FPDF_GetLastError", "_FPDF_GetMetaText", "_FPDF_GetNamedDest", "_FPDF_GetNamedDestByName", "_FPDF_GetPageAAction", "_FPDF_GetPageBoundingBox", "_FPDF_GetPageCount", "_FPDF_GetPageHeight", "_FPDF_GetPageHeightF", "_FPDF_GetPageLabel", "_FPDF_GetPageSizeByIndex", "_FPDF_GetPageSizeByIndexF", "_FPDF_GetPageWidth", "_FPDF_GetPageWidthF", "_FPDF_GetSecurityHandlerRevision", "_FPDF_GetSignatureCount", "_FPDF_GetSignatureObject", "_FPDF_GetTrailerEnds", "_FPDF_GetXFAPacketContent", "_FPDF_GetXFAPacketCount", "_FPDF_GetXFAPacketName", "_FPDF_ImportNPagesToOne", "_FPDF_ImportPages", "_FPDF_ImportPagesByIndex", "_FPDF_InitLibrary", "_FPDF_InitLibraryWithConfig", "_FPDF_LoadCustomDocument", "_FPDF_LoadDocument", "_FPDF_LoadMemDocument", "_FPDF_LoadMemDocument64", "_FPDF_LoadPage", "_FPDF_LoadXFA", "_FPDF_MovePages", "_FPDF_NewFormObjectFromXObject", "_FPDF_NewXObjectFromPage", "_FPDF_PageToDevice", "_FPDF_RemoveFormFieldHighlight", "_FPDF_RenderPage_Close", "_FPDF_RenderPage_Continue", "_FPDF_RenderPageBitmap", "_FPDF_RenderPageBitmap_Start", "_FPDF_RenderPageBitmapWithColorScheme_Start", "_FPDF_RenderPageBitmapWithMatrix", "_FPDF_SaveAsCopy", "_FPDF_SaveWithVersion", "_FPDF_SetFormFieldHighlightAlpha", "_FPDF_SetFormFieldHighlightColor", "_FPDF_SetSandBoxPolicy", "_FPDF_SetSystemFontInfo", "_FPDF_StructElement_Attr_CountChildren", "_FPDF_StructElement_Attr_GetBlobValue", "_FPDF_StructElement_Attr_GetBooleanValue", "_FPDF_StructElement_Attr_GetChildAtIndex", "_FPDF_StructElement_Attr_GetCount", "_FPDF_StructElement_Attr_GetName", "_FPDF_StructElement_Attr_GetNumberValue", "_FPDF_StructElement_Attr_GetStringValue", "_FPDF_StructElement_Attr_GetType", "_FPDF_StructElement_Attr_GetValue", "_FPDF_StructElement_CountChildren", "_FPDF_StructElement_GetActualText", "_FPDF_StructElement_GetAltText", "_FPDF_StructElement_GetAttributeAtIndex", "_FPDF_StructElement_GetAttributeCount", "_FPDF_StructElement_GetChildAtIndex", "_FPDF_StructElement_GetChildMarkedContentID", "_FPDF_StructElement_GetID", "_FPDF_StructElement_GetLang", "_FPDF_StructElement_GetMarkedContentID", "_FPDF_StructElement_GetMarkedContentIdAtIndex", "_FPDF_StructElement_GetMarkedContentIdCount", "_FPDF_StructElement_GetObjType", "_FPDF_StructElement_GetParent", "_FPDF_StructElement_GetStringAttribute", "_FPDF_StructElement_GetTitle", "_FPDF_StructElement_GetType", "_FPDF_StructTree_Close", "_FPDF_StructTree_CountChildren", "_FPDF_StructTree_GetChildAtIndex", "_FPDF_StructTree_GetForPage", "_FPDF_VIEWERREF_GetDuplex", "_FPDF_VIEWERREF_GetName", "_FPDF_VIEWERREF_GetNumCopies", "_FPDF_VIEWERREF_GetPrintPageRange", "_FPDF_VIEWERREF_GetPrintPageRangeCount", "_FPDF_VIEWERREF_GetPrintPageRangeElement", "_FPDF_VIEWERREF_GetPrintScaling", "_FPDFAction_GetDest", "_FPDFAction_GetFilePath", "_FPDFAction_GetType", "_FPDFAction_GetURIPath", "_FPDFAnnot_AddFileAttachment", "_FPDFAnnot_AddInkStroke", "_FPDFAnnot_AppendAttachmentPoints", "_FPDFAnnot_AppendObject", "_FPDFAnnot_CountAttachmentPoints", "_FPDFAnnot_GetAP", "_FPDFAnnot_GetAttachmentPoints", "_FPDFAnnot_GetBorder", "_FPDFAnnot_GetColor", "_FPDFAnnot_GetFileAttachment", "_FPDFAnnot_GetFlags", "_FPDFAnnot_GetFocusableSubtypes", "_FPDFAnnot_GetFocusableSubtypesCount", "_FPDFAnnot_GetFontColor", "_FPDFAnnot_GetFontSize", "_FPDFAnnot_GetFormAdditionalActionJavaScript", "_FPDFAnnot_GetFormControlCount", "_FPDFAnnot_GetFormControlIndex", "_FPDFAnnot_GetFormFieldAlternateName", "_FPDFAnnot_GetFormFieldAtPoint", "_FPDFAnnot_GetFormFieldExportValue", "_FPDFAnnot_GetFormFieldFlags", "_FPDFAnnot_GetFormFieldName", "_FPDFAnnot_GetFormFieldType", "_FPDFAnnot_GetFormFieldValue", "_FPDFAnnot_GetInkListCount", "_FPDFAnnot_GetInkListPath", "_FPDFAnnot_GetLine", "_FPDFAnnot_GetLink", "_FPDFAnnot_GetLinkedAnnot", "_FPDFAnnot_GetNumberValue", "_FPDFAnnot_GetObject", "_FPDFAnnot_GetObjectCount", "_FPDFAnnot_GetOptionCount", "_FPDFAnnot_GetOptionLabel", "_FPDFAnnot_GetRect", "_FPDFAnnot_GetStringValue", "_FPDFAnnot_GetSubtype", "_FPDFAnnot_GetValueType", "_FPDFAnnot_GetVertices", "_FPDFAnnot_HasAttachmentPoints", "_FPDFAnnot_HasKey", "_FPDFAnnot_IsChecked", "_FPDFAnnot_IsObjectSupportedSubtype", "_FPDFAnnot_IsOptionSelected", "_FPDFAnnot_IsSupportedSubtype", "_FPDFAnnot_RemoveInkList", "_FPDFAnnot_RemoveObject", "_FPDFAnnot_SetAP", "_FPDFAnnot_SetAttachmentPoints", "_FPDFAnnot_SetBorder", "_FPDFAnnot_SetColor", "_FPDFAnnot_SetFlags", "_FPDFAnnot_SetFocusableSubtypes", "_FPDFAnnot_SetFontColor", "_FPDFAnnot_SetFormFieldFlags", "_FPDFAnnot_SetRect", "_FPDFAnnot_SetStringValue", "_FPDFAnnot_SetURI", "_FPDFAnnot_UpdateObject", "_FPDFAttachment_GetFile", "_FPDFAttachment_GetName", "_FPDFAttachment_GetStringValue", "_FPDFAttachment_GetSubtype", "_FPDFAttachment_GetValueType", "_FPDFAttachment_HasKey", "_FPDFAttachment_SetFile", "_FPDFAttachment_SetStringValue", "_FPDFAvail_Create", "_FPDFAvail_Destroy", "_FPDFAvail_GetDocument", "_FPDFAvail_GetFirstPageNum", "_FPDFAvail_IsDocAvail", "_FPDFAvail_IsFormAvail", "_FPDFAvail_IsLinearized", "_FPDFAvail_IsPageAvail", "_FPDFBitmap_Create", "_FPDFBitmap_CreateEx", "_FPDFBitmap_Destroy", "_FPDFBitmap_FillRect", "_FPDFBitmap_GetBuffer", "_FPDFBitmap_GetFormat", "_FPDFBitmap_GetHeight", "_FPDFBitmap_GetStride", "_FPDFBitmap_GetWidth", "_FPDFBookmark_Find", "_FPDFBookmark_GetAction", "_FPDFBookmark_GetCount", "_FPDFBookmark_GetDest", "_FPDFBookmark_GetFirstChild", "_FPDFBookmark_GetNextSibling", "_FPDFBookmark_GetTitle", "_FPDFCatalog_GetLanguage", "_FPDFCatalog_IsTagged", "_FPDFCatalog_SetLanguage", "_FPDFClipPath_CountPaths", "_FPDFClipPath_CountPathSegments", "_FPDFClipPath_GetPathSegment", "_FPDFDest_GetDestPageIndex", "_FPDFDest_GetLocationInPage", "_FPDFDest_GetView", "_FPDFDoc_AddAttachment", "_FPDFDoc_CloseJavaScriptAction", "_FPDFDoc_DeleteAttachment", "_FPDFDOC_ExitFormFillEnvironment", "_FPDFDoc_GetAttachment", "_FPDFDoc_GetAttachmentCount", "_FPDFDoc_GetJavaScriptAction", "_FPDFDoc_GetJavaScriptActionCount", "_FPDFDoc_GetPageMode", "_FPDFDOC_InitFormFillEnvironment", "_FPDFFont_Close", "_FPDFFont_GetAscent", "_FPDFFont_GetBaseFontName", "_FPDFFont_GetDescent", "_FPDFFont_GetFamilyName", "_FPDFFont_GetFlags", "_FPDFFont_GetFontData", "_FPDFFont_GetGlyphPath", "_FPDFFont_GetGlyphWidth", "_FPDFFont_GetIsEmbedded", "_FPDFFont_GetItalicAngle", "_FPDFFont_GetWeight", "_FPDFFormObj_CountObjects", "_FPDFFormObj_GetObject", "_FPDFFormObj_RemoveObject", "_FPDFGlyphPath_CountGlyphSegments", "_FPDFGlyphPath_GetGlyphPathSegment", "_FPDFImageObj_GetBitmap", "_FPDFImageObj_GetIccProfileDataDecoded", "_FPDFImageObj_GetImageDataDecoded", "_FPDFImageObj_GetImageDataRaw", "_FPDFImageObj_GetImageFilter", "_FPDFImageObj_GetImageFilterCount", "_FPDFImageObj_GetImageMetadata", "_FPDFImageObj_GetImagePixelSize", "_FPDFImageObj_GetRenderedBitmap", "_FPDFImageObj_LoadJpegFile", "_FPDFImageObj_LoadJpegFileInline", "_FPDFImageObj_SetBitmap", "_FPDFImageObj_SetMatrix", "_FPDFJavaScriptAction_GetName", "_FPDFJavaScriptAction_GetScript", "_FPDFLink_CloseWebLinks", "_FPDFLink_CountQuadPoints", "_FPDFLink_CountRects", "_FPDFLink_CountWebLinks", "_FPDFLink_Enumerate", "_FPDFLink_GetAction", "_FPDFLink_GetAnnot", "_FPDFLink_GetAnnotRect", "_FPDFLink_GetDest", "_FPDFLink_GetLinkAtPoint", "_FPDFLink_GetLinkZOrderAtPoint", "_FPDFLink_GetQuadPoints", "_FPDFLink_GetRect", "_FPDFLink_GetTextRange", "_FPDFLink_GetURL", "_FPDFLink_LoadWebLinks", "_FPDFPage_CloseAnnot", "_FPDFPage_CountObjects", "_FPDFPage_CreateAnnot", "_FPDFPage_Delete", "_FPDFPage_Flatten", "_FPDFPage_FormFieldZOrderAtPoint", "_FPDFPage_GenerateContent", "_FPDFPage_GetAnnot", "_FPDFPage_GetAnnotCount", "_FPDFPage_GetAnnotIndex", "_FPDFPage_GetArtBox", "_FPDFPage_GetBleedBox", "_FPDFPage_GetCropBox", "_FPDFPage_GetDecodedThumbnailData", "_FPDFPage_GetMediaBox", "_FPDFPage_GetObject", "_FPDFPage_GetRawThumbnailData", "_FPDFPage_GetRotation", "_FPDFPage_GetThumbnailAsBitmap", "_FPDFPage_GetTrimBox", "_FPDFPage_HasFormFieldAtPoint", "_FPDFPage_HasTransparency", "_FPDFPage_InsertClipPath", "_FPDFPage_InsertObject", "_FPDFPage_InsertObjectAtIndex", "_FPDFPage_New", "_FPDFPage_RemoveAnnot", "_FPDFPage_RemoveObject", "_FPDFPage_SetArtBox", "_FPDFPage_SetBleedBox", "_FPDFPage_SetCropBox", "_FPDFPage_SetMediaBox", "_FPDFPage_SetRotation", "_FPDFPage_SetTrimBox", "_FPDFPage_TransformAnnots", "_FPDFPage_TransFormWithClip", "_FPDFPageObj_AddMark", "_FPDFPageObj_CountMarks", "_FPDFPageObj_CreateNewPath", "_FPDFPageObj_CreateNewRect", "_FPDFPageObj_CreateTextObj", "_FPDFPageObj_Destroy", "_FPDFPageObj_GetBounds", "_FPDFPageObj_GetClipPath", "_FPDFPageObj_GetDashArray", "_FPDFPageObj_GetDashCount", "_FPDFPageObj_GetDashPhase", "_FPDFPageObj_GetFillColor", "_FPDFPageObj_GetIsActive", "_FPDFPageObj_GetLineCap", "_FPDFPageObj_GetLineJoin", "_FPDFPageObj_GetMark", "_FPDFPageObj_GetMarkedContentID", "_FPDFPageObj_GetMatrix", "_FPDFPageObj_GetRotatedBounds", "_FPDFPageObj_GetStrokeColor", "_FPDFPageObj_GetStrokeWidth", "_FPDFPageObj_GetType", "_FPDFPageObj_HasTransparency", "_FPDFPageObj_NewImageObj", "_FPDFPageObj_NewTextObj", "_FPDFPageObj_RemoveMark", "_FPDFPageObj_SetBlendMode", "_FPDFPageObj_SetDashArray", "_FPDFPageObj_SetDashPhase", "_FPDFPageObj_SetFillColor", "_FPDFPageObj_SetIsActive", "_FPDFPageObj_SetLineCap", "_FPDFPageObj_SetLineJoin", "_FPDFPageObj_SetMatrix", "_FPDFPageObj_SetStrokeColor", "_FPDFPageObj_SetStrokeWidth", "_FPDFPageObj_Transform", "_FPDFPageObj_TransformClipPath", "_FPDFPageObj_TransformF", "_FPDFPageObjMark_CountParams", "_FPDFPageObjMark_GetName", "_FPDFPageObjMark_GetParamBlobValue", "_FPDFPageObjMark_GetParamFloatValue", "_FPDFPageObjMark_GetParamIntValue", "_FPDFPageObjMark_GetParamKey", "_FPDFPageObjMark_GetParamStringValue", "_FPDFPageObjMark_GetParamValueType", "_FPDFPageObjMark_RemoveParam", "_FPDFPageObjMark_SetBlobParam", "_FPDFPageObjMark_SetFloatParam", "_FPDFPageObjMark_SetIntParam", "_FPDFPageObjMark_SetStringParam", "_FPDFPath_BezierTo", "_FPDFPath_Close", "_FPDFPath_CountSegments", "_FPDFPath_GetDrawMode", "_FPDFPath_GetPathSegment", "_FPDFPath_LineTo", "_FPDFPath_MoveTo", "_FPDFPath_SetDrawMode", "_FPDFPathSegment_GetClose", "_FPDFPathSegment_GetPoint", "_FPDFPathSegment_GetType", "_FPDFSignatureObj_GetByteRange", "_FPDFSignatureObj_GetContents", "_FPDFSignatureObj_GetDocMDPPermission", "_FPDFSignatureObj_GetReason", "_FPDFSignatureObj_GetSubFilter", "_FPDFSignatureObj_GetTime", "_FPDFText_ClosePage", "_FPDFText_CountChars", "_FPDFText_CountRects", "_FPDFText_FindClose", "_FPDFText_FindNext", "_FPDFText_FindPrev", "_FPDFText_FindStart", "_FPDFText_GetBoundedText", "_FPDFText_GetCharAngle", "_FPDFText_GetCharBox", "_FPDFText_GetCharIndexAtPos", "_FPDFText_GetCharIndexFromTextIndex", "_FPDFText_GetCharOrigin", "_FPDFText_GetFillColor", "_FPDFText_GetFontInfo", "_FPDFText_GetFontSize", "_FPDFText_GetFontWeight", "_FPDFText_GetLooseCharBox", "_FPDFText_GetMatrix", "_FPDFText_GetRect", "_FPDFText_GetSchCount", "_FPDFText_GetSchResultIndex", "_FPDFText_GetStrokeColor", "_FPDFText_GetText", "_FPDFText_GetTextIndexFromCharIndex", "_FPDFText_GetTextObject", "_FPDFText_GetUnicode", "_FPDFText_HasUnicodeMapError", "_FPDFText_IsGenerated", "_FPDFText_IsHyphen", "_FPDFText_LoadCidType2Font", "_FPDFText_LoadFont", "_FPDFText_LoadPage", "_FPDFText_LoadStandardFont", "_FPDFText_SetCharcodes", "_FPDFText_SetText", "_FPDFTextObj_GetFont", "_FPDFTextObj_GetFontSize", "_FPDFTextObj_GetRenderedBitmap", "_FPDFTextObj_GetText", "_FPDFTextObj_GetTextRenderMode", "_FPDFTextObj_SetTextRenderMode", "_PDFiumExt_CloseFileWriter", "_PDFiumExt_CloseFormFillInfo", "_PDFiumExt_ExitFormFillEnvironment", "_PDFiumExt_GetFileWriterData", "_PDFiumExt_GetFileWriterSize", "_PDFiumExt_Init", "_PDFiumExt_InitFormFillEnvironment", "_PDFiumExt_OpenFileWriter", "_PDFiumExt_OpenFormFillInfo", "_PDFiumExt_SaveAsCopy", "_malloc", "_free", "_memory", "___indirect_function_table", "onRuntimeInitialized"].forEach((prop) => {
      if (!Object.getOwnPropertyDescriptor(readyPromise, prop)) {
        Object.defineProperty(readyPromise, prop, {
          get: () => abort("You are getting " + prop + " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js"),
          set: () => abort("You are setting " + prop + " on the Promise object, instead of the instance. Use .then() to get called back with the instance, see the MODULARIZE docs in src/settings.js")
        });
      }
    });
    var ENVIRONMENT_IS_WEB = typeof window == "object";
    var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
    typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string" && process.type != "renderer";
    var ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && true && !ENVIRONMENT_IS_WORKER;
    var moduleOverrides = Object.assign({}, Module);
    var thisProgram = "./this.program";
    var scriptDirectory = "";
    function locateFile(path) {
      if (Module["locateFile"]) {
        return Module["locateFile"](path, scriptDirectory);
      }
      return scriptDirectory + path;
    }
    var readAsync, readBinary;
    if (ENVIRONMENT_IS_SHELL) {
      if (typeof window == "object" || typeof importScripts == "function") throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      readBinary = (f) => {
        if (typeof readbuffer == "function") {
          return new Uint8Array(readbuffer(f));
        }
        let data = read(f, "binary");
        assert(typeof data == "object");
        return data;
      };
      readAsync = (f) => {
        return new Promise((resolve, reject) => {
          setTimeout(() => resolve(readBinary(f)));
        });
      };
      globalThis.clearTimeout ?? (globalThis.clearTimeout = (id) => {
      });
      globalThis.setTimeout ?? (globalThis.setTimeout = (f) => typeof f == "function" ? f() : abort());
      if (typeof print != "undefined") {
        globalThis.console ?? (globalThis.console = /** @type{!Console} */
        {});
        console.log = /** @type{!function(this:Console, ...*): undefined} */
        print;
        console.warn = console.error = /** @type{!function(this:Console, ...*): undefined} */
        globalThis.printErr ?? print;
      }
    } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
      if (ENVIRONMENT_IS_WORKER) {
        scriptDirectory = self.location.href;
      } else if (typeof document != "undefined" && document.currentScript) {
        scriptDirectory = document.currentScript.src;
      }
      if (_scriptName) {
        scriptDirectory = _scriptName;
      }
      if (scriptDirectory.startsWith("blob:")) {
        scriptDirectory = "";
      } else {
        scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
      }
      if (!(typeof window == "object" || typeof importScripts == "function")) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
      {
        if (ENVIRONMENT_IS_WORKER) {
          readBinary = (url) => {
            var xhr = new XMLHttpRequest();
            xhr.open("GET", url, false);
            xhr.responseType = "arraybuffer";
            xhr.send(null);
            return new Uint8Array(
              /** @type{!ArrayBuffer} */
              xhr.response
            );
          };
        }
        readAsync = (url) => {
          assert(!isFileURI(url), "readAsync does not work with file:// URLs");
          return fetch(url, { credentials: "same-origin" }).then((response) => {
            if (response.ok) {
              return response.arrayBuffer();
            }
            return Promise.reject(new Error(response.status + " : " + response.url));
          });
        };
      }
    } else {
      throw new Error("environment detection error");
    }
    var out = Module["print"] || console.log.bind(console);
    var err = Module["printErr"] || console.error.bind(console);
    Object.assign(Module, moduleOverrides);
    moduleOverrides = null;
    checkIncomingModuleAPI();
    if (Module["arguments"]) Module["arguments"];
    legacyModuleProp("arguments", "arguments_");
    if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
    legacyModuleProp("thisProgram", "thisProgram");
    assert(typeof Module["memoryInitializerPrefixURL"] == "undefined", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["pthreadMainPrefixURL"] == "undefined", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["cdInitializerPrefixURL"] == "undefined", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["filePackagePrefixURL"] == "undefined", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["read"] == "undefined", "Module.read option was removed");
    assert(typeof Module["readAsync"] == "undefined", "Module.readAsync option was removed (modify readAsync in JS)");
    assert(typeof Module["readBinary"] == "undefined", "Module.readBinary option was removed (modify readBinary in JS)");
    assert(typeof Module["setWindowTitle"] == "undefined", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)");
    assert(typeof Module["TOTAL_MEMORY"] == "undefined", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY");
    legacyModuleProp("asm", "wasmExports");
    legacyModuleProp("readAsync", "readAsync");
    legacyModuleProp("readBinary", "readBinary");
    legacyModuleProp("setWindowTitle", "setWindowTitle");
    var wasmBinary = Module["wasmBinary"];
    legacyModuleProp("wasmBinary", "wasmBinary");
    if (typeof WebAssembly != "object") {
      err("no native wasm support detected");
    }
    var wasmMemory;
    var ABORT = false;
    function assert(condition, text) {
      if (!condition) {
        abort("Assertion failed" + (text ? ": " + text : ""));
      }
    }
    var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
    function updateMemoryViews() {
      var b = wasmMemory.buffer;
      Module["HEAP8"] = HEAP8 = new Int8Array(b);
      Module["HEAP16"] = HEAP16 = new Int16Array(b);
      Module["HEAPU8"] = HEAPU8 = new Uint8Array(b);
      Module["HEAPU16"] = HEAPU16 = new Uint16Array(b);
      Module["HEAP32"] = HEAP32 = new Int32Array(b);
      Module["HEAPU32"] = HEAPU32 = new Uint32Array(b);
      Module["HEAPF32"] = HEAPF32 = new Float32Array(b);
      Module["HEAPF64"] = HEAPF64 = new Float64Array(b);
    }
    assert(!Module["STACK_SIZE"], "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time");
    assert(
      typeof Int32Array != "undefined" && typeof Float64Array !== "undefined" && Int32Array.prototype.subarray != void 0 && Int32Array.prototype.set != void 0,
      "JS engine does not provide full typed array support"
    );
    assert(!Module["wasmMemory"], "Use of \`wasmMemory\` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally");
    assert(!Module["INITIAL_MEMORY"], "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");
    function writeStackCookie() {
      var max = _emscripten_stack_get_end();
      assert((max & 3) == 0);
      if (max == 0) {
        max += 4;
      }
      HEAPU32[max >> 2] = 34821223;
      HEAPU32[max + 4 >> 2] = 2310721022;
      HEAPU32[0 >> 2] = 1668509029;
    }
    function checkStackCookie() {
      if (ABORT) return;
      var max = _emscripten_stack_get_end();
      if (max == 0) {
        max += 4;
      }
      var cookie1 = HEAPU32[max >> 2];
      var cookie2 = HEAPU32[max + 4 >> 2];
      if (cookie1 != 34821223 || cookie2 != 2310721022) {
        abort(\`Stack overflow! Stack cookie has been overwritten at \${ptrToString(max)}, expected hex dwords 0x89BACDFE and 0x2135467, but received \${ptrToString(cookie2)} \${ptrToString(cookie1)}\`);
      }
      if (HEAPU32[0 >> 2] != 1668509029) {
        abort("Runtime error: The application has corrupted its heap memory area (address zero)!");
      }
    }
    var __ATPRERUN__ = [];
    var __ATINIT__ = [];
    var __ATPOSTRUN__ = [];
    var runtimeInitialized = false;
    function preRun() {
      var preRuns = Module["preRun"];
      if (preRuns) {
        if (typeof preRuns == "function") preRuns = [preRuns];
        preRuns.forEach(addOnPreRun);
      }
      callRuntimeCallbacks(__ATPRERUN__);
    }
    function initRuntime() {
      assert(!runtimeInitialized);
      runtimeInitialized = true;
      checkStackCookie();
      if (!Module["noFSInit"] && !FS.initialized)
        FS.init();
      FS.ignorePermissions = false;
      callRuntimeCallbacks(__ATINIT__);
    }
    function postRun() {
      checkStackCookie();
      var postRuns = Module["postRun"];
      if (postRuns) {
        if (typeof postRuns == "function") postRuns = [postRuns];
        postRuns.forEach(addOnPostRun);
      }
      callRuntimeCallbacks(__ATPOSTRUN__);
    }
    function addOnPreRun(cb) {
      __ATPRERUN__.unshift(cb);
    }
    function addOnInit(cb) {
      __ATINIT__.unshift(cb);
    }
    function addOnPostRun(cb) {
      __ATPOSTRUN__.unshift(cb);
    }
    assert(Math.imul, "This browser does not support Math.imul(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");
    assert(Math.fround, "This browser does not support Math.fround(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");
    assert(Math.clz32, "This browser does not support Math.clz32(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");
    assert(Math.trunc, "This browser does not support Math.trunc(), build with LEGACY_VM_SUPPORT or POLYFILL_OLD_MATH_FUNCTIONS to add in a polyfill");
    var runDependencies = 0;
    var runDependencyWatcher = null;
    var dependenciesFulfilled = null;
    var runDependencyTracking = {};
    function getUniqueRunDependency(id) {
      var orig = id;
      while (1) {
        if (!runDependencyTracking[id]) return id;
        id = orig + Math.random();
      }
    }
    function addRunDependency(id) {
      var _a;
      runDependencies++;
      (_a = Module["monitorRunDependencies"]) == null ? void 0 : _a.call(Module, runDependencies);
      if (id) {
        assert(!runDependencyTracking[id]);
        runDependencyTracking[id] = 1;
        if (runDependencyWatcher === null && typeof setInterval != "undefined") {
          runDependencyWatcher = setInterval(() => {
            if (ABORT) {
              clearInterval(runDependencyWatcher);
              runDependencyWatcher = null;
              return;
            }
            var shown = false;
            for (var dep in runDependencyTracking) {
              if (!shown) {
                shown = true;
                err("still waiting on run dependencies:");
              }
              err(\`dependency: \${dep}\`);
            }
            if (shown) {
              err("(end of list)");
            }
          }, 1e4);
        }
      } else {
        err("warning: run dependency added without ID");
      }
    }
    function removeRunDependency(id) {
      var _a;
      runDependencies--;
      (_a = Module["monitorRunDependencies"]) == null ? void 0 : _a.call(Module, runDependencies);
      if (id) {
        assert(runDependencyTracking[id]);
        delete runDependencyTracking[id];
      } else {
        err("warning: run dependency removed without ID");
      }
      if (runDependencies == 0) {
        if (runDependencyWatcher !== null) {
          clearInterval(runDependencyWatcher);
          runDependencyWatcher = null;
        }
        if (dependenciesFulfilled) {
          var callback = dependenciesFulfilled;
          dependenciesFulfilled = null;
          callback();
        }
      }
    }
    function abort(what) {
      var _a;
      (_a = Module["onAbort"]) == null ? void 0 : _a.call(Module, what);
      what = "Aborted(" + what + ")";
      err(what);
      ABORT = true;
      var e = new WebAssembly.RuntimeError(what);
      readyPromiseReject(e);
      throw e;
    }
    var dataURIPrefix = "data:application/octet-stream;base64,";
    var isDataURI = (filename) => filename.startsWith(dataURIPrefix);
    var isFileURI = (filename) => filename.startsWith("file://");
    function createExportWrapper(name, nargs) {
      return (...args) => {
        assert(runtimeInitialized, \`native function \\\`\${name}\\\` called before runtime initialization\`);
        var f = wasmExports[name];
        assert(f, \`exported native function \\\`\${name}\\\` not found\`);
        assert(args.length <= nargs, \`native function \\\`\${name}\\\` called with \${args.length} args but expects \${nargs}\`);
        return f(...args);
      };
    }
    function findWasmBinary() {
      if (Module["locateFile"]) {
        var f = "pdfium.wasm";
        if (!isDataURI(f)) {
          return locateFile(f);
        }
        return f;
      }
      if (ENVIRONMENT_IS_SHELL)
        return "pdfium.wasm";
      return "pdfium.wasm";
    }
    var wasmBinaryFile;
    function getBinarySync(file) {
      if (file == wasmBinaryFile && wasmBinary) {
        return new Uint8Array(wasmBinary);
      }
      if (readBinary) {
        return readBinary(file);
      }
      throw "both async and sync fetching of the wasm failed";
    }
    function getBinaryPromise(binaryFile) {
      if (!wasmBinary) {
        return readAsync(binaryFile).then(
          (response) => new Uint8Array(
            /** @type{!ArrayBuffer} */
            response
          ),
          // Fall back to getBinarySync if readAsync fails
          () => getBinarySync(binaryFile)
        );
      }
      return Promise.resolve().then(() => getBinarySync(binaryFile));
    }
    function instantiateArrayBuffer(binaryFile, imports, receiver) {
      return getBinaryPromise(binaryFile).then((binary) => {
        return WebAssembly.instantiate(binary, imports);
      }).then(receiver, (reason) => {
        err(\`failed to asynchronously prepare wasm: \${reason}\`);
        if (isFileURI(wasmBinaryFile)) {
          err(\`warning: Loading from a file URI (\${wasmBinaryFile}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing\`);
        }
        abort(reason);
      });
    }
    function instantiateAsync(binary, binaryFile, imports, callback) {
      if (!binary && typeof WebAssembly.instantiateStreaming == "function" && !isDataURI(binaryFile) && // Avoid instantiateStreaming() on Node.js environment for now, as while
      // Node.js v18.1.0 implements it, it does not have a full fetch()
      // implementation yet.
      //
      // Reference:
      //   https://github.com/emscripten-core/emscripten/pull/16917
      true && typeof fetch == "function") {
        return fetch(binaryFile, { credentials: "same-origin" }).then((response) => {
          var result = WebAssembly.instantiateStreaming(response, imports);
          return result.then(
            callback,
            function(reason) {
              err(\`wasm streaming compile failed: \${reason}\`);
              err("falling back to ArrayBuffer instantiation");
              return instantiateArrayBuffer(binaryFile, imports, callback);
            }
          );
        });
      }
      return instantiateArrayBuffer(binaryFile, imports, callback);
    }
    function getWasmImports() {
      return {
        "env": wasmImports,
        "wasi_snapshot_preview1": wasmImports
      };
    }
    function createWasm() {
      var info = getWasmImports();
      function receiveInstance(instance, module) {
        wasmExports = instance.exports;
        Module["wasmExports"] = wasmExports;
        wasmMemory = wasmExports["memory"];
        assert(wasmMemory, "memory not found in wasm exports");
        updateMemoryViews();
        wasmTable = wasmExports["__indirect_function_table"];
        assert(wasmTable, "table not found in wasm exports");
        addOnInit(wasmExports["__wasm_call_ctors"]);
        removeRunDependency("wasm-instantiate");
        return wasmExports;
      }
      addRunDependency("wasm-instantiate");
      var trueModule = Module;
      function receiveInstantiationResult(result) {
        assert(Module === trueModule, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?");
        trueModule = null;
        receiveInstance(result["instance"]);
      }
      if (Module["instantiateWasm"]) {
        try {
          return Module["instantiateWasm"](info, receiveInstance);
        } catch (e) {
          err(\`Module.instantiateWasm callback failed with error: \${e}\`);
          readyPromiseReject(e);
        }
      }
      wasmBinaryFile ?? (wasmBinaryFile = findWasmBinary());
      instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult).catch(readyPromiseReject);
      return {};
    }
    var tempDouble;
    var tempI64;
    (() => {
      var h16 = new Int16Array(1);
      var h8 = new Int8Array(h16.buffer);
      h16[0] = 25459;
      if (h8[0] !== 115 || h8[1] !== 99) throw "Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)";
    })();
    if (Module["ENVIRONMENT"]) {
      throw new Error("Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");
    }
    function legacyModuleProp(prop, newName, incoming = true) {
      if (!Object.getOwnPropertyDescriptor(Module, prop)) {
        Object.defineProperty(Module, prop, {
          configurable: true,
          get() {
            let extra = incoming ? " (the initial value can be provided on Module, but after startup the value is only looked for on a local variable of that name)" : "";
            abort(\`\\\`Module.\${prop}\\\` has been replaced by \\\`\${newName}\\\`\` + extra);
          }
        });
      }
    }
    function ignoredModuleProp(prop) {
      if (Object.getOwnPropertyDescriptor(Module, prop)) {
        abort(\`\\\`Module.\${prop}\\\` was supplied but \\\`\${prop}\\\` not included in INCOMING_MODULE_JS_API\`);
      }
    }
    function isExportedByForceFilesystem(name) {
      return name === "FS_createPath" || name === "FS_createDataFile" || name === "FS_createPreloadedFile" || name === "FS_unlink" || name === "addRunDependency" || // The old FS has some functionality that WasmFS lacks.
      name === "FS_createLazyFile" || name === "FS_createDevice" || name === "removeRunDependency";
    }
    function hookGlobalSymbolAccess(sym, func) {
      if (typeof globalThis != "undefined" && !Object.getOwnPropertyDescriptor(globalThis, sym)) {
        Object.defineProperty(globalThis, sym, {
          configurable: true,
          get() {
            func();
            return void 0;
          }
        });
      }
    }
    function missingGlobal(sym, msg) {
      hookGlobalSymbolAccess(sym, () => {
        warnOnce(\`\\\`\${sym}\\\` is not longer defined by emscripten. \${msg}\`);
      });
    }
    missingGlobal("buffer", "Please use HEAP8.buffer or wasmMemory.buffer");
    missingGlobal("asm", "Please use wasmExports instead");
    function missingLibrarySymbol(sym) {
      hookGlobalSymbolAccess(sym, () => {
        var msg = \`\\\`\${sym}\\\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line\`;
        var librarySymbol = sym;
        if (!librarySymbol.startsWith("_")) {
          librarySymbol = "$" + sym;
        }
        msg += \` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='\${librarySymbol}')\`;
        if (isExportedByForceFilesystem(sym)) {
          msg += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you";
        }
        warnOnce(msg);
      });
      unexportedRuntimeSymbol(sym);
    }
    function unexportedRuntimeSymbol(sym) {
      if (!Object.getOwnPropertyDescriptor(Module, sym)) {
        Object.defineProperty(Module, sym, {
          configurable: true,
          get() {
            var msg = \`'\${sym}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)\`;
            if (isExportedByForceFilesystem(sym)) {
              msg += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you";
            }
            abort(msg);
          }
        });
      }
    }
    var callRuntimeCallbacks = (callbacks) => {
      callbacks.forEach((f) => f(Module));
    };
    function getValue(ptr, type = "i8") {
      if (type.endsWith("*")) type = "*";
      switch (type) {
        case "i1":
          return HEAP8[ptr];
        case "i8":
          return HEAP8[ptr];
        case "i16":
          return HEAP16[ptr >> 1];
        case "i32":
          return HEAP32[ptr >> 2];
        case "i64":
          abort("to do getValue(i64) use WASM_BIGINT");
        case "float":
          return HEAPF32[ptr >> 2];
        case "double":
          return HEAPF64[ptr >> 3];
        case "*":
          return HEAPU32[ptr >> 2];
        default:
          abort(\`invalid type for getValue: \${type}\`);
      }
    }
    Module["noExitRuntime"] || true;
    var ptrToString = (ptr) => {
      assert(typeof ptr === "number");
      ptr >>>= 0;
      return "0x" + ptr.toString(16).padStart(8, "0");
    };
    function setValue(ptr, value, type = "i8") {
      if (type.endsWith("*")) type = "*";
      switch (type) {
        case "i1":
          HEAP8[ptr] = value;
          break;
        case "i8":
          HEAP8[ptr] = value;
          break;
        case "i16":
          HEAP16[ptr >> 1] = value;
          break;
        case "i32":
          HEAP32[ptr >> 2] = value;
          break;
        case "i64":
          abort("to do setValue(i64) use WASM_BIGINT");
        case "float":
          HEAPF32[ptr >> 2] = value;
          break;
        case "double":
          HEAPF64[ptr >> 3] = value;
          break;
        case "*":
          HEAPU32[ptr >> 2] = value;
          break;
        default:
          abort(\`invalid type for setValue: \${type}\`);
      }
    }
    var stackRestore = (val) => __emscripten_stack_restore(val);
    var stackSave = () => _emscripten_stack_get_current();
    var warnOnce = (text) => {
      warnOnce.shown || (warnOnce.shown = {});
      if (!warnOnce.shown[text]) {
        warnOnce.shown[text] = 1;
        err(text);
      }
    };
    var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder() : void 0;
    var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead = NaN) => {
      var endIdx = idx + maxBytesToRead;
      var endPtr = idx;
      while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
      if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
        return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
      }
      var str = "";
      while (idx < endPtr) {
        var u0 = heapOrArray[idx++];
        if (!(u0 & 128)) {
          str += String.fromCharCode(u0);
          continue;
        }
        var u1 = heapOrArray[idx++] & 63;
        if ((u0 & 224) == 192) {
          str += String.fromCharCode((u0 & 31) << 6 | u1);
          continue;
        }
        var u2 = heapOrArray[idx++] & 63;
        if ((u0 & 240) == 224) {
          u0 = (u0 & 15) << 12 | u1 << 6 | u2;
        } else {
          if ((u0 & 248) != 240) warnOnce("Invalid UTF-8 leading byte " + ptrToString(u0) + " encountered when deserializing a UTF-8 string in wasm memory to a JS string!");
          u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
        }
        if (u0 < 65536) {
          str += String.fromCharCode(u0);
        } else {
          var ch = u0 - 65536;
          str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
        }
      }
      return str;
    };
    var UTF8ToString = (ptr, maxBytesToRead) => {
      assert(typeof ptr == "number", \`UTF8ToString expects a number (got \${typeof ptr})\`);
      return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
    };
    var ___assert_fail = (condition, filename, line, func) => {
      abort(\`Assertion failed: \${UTF8ToString(condition)}, at: \` + [filename ? UTF8ToString(filename) : "unknown filename", line, func ? UTF8ToString(func) : "unknown function"]);
    };
    function syscallGetVarargI() {
      assert(SYSCALLS.varargs != void 0);
      var ret = HEAP32[+SYSCALLS.varargs >> 2];
      SYSCALLS.varargs += 4;
      return ret;
    }
    var syscallGetVarargP = syscallGetVarargI;
    var PATH = {
      isAbs: (path) => path.charAt(0) === "/",
      splitPath: (filename) => {
        var splitPathRe = /^(\\/?|)([\\s\\S]*?)((?:\\.{1,2}|[^\\/]+?|)(\\.[^.\\/]*|))(?:[\\/]*)$/;
        return splitPathRe.exec(filename).slice(1);
      },
      normalizeArray: (parts, allowAboveRoot) => {
        var up = 0;
        for (var i = parts.length - 1; i >= 0; i--) {
          var last = parts[i];
          if (last === ".") {
            parts.splice(i, 1);
          } else if (last === "..") {
            parts.splice(i, 1);
            up++;
          } else if (up) {
            parts.splice(i, 1);
            up--;
          }
        }
        if (allowAboveRoot) {
          for (; up; up--) {
            parts.unshift("..");
          }
        }
        return parts;
      },
      normalize: (path) => {
        var isAbsolute = PATH.isAbs(path), trailingSlash = path.substr(-1) === "/";
        path = PATH.normalizeArray(path.split("/").filter((p) => !!p), !isAbsolute).join("/");
        if (!path && !isAbsolute) {
          path = ".";
        }
        if (path && trailingSlash) {
          path += "/";
        }
        return (isAbsolute ? "/" : "") + path;
      },
      dirname: (path) => {
        var result = PATH.splitPath(path), root = result[0], dir = result[1];
        if (!root && !dir) {
          return ".";
        }
        if (dir) {
          dir = dir.substr(0, dir.length - 1);
        }
        return root + dir;
      },
      basename: (path) => {
        if (path === "/") return "/";
        path = PATH.normalize(path);
        path = path.replace(/\\/$/, "");
        var lastSlash = path.lastIndexOf("/");
        if (lastSlash === -1) return path;
        return path.substr(lastSlash + 1);
      },
      join: (...paths) => PATH.normalize(paths.join("/")),
      join2: (l, r) => PATH.normalize(l + "/" + r)
    };
    var initRandomFill = () => {
      if (typeof crypto == "object" && typeof crypto["getRandomValues"] == "function") {
        return (view) => crypto.getRandomValues(view);
      }
      abort("no cryptographic support found for randomDevice. consider polyfilling it if you want to use something insecure like Math.random(), e.g. put this in a --pre-js: var crypto = { getRandomValues: (array) => { for (var i = 0; i < array.length; i++) array[i] = (Math.random()*256)|0 } };");
    };
    var randomFill = (view) => {
      return (randomFill = initRandomFill())(view);
    };
    var PATH_FS = {
      resolve: (...args) => {
        var resolvedPath = "", resolvedAbsolute = false;
        for (var i = args.length - 1; i >= -1 && !resolvedAbsolute; i--) {
          var path = i >= 0 ? args[i] : FS.cwd();
          if (typeof path != "string") {
            throw new TypeError("Arguments to path.resolve must be strings");
          } else if (!path) {
            return "";
          }
          resolvedPath = path + "/" + resolvedPath;
          resolvedAbsolute = PATH.isAbs(path);
        }
        resolvedPath = PATH.normalizeArray(resolvedPath.split("/").filter((p) => !!p), !resolvedAbsolute).join("/");
        return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
      },
      relative: (from, to) => {
        from = PATH_FS.resolve(from).substr(1);
        to = PATH_FS.resolve(to).substr(1);
        function trim(arr) {
          var start = 0;
          for (; start < arr.length; start++) {
            if (arr[start] !== "") break;
          }
          var end = arr.length - 1;
          for (; end >= 0; end--) {
            if (arr[end] !== "") break;
          }
          if (start > end) return [];
          return arr.slice(start, end - start + 1);
        }
        var fromParts = trim(from.split("/"));
        var toParts = trim(to.split("/"));
        var length = Math.min(fromParts.length, toParts.length);
        var samePartsLength = length;
        for (var i = 0; i < length; i++) {
          if (fromParts[i] !== toParts[i]) {
            samePartsLength = i;
            break;
          }
        }
        var outputParts = [];
        for (var i = samePartsLength; i < fromParts.length; i++) {
          outputParts.push("..");
        }
        outputParts = outputParts.concat(toParts.slice(samePartsLength));
        return outputParts.join("/");
      }
    };
    var FS_stdin_getChar_buffer = [];
    var lengthBytesUTF8 = (str) => {
      var len = 0;
      for (var i = 0; i < str.length; ++i) {
        var c = str.charCodeAt(i);
        if (c <= 127) {
          len++;
        } else if (c <= 2047) {
          len += 2;
        } else if (c >= 55296 && c <= 57343) {
          len += 4;
          ++i;
        } else {
          len += 3;
        }
      }
      return len;
    };
    var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
      assert(typeof str === "string", \`stringToUTF8Array expects a string (got \${typeof str})\`);
      if (!(maxBytesToWrite > 0))
        return 0;
      var startIdx = outIdx;
      var endIdx = outIdx + maxBytesToWrite - 1;
      for (var i = 0; i < str.length; ++i) {
        var u = str.charCodeAt(i);
        if (u >= 55296 && u <= 57343) {
          var u1 = str.charCodeAt(++i);
          u = 65536 + ((u & 1023) << 10) | u1 & 1023;
        }
        if (u <= 127) {
          if (outIdx >= endIdx) break;
          heap[outIdx++] = u;
        } else if (u <= 2047) {
          if (outIdx + 1 >= endIdx) break;
          heap[outIdx++] = 192 | u >> 6;
          heap[outIdx++] = 128 | u & 63;
        } else if (u <= 65535) {
          if (outIdx + 2 >= endIdx) break;
          heap[outIdx++] = 224 | u >> 12;
          heap[outIdx++] = 128 | u >> 6 & 63;
          heap[outIdx++] = 128 | u & 63;
        } else {
          if (outIdx + 3 >= endIdx) break;
          if (u > 1114111) warnOnce("Invalid Unicode code point " + ptrToString(u) + " encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).");
          heap[outIdx++] = 240 | u >> 18;
          heap[outIdx++] = 128 | u >> 12 & 63;
          heap[outIdx++] = 128 | u >> 6 & 63;
          heap[outIdx++] = 128 | u & 63;
        }
      }
      heap[outIdx] = 0;
      return outIdx - startIdx;
    };
    function intArrayFromString(stringy, dontAddNull, length) {
      var len = lengthBytesUTF8(stringy) + 1;
      var u8array = new Array(len);
      var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
      u8array.length = numBytesWritten;
      return u8array;
    }
    var FS_stdin_getChar = () => {
      if (!FS_stdin_getChar_buffer.length) {
        var result = null;
        if (typeof window != "undefined" && typeof window.prompt == "function") {
          result = window.prompt("Input: ");
          if (result !== null) {
            result += "\\n";
          }
        } else if (typeof readline == "function") {
          result = readline();
          if (result) {
            result += "\\n";
          }
        } else
          ;
        if (!result) {
          return null;
        }
        FS_stdin_getChar_buffer = intArrayFromString(result);
      }
      return FS_stdin_getChar_buffer.shift();
    };
    var TTY = {
      ttys: [],
      init() {
      },
      shutdown() {
      },
      register(dev, ops) {
        TTY.ttys[dev] = { input: [], output: [], ops };
        FS.registerDevice(dev, TTY.stream_ops);
      },
      stream_ops: {
        open(stream) {
          var tty = TTY.ttys[stream.node.rdev];
          if (!tty) {
            throw new FS.ErrnoError(43);
          }
          stream.tty = tty;
          stream.seekable = false;
        },
        close(stream) {
          stream.tty.ops.fsync(stream.tty);
        },
        fsync(stream) {
          stream.tty.ops.fsync(stream.tty);
        },
        read(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.get_char) {
            throw new FS.ErrnoError(60);
          }
          var bytesRead = 0;
          for (var i = 0; i < length; i++) {
            var result;
            try {
              result = stream.tty.ops.get_char(stream.tty);
            } catch (e) {
              throw new FS.ErrnoError(29);
            }
            if (result === void 0 && bytesRead === 0) {
              throw new FS.ErrnoError(6);
            }
            if (result === null || result === void 0) break;
            bytesRead++;
            buffer[offset + i] = result;
          }
          if (bytesRead) {
            stream.node.timestamp = Date.now();
          }
          return bytesRead;
        },
        write(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.put_char) {
            throw new FS.ErrnoError(60);
          }
          try {
            for (var i = 0; i < length; i++) {
              stream.tty.ops.put_char(stream.tty, buffer[offset + i]);
            }
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
          if (length) {
            stream.node.timestamp = Date.now();
          }
          return i;
        }
      },
      default_tty_ops: {
        get_char(tty) {
          return FS_stdin_getChar();
        },
        put_char(tty, val) {
          if (val === null || val === 10) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val);
          }
        },
        fsync(tty) {
          if (tty.output && tty.output.length > 0) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        },
        ioctl_tcgets(tty) {
          return {
            c_iflag: 25856,
            c_oflag: 5,
            c_cflag: 191,
            c_lflag: 35387,
            c_cc: [
              3,
              28,
              127,
              21,
              4,
              0,
              1,
              0,
              17,
              19,
              26,
              0,
              18,
              15,
              23,
              22,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ]
          };
        },
        ioctl_tcsets(tty, optional_actions, data) {
          return 0;
        },
        ioctl_tiocgwinsz(tty) {
          return [24, 80];
        }
      },
      default_tty1_ops: {
        put_char(tty, val) {
          if (val === null || val === 10) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else {
            if (val != 0) tty.output.push(val);
          }
        },
        fsync(tty) {
          if (tty.output && tty.output.length > 0) {
            err(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        }
      }
    };
    var zeroMemory = (address, size) => {
      HEAPU8.fill(0, address, address + size);
    };
    var alignMemory = (size, alignment) => {
      assert(alignment, "alignment argument is required");
      return Math.ceil(size / alignment) * alignment;
    };
    var mmapAlloc = (size) => {
      size = alignMemory(size, 65536);
      var ptr = _emscripten_builtin_memalign(65536, size);
      if (ptr) zeroMemory(ptr, size);
      return ptr;
    };
    var MEMFS = {
      ops_table: null,
      mount(mount) {
        return MEMFS.createNode(null, "/", 16384 | 511, 0);
      },
      createNode(parent, name, mode, dev) {
        if (FS.isBlkdev(mode) || FS.isFIFO(mode)) {
          throw new FS.ErrnoError(63);
        }
        MEMFS.ops_table || (MEMFS.ops_table = {
          dir: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr,
              lookup: MEMFS.node_ops.lookup,
              mknod: MEMFS.node_ops.mknod,
              rename: MEMFS.node_ops.rename,
              unlink: MEMFS.node_ops.unlink,
              rmdir: MEMFS.node_ops.rmdir,
              readdir: MEMFS.node_ops.readdir,
              symlink: MEMFS.node_ops.symlink
            },
            stream: {
              llseek: MEMFS.stream_ops.llseek
            }
          },
          file: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr
            },
            stream: {
              llseek: MEMFS.stream_ops.llseek,
              read: MEMFS.stream_ops.read,
              write: MEMFS.stream_ops.write,
              allocate: MEMFS.stream_ops.allocate,
              mmap: MEMFS.stream_ops.mmap,
              msync: MEMFS.stream_ops.msync
            }
          },
          link: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr,
              readlink: MEMFS.node_ops.readlink
            },
            stream: {}
          },
          chrdev: {
            node: {
              getattr: MEMFS.node_ops.getattr,
              setattr: MEMFS.node_ops.setattr
            },
            stream: FS.chrdev_stream_ops
          }
        });
        var node = FS.createNode(parent, name, mode, dev);
        if (FS.isDir(node.mode)) {
          node.node_ops = MEMFS.ops_table.dir.node;
          node.stream_ops = MEMFS.ops_table.dir.stream;
          node.contents = {};
        } else if (FS.isFile(node.mode)) {
          node.node_ops = MEMFS.ops_table.file.node;
          node.stream_ops = MEMFS.ops_table.file.stream;
          node.usedBytes = 0;
          node.contents = null;
        } else if (FS.isLink(node.mode)) {
          node.node_ops = MEMFS.ops_table.link.node;
          node.stream_ops = MEMFS.ops_table.link.stream;
        } else if (FS.isChrdev(node.mode)) {
          node.node_ops = MEMFS.ops_table.chrdev.node;
          node.stream_ops = MEMFS.ops_table.chrdev.stream;
        }
        node.timestamp = Date.now();
        if (parent) {
          parent.contents[name] = node;
          parent.timestamp = node.timestamp;
        }
        return node;
      },
      getFileDataAsTypedArray(node) {
        if (!node.contents) return new Uint8Array(0);
        if (node.contents.subarray) return node.contents.subarray(0, node.usedBytes);
        return new Uint8Array(node.contents);
      },
      expandFileStorage(node, newCapacity) {
        var prevCapacity = node.contents ? node.contents.length : 0;
        if (prevCapacity >= newCapacity) return;
        var CAPACITY_DOUBLING_MAX = 1024 * 1024;
        newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
        if (prevCapacity != 0) newCapacity = Math.max(newCapacity, 256);
        var oldContents = node.contents;
        node.contents = new Uint8Array(newCapacity);
        if (node.usedBytes > 0) node.contents.set(oldContents.subarray(0, node.usedBytes), 0);
      },
      resizeFileStorage(node, newSize) {
        if (node.usedBytes == newSize) return;
        if (newSize == 0) {
          node.contents = null;
          node.usedBytes = 0;
        } else {
          var oldContents = node.contents;
          node.contents = new Uint8Array(newSize);
          if (oldContents) {
            node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes)));
          }
          node.usedBytes = newSize;
        }
      },
      node_ops: {
        getattr(node) {
          var attr = {};
          attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
          attr.ino = node.id;
          attr.mode = node.mode;
          attr.nlink = 1;
          attr.uid = 0;
          attr.gid = 0;
          attr.rdev = node.rdev;
          if (FS.isDir(node.mode)) {
            attr.size = 4096;
          } else if (FS.isFile(node.mode)) {
            attr.size = node.usedBytes;
          } else if (FS.isLink(node.mode)) {
            attr.size = node.link.length;
          } else {
            attr.size = 0;
          }
          attr.atime = new Date(node.timestamp);
          attr.mtime = new Date(node.timestamp);
          attr.ctime = new Date(node.timestamp);
          attr.blksize = 4096;
          attr.blocks = Math.ceil(attr.size / attr.blksize);
          return attr;
        },
        setattr(node, attr) {
          if (attr.mode !== void 0) {
            node.mode = attr.mode;
          }
          if (attr.timestamp !== void 0) {
            node.timestamp = attr.timestamp;
          }
          if (attr.size !== void 0) {
            MEMFS.resizeFileStorage(node, attr.size);
          }
        },
        lookup(parent, name) {
          throw FS.genericErrors[44];
        },
        mknod(parent, name, mode, dev) {
          return MEMFS.createNode(parent, name, mode, dev);
        },
        rename(old_node, new_dir, new_name) {
          if (FS.isDir(old_node.mode)) {
            var new_node;
            try {
              new_node = FS.lookupNode(new_dir, new_name);
            } catch (e) {
            }
            if (new_node) {
              for (var i in new_node.contents) {
                throw new FS.ErrnoError(55);
              }
            }
          }
          delete old_node.parent.contents[old_node.name];
          old_node.parent.timestamp = Date.now();
          old_node.name = new_name;
          new_dir.contents[new_name] = old_node;
          new_dir.timestamp = old_node.parent.timestamp;
        },
        unlink(parent, name) {
          delete parent.contents[name];
          parent.timestamp = Date.now();
        },
        rmdir(parent, name) {
          var node = FS.lookupNode(parent, name);
          for (var i in node.contents) {
            throw new FS.ErrnoError(55);
          }
          delete parent.contents[name];
          parent.timestamp = Date.now();
        },
        readdir(node) {
          var entries = [".", ".."];
          for (var key of Object.keys(node.contents)) {
            entries.push(key);
          }
          return entries;
        },
        symlink(parent, newname, oldpath) {
          var node = MEMFS.createNode(parent, newname, 511 | 40960, 0);
          node.link = oldpath;
          return node;
        },
        readlink(node) {
          if (!FS.isLink(node.mode)) {
            throw new FS.ErrnoError(28);
          }
          return node.link;
        }
      },
      stream_ops: {
        read(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= stream.node.usedBytes) return 0;
          var size = Math.min(stream.node.usedBytes - position, length);
          assert(size >= 0);
          if (size > 8 && contents.subarray) {
            buffer.set(contents.subarray(position, position + size), offset);
          } else {
            for (var i = 0; i < size; i++) buffer[offset + i] = contents[position + i];
          }
          return size;
        },
        write(stream, buffer, offset, length, position, canOwn) {
          assert(!(buffer instanceof ArrayBuffer));
          if (buffer.buffer === HEAP8.buffer) {
            canOwn = false;
          }
          if (!length) return 0;
          var node = stream.node;
          node.timestamp = Date.now();
          if (buffer.subarray && (!node.contents || node.contents.subarray)) {
            if (canOwn) {
              assert(position === 0, "canOwn must imply no weird position inside the file");
              node.contents = buffer.subarray(offset, offset + length);
              node.usedBytes = length;
              return length;
            } else if (node.usedBytes === 0 && position === 0) {
              node.contents = buffer.slice(offset, offset + length);
              node.usedBytes = length;
              return length;
            } else if (position + length <= node.usedBytes) {
              node.contents.set(buffer.subarray(offset, offset + length), position);
              return length;
            }
          }
          MEMFS.expandFileStorage(node, position + length);
          if (node.contents.subarray && buffer.subarray) {
            node.contents.set(buffer.subarray(offset, offset + length), position);
          } else {
            for (var i = 0; i < length; i++) {
              node.contents[position + i] = buffer[offset + i];
            }
          }
          node.usedBytes = Math.max(node.usedBytes, position + length);
          return length;
        },
        llseek(stream, offset, whence) {
          var position = offset;
          if (whence === 1) {
            position += stream.position;
          } else if (whence === 2) {
            if (FS.isFile(stream.node.mode)) {
              position += stream.node.usedBytes;
            }
          }
          if (position < 0) {
            throw new FS.ErrnoError(28);
          }
          return position;
        },
        allocate(stream, offset, length) {
          MEMFS.expandFileStorage(stream.node, offset + length);
          stream.node.usedBytes = Math.max(stream.node.usedBytes, offset + length);
        },
        mmap(stream, length, position, prot, flags) {
          if (!FS.isFile(stream.node.mode)) {
            throw new FS.ErrnoError(43);
          }
          var ptr;
          var allocated;
          var contents = stream.node.contents;
          if (!(flags & 2) && contents && contents.buffer === HEAP8.buffer) {
            allocated = false;
            ptr = contents.byteOffset;
          } else {
            allocated = true;
            ptr = mmapAlloc(length);
            if (!ptr) {
              throw new FS.ErrnoError(48);
            }
            if (contents) {
              if (position > 0 || position + length < contents.length) {
                if (contents.subarray) {
                  contents = contents.subarray(position, position + length);
                } else {
                  contents = Array.prototype.slice.call(contents, position, position + length);
                }
              }
              HEAP8.set(contents, ptr);
            }
          }
          return { ptr, allocated };
        },
        msync(stream, buffer, offset, length, mmapFlags) {
          MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
          return 0;
        }
      }
    };
    var asyncLoad = (url, onload, onerror, noRunDep) => {
      var dep = getUniqueRunDependency(\`al \${url}\`);
      readAsync(url).then(
        (arrayBuffer) => {
          assert(arrayBuffer, \`Loading data file "\${url}" failed (no arrayBuffer).\`);
          onload(new Uint8Array(arrayBuffer));
          if (dep) removeRunDependency(dep);
        },
        (err2) => {
          if (onerror) {
            onerror();
          } else {
            throw \`Loading data file "\${url}" failed.\`;
          }
        }
      );
      if (dep) addRunDependency(dep);
    };
    var FS_createDataFile = (parent, name, fileData, canRead, canWrite, canOwn) => {
      FS.createDataFile(parent, name, fileData, canRead, canWrite, canOwn);
    };
    var preloadPlugins = Module["preloadPlugins"] || [];
    var FS_handledByPreloadPlugin = (byteArray, fullname, finish, onerror) => {
      if (typeof Browser != "undefined") Browser.init();
      var handled = false;
      preloadPlugins.forEach((plugin) => {
        if (handled) return;
        if (plugin["canHandle"](fullname)) {
          plugin["handle"](byteArray, fullname, finish, onerror);
          handled = true;
        }
      });
      return handled;
    };
    var FS_createPreloadedFile = (parent, name, url, canRead, canWrite, onload, onerror, dontCreateFile, canOwn, preFinish) => {
      var fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
      var dep = getUniqueRunDependency(\`cp \${fullname}\`);
      function processData(byteArray) {
        function finish(byteArray2) {
          preFinish == null ? void 0 : preFinish();
          if (!dontCreateFile) {
            FS_createDataFile(parent, name, byteArray2, canRead, canWrite, canOwn);
          }
          onload == null ? void 0 : onload();
          removeRunDependency(dep);
        }
        if (FS_handledByPreloadPlugin(byteArray, fullname, finish, () => {
          onerror == null ? void 0 : onerror();
          removeRunDependency(dep);
        })) {
          return;
        }
        finish(byteArray);
      }
      addRunDependency(dep);
      if (typeof url == "string") {
        asyncLoad(url, processData, onerror);
      } else {
        processData(url);
      }
    };
    var FS_modeStringToFlags = (str) => {
      var flagModes = {
        "r": 0,
        "r+": 2,
        "w": 512 | 64 | 1,
        "w+": 512 | 64 | 2,
        "a": 1024 | 64 | 1,
        "a+": 1024 | 64 | 2
      };
      var flags = flagModes[str];
      if (typeof flags == "undefined") {
        throw new Error(\`Unknown file open mode: \${str}\`);
      }
      return flags;
    };
    var FS_getMode = (canRead, canWrite) => {
      var mode = 0;
      if (canRead) mode |= 292 | 73;
      if (canWrite) mode |= 146;
      return mode;
    };
    var strError = (errno) => {
      return UTF8ToString(_strerror(errno));
    };
    var ERRNO_CODES = {
      "EPERM": 63,
      "ENOENT": 44,
      "ESRCH": 71,
      "EINTR": 27,
      "EIO": 29,
      "ENXIO": 60,
      "E2BIG": 1,
      "ENOEXEC": 45,
      "EBADF": 8,
      "ECHILD": 12,
      "EAGAIN": 6,
      "EWOULDBLOCK": 6,
      "ENOMEM": 48,
      "EACCES": 2,
      "EFAULT": 21,
      "ENOTBLK": 105,
      "EBUSY": 10,
      "EEXIST": 20,
      "EXDEV": 75,
      "ENODEV": 43,
      "ENOTDIR": 54,
      "EISDIR": 31,
      "EINVAL": 28,
      "ENFILE": 41,
      "EMFILE": 33,
      "ENOTTY": 59,
      "ETXTBSY": 74,
      "EFBIG": 22,
      "ENOSPC": 51,
      "ESPIPE": 70,
      "EROFS": 69,
      "EMLINK": 34,
      "EPIPE": 64,
      "EDOM": 18,
      "ERANGE": 68,
      "ENOMSG": 49,
      "EIDRM": 24,
      "ECHRNG": 106,
      "EL2NSYNC": 156,
      "EL3HLT": 107,
      "EL3RST": 108,
      "ELNRNG": 109,
      "EUNATCH": 110,
      "ENOCSI": 111,
      "EL2HLT": 112,
      "EDEADLK": 16,
      "ENOLCK": 46,
      "EBADE": 113,
      "EBADR": 114,
      "EXFULL": 115,
      "ENOANO": 104,
      "EBADRQC": 103,
      "EBADSLT": 102,
      "EDEADLOCK": 16,
      "EBFONT": 101,
      "ENOSTR": 100,
      "ENODATA": 116,
      "ETIME": 117,
      "ENOSR": 118,
      "ENONET": 119,
      "ENOPKG": 120,
      "EREMOTE": 121,
      "ENOLINK": 47,
      "EADV": 122,
      "ESRMNT": 123,
      "ECOMM": 124,
      "EPROTO": 65,
      "EMULTIHOP": 36,
      "EDOTDOT": 125,
      "EBADMSG": 9,
      "ENOTUNIQ": 126,
      "EBADFD": 127,
      "EREMCHG": 128,
      "ELIBACC": 129,
      "ELIBBAD": 130,
      "ELIBSCN": 131,
      "ELIBMAX": 132,
      "ELIBEXEC": 133,
      "ENOSYS": 52,
      "ENOTEMPTY": 55,
      "ENAMETOOLONG": 37,
      "ELOOP": 32,
      "EOPNOTSUPP": 138,
      "EPFNOSUPPORT": 139,
      "ECONNRESET": 15,
      "ENOBUFS": 42,
      "EAFNOSUPPORT": 5,
      "EPROTOTYPE": 67,
      "ENOTSOCK": 57,
      "ENOPROTOOPT": 50,
      "ESHUTDOWN": 140,
      "ECONNREFUSED": 14,
      "EADDRINUSE": 3,
      "ECONNABORTED": 13,
      "ENETUNREACH": 40,
      "ENETDOWN": 38,
      "ETIMEDOUT": 73,
      "EHOSTDOWN": 142,
      "EHOSTUNREACH": 23,
      "EINPROGRESS": 26,
      "EALREADY": 7,
      "EDESTADDRREQ": 17,
      "EMSGSIZE": 35,
      "EPROTONOSUPPORT": 66,
      "ESOCKTNOSUPPORT": 137,
      "EADDRNOTAVAIL": 4,
      "ENETRESET": 39,
      "EISCONN": 30,
      "ENOTCONN": 53,
      "ETOOMANYREFS": 141,
      "EUSERS": 136,
      "EDQUOT": 19,
      "ESTALE": 72,
      "ENOTSUP": 138,
      "ENOMEDIUM": 148,
      "EILSEQ": 25,
      "EOVERFLOW": 61,
      "ECANCELED": 11,
      "ENOTRECOVERABLE": 56,
      "EOWNERDEAD": 62,
      "ESTRPIPE": 135
    };
    var FS = {
      root: null,
      mounts: [],
      devices: {},
      streams: [],
      nextInode: 1,
      nameTable: null,
      currentPath: "/",
      initialized: false,
      ignorePermissions: true,
      ErrnoError: class extends Error {
        // We set the \`name\` property to be able to identify \`FS.ErrnoError\`
        // - the \`name\` is a standard ECMA-262 property of error objects. Kind of good to have it anyway.
        // - when using PROXYFS, an error can come from an underlying FS
        // as different FS objects have their own FS.ErrnoError each,
        // the test \`err instanceof FS.ErrnoError\` won't detect an error coming from another filesystem, causing bugs.
        // we'll use the reliable test \`err.name == "ErrnoError"\` instead
        constructor(errno) {
          super(runtimeInitialized ? strError(errno) : "");
          this.name = "ErrnoError";
          this.errno = errno;
          for (var key in ERRNO_CODES) {
            if (ERRNO_CODES[key] === errno) {
              this.code = key;
              break;
            }
          }
        }
      },
      genericErrors: {},
      filesystems: null,
      syncFSRequests: 0,
      readFiles: {},
      FSStream: class {
        constructor() {
          this.shared = {};
        }
        get object() {
          return this.node;
        }
        set object(val) {
          this.node = val;
        }
        get isRead() {
          return (this.flags & 2097155) !== 1;
        }
        get isWrite() {
          return (this.flags & 2097155) !== 0;
        }
        get isAppend() {
          return this.flags & 1024;
        }
        get flags() {
          return this.shared.flags;
        }
        set flags(val) {
          this.shared.flags = val;
        }
        get position() {
          return this.shared.position;
        }
        set position(val) {
          this.shared.position = val;
        }
      },
      FSNode: class {
        constructor(parent, name, mode, rdev) {
          if (!parent) {
            parent = this;
          }
          this.parent = parent;
          this.mount = parent.mount;
          this.mounted = null;
          this.id = FS.nextInode++;
          this.name = name;
          this.mode = mode;
          this.node_ops = {};
          this.stream_ops = {};
          this.rdev = rdev;
          this.readMode = 292 | 73;
          this.writeMode = 146;
        }
        get read() {
          return (this.mode & this.readMode) === this.readMode;
        }
        set read(val) {
          val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
        }
        get write() {
          return (this.mode & this.writeMode) === this.writeMode;
        }
        set write(val) {
          val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
        }
        get isFolder() {
          return FS.isDir(this.mode);
        }
        get isDevice() {
          return FS.isChrdev(this.mode);
        }
      },
      lookupPath(path, opts = {}) {
        path = PATH_FS.resolve(path);
        if (!path) return { path: "", node: null };
        var defaults = {
          follow_mount: true,
          recurse_count: 0
        };
        opts = Object.assign(defaults, opts);
        if (opts.recurse_count > 8) {
          throw new FS.ErrnoError(32);
        }
        var parts = path.split("/").filter((p) => !!p);
        var current = FS.root;
        var current_path = "/";
        for (var i = 0; i < parts.length; i++) {
          var islast = i === parts.length - 1;
          if (islast && opts.parent) {
            break;
          }
          current = FS.lookupNode(current, parts[i]);
          current_path = PATH.join2(current_path, parts[i]);
          if (FS.isMountpoint(current)) {
            if (!islast || islast && opts.follow_mount) {
              current = current.mounted.root;
            }
          }
          if (!islast || opts.follow) {
            var count = 0;
            while (FS.isLink(current.mode)) {
              var link = FS.readlink(current_path);
              current_path = PATH_FS.resolve(PATH.dirname(current_path), link);
              var lookup = FS.lookupPath(current_path, { recurse_count: opts.recurse_count + 1 });
              current = lookup.node;
              if (count++ > 40) {
                throw new FS.ErrnoError(32);
              }
            }
          }
        }
        return { path: current_path, node: current };
      },
      getPath(node) {
        var path;
        while (true) {
          if (FS.isRoot(node)) {
            var mount = node.mount.mountpoint;
            if (!path) return mount;
            return mount[mount.length - 1] !== "/" ? \`\${mount}/\${path}\` : mount + path;
          }
          path = path ? \`\${node.name}/\${path}\` : node.name;
          node = node.parent;
        }
      },
      hashName(parentid, name) {
        var hash = 0;
        for (var i = 0; i < name.length; i++) {
          hash = (hash << 5) - hash + name.charCodeAt(i) | 0;
        }
        return (parentid + hash >>> 0) % FS.nameTable.length;
      },
      hashAddNode(node) {
        var hash = FS.hashName(node.parent.id, node.name);
        node.name_next = FS.nameTable[hash];
        FS.nameTable[hash] = node;
      },
      hashRemoveNode(node) {
        var hash = FS.hashName(node.parent.id, node.name);
        if (FS.nameTable[hash] === node) {
          FS.nameTable[hash] = node.name_next;
        } else {
          var current = FS.nameTable[hash];
          while (current) {
            if (current.name_next === node) {
              current.name_next = node.name_next;
              break;
            }
            current = current.name_next;
          }
        }
      },
      lookupNode(parent, name) {
        var errCode = FS.mayLookup(parent);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        var hash = FS.hashName(parent.id, name);
        for (var node = FS.nameTable[hash]; node; node = node.name_next) {
          var nodeName = node.name;
          if (node.parent.id === parent.id && nodeName === name) {
            return node;
          }
        }
        return FS.lookup(parent, name);
      },
      createNode(parent, name, mode, rdev) {
        assert(typeof parent == "object");
        var node = new FS.FSNode(parent, name, mode, rdev);
        FS.hashAddNode(node);
        return node;
      },
      destroyNode(node) {
        FS.hashRemoveNode(node);
      },
      isRoot(node) {
        return node === node.parent;
      },
      isMountpoint(node) {
        return !!node.mounted;
      },
      isFile(mode) {
        return (mode & 61440) === 32768;
      },
      isDir(mode) {
        return (mode & 61440) === 16384;
      },
      isLink(mode) {
        return (mode & 61440) === 40960;
      },
      isChrdev(mode) {
        return (mode & 61440) === 8192;
      },
      isBlkdev(mode) {
        return (mode & 61440) === 24576;
      },
      isFIFO(mode) {
        return (mode & 61440) === 4096;
      },
      isSocket(mode) {
        return (mode & 49152) === 49152;
      },
      flagsToPermissionString(flag) {
        var perms = ["r", "w", "rw"][flag & 3];
        if (flag & 512) {
          perms += "w";
        }
        return perms;
      },
      nodePermissions(node, perms) {
        if (FS.ignorePermissions) {
          return 0;
        }
        if (perms.includes("r") && !(node.mode & 292)) {
          return 2;
        } else if (perms.includes("w") && !(node.mode & 146)) {
          return 2;
        } else if (perms.includes("x") && !(node.mode & 73)) {
          return 2;
        }
        return 0;
      },
      mayLookup(dir) {
        if (!FS.isDir(dir.mode)) return 54;
        var errCode = FS.nodePermissions(dir, "x");
        if (errCode) return errCode;
        if (!dir.node_ops.lookup) return 2;
        return 0;
      },
      mayCreate(dir, name) {
        try {
          var node = FS.lookupNode(dir, name);
          return 20;
        } catch (e) {
        }
        return FS.nodePermissions(dir, "wx");
      },
      mayDelete(dir, name, isdir) {
        var node;
        try {
          node = FS.lookupNode(dir, name);
        } catch (e) {
          return e.errno;
        }
        var errCode = FS.nodePermissions(dir, "wx");
        if (errCode) {
          return errCode;
        }
        if (isdir) {
          if (!FS.isDir(node.mode)) {
            return 54;
          }
          if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) {
            return 10;
          }
        } else {
          if (FS.isDir(node.mode)) {
            return 31;
          }
        }
        return 0;
      },
      mayOpen(node, flags) {
        if (!node) {
          return 44;
        }
        if (FS.isLink(node.mode)) {
          return 32;
        } else if (FS.isDir(node.mode)) {
          if (FS.flagsToPermissionString(flags) !== "r" || // opening for write
          flags & 512) {
            return 31;
          }
        }
        return FS.nodePermissions(node, FS.flagsToPermissionString(flags));
      },
      MAX_OPEN_FDS: 4096,
      nextfd() {
        for (var fd = 0; fd <= FS.MAX_OPEN_FDS; fd++) {
          if (!FS.streams[fd]) {
            return fd;
          }
        }
        throw new FS.ErrnoError(33);
      },
      getStreamChecked(fd) {
        var stream = FS.getStream(fd);
        if (!stream) {
          throw new FS.ErrnoError(8);
        }
        return stream;
      },
      getStream: (fd) => FS.streams[fd],
      createStream(stream, fd = -1) {
        assert(fd >= -1);
        stream = Object.assign(new FS.FSStream(), stream);
        if (fd == -1) {
          fd = FS.nextfd();
        }
        stream.fd = fd;
        FS.streams[fd] = stream;
        return stream;
      },
      closeStream(fd) {
        FS.streams[fd] = null;
      },
      dupStream(origStream, fd = -1) {
        var _a, _b;
        var stream = FS.createStream(origStream, fd);
        (_b = (_a = stream.stream_ops) == null ? void 0 : _a.dup) == null ? void 0 : _b.call(_a, stream);
        return stream;
      },
      chrdev_stream_ops: {
        open(stream) {
          var _a, _b;
          var device = FS.getDevice(stream.node.rdev);
          stream.stream_ops = device.stream_ops;
          (_b = (_a = stream.stream_ops).open) == null ? void 0 : _b.call(_a, stream);
        },
        llseek() {
          throw new FS.ErrnoError(70);
        }
      },
      major: (dev) => dev >> 8,
      minor: (dev) => dev & 255,
      makedev: (ma, mi) => ma << 8 | mi,
      registerDevice(dev, ops) {
        FS.devices[dev] = { stream_ops: ops };
      },
      getDevice: (dev) => FS.devices[dev],
      getMounts(mount) {
        var mounts = [];
        var check = [mount];
        while (check.length) {
          var m = check.pop();
          mounts.push(m);
          check.push(...m.mounts);
        }
        return mounts;
      },
      syncfs(populate, callback) {
        if (typeof populate == "function") {
          callback = populate;
          populate = false;
        }
        FS.syncFSRequests++;
        if (FS.syncFSRequests > 1) {
          err(\`warning: \${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work\`);
        }
        var mounts = FS.getMounts(FS.root.mount);
        var completed = 0;
        function doCallback(errCode) {
          assert(FS.syncFSRequests > 0);
          FS.syncFSRequests--;
          return callback(errCode);
        }
        function done(errCode) {
          if (errCode) {
            if (!done.errored) {
              done.errored = true;
              return doCallback(errCode);
            }
            return;
          }
          if (++completed >= mounts.length) {
            doCallback(null);
          }
        }
        mounts.forEach((mount) => {
          if (!mount.type.syncfs) {
            return done(null);
          }
          mount.type.syncfs(mount, populate, done);
        });
      },
      mount(type, opts, mountpoint) {
        if (typeof type == "string") {
          throw type;
        }
        var root = mountpoint === "/";
        var pseudo = !mountpoint;
        var node;
        if (root && FS.root) {
          throw new FS.ErrnoError(10);
        } else if (!root && !pseudo) {
          var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
          mountpoint = lookup.path;
          node = lookup.node;
          if (FS.isMountpoint(node)) {
            throw new FS.ErrnoError(10);
          }
          if (!FS.isDir(node.mode)) {
            throw new FS.ErrnoError(54);
          }
        }
        var mount = {
          type,
          opts,
          mountpoint,
          mounts: []
        };
        var mountRoot = type.mount(mount);
        mountRoot.mount = mount;
        mount.root = mountRoot;
        if (root) {
          FS.root = mountRoot;
        } else if (node) {
          node.mounted = mount;
          if (node.mount) {
            node.mount.mounts.push(mount);
          }
        }
        return mountRoot;
      },
      unmount(mountpoint) {
        var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
        if (!FS.isMountpoint(lookup.node)) {
          throw new FS.ErrnoError(28);
        }
        var node = lookup.node;
        var mount = node.mounted;
        var mounts = FS.getMounts(mount);
        Object.keys(FS.nameTable).forEach((hash) => {
          var current = FS.nameTable[hash];
          while (current) {
            var next = current.name_next;
            if (mounts.includes(current.mount)) {
              FS.destroyNode(current);
            }
            current = next;
          }
        });
        node.mounted = null;
        var idx = node.mount.mounts.indexOf(mount);
        assert(idx !== -1);
        node.mount.mounts.splice(idx, 1);
      },
      lookup(parent, name) {
        return parent.node_ops.lookup(parent, name);
      },
      mknod(path, mode, dev) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        var name = PATH.basename(path);
        if (!name || name === "." || name === "..") {
          throw new FS.ErrnoError(28);
        }
        var errCode = FS.mayCreate(parent, name);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.mknod) {
          throw new FS.ErrnoError(63);
        }
        return parent.node_ops.mknod(parent, name, mode, dev);
      },
      create(path, mode) {
        mode = mode !== void 0 ? mode : 438;
        mode &= 4095;
        mode |= 32768;
        return FS.mknod(path, mode, 0);
      },
      mkdir(path, mode) {
        mode = mode !== void 0 ? mode : 511;
        mode &= 511 | 512;
        mode |= 16384;
        return FS.mknod(path, mode, 0);
      },
      mkdirTree(path, mode) {
        var dirs = path.split("/");
        var d = "";
        for (var i = 0; i < dirs.length; ++i) {
          if (!dirs[i]) continue;
          d += "/" + dirs[i];
          try {
            FS.mkdir(d, mode);
          } catch (e) {
            if (e.errno != 20) throw e;
          }
        }
      },
      mkdev(path, mode, dev) {
        if (typeof dev == "undefined") {
          dev = mode;
          mode = 438;
        }
        mode |= 8192;
        return FS.mknod(path, mode, dev);
      },
      symlink(oldpath, newpath) {
        if (!PATH_FS.resolve(oldpath)) {
          throw new FS.ErrnoError(44);
        }
        var lookup = FS.lookupPath(newpath, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(44);
        }
        var newname = PATH.basename(newpath);
        var errCode = FS.mayCreate(parent, newname);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.symlink) {
          throw new FS.ErrnoError(63);
        }
        return parent.node_ops.symlink(parent, newname, oldpath);
      },
      rename(old_path, new_path) {
        var old_dirname = PATH.dirname(old_path);
        var new_dirname = PATH.dirname(new_path);
        var old_name = PATH.basename(old_path);
        var new_name = PATH.basename(new_path);
        var lookup, old_dir, new_dir;
        lookup = FS.lookupPath(old_path, { parent: true });
        old_dir = lookup.node;
        lookup = FS.lookupPath(new_path, { parent: true });
        new_dir = lookup.node;
        if (!old_dir || !new_dir) throw new FS.ErrnoError(44);
        if (old_dir.mount !== new_dir.mount) {
          throw new FS.ErrnoError(75);
        }
        var old_node = FS.lookupNode(old_dir, old_name);
        var relative = PATH_FS.relative(old_path, new_dirname);
        if (relative.charAt(0) !== ".") {
          throw new FS.ErrnoError(28);
        }
        relative = PATH_FS.relative(new_path, old_dirname);
        if (relative.charAt(0) !== ".") {
          throw new FS.ErrnoError(55);
        }
        var new_node;
        try {
          new_node = FS.lookupNode(new_dir, new_name);
        } catch (e) {
        }
        if (old_node === new_node) {
          return;
        }
        var isdir = FS.isDir(old_node.mode);
        var errCode = FS.mayDelete(old_dir, old_name, isdir);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        errCode = new_node ? FS.mayDelete(new_dir, new_name, isdir) : FS.mayCreate(new_dir, new_name);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!old_dir.node_ops.rename) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isMountpoint(old_node) || new_node && FS.isMountpoint(new_node)) {
          throw new FS.ErrnoError(10);
        }
        if (new_dir !== old_dir) {
          errCode = FS.nodePermissions(old_dir, "w");
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
        }
        FS.hashRemoveNode(old_node);
        try {
          old_dir.node_ops.rename(old_node, new_dir, new_name);
          old_node.parent = new_dir;
        } catch (e) {
          throw e;
        } finally {
          FS.hashAddNode(old_node);
        }
      },
      rmdir(path) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        var name = PATH.basename(path);
        var node = FS.lookupNode(parent, name);
        var errCode = FS.mayDelete(parent, name, true);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.rmdir) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isMountpoint(node)) {
          throw new FS.ErrnoError(10);
        }
        parent.node_ops.rmdir(parent, name);
        FS.destroyNode(node);
      },
      readdir(path) {
        var lookup = FS.lookupPath(path, { follow: true });
        var node = lookup.node;
        if (!node.node_ops.readdir) {
          throw new FS.ErrnoError(54);
        }
        return node.node_ops.readdir(node);
      },
      unlink(path) {
        var lookup = FS.lookupPath(path, { parent: true });
        var parent = lookup.node;
        if (!parent) {
          throw new FS.ErrnoError(44);
        }
        var name = PATH.basename(path);
        var node = FS.lookupNode(parent, name);
        var errCode = FS.mayDelete(parent, name, false);
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        if (!parent.node_ops.unlink) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isMountpoint(node)) {
          throw new FS.ErrnoError(10);
        }
        parent.node_ops.unlink(parent, name);
        FS.destroyNode(node);
      },
      readlink(path) {
        var lookup = FS.lookupPath(path);
        var link = lookup.node;
        if (!link) {
          throw new FS.ErrnoError(44);
        }
        if (!link.node_ops.readlink) {
          throw new FS.ErrnoError(28);
        }
        return PATH_FS.resolve(FS.getPath(link.parent), link.node_ops.readlink(link));
      },
      stat(path, dontFollow) {
        var lookup = FS.lookupPath(path, { follow: !dontFollow });
        var node = lookup.node;
        if (!node) {
          throw new FS.ErrnoError(44);
        }
        if (!node.node_ops.getattr) {
          throw new FS.ErrnoError(63);
        }
        return node.node_ops.getattr(node);
      },
      lstat(path) {
        return FS.stat(path, true);
      },
      chmod(path, mode, dontFollow) {
        var node;
        if (typeof path == "string") {
          var lookup = FS.lookupPath(path, { follow: !dontFollow });
          node = lookup.node;
        } else {
          node = path;
        }
        if (!node.node_ops.setattr) {
          throw new FS.ErrnoError(63);
        }
        node.node_ops.setattr(node, {
          mode: mode & 4095 | node.mode & -4096,
          timestamp: Date.now()
        });
      },
      lchmod(path, mode) {
        FS.chmod(path, mode, true);
      },
      fchmod(fd, mode) {
        var stream = FS.getStreamChecked(fd);
        FS.chmod(stream.node, mode);
      },
      chown(path, uid, gid, dontFollow) {
        var node;
        if (typeof path == "string") {
          var lookup = FS.lookupPath(path, { follow: !dontFollow });
          node = lookup.node;
        } else {
          node = path;
        }
        if (!node.node_ops.setattr) {
          throw new FS.ErrnoError(63);
        }
        node.node_ops.setattr(node, {
          timestamp: Date.now()
          // we ignore the uid / gid for now
        });
      },
      lchown(path, uid, gid) {
        FS.chown(path, uid, gid, true);
      },
      fchown(fd, uid, gid) {
        var stream = FS.getStreamChecked(fd);
        FS.chown(stream.node, uid, gid);
      },
      truncate(path, len) {
        if (len < 0) {
          throw new FS.ErrnoError(28);
        }
        var node;
        if (typeof path == "string") {
          var lookup = FS.lookupPath(path, { follow: true });
          node = lookup.node;
        } else {
          node = path;
        }
        if (!node.node_ops.setattr) {
          throw new FS.ErrnoError(63);
        }
        if (FS.isDir(node.mode)) {
          throw new FS.ErrnoError(31);
        }
        if (!FS.isFile(node.mode)) {
          throw new FS.ErrnoError(28);
        }
        var errCode = FS.nodePermissions(node, "w");
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        node.node_ops.setattr(node, {
          size: len,
          timestamp: Date.now()
        });
      },
      ftruncate(fd, len) {
        var stream = FS.getStreamChecked(fd);
        if ((stream.flags & 2097155) === 0) {
          throw new FS.ErrnoError(28);
        }
        FS.truncate(stream.node, len);
      },
      utime(path, atime, mtime) {
        var lookup = FS.lookupPath(path, { follow: true });
        var node = lookup.node;
        node.node_ops.setattr(node, {
          timestamp: Math.max(atime, mtime)
        });
      },
      open(path, flags, mode) {
        if (path === "") {
          throw new FS.ErrnoError(44);
        }
        flags = typeof flags == "string" ? FS_modeStringToFlags(flags) : flags;
        if (flags & 64) {
          mode = typeof mode == "undefined" ? 438 : mode;
          mode = mode & 4095 | 32768;
        } else {
          mode = 0;
        }
        var node;
        if (typeof path == "object") {
          node = path;
        } else {
          path = PATH.normalize(path);
          try {
            var lookup = FS.lookupPath(path, {
              follow: !(flags & 131072)
            });
            node = lookup.node;
          } catch (e) {
          }
        }
        var created = false;
        if (flags & 64) {
          if (node) {
            if (flags & 128) {
              throw new FS.ErrnoError(20);
            }
          } else {
            node = FS.mknod(path, mode, 0);
            created = true;
          }
        }
        if (!node) {
          throw new FS.ErrnoError(44);
        }
        if (FS.isChrdev(node.mode)) {
          flags &= -513;
        }
        if (flags & 65536 && !FS.isDir(node.mode)) {
          throw new FS.ErrnoError(54);
        }
        if (!created) {
          var errCode = FS.mayOpen(node, flags);
          if (errCode) {
            throw new FS.ErrnoError(errCode);
          }
        }
        if (flags & 512 && !created) {
          FS.truncate(node, 0);
        }
        flags &= -131713;
        var stream = FS.createStream({
          node,
          path: FS.getPath(node),
          // we want the absolute path to the node
          flags,
          seekable: true,
          position: 0,
          stream_ops: node.stream_ops,
          // used by the file family libc calls (fopen, fwrite, ferror, etc.)
          ungotten: [],
          error: false
        });
        if (stream.stream_ops.open) {
          stream.stream_ops.open(stream);
        }
        if (Module["logReadFiles"] && !(flags & 1)) {
          if (!(path in FS.readFiles)) {
            FS.readFiles[path] = 1;
          }
        }
        return stream;
      },
      close(stream) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if (stream.getdents) stream.getdents = null;
        try {
          if (stream.stream_ops.close) {
            stream.stream_ops.close(stream);
          }
        } catch (e) {
          throw e;
        } finally {
          FS.closeStream(stream.fd);
        }
        stream.fd = null;
      },
      isClosed(stream) {
        return stream.fd === null;
      },
      llseek(stream, offset, whence) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if (!stream.seekable || !stream.stream_ops.llseek) {
          throw new FS.ErrnoError(70);
        }
        if (whence != 0 && whence != 1 && whence != 2) {
          throw new FS.ErrnoError(28);
        }
        stream.position = stream.stream_ops.llseek(stream, offset, whence);
        stream.ungotten = [];
        return stream.position;
      },
      read(stream, buffer, offset, length, position) {
        assert(offset >= 0);
        if (length < 0 || position < 0) {
          throw new FS.ErrnoError(28);
        }
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if ((stream.flags & 2097155) === 1) {
          throw new FS.ErrnoError(8);
        }
        if (FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(31);
        }
        if (!stream.stream_ops.read) {
          throw new FS.ErrnoError(28);
        }
        var seeking = typeof position != "undefined";
        if (!seeking) {
          position = stream.position;
        } else if (!stream.seekable) {
          throw new FS.ErrnoError(70);
        }
        var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
        if (!seeking) stream.position += bytesRead;
        return bytesRead;
      },
      write(stream, buffer, offset, length, position, canOwn) {
        assert(offset >= 0);
        if (length < 0 || position < 0) {
          throw new FS.ErrnoError(28);
        }
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if ((stream.flags & 2097155) === 0) {
          throw new FS.ErrnoError(8);
        }
        if (FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(31);
        }
        if (!stream.stream_ops.write) {
          throw new FS.ErrnoError(28);
        }
        if (stream.seekable && stream.flags & 1024) {
          FS.llseek(stream, 0, 2);
        }
        var seeking = typeof position != "undefined";
        if (!seeking) {
          position = stream.position;
        } else if (!stream.seekable) {
          throw new FS.ErrnoError(70);
        }
        var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
        if (!seeking) stream.position += bytesWritten;
        return bytesWritten;
      },
      allocate(stream, offset, length) {
        if (FS.isClosed(stream)) {
          throw new FS.ErrnoError(8);
        }
        if (offset < 0 || length <= 0) {
          throw new FS.ErrnoError(28);
        }
        if ((stream.flags & 2097155) === 0) {
          throw new FS.ErrnoError(8);
        }
        if (!FS.isFile(stream.node.mode) && !FS.isDir(stream.node.mode)) {
          throw new FS.ErrnoError(43);
        }
        if (!stream.stream_ops.allocate) {
          throw new FS.ErrnoError(138);
        }
        stream.stream_ops.allocate(stream, offset, length);
      },
      mmap(stream, length, position, prot, flags) {
        if ((prot & 2) !== 0 && (flags & 2) === 0 && (stream.flags & 2097155) !== 2) {
          throw new FS.ErrnoError(2);
        }
        if ((stream.flags & 2097155) === 1) {
          throw new FS.ErrnoError(2);
        }
        if (!stream.stream_ops.mmap) {
          throw new FS.ErrnoError(43);
        }
        if (!length) {
          throw new FS.ErrnoError(28);
        }
        return stream.stream_ops.mmap(stream, length, position, prot, flags);
      },
      msync(stream, buffer, offset, length, mmapFlags) {
        assert(offset >= 0);
        if (!stream.stream_ops.msync) {
          return 0;
        }
        return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
      },
      ioctl(stream, cmd, arg) {
        if (!stream.stream_ops.ioctl) {
          throw new FS.ErrnoError(59);
        }
        return stream.stream_ops.ioctl(stream, cmd, arg);
      },
      readFile(path, opts = {}) {
        opts.flags = opts.flags || 0;
        opts.encoding = opts.encoding || "binary";
        if (opts.encoding !== "utf8" && opts.encoding !== "binary") {
          throw new Error(\`Invalid encoding type "\${opts.encoding}"\`);
        }
        var ret;
        var stream = FS.open(path, opts.flags);
        var stat = FS.stat(path);
        var length = stat.size;
        var buf = new Uint8Array(length);
        FS.read(stream, buf, 0, length, 0);
        if (opts.encoding === "utf8") {
          ret = UTF8ArrayToString(buf);
        } else if (opts.encoding === "binary") {
          ret = buf;
        }
        FS.close(stream);
        return ret;
      },
      writeFile(path, data, opts = {}) {
        opts.flags = opts.flags || 577;
        var stream = FS.open(path, opts.flags, opts.mode);
        if (typeof data == "string") {
          var buf = new Uint8Array(lengthBytesUTF8(data) + 1);
          var actualNumBytes = stringToUTF8Array(data, buf, 0, buf.length);
          FS.write(stream, buf, 0, actualNumBytes, void 0, opts.canOwn);
        } else if (ArrayBuffer.isView(data)) {
          FS.write(stream, data, 0, data.byteLength, void 0, opts.canOwn);
        } else {
          throw new Error("Unsupported data type");
        }
        FS.close(stream);
      },
      cwd: () => FS.currentPath,
      chdir(path) {
        var lookup = FS.lookupPath(path, { follow: true });
        if (lookup.node === null) {
          throw new FS.ErrnoError(44);
        }
        if (!FS.isDir(lookup.node.mode)) {
          throw new FS.ErrnoError(54);
        }
        var errCode = FS.nodePermissions(lookup.node, "x");
        if (errCode) {
          throw new FS.ErrnoError(errCode);
        }
        FS.currentPath = lookup.path;
      },
      createDefaultDirectories() {
        FS.mkdir("/tmp");
        FS.mkdir("/home");
        FS.mkdir("/home/web_user");
      },
      createDefaultDevices() {
        FS.mkdir("/dev");
        FS.registerDevice(FS.makedev(1, 3), {
          read: () => 0,
          write: (stream, buffer, offset, length, pos) => length
        });
        FS.mkdev("/dev/null", FS.makedev(1, 3));
        TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
        TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
        FS.mkdev("/dev/tty", FS.makedev(5, 0));
        FS.mkdev("/dev/tty1", FS.makedev(6, 0));
        var randomBuffer = new Uint8Array(1024), randomLeft = 0;
        var randomByte = () => {
          if (randomLeft === 0) {
            randomLeft = randomFill(randomBuffer).byteLength;
          }
          return randomBuffer[--randomLeft];
        };
        FS.createDevice("/dev", "random", randomByte);
        FS.createDevice("/dev", "urandom", randomByte);
        FS.mkdir("/dev/shm");
        FS.mkdir("/dev/shm/tmp");
      },
      createSpecialDirectories() {
        FS.mkdir("/proc");
        var proc_self = FS.mkdir("/proc/self");
        FS.mkdir("/proc/self/fd");
        FS.mount({
          mount() {
            var node = FS.createNode(proc_self, "fd", 16384 | 511, 73);
            node.node_ops = {
              lookup(parent, name) {
                var fd = +name;
                var stream = FS.getStreamChecked(fd);
                var ret = {
                  parent: null,
                  mount: { mountpoint: "fake" },
                  node_ops: { readlink: () => stream.path }
                };
                ret.parent = ret;
                return ret;
              }
            };
            return node;
          }
        }, {}, "/proc/self/fd");
      },
      createStandardStreams(input, output, error) {
        if (input) {
          FS.createDevice("/dev", "stdin", input);
        } else {
          FS.symlink("/dev/tty", "/dev/stdin");
        }
        if (output) {
          FS.createDevice("/dev", "stdout", null, output);
        } else {
          FS.symlink("/dev/tty", "/dev/stdout");
        }
        if (error) {
          FS.createDevice("/dev", "stderr", null, error);
        } else {
          FS.symlink("/dev/tty1", "/dev/stderr");
        }
        var stdin = FS.open("/dev/stdin", 0);
        var stdout = FS.open("/dev/stdout", 1);
        var stderr = FS.open("/dev/stderr", 1);
        assert(stdin.fd === 0, \`invalid handle for stdin (\${stdin.fd})\`);
        assert(stdout.fd === 1, \`invalid handle for stdout (\${stdout.fd})\`);
        assert(stderr.fd === 2, \`invalid handle for stderr (\${stderr.fd})\`);
      },
      staticInit() {
        [44].forEach((code) => {
          FS.genericErrors[code] = new FS.ErrnoError(code);
          FS.genericErrors[code].stack = "<generic error, no stack>";
        });
        FS.nameTable = new Array(4096);
        FS.mount(MEMFS, {}, "/");
        FS.createDefaultDirectories();
        FS.createDefaultDevices();
        FS.createSpecialDirectories();
        FS.filesystems = {
          "MEMFS": MEMFS
        };
      },
      init(input, output, error) {
        assert(!FS.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)");
        FS.initialized = true;
        input ?? (input = Module["stdin"]);
        output ?? (output = Module["stdout"]);
        error ?? (error = Module["stderr"]);
        FS.createStandardStreams(input, output, error);
      },
      quit() {
        FS.initialized = false;
        _fflush(0);
        for (var i = 0; i < FS.streams.length; i++) {
          var stream = FS.streams[i];
          if (!stream) {
            continue;
          }
          FS.close(stream);
        }
      },
      findObject(path, dontResolveLastLink) {
        var ret = FS.analyzePath(path, dontResolveLastLink);
        if (!ret.exists) {
          return null;
        }
        return ret.object;
      },
      analyzePath(path, dontResolveLastLink) {
        try {
          var lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
          path = lookup.path;
        } catch (e) {
        }
        var ret = {
          isRoot: false,
          exists: false,
          error: 0,
          name: null,
          path: null,
          object: null,
          parentExists: false,
          parentPath: null,
          parentObject: null
        };
        try {
          var lookup = FS.lookupPath(path, { parent: true });
          ret.parentExists = true;
          ret.parentPath = lookup.path;
          ret.parentObject = lookup.node;
          ret.name = PATH.basename(path);
          lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
          ret.exists = true;
          ret.path = lookup.path;
          ret.object = lookup.node;
          ret.name = lookup.node.name;
          ret.isRoot = lookup.path === "/";
        } catch (e) {
          ret.error = e.errno;
        }
        return ret;
      },
      createPath(parent, path, canRead, canWrite) {
        parent = typeof parent == "string" ? parent : FS.getPath(parent);
        var parts = path.split("/").reverse();
        while (parts.length) {
          var part = parts.pop();
          if (!part) continue;
          var current = PATH.join2(parent, part);
          try {
            FS.mkdir(current);
          } catch (e) {
          }
          parent = current;
        }
        return current;
      },
      createFile(parent, name, properties, canRead, canWrite) {
        var path = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
        var mode = FS_getMode(canRead, canWrite);
        return FS.create(path, mode);
      },
      createDataFile(parent, name, data, canRead, canWrite, canOwn) {
        var path = name;
        if (parent) {
          parent = typeof parent == "string" ? parent : FS.getPath(parent);
          path = name ? PATH.join2(parent, name) : parent;
        }
        var mode = FS_getMode(canRead, canWrite);
        var node = FS.create(path, mode);
        if (data) {
          if (typeof data == "string") {
            var arr = new Array(data.length);
            for (var i = 0, len = data.length; i < len; ++i) arr[i] = data.charCodeAt(i);
            data = arr;
          }
          FS.chmod(node, mode | 146);
          var stream = FS.open(node, 577);
          FS.write(stream, data, 0, data.length, 0, canOwn);
          FS.close(stream);
          FS.chmod(node, mode);
        }
      },
      createDevice(parent, name, input, output) {
        var _a;
        var path = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
        var mode = FS_getMode(!!input, !!output);
        (_a = FS.createDevice).major ?? (_a.major = 64);
        var dev = FS.makedev(FS.createDevice.major++, 0);
        FS.registerDevice(dev, {
          open(stream) {
            stream.seekable = false;
          },
          close(stream) {
            var _a2;
            if ((_a2 = output == null ? void 0 : output.buffer) == null ? void 0 : _a2.length) {
              output(10);
            }
          },
          read(stream, buffer, offset, length, pos) {
            var bytesRead = 0;
            for (var i = 0; i < length; i++) {
              var result;
              try {
                result = input();
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
              if (result === void 0 && bytesRead === 0) {
                throw new FS.ErrnoError(6);
              }
              if (result === null || result === void 0) break;
              bytesRead++;
              buffer[offset + i] = result;
            }
            if (bytesRead) {
              stream.node.timestamp = Date.now();
            }
            return bytesRead;
          },
          write(stream, buffer, offset, length, pos) {
            for (var i = 0; i < length; i++) {
              try {
                output(buffer[offset + i]);
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
            }
            if (length) {
              stream.node.timestamp = Date.now();
            }
            return i;
          }
        });
        return FS.mkdev(path, mode, dev);
      },
      forceLoadFile(obj) {
        if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
        if (typeof XMLHttpRequest != "undefined") {
          throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
        } else {
          try {
            obj.contents = readBinary(obj.url);
            obj.usedBytes = obj.contents.length;
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
        }
      },
      createLazyFile(parent, name, url, canRead, canWrite) {
        class LazyUint8Array {
          constructor() {
            this.lengthKnown = false;
            this.chunks = [];
          }
          get(idx) {
            if (idx > this.length - 1 || idx < 0) {
              return void 0;
            }
            var chunkOffset = idx % this.chunkSize;
            var chunkNum = idx / this.chunkSize | 0;
            return this.getter(chunkNum)[chunkOffset];
          }
          setDataGetter(getter) {
            this.getter = getter;
          }
          cacheLength() {
            var xhr = new XMLHttpRequest();
            xhr.open("HEAD", url, false);
            xhr.send(null);
            if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) throw new Error("Couldn't load " + url + ". Status: " + xhr.status);
            var datalength = Number(xhr.getResponseHeader("Content-length"));
            var header;
            var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
            var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
            var chunkSize = 1024 * 1024;
            if (!hasByteServing) chunkSize = datalength;
            var doXHR = (from, to) => {
              if (from > to) throw new Error("invalid range (" + from + ", " + to + ") or no bytes requested!");
              if (to > datalength - 1) throw new Error("only " + datalength + " bytes available! programmer error!");
              var xhr2 = new XMLHttpRequest();
              xhr2.open("GET", url, false);
              if (datalength !== chunkSize) xhr2.setRequestHeader("Range", "bytes=" + from + "-" + to);
              xhr2.responseType = "arraybuffer";
              if (xhr2.overrideMimeType) {
                xhr2.overrideMimeType("text/plain; charset=x-user-defined");
              }
              xhr2.send(null);
              if (!(xhr2.status >= 200 && xhr2.status < 300 || xhr2.status === 304)) throw new Error("Couldn't load " + url + ". Status: " + xhr2.status);
              if (xhr2.response !== void 0) {
                return new Uint8Array(
                  /** @type{Array<number>} */
                  xhr2.response || []
                );
              }
              return intArrayFromString(xhr2.responseText || "");
            };
            var lazyArray2 = this;
            lazyArray2.setDataGetter((chunkNum) => {
              var start = chunkNum * chunkSize;
              var end = (chunkNum + 1) * chunkSize - 1;
              end = Math.min(end, datalength - 1);
              if (typeof lazyArray2.chunks[chunkNum] == "undefined") {
                lazyArray2.chunks[chunkNum] = doXHR(start, end);
              }
              if (typeof lazyArray2.chunks[chunkNum] == "undefined") throw new Error("doXHR failed!");
              return lazyArray2.chunks[chunkNum];
            });
            if (usesGzip || !datalength) {
              chunkSize = datalength = 1;
              datalength = this.getter(0).length;
              chunkSize = datalength;
              out("LazyFiles on gzip forces download of the whole file when length is accessed");
            }
            this._length = datalength;
            this._chunkSize = chunkSize;
            this.lengthKnown = true;
          }
          get length() {
            if (!this.lengthKnown) {
              this.cacheLength();
            }
            return this._length;
          }
          get chunkSize() {
            if (!this.lengthKnown) {
              this.cacheLength();
            }
            return this._chunkSize;
          }
        }
        if (typeof XMLHttpRequest != "undefined") {
          if (!ENVIRONMENT_IS_WORKER) throw "Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";
          var lazyArray = new LazyUint8Array();
          var properties = { isDevice: false, contents: lazyArray };
        } else {
          var properties = { isDevice: false, url };
        }
        var node = FS.createFile(parent, name, properties, canRead, canWrite);
        if (properties.contents) {
          node.contents = properties.contents;
        } else if (properties.url) {
          node.contents = null;
          node.url = properties.url;
        }
        Object.defineProperties(node, {
          usedBytes: {
            get: function() {
              return this.contents.length;
            }
          }
        });
        var stream_ops = {};
        var keys = Object.keys(node.stream_ops);
        keys.forEach((key) => {
          var fn = node.stream_ops[key];
          stream_ops[key] = (...args) => {
            FS.forceLoadFile(node);
            return fn(...args);
          };
        });
        function writeChunks(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= contents.length)
            return 0;
          var size = Math.min(contents.length - position, length);
          assert(size >= 0);
          if (contents.slice) {
            for (var i = 0; i < size; i++) {
              buffer[offset + i] = contents[position + i];
            }
          } else {
            for (var i = 0; i < size; i++) {
              buffer[offset + i] = contents.get(position + i);
            }
          }
          return size;
        }
        stream_ops.read = (stream, buffer, offset, length, position) => {
          FS.forceLoadFile(node);
          return writeChunks(stream, buffer, offset, length, position);
        };
        stream_ops.mmap = (stream, length, position, prot, flags) => {
          FS.forceLoadFile(node);
          var ptr = mmapAlloc(length);
          if (!ptr) {
            throw new FS.ErrnoError(48);
          }
          writeChunks(stream, HEAP8, ptr, length, position);
          return { ptr, allocated: true };
        };
        node.stream_ops = stream_ops;
        return node;
      },
      absolutePath() {
        abort("FS.absolutePath has been removed; use PATH_FS.resolve instead");
      },
      createFolder() {
        abort("FS.createFolder has been removed; use FS.mkdir instead");
      },
      createLink() {
        abort("FS.createLink has been removed; use FS.symlink instead");
      },
      joinPath() {
        abort("FS.joinPath has been removed; use PATH.join instead");
      },
      mmapAlloc() {
        abort("FS.mmapAlloc has been replaced by the top level function mmapAlloc");
      },
      standardizePath() {
        abort("FS.standardizePath has been removed; use PATH.normalize instead");
      }
    };
    var SYSCALLS = {
      DEFAULT_POLLMASK: 5,
      calculateAt(dirfd, path, allowEmpty) {
        if (PATH.isAbs(path)) {
          return path;
        }
        var dir;
        if (dirfd === -100) {
          dir = FS.cwd();
        } else {
          var dirstream = SYSCALLS.getStreamFromFD(dirfd);
          dir = dirstream.path;
        }
        if (path.length == 0) {
          if (!allowEmpty) {
            throw new FS.ErrnoError(44);
          }
          return dir;
        }
        return PATH.join2(dir, path);
      },
      doStat(func, path, buf) {
        var stat = func(path);
        HEAP32[buf >> 2] = stat.dev;
        HEAP32[buf + 4 >> 2] = stat.mode;
        HEAPU32[buf + 8 >> 2] = stat.nlink;
        HEAP32[buf + 12 >> 2] = stat.uid;
        HEAP32[buf + 16 >> 2] = stat.gid;
        HEAP32[buf + 20 >> 2] = stat.rdev;
        tempI64 = [stat.size >>> 0, (tempDouble = stat.size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 24 >> 2] = tempI64[0], HEAP32[buf + 28 >> 2] = tempI64[1];
        HEAP32[buf + 32 >> 2] = 4096;
        HEAP32[buf + 36 >> 2] = stat.blocks;
        var atime = stat.atime.getTime();
        var mtime = stat.mtime.getTime();
        var ctime = stat.ctime.getTime();
        tempI64 = [Math.floor(atime / 1e3) >>> 0, (tempDouble = Math.floor(atime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 40 >> 2] = tempI64[0], HEAP32[buf + 44 >> 2] = tempI64[1];
        HEAPU32[buf + 48 >> 2] = atime % 1e3 * 1e3 * 1e3;
        tempI64 = [Math.floor(mtime / 1e3) >>> 0, (tempDouble = Math.floor(mtime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 56 >> 2] = tempI64[0], HEAP32[buf + 60 >> 2] = tempI64[1];
        HEAPU32[buf + 64 >> 2] = mtime % 1e3 * 1e3 * 1e3;
        tempI64 = [Math.floor(ctime / 1e3) >>> 0, (tempDouble = Math.floor(ctime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 72 >> 2] = tempI64[0], HEAP32[buf + 76 >> 2] = tempI64[1];
        HEAPU32[buf + 80 >> 2] = ctime % 1e3 * 1e3 * 1e3;
        tempI64 = [stat.ino >>> 0, (tempDouble = stat.ino, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 88 >> 2] = tempI64[0], HEAP32[buf + 92 >> 2] = tempI64[1];
        return 0;
      },
      doMsync(addr, stream, len, flags, offset) {
        if (!FS.isFile(stream.node.mode)) {
          throw new FS.ErrnoError(43);
        }
        if (flags & 2) {
          return 0;
        }
        var buffer = HEAPU8.slice(addr, addr + len);
        FS.msync(stream, buffer, offset, len, flags);
      },
      getStreamFromFD(fd) {
        var stream = FS.getStreamChecked(fd);
        return stream;
      },
      varargs: void 0,
      getStr(ptr) {
        var ret = UTF8ToString(ptr);
        return ret;
      }
    };
    function ___syscall_fcntl64(fd, cmd, varargs) {
      SYSCALLS.varargs = varargs;
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        switch (cmd) {
          case 0: {
            var arg = syscallGetVarargI();
            if (arg < 0) {
              return -28;
            }
            while (FS.streams[arg]) {
              arg++;
            }
            var newStream;
            newStream = FS.dupStream(stream, arg);
            return newStream.fd;
          }
          case 1:
          case 2:
            return 0;
          // FD_CLOEXEC makes no sense for a single process.
          case 3:
            return stream.flags;
          case 4: {
            var arg = syscallGetVarargI();
            stream.flags |= arg;
            return 0;
          }
          case 12: {
            var arg = syscallGetVarargP();
            var offset = 0;
            HEAP16[arg + offset >> 1] = 2;
            return 0;
          }
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_fstat64(fd, buf) {
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        return SYSCALLS.doStat(FS.stat, stream.path, buf);
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    var convertI32PairToI53Checked = (lo, hi) => {
      assert(lo == lo >>> 0 || lo == (lo | 0));
      assert(hi === (hi | 0));
      return hi + 2097152 >>> 0 < 4194305 - !!lo ? (lo >>> 0) + hi * 4294967296 : NaN;
    };
    function ___syscall_ftruncate64(fd, length_low, length_high) {
      var length = convertI32PairToI53Checked(length_low, length_high);
      try {
        if (isNaN(length)) return 61;
        FS.ftruncate(fd, length);
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    var stringToUTF8 = (str, outPtr, maxBytesToWrite) => {
      assert(typeof maxBytesToWrite == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!");
      return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
    };
    function ___syscall_getdents64(fd, dirp, count) {
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        stream.getdents || (stream.getdents = FS.readdir(stream.path));
        var struct_size = 280;
        var pos = 0;
        var off = FS.llseek(stream, 0, 1);
        var idx = Math.floor(off / struct_size);
        while (idx < stream.getdents.length && pos + struct_size <= count) {
          var id;
          var type;
          var name = stream.getdents[idx];
          if (name === ".") {
            id = stream.node.id;
            type = 4;
          } else if (name === "..") {
            var lookup = FS.lookupPath(stream.path, { parent: true });
            id = lookup.node.id;
            type = 4;
          } else {
            var child = FS.lookupNode(stream.node, name);
            id = child.id;
            type = FS.isChrdev(child.mode) ? 2 : (
              // DT_CHR, character device.
              FS.isDir(child.mode) ? 4 : (
                // DT_DIR, directory.
                FS.isLink(child.mode) ? 10 : (
                  // DT_LNK, symbolic link.
                  8
                )
              )
            );
          }
          assert(id);
          tempI64 = [id >>> 0, (tempDouble = id, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[dirp + pos >> 2] = tempI64[0], HEAP32[dirp + pos + 4 >> 2] = tempI64[1];
          tempI64 = [(idx + 1) * struct_size >>> 0, (tempDouble = (idx + 1) * struct_size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[dirp + pos + 8 >> 2] = tempI64[0], HEAP32[dirp + pos + 12 >> 2] = tempI64[1];
          HEAP16[dirp + pos + 16 >> 1] = 280;
          HEAP8[dirp + pos + 18] = type;
          stringToUTF8(name, dirp + pos + 19, 256);
          pos += struct_size;
          idx += 1;
        }
        FS.llseek(stream, idx * struct_size, 0);
        return pos;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_ioctl(fd, op, varargs) {
      SYSCALLS.varargs = varargs;
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        switch (op) {
          case 21509: {
            if (!stream.tty) return -59;
            return 0;
          }
          case 21505: {
            if (!stream.tty) return -59;
            if (stream.tty.ops.ioctl_tcgets) {
              var termios = stream.tty.ops.ioctl_tcgets(stream);
              var argp = syscallGetVarargP();
              HEAP32[argp >> 2] = termios.c_iflag || 0;
              HEAP32[argp + 4 >> 2] = termios.c_oflag || 0;
              HEAP32[argp + 8 >> 2] = termios.c_cflag || 0;
              HEAP32[argp + 12 >> 2] = termios.c_lflag || 0;
              for (var i = 0; i < 32; i++) {
                HEAP8[argp + i + 17] = termios.c_cc[i] || 0;
              }
              return 0;
            }
            return 0;
          }
          case 21510:
          case 21511:
          case 21512: {
            if (!stream.tty) return -59;
            return 0;
          }
          case 21506:
          case 21507:
          case 21508: {
            if (!stream.tty) return -59;
            if (stream.tty.ops.ioctl_tcsets) {
              var argp = syscallGetVarargP();
              var c_iflag = HEAP32[argp >> 2];
              var c_oflag = HEAP32[argp + 4 >> 2];
              var c_cflag = HEAP32[argp + 8 >> 2];
              var c_lflag = HEAP32[argp + 12 >> 2];
              var c_cc = [];
              for (var i = 0; i < 32; i++) {
                c_cc.push(HEAP8[argp + i + 17]);
              }
              return stream.tty.ops.ioctl_tcsets(stream.tty, op, { c_iflag, c_oflag, c_cflag, c_lflag, c_cc });
            }
            return 0;
          }
          case 21519: {
            if (!stream.tty) return -59;
            var argp = syscallGetVarargP();
            HEAP32[argp >> 2] = 0;
            return 0;
          }
          case 21520: {
            if (!stream.tty) return -59;
            return -28;
          }
          case 21531: {
            var argp = syscallGetVarargP();
            return FS.ioctl(stream, op, argp);
          }
          case 21523: {
            if (!stream.tty) return -59;
            if (stream.tty.ops.ioctl_tiocgwinsz) {
              var winsize = stream.tty.ops.ioctl_tiocgwinsz(stream.tty);
              var argp = syscallGetVarargP();
              HEAP16[argp >> 1] = winsize[0];
              HEAP16[argp + 2 >> 1] = winsize[1];
            }
            return 0;
          }
          case 21524: {
            if (!stream.tty) return -59;
            return 0;
          }
          case 21515: {
            if (!stream.tty) return -59;
            return 0;
          }
          default:
            return -28;
        }
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_lstat64(path, buf) {
      try {
        path = SYSCALLS.getStr(path);
        return SYSCALLS.doStat(FS.lstat, path, buf);
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_newfstatat(dirfd, path, buf, flags) {
      try {
        path = SYSCALLS.getStr(path);
        var nofollow = flags & 256;
        var allowEmpty = flags & 4096;
        flags = flags & ~6400;
        assert(!flags, \`unknown flags in __syscall_newfstatat: \${flags}\`);
        path = SYSCALLS.calculateAt(dirfd, path, allowEmpty);
        return SYSCALLS.doStat(nofollow ? FS.lstat : FS.stat, path, buf);
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_openat(dirfd, path, flags, varargs) {
      SYSCALLS.varargs = varargs;
      try {
        path = SYSCALLS.getStr(path);
        path = SYSCALLS.calculateAt(dirfd, path);
        var mode = varargs ? syscallGetVarargI() : 0;
        return FS.open(path, flags, mode).fd;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_rmdir(path) {
      try {
        path = SYSCALLS.getStr(path);
        FS.rmdir(path);
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_stat64(path, buf) {
      try {
        path = SYSCALLS.getStr(path);
        return SYSCALLS.doStat(FS.stat, path, buf);
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    function ___syscall_unlinkat(dirfd, path, flags) {
      try {
        path = SYSCALLS.getStr(path);
        path = SYSCALLS.calculateAt(dirfd, path);
        if (flags === 0) {
          FS.unlink(path);
        } else if (flags === 512) {
          FS.rmdir(path);
        } else {
          abort("Invalid flags passed to unlinkat");
        }
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return -e.errno;
      }
    }
    var __abort_js = () => {
      abort("native code called abort()");
    };
    var __emscripten_memcpy_js = (dest, src, num) => HEAPU8.copyWithin(dest, src, src + num);
    var __emscripten_throw_longjmp = () => {
      throw Infinity;
    };
    function __gmtime_js(time_low, time_high, tmPtr) {
      var time = convertI32PairToI53Checked(time_low, time_high);
      var date = new Date(time * 1e3);
      HEAP32[tmPtr >> 2] = date.getUTCSeconds();
      HEAP32[tmPtr + 4 >> 2] = date.getUTCMinutes();
      HEAP32[tmPtr + 8 >> 2] = date.getUTCHours();
      HEAP32[tmPtr + 12 >> 2] = date.getUTCDate();
      HEAP32[tmPtr + 16 >> 2] = date.getUTCMonth();
      HEAP32[tmPtr + 20 >> 2] = date.getUTCFullYear() - 1900;
      HEAP32[tmPtr + 24 >> 2] = date.getUTCDay();
      var start = Date.UTC(date.getUTCFullYear(), 0, 1, 0, 0, 0, 0);
      var yday = (date.getTime() - start) / (1e3 * 60 * 60 * 24) | 0;
      HEAP32[tmPtr + 28 >> 2] = yday;
    }
    var isLeapYear = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    var MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
    var MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    var ydayFromDate = (date) => {
      var leap = isLeapYear(date.getFullYear());
      var monthDaysCumulative = leap ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE;
      var yday = monthDaysCumulative[date.getMonth()] + date.getDate() - 1;
      return yday;
    };
    function __localtime_js(time_low, time_high, tmPtr) {
      var time = convertI32PairToI53Checked(time_low, time_high);
      var date = new Date(time * 1e3);
      HEAP32[tmPtr >> 2] = date.getSeconds();
      HEAP32[tmPtr + 4 >> 2] = date.getMinutes();
      HEAP32[tmPtr + 8 >> 2] = date.getHours();
      HEAP32[tmPtr + 12 >> 2] = date.getDate();
      HEAP32[tmPtr + 16 >> 2] = date.getMonth();
      HEAP32[tmPtr + 20 >> 2] = date.getFullYear() - 1900;
      HEAP32[tmPtr + 24 >> 2] = date.getDay();
      var yday = ydayFromDate(date) | 0;
      HEAP32[tmPtr + 28 >> 2] = yday;
      HEAP32[tmPtr + 36 >> 2] = -(date.getTimezoneOffset() * 60);
      var start = new Date(date.getFullYear(), 0, 1);
      var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
      var winterOffset = start.getTimezoneOffset();
      var dst = (summerOffset != winterOffset && date.getTimezoneOffset() == Math.min(winterOffset, summerOffset)) | 0;
      HEAP32[tmPtr + 32 >> 2] = dst;
    }
    var __tzset_js = (timezone, daylight, std_name, dst_name) => {
      var currentYear = (/* @__PURE__ */ new Date()).getFullYear();
      var winter = new Date(currentYear, 0, 1);
      var summer = new Date(currentYear, 6, 1);
      var winterOffset = winter.getTimezoneOffset();
      var summerOffset = summer.getTimezoneOffset();
      var stdTimezoneOffset = Math.max(winterOffset, summerOffset);
      HEAPU32[timezone >> 2] = stdTimezoneOffset * 60;
      HEAP32[daylight >> 2] = Number(winterOffset != summerOffset);
      var extractZone = (timezoneOffset) => {
        var sign = timezoneOffset >= 0 ? "-" : "+";
        var absOffset = Math.abs(timezoneOffset);
        var hours = String(Math.floor(absOffset / 60)).padStart(2, "0");
        var minutes = String(absOffset % 60).padStart(2, "0");
        return \`UTC\${sign}\${hours}\${minutes}\`;
      };
      var winterName = extractZone(winterOffset);
      var summerName = extractZone(summerOffset);
      assert(winterName);
      assert(summerName);
      assert(lengthBytesUTF8(winterName) <= 16, \`timezone name truncated to fit in TZNAME_MAX (\${winterName})\`);
      assert(lengthBytesUTF8(summerName) <= 16, \`timezone name truncated to fit in TZNAME_MAX (\${summerName})\`);
      if (summerOffset < winterOffset) {
        stringToUTF8(winterName, std_name, 17);
        stringToUTF8(summerName, dst_name, 17);
      } else {
        stringToUTF8(winterName, dst_name, 17);
        stringToUTF8(summerName, std_name, 17);
      }
    };
    var _emscripten_date_now = () => Date.now();
    var getHeapMax = () => (
      // Stay one Wasm page short of 4GB: while e.g. Chrome is able to allocate
      // full 4GB Wasm memories, the size will wrap back to 0 bytes in Wasm side
      // for any code that deals with heap sizes, which would require special
      // casing all heap size related code to treat 0 specially.
      2147483648
    );
    var growMemory = (size) => {
      var b = wasmMemory.buffer;
      var pages = (size - b.byteLength + 65535) / 65536 | 0;
      try {
        wasmMemory.grow(pages);
        updateMemoryViews();
        return 1;
      } catch (e) {
        err(\`growMemory: Attempted to grow heap from \${b.byteLength} bytes to \${size} bytes, but got error: \${e}\`);
      }
    };
    var _emscripten_resize_heap = (requestedSize) => {
      var oldSize = HEAPU8.length;
      requestedSize >>>= 0;
      assert(requestedSize > oldSize);
      var maxHeapSize = getHeapMax();
      if (requestedSize > maxHeapSize) {
        err(\`Cannot enlarge memory, requested \${requestedSize} bytes, but the limit is \${maxHeapSize} bytes!\`);
        return false;
      }
      for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
        var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
        overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
        var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
        var replacement = growMemory(newSize);
        if (replacement) {
          return true;
        }
      }
      err(\`Failed to grow the heap from \${oldSize} bytes to \${newSize} bytes, not enough memory!\`);
      return false;
    };
    var ENV = {};
    var getExecutableName = () => {
      return thisProgram || "./this.program";
    };
    var getEnvStrings = () => {
      if (!getEnvStrings.strings) {
        var lang = (typeof navigator == "object" && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8";
        var env = {
          "USER": "web_user",
          "LOGNAME": "web_user",
          "PATH": "/",
          "PWD": "/",
          "HOME": "/home/web_user",
          "LANG": lang,
          "_": getExecutableName()
        };
        for (var x in ENV) {
          if (ENV[x] === void 0) delete env[x];
          else env[x] = ENV[x];
        }
        var strings = [];
        for (var x in env) {
          strings.push(\`\${x}=\${env[x]}\`);
        }
        getEnvStrings.strings = strings;
      }
      return getEnvStrings.strings;
    };
    var stringToAscii = (str, buffer) => {
      for (var i = 0; i < str.length; ++i) {
        assert(str.charCodeAt(i) === (str.charCodeAt(i) & 255));
        HEAP8[buffer++] = str.charCodeAt(i);
      }
      HEAP8[buffer] = 0;
    };
    var _environ_get = (__environ, environ_buf) => {
      var bufSize = 0;
      getEnvStrings().forEach((string, i) => {
        var ptr = environ_buf + bufSize;
        HEAPU32[__environ + i * 4 >> 2] = ptr;
        stringToAscii(string, ptr);
        bufSize += string.length + 1;
      });
      return 0;
    };
    var _environ_sizes_get = (penviron_count, penviron_buf_size) => {
      var strings = getEnvStrings();
      HEAPU32[penviron_count >> 2] = strings.length;
      var bufSize = 0;
      strings.forEach((string) => bufSize += string.length + 1);
      HEAPU32[penviron_buf_size >> 2] = bufSize;
      return 0;
    };
    function _fd_close(fd) {
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        FS.close(stream);
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return e.errno;
      }
    }
    var doReadv = (stream, iov, iovcnt, offset) => {
      var ret = 0;
      for (var i = 0; i < iovcnt; i++) {
        var ptr = HEAPU32[iov >> 2];
        var len = HEAPU32[iov + 4 >> 2];
        iov += 8;
        var curr = FS.read(stream, HEAP8, ptr, len, offset);
        if (curr < 0) return -1;
        ret += curr;
        if (curr < len) break;
      }
      return ret;
    };
    function _fd_read(fd, iov, iovcnt, pnum) {
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        var num = doReadv(stream, iov, iovcnt);
        HEAPU32[pnum >> 2] = num;
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return e.errno;
      }
    }
    function _fd_seek(fd, offset_low, offset_high, whence, newOffset) {
      var offset = convertI32PairToI53Checked(offset_low, offset_high);
      try {
        if (isNaN(offset)) return 61;
        var stream = SYSCALLS.getStreamFromFD(fd);
        FS.llseek(stream, offset, whence);
        tempI64 = [stream.position >>> 0, (tempDouble = stream.position, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[newOffset >> 2] = tempI64[0], HEAP32[newOffset + 4 >> 2] = tempI64[1];
        if (stream.getdents && offset === 0 && whence === 0) stream.getdents = null;
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return e.errno;
      }
    }
    function _fd_sync(fd) {
      var _a;
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        if ((_a = stream.stream_ops) == null ? void 0 : _a.fsync) {
          return stream.stream_ops.fsync(stream);
        }
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return e.errno;
      }
    }
    var doWritev = (stream, iov, iovcnt, offset) => {
      var ret = 0;
      for (var i = 0; i < iovcnt; i++) {
        var ptr = HEAPU32[iov >> 2];
        var len = HEAPU32[iov + 4 >> 2];
        iov += 8;
        var curr = FS.write(stream, HEAP8, ptr, len, offset);
        if (curr < 0) return -1;
        ret += curr;
        if (curr < len) {
          break;
        }
      }
      return ret;
    };
    function _fd_write(fd, iov, iovcnt, pnum) {
      try {
        var stream = SYSCALLS.getStreamFromFD(fd);
        var num = doWritev(stream, iov, iovcnt);
        HEAPU32[pnum >> 2] = num;
        return 0;
      } catch (e) {
        if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
        return e.errno;
      }
    }
    var wasmTableMirror = [];
    var wasmTable;
    var getWasmTableEntry = (funcPtr) => {
      var func = wasmTableMirror[funcPtr];
      if (!func) {
        if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
        wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
      }
      assert(wasmTable.get(funcPtr) == func, "JavaScript-side Wasm function table mirror is out of date!");
      return func;
    };
    var UTF16Decoder = typeof TextDecoder != "undefined" ? new TextDecoder("utf-16le") : void 0;
    var UTF16ToString = (ptr, maxBytesToRead) => {
      assert(ptr % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
      var endPtr = ptr;
      var idx = endPtr >> 1;
      var maxIdx = idx + maxBytesToRead / 2;
      while (!(idx >= maxIdx) && HEAPU16[idx]) ++idx;
      endPtr = idx << 1;
      if (endPtr - ptr > 32 && UTF16Decoder)
        return UTF16Decoder.decode(HEAPU8.subarray(ptr, endPtr));
      var str = "";
      for (var i = 0; !(i >= maxBytesToRead / 2); ++i) {
        var codeUnit = HEAP16[ptr + i * 2 >> 1];
        if (codeUnit == 0) break;
        str += String.fromCharCode(codeUnit);
      }
      return str;
    };
    var uleb128Encode = (n, target) => {
      assert(n < 16384);
      if (n < 128) {
        target.push(n);
      } else {
        target.push(n % 128 | 128, n >> 7);
      }
    };
    var sigToWasmTypes = (sig) => {
      assert(!sig.includes("j"), "i64 not permitted in function signatures when WASM_BIGINT is disabled");
      var typeNames = {
        "i": "i32",
        "j": "i64",
        "f": "f32",
        "d": "f64",
        "e": "externref",
        "p": "i32"
      };
      var type = {
        parameters: [],
        results: sig[0] == "v" ? [] : [typeNames[sig[0]]]
      };
      for (var i = 1; i < sig.length; ++i) {
        assert(sig[i] in typeNames, "invalid signature char: " + sig[i]);
        type.parameters.push(typeNames[sig[i]]);
      }
      return type;
    };
    var generateFuncType = (sig, target) => {
      var sigRet = sig.slice(0, 1);
      var sigParam = sig.slice(1);
      var typeCodes = {
        "i": 127,
        // i32
        "p": 127,
        // i32
        "j": 126,
        // i64
        "f": 125,
        // f32
        "d": 124,
        // f64
        "e": 111
        // externref
      };
      target.push(
        96
        /* form: func */
      );
      uleb128Encode(sigParam.length, target);
      for (var i = 0; i < sigParam.length; ++i) {
        assert(sigParam[i] in typeCodes, "invalid signature char: " + sigParam[i]);
        target.push(typeCodes[sigParam[i]]);
      }
      if (sigRet == "v") {
        target.push(0);
      } else {
        target.push(1, typeCodes[sigRet]);
      }
    };
    var convertJsFunctionToWasm = (func, sig) => {
      assert(!sig.includes("j"), "i64 not permitted in function signatures when WASM_BIGINT is disabled");
      if (typeof WebAssembly.Function == "function") {
        return new WebAssembly.Function(sigToWasmTypes(sig), func);
      }
      var typeSectionBody = [
        1
        // count: 1
      ];
      generateFuncType(sig, typeSectionBody);
      var bytes = [
        0,
        97,
        115,
        109,
        // magic ("\\0asm")
        1,
        0,
        0,
        0,
        // version: 1
        1
        // Type section code
      ];
      uleb128Encode(typeSectionBody.length, bytes);
      bytes.push(...typeSectionBody);
      bytes.push(
        2,
        7,
        // import section
        // (import "e" "f" (func 0 (type 0)))
        1,
        1,
        101,
        1,
        102,
        0,
        0,
        7,
        5,
        // export section
        // (export "f" (func 0 (type 0)))
        1,
        1,
        102,
        0,
        0
      );
      var module = new WebAssembly.Module(new Uint8Array(bytes));
      var instance = new WebAssembly.Instance(module, { "e": { "f": func } });
      var wrappedFunc = instance.exports["f"];
      return wrappedFunc;
    };
    var updateTableMap = (offset, count) => {
      if (functionsInTableMap) {
        for (var i = offset; i < offset + count; i++) {
          var item = getWasmTableEntry(i);
          if (item) {
            functionsInTableMap.set(item, i);
          }
        }
      }
    };
    var functionsInTableMap;
    var getFunctionAddress = (func) => {
      if (!functionsInTableMap) {
        functionsInTableMap = /* @__PURE__ */ new WeakMap();
        updateTableMap(0, wasmTable.length);
      }
      return functionsInTableMap.get(func) || 0;
    };
    var freeTableIndexes = [];
    var getEmptyTableSlot = () => {
      if (freeTableIndexes.length) {
        return freeTableIndexes.pop();
      }
      try {
        wasmTable.grow(1);
      } catch (err2) {
        if (!(err2 instanceof RangeError)) {
          throw err2;
        }
        throw "Unable to grow wasm table. Set ALLOW_TABLE_GROWTH.";
      }
      return wasmTable.length - 1;
    };
    var setWasmTableEntry = (idx, func) => {
      wasmTable.set(idx, func);
      wasmTableMirror[idx] = wasmTable.get(idx);
    };
    var addFunction = (func, sig) => {
      assert(typeof func != "undefined");
      var rtn = getFunctionAddress(func);
      if (rtn) {
        return rtn;
      }
      var ret = getEmptyTableSlot();
      try {
        setWasmTableEntry(ret, func);
      } catch (err2) {
        if (!(err2 instanceof TypeError)) {
          throw err2;
        }
        assert(typeof sig != "undefined", "Missing signature argument to addFunction: " + func);
        var wrapped = convertJsFunctionToWasm(func, sig);
        setWasmTableEntry(ret, wrapped);
      }
      functionsInTableMap.set(func, ret);
      return ret;
    };
    var getCFunc = (ident) => {
      var func = Module["_" + ident];
      assert(func, "Cannot call unknown function " + ident + ", make sure it is exported");
      return func;
    };
    var writeArrayToMemory = (array, buffer) => {
      assert(array.length >= 0, "writeArrayToMemory array must have a length (should be an array or typed array)");
      HEAP8.set(array, buffer);
    };
    var stackAlloc = (sz) => __emscripten_stack_alloc(sz);
    var stringToUTF8OnStack = (str) => {
      var size = lengthBytesUTF8(str) + 1;
      var ret = stackAlloc(size);
      stringToUTF8(str, ret, size);
      return ret;
    };
    var ccall = (ident, returnType, argTypes, args, opts) => {
      var toC = {
        "string": (str) => {
          var ret2 = 0;
          if (str !== null && str !== void 0 && str !== 0) {
            ret2 = stringToUTF8OnStack(str);
          }
          return ret2;
        },
        "array": (arr) => {
          var ret2 = stackAlloc(arr.length);
          writeArrayToMemory(arr, ret2);
          return ret2;
        }
      };
      function convertReturnValue(ret2) {
        if (returnType === "string") {
          return UTF8ToString(ret2);
        }
        if (returnType === "boolean") return Boolean(ret2);
        return ret2;
      }
      var func = getCFunc(ident);
      var cArgs = [];
      var stack = 0;
      assert(returnType !== "array", 'Return type should not be "array".');
      if (args) {
        for (var i = 0; i < args.length; i++) {
          var converter = toC[argTypes[i]];
          if (converter) {
            if (stack === 0) stack = stackSave();
            cArgs[i] = converter(args[i]);
          } else {
            cArgs[i] = args[i];
          }
        }
      }
      var ret = func(...cArgs);
      function onDone(ret2) {
        if (stack !== 0) stackRestore(stack);
        return convertReturnValue(ret2);
      }
      ret = onDone(ret);
      return ret;
    };
    var cwrap = (ident, returnType, argTypes, opts) => {
      return (...args) => ccall(ident, returnType, argTypes, args);
    };
    var removeFunction = (index) => {
      functionsInTableMap.delete(getWasmTableEntry(index));
      setWasmTableEntry(index, null);
      freeTableIndexes.push(index);
    };
    var stringToUTF16 = (str, outPtr, maxBytesToWrite) => {
      assert(outPtr % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!");
      assert(typeof maxBytesToWrite == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!");
      maxBytesToWrite ?? (maxBytesToWrite = 2147483647);
      if (maxBytesToWrite < 2) return 0;
      maxBytesToWrite -= 2;
      var startPtr = outPtr;
      var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
      for (var i = 0; i < numCharsToWrite; ++i) {
        var codeUnit = str.charCodeAt(i);
        HEAP16[outPtr >> 1] = codeUnit;
        outPtr += 2;
      }
      HEAP16[outPtr >> 1] = 0;
      return outPtr - startPtr;
    };
    FS.createPreloadedFile = FS_createPreloadedFile;
    FS.staticInit();
    function checkIncomingModuleAPI() {
      ignoredModuleProp("fetchSettings");
    }
    var wasmImports = {
      /** @export */
      __assert_fail: ___assert_fail,
      /** @export */
      __syscall_fcntl64: ___syscall_fcntl64,
      /** @export */
      __syscall_fstat64: ___syscall_fstat64,
      /** @export */
      __syscall_ftruncate64: ___syscall_ftruncate64,
      /** @export */
      __syscall_getdents64: ___syscall_getdents64,
      /** @export */
      __syscall_ioctl: ___syscall_ioctl,
      /** @export */
      __syscall_lstat64: ___syscall_lstat64,
      /** @export */
      __syscall_newfstatat: ___syscall_newfstatat,
      /** @export */
      __syscall_openat: ___syscall_openat,
      /** @export */
      __syscall_rmdir: ___syscall_rmdir,
      /** @export */
      __syscall_stat64: ___syscall_stat64,
      /** @export */
      __syscall_unlinkat: ___syscall_unlinkat,
      /** @export */
      _abort_js: __abort_js,
      /** @export */
      _emscripten_memcpy_js: __emscripten_memcpy_js,
      /** @export */
      _emscripten_throw_longjmp: __emscripten_throw_longjmp,
      /** @export */
      _gmtime_js: __gmtime_js,
      /** @export */
      _localtime_js: __localtime_js,
      /** @export */
      _tzset_js: __tzset_js,
      /** @export */
      emscripten_date_now: _emscripten_date_now,
      /** @export */
      emscripten_resize_heap: _emscripten_resize_heap,
      /** @export */
      environ_get: _environ_get,
      /** @export */
      environ_sizes_get: _environ_sizes_get,
      /** @export */
      fd_close: _fd_close,
      /** @export */
      fd_read: _fd_read,
      /** @export */
      fd_seek: _fd_seek,
      /** @export */
      fd_sync: _fd_sync,
      /** @export */
      fd_write: _fd_write,
      /** @export */
      invoke_ii,
      /** @export */
      invoke_iii,
      /** @export */
      invoke_iiii,
      /** @export */
      invoke_iiiii,
      /** @export */
      invoke_v,
      /** @export */
      invoke_vi,
      /** @export */
      invoke_vii,
      /** @export */
      invoke_viii,
      /** @export */
      invoke_viiii,
      /** @export */
      invoke_viiiiiiiii
    };
    var wasmExports = createWasm();
    Module["_PDFiumExt_Init"] = createExportWrapper("PDFiumExt_Init", 0);
    Module["_FPDF_InitLibraryWithConfig"] = createExportWrapper("FPDF_InitLibraryWithConfig", 1);
    Module["_PDFiumExt_OpenFileWriter"] = createExportWrapper("PDFiumExt_OpenFileWriter", 0);
    Module["_PDFiumExt_GetFileWriterSize"] = createExportWrapper("PDFiumExt_GetFileWriterSize", 1);
    Module["_PDFiumExt_GetFileWriterData"] = createExportWrapper("PDFiumExt_GetFileWriterData", 3);
    Module["_PDFiumExt_CloseFileWriter"] = createExportWrapper("PDFiumExt_CloseFileWriter", 1);
    Module["_PDFiumExt_SaveAsCopy"] = createExportWrapper("PDFiumExt_SaveAsCopy", 2);
    Module["_FPDF_SaveAsCopy"] = createExportWrapper("FPDF_SaveAsCopy", 3);
    Module["_PDFiumExt_OpenFormFillInfo"] = createExportWrapper("PDFiumExt_OpenFormFillInfo", 0);
    Module["_PDFiumExt_CloseFormFillInfo"] = createExportWrapper("PDFiumExt_CloseFormFillInfo", 1);
    Module["_PDFiumExt_InitFormFillEnvironment"] = createExportWrapper("PDFiumExt_InitFormFillEnvironment", 2);
    Module["_FPDFDOC_InitFormFillEnvironment"] = createExportWrapper("FPDFDOC_InitFormFillEnvironment", 2);
    Module["_PDFiumExt_ExitFormFillEnvironment"] = createExportWrapper("PDFiumExt_ExitFormFillEnvironment", 1);
    Module["_FPDFDOC_ExitFormFillEnvironment"] = createExportWrapper("FPDFDOC_ExitFormFillEnvironment", 1);
    Module["_EPDFNamedDest_SetDest"] = createExportWrapper("EPDFNamedDest_SetDest", 3);
    Module["_EPDFNamedDest_Remove"] = createExportWrapper("EPDFNamedDest_Remove", 2);
    Module["_EPDFDest_CreateView"] = createExportWrapper("EPDFDest_CreateView", 4);
    Module["_EPDFDest_CreateXYZ"] = createExportWrapper("EPDFDest_CreateXYZ", 7);
    Module["_EPDFDest_CreateRemoteView"] = createExportWrapper("EPDFDest_CreateRemoteView", 5);
    Module["_EPDFDest_CreateRemoteXYZ"] = createExportWrapper("EPDFDest_CreateRemoteXYZ", 8);
    Module["_EPDFAction_CreateGoTo"] = createExportWrapper("EPDFAction_CreateGoTo", 2);
    Module["_EPDFAction_CreateGoToNamed"] = createExportWrapper("EPDFAction_CreateGoToNamed", 2);
    Module["_EPDFAction_CreateLaunch"] = createExportWrapper("EPDFAction_CreateLaunch", 2);
    Module["_EPDFAction_CreateRemoteGoToByName"] = createExportWrapper("EPDFAction_CreateRemoteGoToByName", 3);
    Module["_EPDFAction_CreateRemoteGoToDest"] = createExportWrapper("EPDFAction_CreateRemoteGoToDest", 3);
    Module["_EPDFAction_CreateURI"] = createExportWrapper("EPDFAction_CreateURI", 2);
    Module["_EPDFBookmark_Create"] = createExportWrapper("EPDFBookmark_Create", 2);
    Module["_EPDFBookmark_Delete"] = createExportWrapper("EPDFBookmark_Delete", 2);
    Module["_EPDFBookmark_AppendChild"] = createExportWrapper("EPDFBookmark_AppendChild", 3);
    Module["_EPDFBookmark_InsertAfter"] = createExportWrapper("EPDFBookmark_InsertAfter", 4);
    Module["_EPDFBookmark_Clear"] = createExportWrapper("EPDFBookmark_Clear", 1);
    Module["_EPDFBookmark_SetTitle"] = createExportWrapper("EPDFBookmark_SetTitle", 2);
    Module["_EPDFBookmark_SetDest"] = createExportWrapper("EPDFBookmark_SetDest", 3);
    Module["_EPDFBookmark_SetAction"] = createExportWrapper("EPDFBookmark_SetAction", 3);
    Module["_EPDFBookmark_ClearTarget"] = createExportWrapper("EPDFBookmark_ClearTarget", 1);
    Module["_EPDF_PNG_EncodeRGBA"] = createExportWrapper("EPDF_PNG_EncodeRGBA", 6);
    Module["_FPDFAnnot_IsSupportedSubtype"] = createExportWrapper("FPDFAnnot_IsSupportedSubtype", 1);
    Module["_FPDFPage_CreateAnnot"] = createExportWrapper("FPDFPage_CreateAnnot", 2);
    Module["_FPDFPage_GetAnnotCount"] = createExportWrapper("FPDFPage_GetAnnotCount", 1);
    Module["_FPDFPage_GetAnnot"] = createExportWrapper("FPDFPage_GetAnnot", 2);
    Module["_FPDFPage_GetAnnotIndex"] = createExportWrapper("FPDFPage_GetAnnotIndex", 2);
    Module["_FPDFPage_CloseAnnot"] = createExportWrapper("FPDFPage_CloseAnnot", 1);
    Module["_FPDFPage_RemoveAnnot"] = createExportWrapper("FPDFPage_RemoveAnnot", 2);
    Module["_FPDFAnnot_GetSubtype"] = createExportWrapper("FPDFAnnot_GetSubtype", 1);
    Module["_FPDFAnnot_IsObjectSupportedSubtype"] = createExportWrapper("FPDFAnnot_IsObjectSupportedSubtype", 1);
    Module["_FPDFAnnot_UpdateObject"] = createExportWrapper("FPDFAnnot_UpdateObject", 2);
    Module["_FPDFAnnot_AddInkStroke"] = createExportWrapper("FPDFAnnot_AddInkStroke", 3);
    Module["_FPDFAnnot_RemoveInkList"] = createExportWrapper("FPDFAnnot_RemoveInkList", 1);
    Module["_FPDFAnnot_AppendObject"] = createExportWrapper("FPDFAnnot_AppendObject", 2);
    Module["_FPDFAnnot_GetObjectCount"] = createExportWrapper("FPDFAnnot_GetObjectCount", 1);
    Module["_FPDFAnnot_GetObject"] = createExportWrapper("FPDFAnnot_GetObject", 2);
    Module["_FPDFAnnot_RemoveObject"] = createExportWrapper("FPDFAnnot_RemoveObject", 2);
    Module["_FPDFAnnot_SetColor"] = createExportWrapper("FPDFAnnot_SetColor", 6);
    Module["_FPDFAnnot_GetColor"] = createExportWrapper("FPDFAnnot_GetColor", 6);
    Module["_FPDFAnnot_HasAttachmentPoints"] = createExportWrapper("FPDFAnnot_HasAttachmentPoints", 1);
    Module["_FPDFAnnot_SetAttachmentPoints"] = createExportWrapper("FPDFAnnot_SetAttachmentPoints", 3);
    Module["_FPDFAnnot_AppendAttachmentPoints"] = createExportWrapper("FPDFAnnot_AppendAttachmentPoints", 2);
    Module["_FPDFAnnot_CountAttachmentPoints"] = createExportWrapper("FPDFAnnot_CountAttachmentPoints", 1);
    Module["_FPDFAnnot_GetAttachmentPoints"] = createExportWrapper("FPDFAnnot_GetAttachmentPoints", 3);
    Module["_FPDFAnnot_SetRect"] = createExportWrapper("FPDFAnnot_SetRect", 2);
    Module["_FPDFAnnot_GetRect"] = createExportWrapper("FPDFAnnot_GetRect", 2);
    Module["_FPDFAnnot_GetVertices"] = createExportWrapper("FPDFAnnot_GetVertices", 3);
    Module["_FPDFAnnot_GetInkListCount"] = createExportWrapper("FPDFAnnot_GetInkListCount", 1);
    Module["_FPDFAnnot_GetInkListPath"] = createExportWrapper("FPDFAnnot_GetInkListPath", 4);
    Module["_FPDFAnnot_GetLine"] = createExportWrapper("FPDFAnnot_GetLine", 3);
    Module["_FPDFAnnot_SetBorder"] = createExportWrapper("FPDFAnnot_SetBorder", 4);
    Module["_FPDFAnnot_GetBorder"] = createExportWrapper("FPDFAnnot_GetBorder", 4);
    Module["_FPDFAnnot_HasKey"] = createExportWrapper("FPDFAnnot_HasKey", 2);
    Module["_FPDFAnnot_GetValueType"] = createExportWrapper("FPDFAnnot_GetValueType", 2);
    Module["_FPDFAnnot_SetStringValue"] = createExportWrapper("FPDFAnnot_SetStringValue", 3);
    Module["_FPDFAnnot_GetStringValue"] = createExportWrapper("FPDFAnnot_GetStringValue", 4);
    Module["_FPDFAnnot_GetNumberValue"] = createExportWrapper("FPDFAnnot_GetNumberValue", 3);
    Module["_EPDFAnnot_SetNumberValue"] = createExportWrapper("EPDFAnnot_SetNumberValue", 3);
    Module["_FPDFAnnot_SetAP"] = createExportWrapper("FPDFAnnot_SetAP", 3);
    Module["_FPDFAnnot_GetAP"] = createExportWrapper("FPDFAnnot_GetAP", 4);
    Module["_FPDFAnnot_GetLinkedAnnot"] = createExportWrapper("FPDFAnnot_GetLinkedAnnot", 2);
    Module["_FPDFAnnot_GetFlags"] = createExportWrapper("FPDFAnnot_GetFlags", 1);
    Module["_FPDFAnnot_SetFlags"] = createExportWrapper("FPDFAnnot_SetFlags", 2);
    Module["_FPDFAnnot_GetFormFieldFlags"] = createExportWrapper("FPDFAnnot_GetFormFieldFlags", 2);
    Module["_FPDFAnnot_SetFormFieldFlags"] = createExportWrapper("FPDFAnnot_SetFormFieldFlags", 3);
    Module["_FPDFAnnot_GetFormFieldAtPoint"] = createExportWrapper("FPDFAnnot_GetFormFieldAtPoint", 3);
    Module["_FPDFAnnot_GetFormFieldName"] = createExportWrapper("FPDFAnnot_GetFormFieldName", 4);
    Module["_FPDFAnnot_GetFormFieldType"] = createExportWrapper("FPDFAnnot_GetFormFieldType", 2);
    Module["_FPDFAnnot_GetFormAdditionalActionJavaScript"] = createExportWrapper("FPDFAnnot_GetFormAdditionalActionJavaScript", 5);
    Module["_FPDFAnnot_GetFormFieldAlternateName"] = createExportWrapper("FPDFAnnot_GetFormFieldAlternateName", 4);
    Module["_FPDFAnnot_GetFormFieldValue"] = createExportWrapper("FPDFAnnot_GetFormFieldValue", 4);
    Module["_FPDFAnnot_GetOptionCount"] = createExportWrapper("FPDFAnnot_GetOptionCount", 2);
    Module["_FPDFAnnot_GetOptionLabel"] = createExportWrapper("FPDFAnnot_GetOptionLabel", 5);
    Module["_FPDFAnnot_IsOptionSelected"] = createExportWrapper("FPDFAnnot_IsOptionSelected", 3);
    Module["_FPDFAnnot_GetFontSize"] = createExportWrapper("FPDFAnnot_GetFontSize", 3);
    Module["_FPDFAnnot_SetFontColor"] = createExportWrapper("FPDFAnnot_SetFontColor", 5);
    Module["_FPDFAnnot_GetFontColor"] = createExportWrapper("FPDFAnnot_GetFontColor", 5);
    Module["_FPDFAnnot_IsChecked"] = createExportWrapper("FPDFAnnot_IsChecked", 2);
    Module["_FPDFAnnot_SetFocusableSubtypes"] = createExportWrapper("FPDFAnnot_SetFocusableSubtypes", 3);
    Module["_FPDFAnnot_GetFocusableSubtypesCount"] = createExportWrapper("FPDFAnnot_GetFocusableSubtypesCount", 1);
    Module["_FPDFAnnot_GetFocusableSubtypes"] = createExportWrapper("FPDFAnnot_GetFocusableSubtypes", 3);
    Module["_FPDFAnnot_GetLink"] = createExportWrapper("FPDFAnnot_GetLink", 1);
    Module["_FPDFAnnot_GetFormControlCount"] = createExportWrapper("FPDFAnnot_GetFormControlCount", 2);
    Module["_FPDFAnnot_GetFormControlIndex"] = createExportWrapper("FPDFAnnot_GetFormControlIndex", 2);
    Module["_FPDFAnnot_GetFormFieldExportValue"] = createExportWrapper("FPDFAnnot_GetFormFieldExportValue", 4);
    Module["_FPDFAnnot_SetURI"] = createExportWrapper("FPDFAnnot_SetURI", 2);
    Module["_EPDFAnnot_SetAction"] = createExportWrapper("EPDFAnnot_SetAction", 2);
    Module["_FPDFAnnot_GetFileAttachment"] = createExportWrapper("FPDFAnnot_GetFileAttachment", 1);
    Module["_FPDFAnnot_AddFileAttachment"] = createExportWrapper("FPDFAnnot_AddFileAttachment", 2);
    Module["_EPDFAnnot_SetColor"] = createExportWrapper("EPDFAnnot_SetColor", 5);
    Module["_EPDFAnnot_GetColor"] = createExportWrapper("EPDFAnnot_GetColor", 5);
    Module["_EPDFAnnot_ClearColor"] = createExportWrapper("EPDFAnnot_ClearColor", 2);
    Module["_EPDFAnnot_SetOpacity"] = createExportWrapper("EPDFAnnot_SetOpacity", 2);
    Module["_EPDFAnnot_GetOpacity"] = createExportWrapper("EPDFAnnot_GetOpacity", 2);
    Module["_EPDFAnnot_GetBorderEffect"] = createExportWrapper("EPDFAnnot_GetBorderEffect", 2);
    Module["_EPDFAnnot_SetBorderEffect"] = createExportWrapper("EPDFAnnot_SetBorderEffect", 2);
    Module["_EPDFAnnot_ClearBorderEffect"] = createExportWrapper("EPDFAnnot_ClearBorderEffect", 1);
    Module["_EPDFAnnot_GetRectangleDifferences"] = createExportWrapper("EPDFAnnot_GetRectangleDifferences", 5);
    Module["_EPDFAnnot_SetRectangleDifferences"] = createExportWrapper("EPDFAnnot_SetRectangleDifferences", 5);
    Module["_EPDFAnnot_ClearRectangleDifferences"] = createExportWrapper("EPDFAnnot_ClearRectangleDifferences", 1);
    Module["_EPDFAnnot_GetBorderDashPatternCount"] = createExportWrapper("EPDFAnnot_GetBorderDashPatternCount", 1);
    Module["_EPDFAnnot_GetBorderDashPattern"] = createExportWrapper("EPDFAnnot_GetBorderDashPattern", 3);
    Module["_EPDFAnnot_SetBorderDashPattern"] = createExportWrapper("EPDFAnnot_SetBorderDashPattern", 3);
    Module["_EPDFAnnot_GetBorderStyle"] = createExportWrapper("EPDFAnnot_GetBorderStyle", 2);
    Module["_EPDFAnnot_SetBorderStyle"] = createExportWrapper("EPDFAnnot_SetBorderStyle", 3);
    Module["_EPDFAnnot_GenerateAppearance"] = createExportWrapper("EPDFAnnot_GenerateAppearance", 1);
    Module["_EPDFAnnot_GenerateAppearanceWithBlend"] = createExportWrapper("EPDFAnnot_GenerateAppearanceWithBlend", 2);
    Module["_EPDFAnnot_GetBlendMode"] = createExportWrapper("EPDFAnnot_GetBlendMode", 1);
    Module["_EPDFAnnot_SetIntent"] = createExportWrapper("EPDFAnnot_SetIntent", 2);
    Module["_EPDFAnnot_GetIntent"] = createExportWrapper("EPDFAnnot_GetIntent", 3);
    Module["_EPDFAnnot_GetRichContent"] = createExportWrapper("EPDFAnnot_GetRichContent", 3);
    Module["_EPDFAnnot_SetLineEndings"] = createExportWrapper("EPDFAnnot_SetLineEndings", 3);
    Module["_EPDFAnnot_GetLineEndings"] = createExportWrapper("EPDFAnnot_GetLineEndings", 3);
    Module["_EPDFAnnot_SetVertices"] = createExportWrapper("EPDFAnnot_SetVertices", 3);
    Module["_EPDFAnnot_SetLine"] = createExportWrapper("EPDFAnnot_SetLine", 3);
    Module["_EPDFAnnot_SetDefaultAppearance"] = createExportWrapper("EPDFAnnot_SetDefaultAppearance", 6);
    Module["_EPDFAnnot_GetDefaultAppearance"] = createExportWrapper("EPDFAnnot_GetDefaultAppearance", 6);
    Module["_EPDFAnnot_SetTextAlignment"] = createExportWrapper("EPDFAnnot_SetTextAlignment", 2);
    Module["_EPDFAnnot_GetTextAlignment"] = createExportWrapper("EPDFAnnot_GetTextAlignment", 1);
    Module["_EPDFAnnot_SetVerticalAlignment"] = createExportWrapper("EPDFAnnot_SetVerticalAlignment", 2);
    Module["_EPDFAnnot_GetVerticalAlignment"] = createExportWrapper("EPDFAnnot_GetVerticalAlignment", 1);
    Module["_EPDFPage_GetAnnotByName"] = createExportWrapper("EPDFPage_GetAnnotByName", 2);
    Module["_EPDFPage_RemoveAnnotByName"] = createExportWrapper("EPDFPage_RemoveAnnotByName", 2);
    Module["_EPDFAnnot_SetLinkedAnnot"] = createExportWrapper("EPDFAnnot_SetLinkedAnnot", 3);
    Module["_EPDFPage_GetAnnotCountRaw"] = createExportWrapper("EPDFPage_GetAnnotCountRaw", 2);
    Module["_EPDFPage_GetAnnotRaw"] = createExportWrapper("EPDFPage_GetAnnotRaw", 3);
    Module["_EPDFPage_RemoveAnnotRaw"] = createExportWrapper("EPDFPage_RemoveAnnotRaw", 3);
    Module["_EPDFAnnot_SetName"] = createExportWrapper("EPDFAnnot_SetName", 2);
    Module["_EPDFAnnot_GetName"] = createExportWrapper("EPDFAnnot_GetName", 1);
    Module["_EPDFAnnot_UpdateAppearanceToRect"] = createExportWrapper("EPDFAnnot_UpdateAppearanceToRect", 2);
    Module["_EPDFPage_CreateAnnot"] = createExportWrapper("EPDFPage_CreateAnnot", 2);
    Module["_EPDFAnnot_SetRotate"] = createExportWrapper("EPDFAnnot_SetRotate", 2);
    Module["_EPDFAnnot_GetRotate"] = createExportWrapper("EPDFAnnot_GetRotate", 2);
    Module["_EPDFAnnot_GetReplyType"] = createExportWrapper("EPDFAnnot_GetReplyType", 1);
    Module["_EPDFAnnot_SetReplyType"] = createExportWrapper("EPDFAnnot_SetReplyType", 2);
    Module["_EPDFAnnot_SetOverlayText"] = createExportWrapper("EPDFAnnot_SetOverlayText", 2);
    Module["_EPDFAnnot_GetOverlayText"] = createExportWrapper("EPDFAnnot_GetOverlayText", 3);
    Module["_EPDFAnnot_SetOverlayTextRepeat"] = createExportWrapper("EPDFAnnot_SetOverlayTextRepeat", 2);
    Module["_EPDFAnnot_GetOverlayTextRepeat"] = createExportWrapper("EPDFAnnot_GetOverlayTextRepeat", 1);
    Module["_EPDFAnnot_ApplyRedaction"] = createExportWrapper("EPDFAnnot_ApplyRedaction", 2);
    Module["_EPDFPage_ApplyRedactions"] = createExportWrapper("EPDFPage_ApplyRedactions", 1);
    Module["_EPDFAnnot_Flatten"] = createExportWrapper("EPDFAnnot_Flatten", 2);
    Module["_EPDFAnnot_SetAppearanceFromPage"] = createExportWrapper("EPDFAnnot_SetAppearanceFromPage", 3);
    Module["_EPDFAnnot_ExportAppearanceAsDocument"] = createExportWrapper("EPDFAnnot_ExportAppearanceAsDocument", 1);
    Module["_EPDFAnnot_ExportMultipleAppearancesAsDocument"] = createExportWrapper("EPDFAnnot_ExportMultipleAppearancesAsDocument", 2);
    Module["_EPDFAnnot_SetExtendedRotation"] = createExportWrapper("EPDFAnnot_SetExtendedRotation", 2);
    Module["_EPDFAnnot_GetExtendedRotation"] = createExportWrapper("EPDFAnnot_GetExtendedRotation", 2);
    Module["_EPDFAnnot_SetUnrotatedRect"] = createExportWrapper("EPDFAnnot_SetUnrotatedRect", 2);
    Module["_EPDFAnnot_GetUnrotatedRect"] = createExportWrapper("EPDFAnnot_GetUnrotatedRect", 2);
    Module["_EPDFAnnot_GetRect"] = createExportWrapper("EPDFAnnot_GetRect", 2);
    Module["_EPDFAnnot_SetAPMatrix"] = createExportWrapper("EPDFAnnot_SetAPMatrix", 3);
    Module["_EPDFAnnot_GetAPMatrix"] = createExportWrapper("EPDFAnnot_GetAPMatrix", 3);
    Module["_EPDFAnnot_GetAvailableAppearanceModes"] = createExportWrapper("EPDFAnnot_GetAvailableAppearanceModes", 1);
    Module["_EPDFAnnot_HasAppearanceStream"] = createExportWrapper("EPDFAnnot_HasAppearanceStream", 2);
    Module["_EPDFAnnot_SetMKColor"] = createExportWrapper("EPDFAnnot_SetMKColor", 5);
    Module["_EPDFAnnot_GetMKColor"] = createExportWrapper("EPDFAnnot_GetMKColor", 5);
    Module["_EPDFAnnot_ClearMKColor"] = createExportWrapper("EPDFAnnot_ClearMKColor", 2);
    Module["_EPDFPage_CreateFormField"] = createExportWrapper("EPDFPage_CreateFormField", 4);
    Module["_EPDFAnnot_GenerateFormFieldAP"] = createExportWrapper("EPDFAnnot_GenerateFormFieldAP", 1);
    Module["_EPDFAnnot_GetButtonExportValue"] = createExportWrapper("EPDFAnnot_GetButtonExportValue", 3);
    Module["_EPDFAnnot_GetFormFieldRawValue"] = createExportWrapper("EPDFAnnot_GetFormFieldRawValue", 4);
    Module["_EPDFAnnot_SetFormFieldValue"] = createExportWrapper("EPDFAnnot_SetFormFieldValue", 3);
    Module["_EPDFAnnot_SetFormFieldName"] = createExportWrapper("EPDFAnnot_SetFormFieldName", 3);
    Module["_EPDFAnnot_GetFormFieldObjectNumber"] = createExportWrapper("EPDFAnnot_GetFormFieldObjectNumber", 2);
    Module["_EPDFAnnot_ShareFormField"] = createExportWrapper("EPDFAnnot_ShareFormField", 3);
    Module["_EPDFAnnot_GetCalloutLineCount"] = createExportWrapper("EPDFAnnot_GetCalloutLineCount", 1);
    Module["_EPDFAnnot_GetCalloutLine"] = createExportWrapper("EPDFAnnot_GetCalloutLine", 3);
    Module["_EPDFAnnot_SetCalloutLine"] = createExportWrapper("EPDFAnnot_SetCalloutLine", 3);
    Module["_EPDFAnnot_SetFormFieldOptions"] = createExportWrapper("EPDFAnnot_SetFormFieldOptions", 4);
    Module["_EPDFAnnot_GetObjectNumber"] = createExportWrapper("EPDFAnnot_GetObjectNumber", 1);
    Module["_EPDFPage_GetAnnotByObjectNumber"] = createExportWrapper("EPDFPage_GetAnnotByObjectNumber", 2);
    Module["_EPDFPage_RemoveAnnot"] = createExportWrapper("EPDFPage_RemoveAnnot", 2);
    Module["_EPDFPage_RemoveAnnotByObjectNumber"] = createExportWrapper("EPDFPage_RemoveAnnotByObjectNumber", 2);
    Module["_EPDFPage_MoveAnnots"] = createExportWrapper("EPDFPage_MoveAnnots", 4);
    Module["_FPDFDoc_GetAttachmentCount"] = createExportWrapper("FPDFDoc_GetAttachmentCount", 1);
    Module["_FPDFDoc_AddAttachment"] = createExportWrapper("FPDFDoc_AddAttachment", 2);
    Module["_FPDFDoc_GetAttachment"] = createExportWrapper("FPDFDoc_GetAttachment", 2);
    Module["_FPDFDoc_DeleteAttachment"] = createExportWrapper("FPDFDoc_DeleteAttachment", 2);
    Module["_FPDFAttachment_GetName"] = createExportWrapper("FPDFAttachment_GetName", 3);
    Module["_FPDFAttachment_HasKey"] = createExportWrapper("FPDFAttachment_HasKey", 2);
    Module["_FPDFAttachment_GetValueType"] = createExportWrapper("FPDFAttachment_GetValueType", 2);
    Module["_FPDFAttachment_SetStringValue"] = createExportWrapper("FPDFAttachment_SetStringValue", 3);
    Module["_FPDFAttachment_GetStringValue"] = createExportWrapper("FPDFAttachment_GetStringValue", 4);
    Module["_FPDFAttachment_SetFile"] = createExportWrapper("FPDFAttachment_SetFile", 4);
    Module["_FPDFAttachment_GetFile"] = createExportWrapper("FPDFAttachment_GetFile", 4);
    Module["_FPDFAttachment_GetSubtype"] = createExportWrapper("FPDFAttachment_GetSubtype", 3);
    Module["_EPDFAttachment_SetSubtype"] = createExportWrapper("EPDFAttachment_SetSubtype", 2);
    Module["_EPDFAttachment_SetDescription"] = createExportWrapper("EPDFAttachment_SetDescription", 2);
    Module["_EPDFAttachment_GetDescription"] = createExportWrapper("EPDFAttachment_GetDescription", 3);
    Module["_EPDFAttachment_GetIntegerValue"] = createExportWrapper("EPDFAttachment_GetIntegerValue", 3);
    Module["_FPDFCatalog_IsTagged"] = createExportWrapper("FPDFCatalog_IsTagged", 1);
    Module["_FPDFCatalog_GetLanguage"] = createExportWrapper("FPDFCatalog_GetLanguage", 3);
    Module["_FPDFCatalog_SetLanguage"] = createExportWrapper("FPDFCatalog_SetLanguage", 2);
    Module["_EPDFCatalog_GetLanguage"] = createExportWrapper("EPDFCatalog_GetLanguage", 3);
    Module["_FPDFAvail_Create"] = createExportWrapper("FPDFAvail_Create", 2);
    Module["_FPDFAvail_Destroy"] = createExportWrapper("FPDFAvail_Destroy", 1);
    Module["_FPDFAvail_IsDocAvail"] = createExportWrapper("FPDFAvail_IsDocAvail", 2);
    Module["_FPDFAvail_GetDocument"] = createExportWrapper("FPDFAvail_GetDocument", 2);
    Module["_FPDFAvail_GetFirstPageNum"] = createExportWrapper("FPDFAvail_GetFirstPageNum", 1);
    Module["_FPDFAvail_IsPageAvail"] = createExportWrapper("FPDFAvail_IsPageAvail", 3);
    Module["_FPDFAvail_IsFormAvail"] = createExportWrapper("FPDFAvail_IsFormAvail", 2);
    Module["_FPDFAvail_IsLinearized"] = createExportWrapper("FPDFAvail_IsLinearized", 1);
    Module["_FPDFBookmark_GetFirstChild"] = createExportWrapper("FPDFBookmark_GetFirstChild", 2);
    Module["_FPDFBookmark_GetNextSibling"] = createExportWrapper("FPDFBookmark_GetNextSibling", 2);
    Module["_FPDFBookmark_GetTitle"] = createExportWrapper("FPDFBookmark_GetTitle", 3);
    Module["_FPDFBookmark_GetCount"] = createExportWrapper("FPDFBookmark_GetCount", 1);
    Module["_FPDFBookmark_Find"] = createExportWrapper("FPDFBookmark_Find", 2);
    Module["_FPDFBookmark_GetDest"] = createExportWrapper("FPDFBookmark_GetDest", 2);
    Module["_FPDFBookmark_GetAction"] = createExportWrapper("FPDFBookmark_GetAction", 1);
    Module["_FPDFAction_GetType"] = createExportWrapper("FPDFAction_GetType", 1);
    Module["_FPDFAction_GetDest"] = createExportWrapper("FPDFAction_GetDest", 2);
    Module["_FPDFAction_GetFilePath"] = createExportWrapper("FPDFAction_GetFilePath", 3);
    Module["_FPDFAction_GetURIPath"] = createExportWrapper("FPDFAction_GetURIPath", 4);
    Module["_FPDFDest_GetDestPageIndex"] = createExportWrapper("FPDFDest_GetDestPageIndex", 2);
    Module["_FPDFDest_GetView"] = createExportWrapper("FPDFDest_GetView", 3);
    Module["_FPDFDest_GetLocationInPage"] = createExportWrapper("FPDFDest_GetLocationInPage", 7);
    Module["_FPDFLink_GetLinkAtPoint"] = createExportWrapper("FPDFLink_GetLinkAtPoint", 3);
    Module["_FPDFLink_GetLinkZOrderAtPoint"] = createExportWrapper("FPDFLink_GetLinkZOrderAtPoint", 3);
    Module["_FPDFLink_GetDest"] = createExportWrapper("FPDFLink_GetDest", 2);
    Module["_FPDFLink_GetAction"] = createExportWrapper("FPDFLink_GetAction", 1);
    Module["_FPDFLink_Enumerate"] = createExportWrapper("FPDFLink_Enumerate", 3);
    Module["_FPDFLink_GetAnnot"] = createExportWrapper("FPDFLink_GetAnnot", 2);
    Module["_FPDFLink_GetAnnotRect"] = createExportWrapper("FPDFLink_GetAnnotRect", 2);
    Module["_FPDFLink_CountQuadPoints"] = createExportWrapper("FPDFLink_CountQuadPoints", 1);
    Module["_FPDFLink_GetQuadPoints"] = createExportWrapper("FPDFLink_GetQuadPoints", 3);
    Module["_FPDF_GetPageAAction"] = createExportWrapper("FPDF_GetPageAAction", 2);
    Module["_FPDF_GetFileIdentifier"] = createExportWrapper("FPDF_GetFileIdentifier", 4);
    Module["_FPDF_GetMetaText"] = createExportWrapper("FPDF_GetMetaText", 4);
    Module["_FPDF_GetPageLabel"] = createExportWrapper("FPDF_GetPageLabel", 4);
    Module["_EPDF_SetMetaText"] = createExportWrapper("EPDF_SetMetaText", 3);
    Module["_EPDF_HasMetaText"] = createExportWrapper("EPDF_HasMetaText", 2);
    Module["_EPDF_GetMetaTrapped"] = createExportWrapper("EPDF_GetMetaTrapped", 1);
    Module["_EPDF_SetMetaTrapped"] = createExportWrapper("EPDF_SetMetaTrapped", 2);
    Module["_EPDF_GetMetaKeyCount"] = createExportWrapper("EPDF_GetMetaKeyCount", 2);
    Module["_EPDF_GetMetaKeyName"] = createExportWrapper("EPDF_GetMetaKeyName", 5);
    Module["_FPDFPageObj_NewImageObj"] = createExportWrapper("FPDFPageObj_NewImageObj", 1);
    Module["_FPDFImageObj_LoadJpegFile"] = createExportWrapper("FPDFImageObj_LoadJpegFile", 4);
    Module["_FPDFImageObj_LoadJpegFileInline"] = createExportWrapper("FPDFImageObj_LoadJpegFileInline", 4);
    Module["_FPDFImageObj_SetMatrix"] = createExportWrapper("FPDFImageObj_SetMatrix", 7);
    Module["_FPDFImageObj_SetBitmap"] = createExportWrapper("FPDFImageObj_SetBitmap", 4);
    Module["_FPDFImageObj_GetBitmap"] = createExportWrapper("FPDFImageObj_GetBitmap", 1);
    Module["_FPDFImageObj_GetRenderedBitmap"] = createExportWrapper("FPDFImageObj_GetRenderedBitmap", 3);
    Module["_FPDFImageObj_GetImageDataDecoded"] = createExportWrapper("FPDFImageObj_GetImageDataDecoded", 3);
    Module["_FPDFImageObj_GetImageDataRaw"] = createExportWrapper("FPDFImageObj_GetImageDataRaw", 3);
    Module["_FPDFImageObj_GetImageFilterCount"] = createExportWrapper("FPDFImageObj_GetImageFilterCount", 1);
    Module["_FPDFImageObj_GetImageFilter"] = createExportWrapper("FPDFImageObj_GetImageFilter", 4);
    Module["_FPDFImageObj_GetImageMetadata"] = createExportWrapper("FPDFImageObj_GetImageMetadata", 3);
    Module["_FPDFImageObj_GetImagePixelSize"] = createExportWrapper("FPDFImageObj_GetImagePixelSize", 3);
    Module["_FPDFImageObj_GetIccProfileDataDecoded"] = createExportWrapper("FPDFImageObj_GetIccProfileDataDecoded", 5);
    Module["_EPDFImageObj_SetPng"] = createExportWrapper("EPDFImageObj_SetPng", 5);
    Module["_EPDFImageObj_SetJpeg"] = createExportWrapper("EPDFImageObj_SetJpeg", 5);
    Module["_FPDF_CreateNewDocument"] = createExportWrapper("FPDF_CreateNewDocument", 0);
    Module["_FPDFPage_Delete"] = createExportWrapper("FPDFPage_Delete", 2);
    Module["_FPDF_MovePages"] = createExportWrapper("FPDF_MovePages", 4);
    Module["_FPDFPage_New"] = createExportWrapper("FPDFPage_New", 4);
    Module["_FPDFPage_GetRotation"] = createExportWrapper("FPDFPage_GetRotation", 1);
    Module["_FPDFPage_InsertObject"] = createExportWrapper("FPDFPage_InsertObject", 2);
    Module["_FPDFPage_InsertObjectAtIndex"] = createExportWrapper("FPDFPage_InsertObjectAtIndex", 3);
    Module["_FPDFPage_RemoveObject"] = createExportWrapper("FPDFPage_RemoveObject", 2);
    Module["_FPDFPage_CountObjects"] = createExportWrapper("FPDFPage_CountObjects", 1);
    Module["_FPDFPage_GetObject"] = createExportWrapper("FPDFPage_GetObject", 2);
    Module["_FPDFPage_HasTransparency"] = createExportWrapper("FPDFPage_HasTransparency", 1);
    Module["_FPDFPageObj_Destroy"] = createExportWrapper("FPDFPageObj_Destroy", 1);
    Module["_FPDFPageObj_GetMarkedContentID"] = createExportWrapper("FPDFPageObj_GetMarkedContentID", 1);
    Module["_FPDFPageObj_CountMarks"] = createExportWrapper("FPDFPageObj_CountMarks", 1);
    Module["_FPDFPageObj_GetMark"] = createExportWrapper("FPDFPageObj_GetMark", 2);
    Module["_FPDFPageObj_AddMark"] = createExportWrapper("FPDFPageObj_AddMark", 2);
    Module["_FPDFPageObj_RemoveMark"] = createExportWrapper("FPDFPageObj_RemoveMark", 2);
    Module["_FPDFPageObjMark_GetName"] = createExportWrapper("FPDFPageObjMark_GetName", 4);
    Module["_FPDFPageObjMark_CountParams"] = createExportWrapper("FPDFPageObjMark_CountParams", 1);
    Module["_FPDFPageObjMark_GetParamKey"] = createExportWrapper("FPDFPageObjMark_GetParamKey", 5);
    Module["_FPDFPageObjMark_GetParamValueType"] = createExportWrapper("FPDFPageObjMark_GetParamValueType", 2);
    Module["_FPDFPageObjMark_GetParamIntValue"] = createExportWrapper("FPDFPageObjMark_GetParamIntValue", 3);
    Module["_FPDFPageObjMark_GetParamFloatValue"] = createExportWrapper("FPDFPageObjMark_GetParamFloatValue", 3);
    Module["_FPDFPageObjMark_GetParamStringValue"] = createExportWrapper("FPDFPageObjMark_GetParamStringValue", 5);
    Module["_FPDFPageObjMark_GetParamBlobValue"] = createExportWrapper("FPDFPageObjMark_GetParamBlobValue", 5);
    Module["_FPDFPageObj_HasTransparency"] = createExportWrapper("FPDFPageObj_HasTransparency", 1);
    Module["_FPDFPageObjMark_SetIntParam"] = createExportWrapper("FPDFPageObjMark_SetIntParam", 5);
    Module["_FPDFPageObjMark_SetFloatParam"] = createExportWrapper("FPDFPageObjMark_SetFloatParam", 5);
    Module["_FPDFPageObjMark_SetStringParam"] = createExportWrapper("FPDFPageObjMark_SetStringParam", 5);
    Module["_FPDFPageObjMark_SetBlobParam"] = createExportWrapper("FPDFPageObjMark_SetBlobParam", 6);
    Module["_FPDFPageObjMark_RemoveParam"] = createExportWrapper("FPDFPageObjMark_RemoveParam", 3);
    Module["_FPDFPageObj_GetType"] = createExportWrapper("FPDFPageObj_GetType", 1);
    Module["_FPDFPageObj_GetIsActive"] = createExportWrapper("FPDFPageObj_GetIsActive", 2);
    Module["_FPDFPageObj_SetIsActive"] = createExportWrapper("FPDFPageObj_SetIsActive", 2);
    Module["_FPDFPage_GenerateContent"] = createExportWrapper("FPDFPage_GenerateContent", 1);
    Module["_FPDFPageObj_Transform"] = createExportWrapper("FPDFPageObj_Transform", 7);
    Module["_FPDFPageObj_TransformF"] = createExportWrapper("FPDFPageObj_TransformF", 2);
    Module["_FPDFPageObj_GetMatrix"] = createExportWrapper("FPDFPageObj_GetMatrix", 2);
    Module["_FPDFPageObj_SetMatrix"] = createExportWrapper("FPDFPageObj_SetMatrix", 2);
    Module["_FPDFPageObj_SetBlendMode"] = createExportWrapper("FPDFPageObj_SetBlendMode", 2);
    Module["_FPDFPage_TransformAnnots"] = createExportWrapper("FPDFPage_TransformAnnots", 7);
    Module["_FPDFPage_SetRotation"] = createExportWrapper("FPDFPage_SetRotation", 2);
    Module["_FPDFPageObj_SetFillColor"] = createExportWrapper("FPDFPageObj_SetFillColor", 5);
    Module["_FPDFPageObj_GetFillColor"] = createExportWrapper("FPDFPageObj_GetFillColor", 5);
    Module["_FPDFPageObj_GetBounds"] = createExportWrapper("FPDFPageObj_GetBounds", 5);
    Module["_FPDFPageObj_GetRotatedBounds"] = createExportWrapper("FPDFPageObj_GetRotatedBounds", 2);
    Module["_FPDFPageObj_SetStrokeColor"] = createExportWrapper("FPDFPageObj_SetStrokeColor", 5);
    Module["_FPDFPageObj_GetStrokeColor"] = createExportWrapper("FPDFPageObj_GetStrokeColor", 5);
    Module["_FPDFPageObj_SetStrokeWidth"] = createExportWrapper("FPDFPageObj_SetStrokeWidth", 2);
    Module["_FPDFPageObj_GetStrokeWidth"] = createExportWrapper("FPDFPageObj_GetStrokeWidth", 2);
    Module["_FPDFPageObj_GetLineJoin"] = createExportWrapper("FPDFPageObj_GetLineJoin", 1);
    Module["_FPDFPageObj_SetLineJoin"] = createExportWrapper("FPDFPageObj_SetLineJoin", 2);
    Module["_FPDFPageObj_GetLineCap"] = createExportWrapper("FPDFPageObj_GetLineCap", 1);
    Module["_FPDFPageObj_SetLineCap"] = createExportWrapper("FPDFPageObj_SetLineCap", 2);
    Module["_FPDFPageObj_GetDashPhase"] = createExportWrapper("FPDFPageObj_GetDashPhase", 2);
    Module["_FPDFPageObj_SetDashPhase"] = createExportWrapper("FPDFPageObj_SetDashPhase", 2);
    Module["_FPDFPageObj_GetDashCount"] = createExportWrapper("FPDFPageObj_GetDashCount", 1);
    Module["_FPDFPageObj_GetDashArray"] = createExportWrapper("FPDFPageObj_GetDashArray", 3);
    Module["_FPDFPageObj_SetDashArray"] = createExportWrapper("FPDFPageObj_SetDashArray", 4);
    Module["_FPDFFormObj_CountObjects"] = createExportWrapper("FPDFFormObj_CountObjects", 1);
    Module["_FPDFFormObj_GetObject"] = createExportWrapper("FPDFFormObj_GetObject", 2);
    Module["_FPDFFormObj_RemoveObject"] = createExportWrapper("FPDFFormObj_RemoveObject", 2);
    Module["_FPDFPageObj_CreateNewPath"] = createExportWrapper("FPDFPageObj_CreateNewPath", 2);
    Module["_FPDFPageObj_CreateNewRect"] = createExportWrapper("FPDFPageObj_CreateNewRect", 4);
    Module["_FPDFPath_CountSegments"] = createExportWrapper("FPDFPath_CountSegments", 1);
    Module["_FPDFPath_GetPathSegment"] = createExportWrapper("FPDFPath_GetPathSegment", 2);
    Module["_FPDFPath_MoveTo"] = createExportWrapper("FPDFPath_MoveTo", 3);
    Module["_FPDFPath_LineTo"] = createExportWrapper("FPDFPath_LineTo", 3);
    Module["_FPDFPath_BezierTo"] = createExportWrapper("FPDFPath_BezierTo", 7);
    Module["_FPDFPath_Close"] = createExportWrapper("FPDFPath_Close", 1);
    Module["_FPDFPath_SetDrawMode"] = createExportWrapper("FPDFPath_SetDrawMode", 3);
    Module["_FPDFPath_GetDrawMode"] = createExportWrapper("FPDFPath_GetDrawMode", 3);
    Module["_FPDFPathSegment_GetPoint"] = createExportWrapper("FPDFPathSegment_GetPoint", 3);
    Module["_FPDFPathSegment_GetType"] = createExportWrapper("FPDFPathSegment_GetType", 1);
    Module["_FPDFPathSegment_GetClose"] = createExportWrapper("FPDFPathSegment_GetClose", 1);
    Module["_FPDFPageObj_NewTextObj"] = createExportWrapper("FPDFPageObj_NewTextObj", 3);
    Module["_FPDFText_SetText"] = createExportWrapper("FPDFText_SetText", 2);
    Module["_FPDFText_SetCharcodes"] = createExportWrapper("FPDFText_SetCharcodes", 3);
    Module["_FPDFText_LoadFont"] = createExportWrapper("FPDFText_LoadFont", 5);
    Module["_FPDFText_LoadStandardFont"] = createExportWrapper("FPDFText_LoadStandardFont", 2);
    Module["_FPDFText_LoadCidType2Font"] = createExportWrapper("FPDFText_LoadCidType2Font", 6);
    Module["_FPDFTextObj_GetFontSize"] = createExportWrapper("FPDFTextObj_GetFontSize", 2);
    Module["_FPDFTextObj_GetText"] = createExportWrapper("FPDFTextObj_GetText", 4);
    Module["_FPDFTextObj_GetRenderedBitmap"] = createExportWrapper("FPDFTextObj_GetRenderedBitmap", 4);
    Module["_FPDFFont_Close"] = createExportWrapper("FPDFFont_Close", 1);
    Module["_FPDFPageObj_CreateTextObj"] = createExportWrapper("FPDFPageObj_CreateTextObj", 3);
    Module["_FPDFTextObj_GetTextRenderMode"] = createExportWrapper("FPDFTextObj_GetTextRenderMode", 1);
    Module["_FPDFTextObj_SetTextRenderMode"] = createExportWrapper("FPDFTextObj_SetTextRenderMode", 2);
    Module["_FPDFTextObj_GetFont"] = createExportWrapper("FPDFTextObj_GetFont", 1);
    Module["_FPDFFont_GetBaseFontName"] = createExportWrapper("FPDFFont_GetBaseFontName", 3);
    Module["_FPDFFont_GetFamilyName"] = createExportWrapper("FPDFFont_GetFamilyName", 3);
    Module["_FPDFFont_GetFontData"] = createExportWrapper("FPDFFont_GetFontData", 4);
    Module["_FPDFFont_GetIsEmbedded"] = createExportWrapper("FPDFFont_GetIsEmbedded", 1);
    Module["_FPDFFont_GetFlags"] = createExportWrapper("FPDFFont_GetFlags", 1);
    Module["_FPDFFont_GetWeight"] = createExportWrapper("FPDFFont_GetWeight", 1);
    Module["_FPDFFont_GetItalicAngle"] = createExportWrapper("FPDFFont_GetItalicAngle", 2);
    Module["_FPDFFont_GetAscent"] = createExportWrapper("FPDFFont_GetAscent", 3);
    Module["_FPDFFont_GetDescent"] = createExportWrapper("FPDFFont_GetDescent", 3);
    Module["_FPDFFont_GetGlyphWidth"] = createExportWrapper("FPDFFont_GetGlyphWidth", 4);
    Module["_FPDFFont_GetGlyphPath"] = createExportWrapper("FPDFFont_GetGlyphPath", 3);
    Module["_FPDFGlyphPath_CountGlyphSegments"] = createExportWrapper("FPDFGlyphPath_CountGlyphSegments", 1);
    Module["_FPDFGlyphPath_GetGlyphPathSegment"] = createExportWrapper("FPDFGlyphPath_GetGlyphPathSegment", 2);
    Module["_EPDFText_RedactInRect"] = createExportWrapper("EPDFText_RedactInRect", 4);
    Module["_EPDFText_RedactInQuads"] = createExportWrapper("EPDFText_RedactInQuads", 5);
    Module["_FPDFDoc_GetPageMode"] = createExportWrapper("FPDFDoc_GetPageMode", 1);
    Module["_FPDFPage_Flatten"] = createExportWrapper("FPDFPage_Flatten", 2);
    Module["_FPDFPage_HasFormFieldAtPoint"] = createExportWrapper("FPDFPage_HasFormFieldAtPoint", 4);
    Module["_FPDFPage_FormFieldZOrderAtPoint"] = createExportWrapper("FPDFPage_FormFieldZOrderAtPoint", 4);
    Module["_malloc"] = createExportWrapper("malloc", 1);
    Module["_free"] = createExportWrapper("free", 1);
    Module["_FORM_OnMouseMove"] = createExportWrapper("FORM_OnMouseMove", 5);
    Module["_FORM_OnMouseWheel"] = createExportWrapper("FORM_OnMouseWheel", 6);
    Module["_FORM_OnFocus"] = createExportWrapper("FORM_OnFocus", 5);
    Module["_FORM_OnLButtonDown"] = createExportWrapper("FORM_OnLButtonDown", 5);
    Module["_FORM_OnLButtonUp"] = createExportWrapper("FORM_OnLButtonUp", 5);
    Module["_FORM_OnLButtonDoubleClick"] = createExportWrapper("FORM_OnLButtonDoubleClick", 5);
    Module["_FORM_OnRButtonDown"] = createExportWrapper("FORM_OnRButtonDown", 5);
    Module["_FORM_OnRButtonUp"] = createExportWrapper("FORM_OnRButtonUp", 5);
    Module["_FORM_OnKeyDown"] = createExportWrapper("FORM_OnKeyDown", 4);
    Module["_FORM_OnKeyUp"] = createExportWrapper("FORM_OnKeyUp", 4);
    Module["_FORM_OnChar"] = createExportWrapper("FORM_OnChar", 4);
    Module["_FORM_GetFocusedText"] = createExportWrapper("FORM_GetFocusedText", 4);
    Module["_FORM_GetSelectedText"] = createExportWrapper("FORM_GetSelectedText", 4);
    Module["_FORM_ReplaceAndKeepSelection"] = createExportWrapper("FORM_ReplaceAndKeepSelection", 3);
    Module["_FORM_ReplaceSelection"] = createExportWrapper("FORM_ReplaceSelection", 3);
    Module["_FORM_SelectAllText"] = createExportWrapper("FORM_SelectAllText", 2);
    Module["_FORM_CanUndo"] = createExportWrapper("FORM_CanUndo", 2);
    Module["_FORM_CanRedo"] = createExportWrapper("FORM_CanRedo", 2);
    Module["_FORM_Undo"] = createExportWrapper("FORM_Undo", 2);
    Module["_FORM_Redo"] = createExportWrapper("FORM_Redo", 2);
    Module["_FORM_ForceToKillFocus"] = createExportWrapper("FORM_ForceToKillFocus", 1);
    Module["_FORM_GetFocusedAnnot"] = createExportWrapper("FORM_GetFocusedAnnot", 3);
    Module["_FORM_SetFocusedAnnot"] = createExportWrapper("FORM_SetFocusedAnnot", 2);
    Module["_FPDF_FFLDraw"] = createExportWrapper("FPDF_FFLDraw", 9);
    Module["_FPDF_SetFormFieldHighlightColor"] = createExportWrapper("FPDF_SetFormFieldHighlightColor", 3);
    Module["_FPDF_SetFormFieldHighlightAlpha"] = createExportWrapper("FPDF_SetFormFieldHighlightAlpha", 2);
    Module["_FPDF_RemoveFormFieldHighlight"] = createExportWrapper("FPDF_RemoveFormFieldHighlight", 1);
    Module["_FORM_OnAfterLoadPage"] = createExportWrapper("FORM_OnAfterLoadPage", 2);
    Module["_FORM_OnBeforeClosePage"] = createExportWrapper("FORM_OnBeforeClosePage", 2);
    Module["_FORM_DoDocumentJSAction"] = createExportWrapper("FORM_DoDocumentJSAction", 1);
    Module["_FORM_DoDocumentOpenAction"] = createExportWrapper("FORM_DoDocumentOpenAction", 1);
    Module["_FORM_DoDocumentAAction"] = createExportWrapper("FORM_DoDocumentAAction", 2);
    Module["_FORM_DoPageAAction"] = createExportWrapper("FORM_DoPageAAction", 3);
    Module["_FORM_SetIndexSelected"] = createExportWrapper("FORM_SetIndexSelected", 4);
    Module["_FORM_IsIndexSelected"] = createExportWrapper("FORM_IsIndexSelected", 3);
    Module["_FPDFDoc_GetJavaScriptActionCount"] = createExportWrapper("FPDFDoc_GetJavaScriptActionCount", 1);
    Module["_FPDFDoc_GetJavaScriptAction"] = createExportWrapper("FPDFDoc_GetJavaScriptAction", 2);
    Module["_FPDFDoc_CloseJavaScriptAction"] = createExportWrapper("FPDFDoc_CloseJavaScriptAction", 1);
    Module["_FPDFJavaScriptAction_GetName"] = createExportWrapper("FPDFJavaScriptAction_GetName", 3);
    Module["_FPDFJavaScriptAction_GetScript"] = createExportWrapper("FPDFJavaScriptAction_GetScript", 3);
    Module["_FPDF_ImportPagesByIndex"] = createExportWrapper("FPDF_ImportPagesByIndex", 5);
    Module["_FPDF_ImportPages"] = createExportWrapper("FPDF_ImportPages", 4);
    Module["_FPDF_ImportNPagesToOne"] = createExportWrapper("FPDF_ImportNPagesToOne", 5);
    Module["_FPDF_NewXObjectFromPage"] = createExportWrapper("FPDF_NewXObjectFromPage", 3);
    Module["_FPDF_CloseXObject"] = createExportWrapper("FPDF_CloseXObject", 1);
    Module["_FPDF_NewFormObjectFromXObject"] = createExportWrapper("FPDF_NewFormObjectFromXObject", 1);
    Module["_FPDF_CopyViewerPreferences"] = createExportWrapper("FPDF_CopyViewerPreferences", 2);
    Module["_FPDF_RenderPageBitmapWithColorScheme_Start"] = createExportWrapper("FPDF_RenderPageBitmapWithColorScheme_Start", 10);
    Module["_FPDF_RenderPageBitmap_Start"] = createExportWrapper("FPDF_RenderPageBitmap_Start", 9);
    Module["_FPDF_RenderPage_Continue"] = createExportWrapper("FPDF_RenderPage_Continue", 2);
    Module["_FPDF_RenderPage_Close"] = createExportWrapper("FPDF_RenderPage_Close", 1);
    Module["_FPDF_SaveWithVersion"] = createExportWrapper("FPDF_SaveWithVersion", 4);
    Module["_FPDFText_GetCharIndexFromTextIndex"] = createExportWrapper("FPDFText_GetCharIndexFromTextIndex", 2);
    Module["_FPDFText_GetTextIndexFromCharIndex"] = createExportWrapper("FPDFText_GetTextIndexFromCharIndex", 2);
    Module["_FPDF_GetSignatureCount"] = createExportWrapper("FPDF_GetSignatureCount", 1);
    Module["_FPDF_GetSignatureObject"] = createExportWrapper("FPDF_GetSignatureObject", 2);
    Module["_FPDFSignatureObj_GetContents"] = createExportWrapper("FPDFSignatureObj_GetContents", 3);
    Module["_FPDFSignatureObj_GetByteRange"] = createExportWrapper("FPDFSignatureObj_GetByteRange", 3);
    Module["_FPDFSignatureObj_GetSubFilter"] = createExportWrapper("FPDFSignatureObj_GetSubFilter", 3);
    Module["_FPDFSignatureObj_GetReason"] = createExportWrapper("FPDFSignatureObj_GetReason", 3);
    Module["_FPDFSignatureObj_GetTime"] = createExportWrapper("FPDFSignatureObj_GetTime", 3);
    Module["_FPDFSignatureObj_GetDocMDPPermission"] = createExportWrapper("FPDFSignatureObj_GetDocMDPPermission", 1);
    Module["_FPDF_StructTree_GetForPage"] = createExportWrapper("FPDF_StructTree_GetForPage", 1);
    Module["_FPDF_StructTree_Close"] = createExportWrapper("FPDF_StructTree_Close", 1);
    Module["_FPDF_StructTree_CountChildren"] = createExportWrapper("FPDF_StructTree_CountChildren", 1);
    Module["_FPDF_StructTree_GetChildAtIndex"] = createExportWrapper("FPDF_StructTree_GetChildAtIndex", 2);
    Module["_FPDF_StructElement_GetAltText"] = createExportWrapper("FPDF_StructElement_GetAltText", 3);
    Module["_FPDF_StructElement_GetActualText"] = createExportWrapper("FPDF_StructElement_GetActualText", 3);
    Module["_FPDF_StructElement_GetID"] = createExportWrapper("FPDF_StructElement_GetID", 3);
    Module["_FPDF_StructElement_GetLang"] = createExportWrapper("FPDF_StructElement_GetLang", 3);
    Module["_FPDF_StructElement_GetAttributeCount"] = createExportWrapper("FPDF_StructElement_GetAttributeCount", 1);
    Module["_FPDF_StructElement_GetAttributeAtIndex"] = createExportWrapper("FPDF_StructElement_GetAttributeAtIndex", 2);
    Module["_FPDF_StructElement_GetStringAttribute"] = createExportWrapper("FPDF_StructElement_GetStringAttribute", 4);
    Module["_FPDF_StructElement_GetMarkedContentID"] = createExportWrapper("FPDF_StructElement_GetMarkedContentID", 1);
    Module["_FPDF_StructElement_GetType"] = createExportWrapper("FPDF_StructElement_GetType", 3);
    Module["_FPDF_StructElement_GetObjType"] = createExportWrapper("FPDF_StructElement_GetObjType", 3);
    Module["_FPDF_StructElement_GetTitle"] = createExportWrapper("FPDF_StructElement_GetTitle", 3);
    Module["_FPDF_StructElement_CountChildren"] = createExportWrapper("FPDF_StructElement_CountChildren", 1);
    Module["_FPDF_StructElement_GetChildAtIndex"] = createExportWrapper("FPDF_StructElement_GetChildAtIndex", 2);
    Module["_FPDF_StructElement_GetChildMarkedContentID"] = createExportWrapper("FPDF_StructElement_GetChildMarkedContentID", 2);
    Module["_FPDF_StructElement_GetParent"] = createExportWrapper("FPDF_StructElement_GetParent", 1);
    Module["_FPDF_StructElement_Attr_GetCount"] = createExportWrapper("FPDF_StructElement_Attr_GetCount", 1);
    Module["_FPDF_StructElement_Attr_GetName"] = createExportWrapper("FPDF_StructElement_Attr_GetName", 5);
    Module["_FPDF_StructElement_Attr_GetValue"] = createExportWrapper("FPDF_StructElement_Attr_GetValue", 2);
    Module["_FPDF_StructElement_Attr_GetType"] = createExportWrapper("FPDF_StructElement_Attr_GetType", 1);
    Module["_FPDF_StructElement_Attr_GetBooleanValue"] = createExportWrapper("FPDF_StructElement_Attr_GetBooleanValue", 2);
    Module["_FPDF_StructElement_Attr_GetNumberValue"] = createExportWrapper("FPDF_StructElement_Attr_GetNumberValue", 2);
    Module["_FPDF_StructElement_Attr_GetStringValue"] = createExportWrapper("FPDF_StructElement_Attr_GetStringValue", 4);
    Module["_FPDF_StructElement_Attr_GetBlobValue"] = createExportWrapper("FPDF_StructElement_Attr_GetBlobValue", 4);
    Module["_FPDF_StructElement_Attr_CountChildren"] = createExportWrapper("FPDF_StructElement_Attr_CountChildren", 1);
    Module["_FPDF_StructElement_Attr_GetChildAtIndex"] = createExportWrapper("FPDF_StructElement_Attr_GetChildAtIndex", 2);
    Module["_FPDF_StructElement_GetMarkedContentIdCount"] = createExportWrapper("FPDF_StructElement_GetMarkedContentIdCount", 1);
    Module["_FPDF_StructElement_GetMarkedContentIdAtIndex"] = createExportWrapper("FPDF_StructElement_GetMarkedContentIdAtIndex", 2);
    Module["_FPDF_AddInstalledFont"] = createExportWrapper("FPDF_AddInstalledFont", 3);
    Module["_FPDF_SetSystemFontInfo"] = createExportWrapper("FPDF_SetSystemFontInfo", 1);
    Module["_FPDF_GetDefaultTTFMap"] = createExportWrapper("FPDF_GetDefaultTTFMap", 0);
    Module["_FPDF_GetDefaultTTFMapCount"] = createExportWrapper("FPDF_GetDefaultTTFMapCount", 0);
    Module["_FPDF_GetDefaultTTFMapEntry"] = createExportWrapper("FPDF_GetDefaultTTFMapEntry", 1);
    Module["_FPDF_GetDefaultSystemFontInfo"] = createExportWrapper("FPDF_GetDefaultSystemFontInfo", 0);
    Module["_FPDF_FreeDefaultSystemFontInfo"] = createExportWrapper("FPDF_FreeDefaultSystemFontInfo", 1);
    Module["_FPDFText_LoadPage"] = createExportWrapper("FPDFText_LoadPage", 1);
    Module["_FPDFText_ClosePage"] = createExportWrapper("FPDFText_ClosePage", 1);
    Module["_FPDFText_CountChars"] = createExportWrapper("FPDFText_CountChars", 1);
    Module["_FPDFText_GetUnicode"] = createExportWrapper("FPDFText_GetUnicode", 2);
    Module["_FPDFText_GetTextObject"] = createExportWrapper("FPDFText_GetTextObject", 2);
    Module["_FPDFText_IsGenerated"] = createExportWrapper("FPDFText_IsGenerated", 2);
    Module["_FPDFText_IsHyphen"] = createExportWrapper("FPDFText_IsHyphen", 2);
    Module["_FPDFText_HasUnicodeMapError"] = createExportWrapper("FPDFText_HasUnicodeMapError", 2);
    Module["_FPDFText_GetFontSize"] = createExportWrapper("FPDFText_GetFontSize", 2);
    Module["_FPDFText_GetFontInfo"] = createExportWrapper("FPDFText_GetFontInfo", 5);
    Module["_FPDFText_GetFontWeight"] = createExportWrapper("FPDFText_GetFontWeight", 2);
    Module["_FPDFText_GetFillColor"] = createExportWrapper("FPDFText_GetFillColor", 6);
    Module["_FPDFText_GetStrokeColor"] = createExportWrapper("FPDFText_GetStrokeColor", 6);
    Module["_FPDFText_GetCharAngle"] = createExportWrapper("FPDFText_GetCharAngle", 2);
    Module["_FPDFText_GetCharBox"] = createExportWrapper("FPDFText_GetCharBox", 6);
    Module["_FPDFText_GetLooseCharBox"] = createExportWrapper("FPDFText_GetLooseCharBox", 3);
    Module["_FPDFText_GetMatrix"] = createExportWrapper("FPDFText_GetMatrix", 3);
    Module["_FPDFText_GetCharOrigin"] = createExportWrapper("FPDFText_GetCharOrigin", 4);
    Module["_FPDFText_GetCharIndexAtPos"] = createExportWrapper("FPDFText_GetCharIndexAtPos", 5);
    Module["_FPDFText_GetText"] = createExportWrapper("FPDFText_GetText", 4);
    Module["_FPDFText_CountRects"] = createExportWrapper("FPDFText_CountRects", 3);
    Module["_FPDFText_GetRect"] = createExportWrapper("FPDFText_GetRect", 6);
    Module["_FPDFText_GetBoundedText"] = createExportWrapper("FPDFText_GetBoundedText", 7);
    Module["_FPDFText_FindStart"] = createExportWrapper("FPDFText_FindStart", 4);
    Module["_FPDFText_FindNext"] = createExportWrapper("FPDFText_FindNext", 1);
    Module["_FPDFText_FindPrev"] = createExportWrapper("FPDFText_FindPrev", 1);
    Module["_FPDFText_GetSchResultIndex"] = createExportWrapper("FPDFText_GetSchResultIndex", 1);
    Module["_FPDFText_GetSchCount"] = createExportWrapper("FPDFText_GetSchCount", 1);
    Module["_FPDFText_FindClose"] = createExportWrapper("FPDFText_FindClose", 1);
    Module["_FPDFLink_LoadWebLinks"] = createExportWrapper("FPDFLink_LoadWebLinks", 1);
    Module["_FPDFLink_CountWebLinks"] = createExportWrapper("FPDFLink_CountWebLinks", 1);
    Module["_FPDFLink_GetURL"] = createExportWrapper("FPDFLink_GetURL", 4);
    Module["_FPDFLink_CountRects"] = createExportWrapper("FPDFLink_CountRects", 2);
    Module["_FPDFLink_GetRect"] = createExportWrapper("FPDFLink_GetRect", 7);
    Module["_FPDFLink_GetTextRange"] = createExportWrapper("FPDFLink_GetTextRange", 4);
    Module["_FPDFLink_CloseWebLinks"] = createExportWrapper("FPDFLink_CloseWebLinks", 1);
    Module["_FPDFPage_GetDecodedThumbnailData"] = createExportWrapper("FPDFPage_GetDecodedThumbnailData", 3);
    Module["_FPDFPage_GetRawThumbnailData"] = createExportWrapper("FPDFPage_GetRawThumbnailData", 3);
    Module["_FPDFPage_GetThumbnailAsBitmap"] = createExportWrapper("FPDFPage_GetThumbnailAsBitmap", 1);
    Module["_FPDFPage_SetMediaBox"] = createExportWrapper("FPDFPage_SetMediaBox", 5);
    Module["_FPDFPage_SetCropBox"] = createExportWrapper("FPDFPage_SetCropBox", 5);
    Module["_FPDFPage_SetBleedBox"] = createExportWrapper("FPDFPage_SetBleedBox", 5);
    Module["_FPDFPage_SetTrimBox"] = createExportWrapper("FPDFPage_SetTrimBox", 5);
    Module["_FPDFPage_SetArtBox"] = createExportWrapper("FPDFPage_SetArtBox", 5);
    Module["_FPDFPage_GetMediaBox"] = createExportWrapper("FPDFPage_GetMediaBox", 5);
    Module["_FPDFPage_GetCropBox"] = createExportWrapper("FPDFPage_GetCropBox", 5);
    Module["_FPDFPage_GetBleedBox"] = createExportWrapper("FPDFPage_GetBleedBox", 5);
    Module["_FPDFPage_GetTrimBox"] = createExportWrapper("FPDFPage_GetTrimBox", 5);
    Module["_FPDFPage_GetArtBox"] = createExportWrapper("FPDFPage_GetArtBox", 5);
    Module["_FPDFPage_TransFormWithClip"] = createExportWrapper("FPDFPage_TransFormWithClip", 3);
    Module["_FPDFPageObj_TransformClipPath"] = createExportWrapper("FPDFPageObj_TransformClipPath", 7);
    Module["_FPDFPageObj_GetClipPath"] = createExportWrapper("FPDFPageObj_GetClipPath", 1);
    Module["_FPDFClipPath_CountPaths"] = createExportWrapper("FPDFClipPath_CountPaths", 1);
    Module["_FPDFClipPath_CountPathSegments"] = createExportWrapper("FPDFClipPath_CountPathSegments", 2);
    Module["_FPDFClipPath_GetPathSegment"] = createExportWrapper("FPDFClipPath_GetPathSegment", 3);
    Module["_FPDF_CreateClipPath"] = createExportWrapper("FPDF_CreateClipPath", 4);
    Module["_FPDF_DestroyClipPath"] = createExportWrapper("FPDF_DestroyClipPath", 1);
    Module["_FPDFPage_InsertClipPath"] = createExportWrapper("FPDFPage_InsertClipPath", 2);
    Module["_FPDF_InitLibrary"] = createExportWrapper("FPDF_InitLibrary", 0);
    Module["_FPDF_DestroyLibrary"] = createExportWrapper("FPDF_DestroyLibrary", 0);
    Module["_FPDF_SetSandBoxPolicy"] = createExportWrapper("FPDF_SetSandBoxPolicy", 2);
    Module["_FPDF_LoadDocument"] = createExportWrapper("FPDF_LoadDocument", 2);
    Module["_FPDF_GetFormType"] = createExportWrapper("FPDF_GetFormType", 1);
    Module["_FPDF_LoadXFA"] = createExportWrapper("FPDF_LoadXFA", 1);
    Module["_FPDF_LoadMemDocument"] = createExportWrapper("FPDF_LoadMemDocument", 3);
    Module["_FPDF_LoadMemDocument64"] = createExportWrapper("FPDF_LoadMemDocument64", 3);
    Module["_FPDF_LoadCustomDocument"] = createExportWrapper("FPDF_LoadCustomDocument", 2);
    Module["_FPDF_GetFileVersion"] = createExportWrapper("FPDF_GetFileVersion", 2);
    Module["_FPDF_DocumentHasValidCrossReferenceTable"] = createExportWrapper("FPDF_DocumentHasValidCrossReferenceTable", 1);
    Module["_FPDF_GetDocPermissions"] = createExportWrapper("FPDF_GetDocPermissions", 1);
    Module["_FPDF_GetDocUserPermissions"] = createExportWrapper("FPDF_GetDocUserPermissions", 1);
    Module["_FPDF_GetSecurityHandlerRevision"] = createExportWrapper("FPDF_GetSecurityHandlerRevision", 1);
    Module["_EPDF_SetEncryption"] = createExportWrapper("EPDF_SetEncryption", 4);
    Module["_EPDF_RemoveEncryption"] = createExportWrapper("EPDF_RemoveEncryption", 1);
    Module["_EPDF_UnlockOwnerPermissions"] = createExportWrapper("EPDF_UnlockOwnerPermissions", 2);
    Module["_EPDF_IsEncrypted"] = createExportWrapper("EPDF_IsEncrypted", 1);
    Module["_EPDF_IsOwnerUnlocked"] = createExportWrapper("EPDF_IsOwnerUnlocked", 1);
    Module["_FPDF_GetPageCount"] = createExportWrapper("FPDF_GetPageCount", 1);
    Module["_FPDF_LoadPage"] = createExportWrapper("FPDF_LoadPage", 2);
    Module["_EPDFDoc_LoadPageByObjectNumber"] = createExportWrapper("EPDFDoc_LoadPageByObjectNumber", 2);
    Module["_EPDFDoc_GetPageObjectNumberByIndex"] = createExportWrapper("EPDFDoc_GetPageObjectNumberByIndex", 2);
    Module["_EPDFPage_GetObjectNumber"] = createExportWrapper("EPDFPage_GetObjectNumber", 1);
    Module["_FPDF_GetPageWidthF"] = createExportWrapper("FPDF_GetPageWidthF", 1);
    Module["_FPDF_GetPageWidth"] = createExportWrapper("FPDF_GetPageWidth", 1);
    Module["_FPDF_GetPageHeightF"] = createExportWrapper("FPDF_GetPageHeightF", 1);
    Module["_FPDF_GetPageHeight"] = createExportWrapper("FPDF_GetPageHeight", 1);
    Module["_FPDF_GetPageBoundingBox"] = createExportWrapper("FPDF_GetPageBoundingBox", 2);
    Module["_FPDF_RenderPageBitmap"] = createExportWrapper("FPDF_RenderPageBitmap", 8);
    Module["_FPDF_RenderPageBitmapWithMatrix"] = createExportWrapper("FPDF_RenderPageBitmapWithMatrix", 5);
    Module["_EPDF_RenderAnnotBitmap"] = createExportWrapper("EPDF_RenderAnnotBitmap", 6);
    Module["_EPDF_RenderAnnotBitmapUnrotated"] = createExportWrapper("EPDF_RenderAnnotBitmapUnrotated", 6);
    Module["_FPDF_ClosePage"] = createExportWrapper("FPDF_ClosePage", 1);
    Module["_FPDF_CloseDocument"] = createExportWrapper("FPDF_CloseDocument", 1);
    Module["_FPDF_GetLastError"] = createExportWrapper("FPDF_GetLastError", 0);
    Module["_FPDF_DeviceToPage"] = createExportWrapper("FPDF_DeviceToPage", 10);
    Module["_FPDF_PageToDevice"] = createExportWrapper("FPDF_PageToDevice", 10);
    Module["_FPDFBitmap_Create"] = createExportWrapper("FPDFBitmap_Create", 3);
    Module["_FPDFBitmap_CreateEx"] = createExportWrapper("FPDFBitmap_CreateEx", 5);
    Module["_FPDFBitmap_GetFormat"] = createExportWrapper("FPDFBitmap_GetFormat", 1);
    Module["_FPDFBitmap_FillRect"] = createExportWrapper("FPDFBitmap_FillRect", 6);
    Module["_FPDFBitmap_GetBuffer"] = createExportWrapper("FPDFBitmap_GetBuffer", 1);
    Module["_FPDFBitmap_GetWidth"] = createExportWrapper("FPDFBitmap_GetWidth", 1);
    Module["_FPDFBitmap_GetHeight"] = createExportWrapper("FPDFBitmap_GetHeight", 1);
    Module["_FPDFBitmap_GetStride"] = createExportWrapper("FPDFBitmap_GetStride", 1);
    Module["_FPDFBitmap_Destroy"] = createExportWrapper("FPDFBitmap_Destroy", 1);
    Module["_FPDF_GetPageSizeByIndexF"] = createExportWrapper("FPDF_GetPageSizeByIndexF", 3);
    Module["_EPDF_GetPageRotationByIndex"] = createExportWrapper("EPDF_GetPageRotationByIndex", 2);
    Module["_EPDF_GetPageBoxByIndex"] = createExportWrapper("EPDF_GetPageBoxByIndex", 4);
    Module["_EPDF_GetPageSizeByIndexNormalized"] = createExportWrapper("EPDF_GetPageSizeByIndexNormalized", 3);
    Module["_EPDF_LoadPageNormalized"] = createExportWrapper("EPDF_LoadPageNormalized", 3);
    Module["_FPDF_GetPageSizeByIndex"] = createExportWrapper("FPDF_GetPageSizeByIndex", 4);
    Module["_FPDF_VIEWERREF_GetPrintScaling"] = createExportWrapper("FPDF_VIEWERREF_GetPrintScaling", 1);
    Module["_FPDF_VIEWERREF_GetNumCopies"] = createExportWrapper("FPDF_VIEWERREF_GetNumCopies", 1);
    Module["_FPDF_VIEWERREF_GetPrintPageRange"] = createExportWrapper("FPDF_VIEWERREF_GetPrintPageRange", 1);
    Module["_FPDF_VIEWERREF_GetPrintPageRangeCount"] = createExportWrapper("FPDF_VIEWERREF_GetPrintPageRangeCount", 1);
    Module["_FPDF_VIEWERREF_GetPrintPageRangeElement"] = createExportWrapper("FPDF_VIEWERREF_GetPrintPageRangeElement", 2);
    Module["_FPDF_VIEWERREF_GetDuplex"] = createExportWrapper("FPDF_VIEWERREF_GetDuplex", 1);
    Module["_FPDF_VIEWERREF_GetName"] = createExportWrapper("FPDF_VIEWERREF_GetName", 4);
    Module["_FPDF_CountNamedDests"] = createExportWrapper("FPDF_CountNamedDests", 1);
    Module["_FPDF_GetNamedDestByName"] = createExportWrapper("FPDF_GetNamedDestByName", 2);
    Module["_FPDF_GetNamedDest"] = createExportWrapper("FPDF_GetNamedDest", 4);
    Module["_FPDF_GetXFAPacketCount"] = createExportWrapper("FPDF_GetXFAPacketCount", 1);
    Module["_FPDF_GetXFAPacketName"] = createExportWrapper("FPDF_GetXFAPacketName", 4);
    Module["_FPDF_GetXFAPacketContent"] = createExportWrapper("FPDF_GetXFAPacketContent", 5);
    Module["_FPDF_GetTrailerEnds"] = createExportWrapper("FPDF_GetTrailerEnds", 3);
    var _strerror = createExportWrapper("strerror", 1);
    var _fflush = createExportWrapper("fflush", 1);
    var _emscripten_builtin_memalign = createExportWrapper("emscripten_builtin_memalign", 2);
    var _setThrew = createExportWrapper("setThrew", 2);
    var _emscripten_stack_init = () => (_emscripten_stack_init = wasmExports["emscripten_stack_init"])();
    var _emscripten_stack_get_end = () => (_emscripten_stack_get_end = wasmExports["emscripten_stack_get_end"])();
    var __emscripten_stack_restore = (a0) => (__emscripten_stack_restore = wasmExports["_emscripten_stack_restore"])(a0);
    var __emscripten_stack_alloc = (a0) => (__emscripten_stack_alloc = wasmExports["_emscripten_stack_alloc"])(a0);
    var _emscripten_stack_get_current = () => (_emscripten_stack_get_current = wasmExports["emscripten_stack_get_current"])();
    Module["dynCall_j"] = createExportWrapper("dynCall_j", 1);
    Module["dynCall_ji"] = createExportWrapper("dynCall_ji", 2);
    Module["dynCall_iiij"] = createExportWrapper("dynCall_iiij", 5);
    Module["dynCall_jji"] = createExportWrapper("dynCall_jji", 4);
    Module["dynCall_iji"] = createExportWrapper("dynCall_iji", 4);
    Module["dynCall_viijii"] = createExportWrapper("dynCall_viijii", 7);
    Module["dynCall_jij"] = createExportWrapper("dynCall_jij", 4);
    Module["dynCall_iij"] = createExportWrapper("dynCall_iij", 4);
    Module["dynCall_iiji"] = createExportWrapper("dynCall_iiji", 5);
    Module["dynCall_jiji"] = createExportWrapper("dynCall_jiji", 5);
    Module["dynCall_iiiiij"] = createExportWrapper("dynCall_iiiiij", 7);
    Module["dynCall_iiiiijj"] = createExportWrapper("dynCall_iiiiijj", 9);
    Module["dynCall_iiiiiijj"] = createExportWrapper("dynCall_iiiiiijj", 10);
    Module["dynCall_viji"] = createExportWrapper("dynCall_viji", 5);
    function invoke_viii(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_ii(index, a1) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_iii(index, a1, a2) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_iiii(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_iiiii(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_vii(index, a1, a2) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_vi(index, a1) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_v(index) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)();
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_viiii(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    function invoke_viiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew(1, 0);
      }
    }
    Module["wasmExports"] = wasmExports;
    Module["ccall"] = ccall;
    Module["cwrap"] = cwrap;
    Module["addFunction"] = addFunction;
    Module["removeFunction"] = removeFunction;
    Module["setValue"] = setValue;
    Module["getValue"] = getValue;
    Module["UTF8ToString"] = UTF8ToString;
    Module["stringToUTF8"] = stringToUTF8;
    Module["UTF16ToString"] = UTF16ToString;
    Module["stringToUTF16"] = stringToUTF16;
    var missingLibrarySymbols = [
      "writeI53ToI64",
      "writeI53ToI64Clamped",
      "writeI53ToI64Signaling",
      "writeI53ToU64Clamped",
      "writeI53ToU64Signaling",
      "readI53FromI64",
      "readI53FromU64",
      "convertI32PairToI53",
      "convertU32PairToI53",
      "getTempRet0",
      "setTempRet0",
      "exitJS",
      "inetPton4",
      "inetNtop4",
      "inetPton6",
      "inetNtop6",
      "readSockaddr",
      "writeSockaddr",
      "emscriptenLog",
      "readEmAsmArgs",
      "jstoi_q",
      "listenOnce",
      "autoResumeAudioContext",
      "dynCallLegacy",
      "getDynCaller",
      "dynCall",
      "handleException",
      "keepRuntimeAlive",
      "runtimeKeepalivePush",
      "runtimeKeepalivePop",
      "callUserCallback",
      "maybeExit",
      "asmjsMangle",
      "HandleAllocator",
      "getNativeTypeSize",
      "STACK_SIZE",
      "STACK_ALIGN",
      "POINTER_SIZE",
      "ASSERTIONS",
      "reallyNegative",
      "unSign",
      "strLen",
      "reSign",
      "formatString",
      "intArrayToString",
      "AsciiToString",
      "lengthBytesUTF16",
      "UTF32ToString",
      "stringToUTF32",
      "lengthBytesUTF32",
      "stringToNewUTF8",
      "registerKeyEventCallback",
      "maybeCStringToJsString",
      "findEventTarget",
      "getBoundingClientRect",
      "fillMouseEventData",
      "registerMouseEventCallback",
      "registerWheelEventCallback",
      "registerUiEventCallback",
      "registerFocusEventCallback",
      "fillDeviceOrientationEventData",
      "registerDeviceOrientationEventCallback",
      "fillDeviceMotionEventData",
      "registerDeviceMotionEventCallback",
      "screenOrientation",
      "fillOrientationChangeEventData",
      "registerOrientationChangeEventCallback",
      "fillFullscreenChangeEventData",
      "registerFullscreenChangeEventCallback",
      "JSEvents_requestFullscreen",
      "JSEvents_resizeCanvasForFullscreen",
      "registerRestoreOldStyle",
      "hideEverythingExceptGivenElement",
      "restoreHiddenElements",
      "setLetterbox",
      "softFullscreenResizeWebGLRenderTarget",
      "doRequestFullscreen",
      "fillPointerlockChangeEventData",
      "registerPointerlockChangeEventCallback",
      "registerPointerlockErrorEventCallback",
      "requestPointerLock",
      "fillVisibilityChangeEventData",
      "registerVisibilityChangeEventCallback",
      "registerTouchEventCallback",
      "fillGamepadEventData",
      "registerGamepadEventCallback",
      "registerBeforeUnloadEventCallback",
      "fillBatteryEventData",
      "battery",
      "registerBatteryEventCallback",
      "setCanvasElementSize",
      "getCanvasElementSize",
      "jsStackTrace",
      "getCallstack",
      "convertPCtoSourceLocation",
      "checkWasiClock",
      "wasiRightsToMuslOFlags",
      "wasiOFlagsToMuslOFlags",
      "createDyncallWrapper",
      "safeSetTimeout",
      "setImmediateWrapped",
      "clearImmediateWrapped",
      "polyfillSetImmediate",
      "registerPostMainLoop",
      "registerPreMainLoop",
      "getPromise",
      "makePromise",
      "idsToPromises",
      "makePromiseCallback",
      "ExceptionInfo",
      "findMatchingCatch",
      "Browser_asyncPrepareDataCounter",
      "safeRequestAnimationFrame",
      "arraySum",
      "addDays",
      "getSocketFromFD",
      "getSocketAddress",
      "FS_unlink",
      "FS_mkdirTree",
      "_setNetworkCallback",
      "heapObjectForWebGLType",
      "toTypedArrayIndex",
      "webgl_enable_ANGLE_instanced_arrays",
      "webgl_enable_OES_vertex_array_object",
      "webgl_enable_WEBGL_draw_buffers",
      "webgl_enable_WEBGL_multi_draw",
      "webgl_enable_EXT_polygon_offset_clamp",
      "webgl_enable_EXT_clip_control",
      "webgl_enable_WEBGL_polygon_mode",
      "emscriptenWebGLGet",
      "computeUnpackAlignedImageSize",
      "colorChannelsInGlTextureFormat",
      "emscriptenWebGLGetTexPixelData",
      "emscriptenWebGLGetUniform",
      "webglGetUniformLocation",
      "webglPrepareUniformLocationsBeforeFirstUse",
      "webglGetLeftBracePos",
      "emscriptenWebGLGetVertexAttrib",
      "__glGetActiveAttribOrUniform",
      "writeGLArray",
      "registerWebGlEventCallback",
      "runAndAbortIfError",
      "ALLOC_NORMAL",
      "ALLOC_STACK",
      "allocate",
      "writeStringToMemory",
      "writeAsciiToMemory",
      "setErrNo",
      "demangle",
      "stackTrace"
    ];
    missingLibrarySymbols.forEach(missingLibrarySymbol);
    var unexportedSymbols = [
      "run",
      "addOnPreRun",
      "addOnInit",
      "addOnPreMain",
      "addOnExit",
      "addOnPostRun",
      "addRunDependency",
      "removeRunDependency",
      "out",
      "err",
      "callMain",
      "abort",
      "wasmMemory",
      "writeStackCookie",
      "checkStackCookie",
      "convertI32PairToI53Checked",
      "stackSave",
      "stackRestore",
      "stackAlloc",
      "ptrToString",
      "zeroMemory",
      "getHeapMax",
      "growMemory",
      "ENV",
      "ERRNO_CODES",
      "strError",
      "DNS",
      "Protocols",
      "Sockets",
      "initRandomFill",
      "randomFill",
      "timers",
      "warnOnce",
      "readEmAsmArgsArray",
      "jstoi_s",
      "getExecutableName",
      "asyncLoad",
      "alignMemory",
      "mmapAlloc",
      "wasmTable",
      "noExitRuntime",
      "getCFunc",
      "uleb128Encode",
      "sigToWasmTypes",
      "generateFuncType",
      "convertJsFunctionToWasm",
      "freeTableIndexes",
      "functionsInTableMap",
      "getEmptyTableSlot",
      "updateTableMap",
      "getFunctionAddress",
      "PATH",
      "PATH_FS",
      "UTF8Decoder",
      "UTF8ArrayToString",
      "stringToUTF8Array",
      "lengthBytesUTF8",
      "intArrayFromString",
      "stringToAscii",
      "UTF16Decoder",
      "stringToUTF8OnStack",
      "writeArrayToMemory",
      "JSEvents",
      "specialHTMLTargets",
      "findCanvasEventTarget",
      "currentFullscreenStrategy",
      "restoreOldWindowedStyle",
      "UNWIND_CACHE",
      "ExitStatus",
      "getEnvStrings",
      "doReadv",
      "doWritev",
      "promiseMap",
      "uncaughtExceptionCount",
      "exceptionLast",
      "exceptionCaught",
      "Browser",
      "getPreloadedImageData__data",
      "wget",
      "MONTH_DAYS_REGULAR",
      "MONTH_DAYS_LEAP",
      "MONTH_DAYS_REGULAR_CUMULATIVE",
      "MONTH_DAYS_LEAP_CUMULATIVE",
      "isLeapYear",
      "ydayFromDate",
      "SYSCALLS",
      "preloadPlugins",
      "FS_createPreloadedFile",
      "FS_modeStringToFlags",
      "FS_getMode",
      "FS_stdin_getChar_buffer",
      "FS_stdin_getChar",
      "FS_createPath",
      "FS_createDevice",
      "FS_readFile",
      "FS",
      "FS_createDataFile",
      "FS_createLazyFile",
      "MEMFS",
      "TTY",
      "PIPEFS",
      "SOCKFS",
      "tempFixedLengthArray",
      "miniTempWebGLFloatBuffers",
      "miniTempWebGLIntBuffers",
      "GL",
      "AL",
      "GLUT",
      "EGL",
      "GLEW",
      "IDBStore",
      "SDL",
      "SDL_gfx",
      "allocateUTF8",
      "allocateUTF8OnStack",
      "print",
      "printErr"
    ];
    unexportedSymbols.forEach(unexportedRuntimeSymbol);
    var calledRun;
    var calledPrerun;
    dependenciesFulfilled = function runCaller() {
      if (!calledRun) run();
      if (!calledRun) dependenciesFulfilled = runCaller;
    };
    function stackCheckInit() {
      _emscripten_stack_init();
      writeStackCookie();
    }
    function run() {
      if (runDependencies > 0) {
        return;
      }
      stackCheckInit();
      if (!calledPrerun) {
        calledPrerun = 1;
        preRun();
        if (runDependencies > 0) {
          return;
        }
      }
      function doRun() {
        var _a;
        if (calledRun) return;
        calledRun = 1;
        Module["calledRun"] = 1;
        if (ABORT) return;
        initRuntime();
        readyPromiseResolve(Module);
        (_a = Module["onRuntimeInitialized"]) == null ? void 0 : _a.call(Module);
        assert(!Module["_main"], 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]');
        postRun();
      }
      if (Module["setStatus"]) {
        Module["setStatus"]("Running...");
        setTimeout(() => {
          setTimeout(() => Module["setStatus"](""), 1);
          doRun();
        }, 1);
      } else {
        doRun();
      }
      checkStackCookie();
    }
    if (Module["preInit"]) {
      if (typeof Module["preInit"] == "function") Module["preInit"] = [Module["preInit"]];
      while (Module["preInit"].length > 0) {
        Module["preInit"].pop()();
      }
    }
    run();
    moduleRtn = readyPromise;
    for (const prop of Object.keys(Module)) {
      if (!(prop in moduleArg)) {
        Object.defineProperty(moduleArg, prop, {
          configurable: true,
          get() {
            abort(\`Access to module property ('\${prop}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.\`);
          }
        });
      }
    }
    return moduleRtn;
  });
})();
const functions = {
  EPDF_GetMetaKeyCount: [["number", "boolean"], "number"],
  EPDF_GetMetaKeyName: [["number", "number", "boolean", "number", "number"], "number"],
  EPDF_GetMetaTrapped: [["number"], "number"],
  EPDF_GetPageBoxByIndex: [["number", "number", "number", "number"], "boolean"],
  EPDF_GetPageRotationByIndex: [["number", "number"], "number"],
  EPDF_GetPageSizeByIndexNormalized: [["number", "number", "number"], "boolean"],
  EPDF_HasMetaText: [["number", "string"], "boolean"],
  EPDF_IsEncrypted: [["number"], "boolean"],
  EPDF_IsOwnerUnlocked: [["number"], "boolean"],
  EPDF_LoadPageNormalized: [["number", "number", "number"], "number"],
  EPDF_PNG_EncodeRGBA: [["number", "number", "number", "number", "number", "number"], "number"],
  EPDF_RemoveEncryption: [["number"], "boolean"],
  EPDF_RenderAnnotBitmap: [["number", "number", "number", "number", "number", "number"], "boolean"],
  EPDF_RenderAnnotBitmapUnrotated: [["number", "number", "number", "number", "number", "number"], "boolean"],
  EPDF_SetEncryption: [["number", "string", "string", "number"], "boolean"],
  EPDF_SetMetaText: [["number", "string", "number"], "boolean"],
  EPDF_SetMetaTrapped: [["number", "number"], "boolean"],
  EPDF_UnlockOwnerPermissions: [["number", "string"], "boolean"],
  EPDFAction_CreateGoTo: [["number", "number"], "number"],
  EPDFAction_CreateGoToNamed: [["number", "string"], "number"],
  EPDFAction_CreateLaunch: [["number", "number"], "number"],
  EPDFAction_CreateRemoteGoToByName: [["number", "number", "number"], "number"],
  EPDFAction_CreateRemoteGoToDest: [["number", "number", "number"], "number"],
  EPDFAction_CreateURI: [["number", "string"], "number"],
  EPDFAnnot_ApplyRedaction: [["number", "number"], "boolean"],
  EPDFAnnot_ClearBorderEffect: [["number"], "boolean"],
  EPDFAnnot_ClearColor: [["number", "number"], "boolean"],
  EPDFAnnot_ClearMKColor: [["number", "number"], "boolean"],
  EPDFAnnot_ClearRectangleDifferences: [["number"], "boolean"],
  EPDFAnnot_ExportAppearanceAsDocument: [["number"], "number"],
  EPDFAnnot_ExportMultipleAppearancesAsDocument: [["number", "number"], "number"],
  EPDFAnnot_Flatten: [["number", "number"], "boolean"],
  EPDFAnnot_GenerateAppearance: [["number"], "boolean"],
  EPDFAnnot_GenerateAppearanceWithBlend: [["number", "number"], "boolean"],
  EPDFAnnot_GenerateFormFieldAP: [["number"], "boolean"],
  EPDFAnnot_GetAPMatrix: [["number", "number", "number"], "boolean"],
  EPDFAnnot_GetAvailableAppearanceModes: [["number"], "number"],
  EPDFAnnot_GetBlendMode: [["number"], "number"],
  EPDFAnnot_GetBorderDashPattern: [["number", "number", "number"], "boolean"],
  EPDFAnnot_GetBorderDashPatternCount: [["number"], "number"],
  EPDFAnnot_GetBorderEffect: [["number", "number"], "boolean"],
  EPDFAnnot_GetBorderStyle: [["number", "number"], "number"],
  EPDFAnnot_GetButtonExportValue: [["number", "number", "number"], "number"],
  EPDFAnnot_GetCalloutLine: [["number", "number", "number"], "number"],
  EPDFAnnot_GetCalloutLineCount: [["number"], "number"],
  EPDFAnnot_GetColor: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_GetDefaultAppearance: [["number", "number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_GetExtendedRotation: [["number", "number"], "boolean"],
  EPDFAnnot_GetFormFieldObjectNumber: [["number", "number"], "number"],
  EPDFAnnot_GetFormFieldRawValue: [["number", "number", "number", "number"], "number"],
  EPDFAnnot_GetIntent: [["number", "number", "number"], "number"],
  EPDFAnnot_GetLineEndings: [["number", "number", "number"], "boolean"],
  EPDFAnnot_GetMKColor: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_GetName: [["number"], "number"],
  EPDFAnnot_GetObjectNumber: [["number"], "number"],
  EPDFAnnot_GetOpacity: [["number", "number"], "boolean"],
  EPDFAnnot_GetOverlayText: [["number", "number", "number"], "number"],
  EPDFAnnot_GetOverlayTextRepeat: [["number"], "boolean"],
  EPDFAnnot_GetRect: [["number", "number"], "boolean"],
  EPDFAnnot_GetRectangleDifferences: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_GetReplyType: [["number"], "number"],
  EPDFAnnot_GetRichContent: [["number", "number", "number"], "number"],
  EPDFAnnot_GetRotate: [["number", "number"], "boolean"],
  EPDFAnnot_GetTextAlignment: [["number"], "number"],
  EPDFAnnot_GetUnrotatedRect: [["number", "number"], "boolean"],
  EPDFAnnot_GetVerticalAlignment: [["number"], "number"],
  EPDFAnnot_HasAppearanceStream: [["number", "number"], "boolean"],
  EPDFAnnot_SetAction: [["number", "number"], "boolean"],
  EPDFAnnot_SetAPMatrix: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetAppearanceFromPage: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetBorderDashPattern: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetBorderEffect: [["number", "number"], "boolean"],
  EPDFAnnot_SetBorderStyle: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetCalloutLine: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetColor: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_SetDefaultAppearance: [["number", "number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_SetExtendedRotation: [["number", "number"], "boolean"],
  EPDFAnnot_SetFormFieldName: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetFormFieldOptions: [["number", "number", "number", "number"], "boolean"],
  EPDFAnnot_SetFormFieldValue: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetIntent: [["number", "string"], "boolean"],
  EPDFAnnot_SetLine: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetLineEndings: [["number", "number", "number"], "boolean"],
  EPDFAnnot_SetLinkedAnnot: [["number", "string", "number"], "boolean"],
  EPDFAnnot_SetMKColor: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_SetName: [["number", "number"], "boolean"],
  EPDFAnnot_SetNumberValue: [["number", "string", "number"], "boolean"],
  EPDFAnnot_SetOpacity: [["number", "number"], "boolean"],
  EPDFAnnot_SetOverlayText: [["number", "number"], "boolean"],
  EPDFAnnot_SetOverlayTextRepeat: [["number", "boolean"], "boolean"],
  EPDFAnnot_SetRectangleDifferences: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFAnnot_SetReplyType: [["number", "number"], "boolean"],
  EPDFAnnot_SetRotate: [["number", "number"], "boolean"],
  EPDFAnnot_SetTextAlignment: [["number", "number"], "boolean"],
  EPDFAnnot_SetUnrotatedRect: [["number", "number"], "boolean"],
  EPDFAnnot_SetVerticalAlignment: [["number", "number"], "boolean"],
  EPDFAnnot_SetVertices: [["number", "number", "number"], "boolean"],
  EPDFAnnot_ShareFormField: [["number", "number", "number"], "boolean"],
  EPDFAnnot_UpdateAppearanceToRect: [["number", "number"], "boolean"],
  EPDFAttachment_GetDescription: [["number", "number", "number"], "number"],
  EPDFAttachment_GetIntegerValue: [["number", "string", "number"], "boolean"],
  EPDFAttachment_SetDescription: [["number", "number"], "boolean"],
  EPDFAttachment_SetSubtype: [["number", "string"], "boolean"],
  EPDFBookmark_AppendChild: [["number", "number", "number"], "number"],
  EPDFBookmark_Clear: [["number"], "boolean"],
  EPDFBookmark_ClearTarget: [["number"], "boolean"],
  EPDFBookmark_Create: [["number", "number"], "number"],
  EPDFBookmark_Delete: [["number", "number"], "boolean"],
  EPDFBookmark_InsertAfter: [["number", "number", "number", "number"], "number"],
  EPDFBookmark_SetAction: [["number", "number", "number"], "boolean"],
  EPDFBookmark_SetDest: [["number", "number", "number"], "boolean"],
  EPDFBookmark_SetTitle: [["number", "number"], "boolean"],
  EPDFCatalog_GetLanguage: [["number", "number", "number"], "number"],
  EPDFDest_CreateRemoteView: [["number", "number", "number", "number", "number"], "number"],
  EPDFDest_CreateRemoteXYZ: [["number", "number", "boolean", "number", "boolean", "number", "boolean", "number"], "number"],
  EPDFDest_CreateView: [["number", "number", "number", "number"], "number"],
  EPDFDest_CreateXYZ: [["number", "boolean", "number", "boolean", "number", "boolean", "number"], "number"],
  EPDFDoc_GetPageObjectNumberByIndex: [["number", "number"], "number"],
  EPDFDoc_LoadPageByObjectNumber: [["number", "number"], "number"],
  EPDFImageObj_SetJpeg: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFImageObj_SetPng: [["number", "number", "number", "number", "number"], "boolean"],
  EPDFNamedDest_Remove: [["number", "string"], "boolean"],
  EPDFNamedDest_SetDest: [["number", "string", "number"], "boolean"],
  EPDFPage_ApplyRedactions: [["number"], "boolean"],
  EPDFPage_CreateAnnot: [["number", "number"], "number"],
  EPDFPage_CreateFormField: [["number", "number", "number", "number"], "number"],
  EPDFPage_GetAnnotByName: [["number", "number"], "number"],
  EPDFPage_GetAnnotByObjectNumber: [["number", "number"], "number"],
  EPDFPage_GetAnnotCountRaw: [["number", "number"], "number"],
  EPDFPage_GetAnnotRaw: [["number", "number", "number"], "number"],
  EPDFPage_GetObjectNumber: [["number"], "number"],
  EPDFPage_MoveAnnots: [["number", "number", "number", "number"], "boolean"],
  EPDFPage_RemoveAnnot: [["number", "number"], "boolean"],
  EPDFPage_RemoveAnnotByName: [["number", "number"], "boolean"],
  EPDFPage_RemoveAnnotByObjectNumber: [["number", "number"], "boolean"],
  EPDFPage_RemoveAnnotRaw: [["number", "number", "number"], "boolean"],
  EPDFText_RedactInQuads: [["number", "number", "number", "boolean", "boolean"], "boolean"],
  EPDFText_RedactInRect: [["number", "number", "boolean", "boolean"], "boolean"],
  FORM_CanRedo: [["number", "number"], "boolean"],
  FORM_CanUndo: [["number", "number"], "boolean"],
  FORM_DoDocumentAAction: [["number", "number"], null],
  FORM_DoDocumentJSAction: [["number"], null],
  FORM_DoDocumentOpenAction: [["number"], null],
  FORM_DoPageAAction: [["number", "number", "number"], null],
  FORM_ForceToKillFocus: [["number"], "boolean"],
  FORM_GetFocusedAnnot: [["number", "number", "number"], "boolean"],
  FORM_GetFocusedText: [["number", "number", "number", "number"], "number"],
  FORM_GetSelectedText: [["number", "number", "number", "number"], "number"],
  FORM_IsIndexSelected: [["number", "number", "number"], "boolean"],
  FORM_OnAfterLoadPage: [["number", "number"], null],
  FORM_OnBeforeClosePage: [["number", "number"], null],
  FORM_OnChar: [["number", "number", "number", "number"], "boolean"],
  FORM_OnFocus: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_OnKeyDown: [["number", "number", "number", "number"], "boolean"],
  FORM_OnKeyUp: [["number", "number", "number", "number"], "boolean"],
  FORM_OnLButtonDoubleClick: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_OnLButtonDown: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_OnLButtonUp: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_OnMouseMove: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_OnMouseWheel: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FORM_OnRButtonDown: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_OnRButtonUp: [["number", "number", "number", "number", "number"], "boolean"],
  FORM_Redo: [["number", "number"], "boolean"],
  FORM_ReplaceAndKeepSelection: [["number", "number", "number"], null],
  FORM_ReplaceSelection: [["number", "number", "number"], null],
  FORM_SelectAllText: [["number", "number"], "boolean"],
  FORM_SetFocusedAnnot: [["number", "number"], "boolean"],
  FORM_SetIndexSelected: [["number", "number", "number", "boolean"], "boolean"],
  FORM_Undo: [["number", "number"], "boolean"],
  FPDF_AddInstalledFont: [["number", "number", "number"], null],
  FPDF_CloseDocument: [["number"], null],
  FPDF_ClosePage: [["number"], null],
  FPDF_CloseXObject: [["number"], null],
  FPDF_CopyViewerPreferences: [["number", "number"], "boolean"],
  FPDF_CountNamedDests: [["number"], "number"],
  FPDF_CreateClipPath: [["number", "number", "number", "number"], "number"],
  FPDF_CreateNewDocument: [[], "number"],
  FPDF_DestroyClipPath: [["number"], null],
  FPDF_DestroyLibrary: [[], null],
  FPDF_DeviceToPage: [["number", "number", "number", "number", "number", "number", "number", "number", "number", "number"], "boolean"],
  FPDF_DocumentHasValidCrossReferenceTable: [["number"], "boolean"],
  FPDF_FFLDraw: [["number", "number", "number", "number", "number", "number", "number", "number", "number"], null],
  FPDF_FreeDefaultSystemFontInfo: [["number"], null],
  FPDF_GetDefaultSystemFontInfo: [[], "number"],
  FPDF_GetDefaultTTFMap: [[], "number"],
  FPDF_GetDefaultTTFMapCount: [[], "number"],
  FPDF_GetDefaultTTFMapEntry: [["number"], "number"],
  FPDF_GetDocPermissions: [["number"], "number"],
  FPDF_GetDocUserPermissions: [["number"], "number"],
  FPDF_GetFileIdentifier: [["number", "number", "number", "number"], "number"],
  FPDF_GetFileVersion: [["number", "number"], "boolean"],
  FPDF_GetFormType: [["number"], "number"],
  FPDF_GetLastError: [[], "number"],
  FPDF_GetMetaText: [["number", "string", "number", "number"], "number"],
  FPDF_GetNamedDest: [["number", "number", "number", "number"], "number"],
  FPDF_GetNamedDestByName: [["number", "string"], "number"],
  FPDF_GetPageAAction: [["number", "number"], "number"],
  FPDF_GetPageBoundingBox: [["number", "number"], "boolean"],
  FPDF_GetPageCount: [["number"], "number"],
  FPDF_GetPageHeight: [["number"], "number"],
  FPDF_GetPageHeightF: [["number"], "number"],
  FPDF_GetPageLabel: [["number", "number", "number", "number"], "number"],
  FPDF_GetPageSizeByIndex: [["number", "number", "number", "number"], "number"],
  FPDF_GetPageSizeByIndexF: [["number", "number", "number"], "boolean"],
  FPDF_GetPageWidth: [["number"], "number"],
  FPDF_GetPageWidthF: [["number"], "number"],
  FPDF_GetSecurityHandlerRevision: [["number"], "number"],
  FPDF_GetSignatureCount: [["number"], "number"],
  FPDF_GetSignatureObject: [["number", "number"], "number"],
  FPDF_GetTrailerEnds: [["number", "number", "number"], "number"],
  FPDF_GetXFAPacketContent: [["number", "number", "number", "number", "number"], "boolean"],
  FPDF_GetXFAPacketCount: [["number"], "number"],
  FPDF_GetXFAPacketName: [["number", "number", "number", "number"], "number"],
  FPDF_ImportNPagesToOne: [["number", "number", "number", "number", "number"], "number"],
  FPDF_ImportPages: [["number", "number", "string", "number"], "boolean"],
  FPDF_ImportPagesByIndex: [["number", "number", "number", "number", "number"], "boolean"],
  FPDF_InitLibrary: [[], null],
  FPDF_InitLibraryWithConfig: [["number"], null],
  FPDF_LoadCustomDocument: [["number", "string"], "number"],
  FPDF_LoadDocument: [["number", "string"], "number"],
  FPDF_LoadMemDocument: [["number", "number", "string"], "number"],
  FPDF_LoadMemDocument64: [["number", "number", "string"], "number"],
  FPDF_LoadPage: [["number", "number"], "number"],
  FPDF_LoadXFA: [["number"], "boolean"],
  FPDF_MovePages: [["number", "number", "number", "number"], "boolean"],
  FPDF_NewFormObjectFromXObject: [["number"], "number"],
  FPDF_NewXObjectFromPage: [["number", "number", "number"], "number"],
  FPDF_PageToDevice: [["number", "number", "number", "number", "number", "number", "number", "number", "number", "number"], "boolean"],
  FPDF_RemoveFormFieldHighlight: [["number"], null],
  FPDF_RenderPage_Close: [["number"], null],
  FPDF_RenderPage_Continue: [["number", "number"], "number"],
  FPDF_RenderPageBitmap: [["number", "number", "number", "number", "number", "number", "number", "number"], null],
  FPDF_RenderPageBitmap_Start: [["number", "number", "number", "number", "number", "number", "number", "number", "number"], "number"],
  FPDF_RenderPageBitmapWithColorScheme_Start: [["number", "number", "number", "number", "number", "number", "number", "number", "number", "number"], "number"],
  FPDF_RenderPageBitmapWithMatrix: [["number", "number", "number", "number", "number"], null],
  FPDF_SaveAsCopy: [["number", "number", "number"], "boolean"],
  FPDF_SaveWithVersion: [["number", "number", "number", "number"], "boolean"],
  FPDF_SetFormFieldHighlightAlpha: [["number", "number"], null],
  FPDF_SetFormFieldHighlightColor: [["number", "number", "number"], null],
  FPDF_SetSandBoxPolicy: [["number", "boolean"], null],
  FPDF_SetSystemFontInfo: [["number"], null],
  FPDF_StructElement_Attr_CountChildren: [["number"], "number"],
  FPDF_StructElement_Attr_GetBlobValue: [["number", "number", "number", "number"], "boolean"],
  FPDF_StructElement_Attr_GetBooleanValue: [["number", "number"], "boolean"],
  FPDF_StructElement_Attr_GetChildAtIndex: [["number", "number"], "number"],
  FPDF_StructElement_Attr_GetCount: [["number"], "number"],
  FPDF_StructElement_Attr_GetName: [["number", "number", "number", "number", "number"], "boolean"],
  FPDF_StructElement_Attr_GetNumberValue: [["number", "number"], "boolean"],
  FPDF_StructElement_Attr_GetStringValue: [["number", "number", "number", "number"], "boolean"],
  FPDF_StructElement_Attr_GetType: [["number"], "number"],
  FPDF_StructElement_Attr_GetValue: [["number", "string"], "number"],
  FPDF_StructElement_CountChildren: [["number"], "number"],
  FPDF_StructElement_GetActualText: [["number", "number", "number"], "number"],
  FPDF_StructElement_GetAltText: [["number", "number", "number"], "number"],
  FPDF_StructElement_GetAttributeAtIndex: [["number", "number"], "number"],
  FPDF_StructElement_GetAttributeCount: [["number"], "number"],
  FPDF_StructElement_GetChildAtIndex: [["number", "number"], "number"],
  FPDF_StructElement_GetChildMarkedContentID: [["number", "number"], "number"],
  FPDF_StructElement_GetID: [["number", "number", "number"], "number"],
  FPDF_StructElement_GetLang: [["number", "number", "number"], "number"],
  FPDF_StructElement_GetMarkedContentID: [["number"], "number"],
  FPDF_StructElement_GetMarkedContentIdAtIndex: [["number", "number"], "number"],
  FPDF_StructElement_GetMarkedContentIdCount: [["number"], "number"],
  FPDF_StructElement_GetObjType: [["number", "number", "number"], "number"],
  FPDF_StructElement_GetParent: [["number"], "number"],
  FPDF_StructElement_GetStringAttribute: [["number", "string", "number", "number"], "number"],
  FPDF_StructElement_GetTitle: [["number", "number", "number"], "number"],
  FPDF_StructElement_GetType: [["number", "number", "number"], "number"],
  FPDF_StructTree_Close: [["number"], null],
  FPDF_StructTree_CountChildren: [["number"], "number"],
  FPDF_StructTree_GetChildAtIndex: [["number", "number"], "number"],
  FPDF_StructTree_GetForPage: [["number"], "number"],
  FPDF_VIEWERREF_GetDuplex: [["number"], "number"],
  FPDF_VIEWERREF_GetName: [["number", "string", "number", "number"], "number"],
  FPDF_VIEWERREF_GetNumCopies: [["number"], "number"],
  FPDF_VIEWERREF_GetPrintPageRange: [["number"], "number"],
  FPDF_VIEWERREF_GetPrintPageRangeCount: [["number"], "number"],
  FPDF_VIEWERREF_GetPrintPageRangeElement: [["number", "number"], "number"],
  FPDF_VIEWERREF_GetPrintScaling: [["number"], "boolean"],
  FPDFAction_GetDest: [["number", "number"], "number"],
  FPDFAction_GetFilePath: [["number", "number", "number"], "number"],
  FPDFAction_GetType: [["number"], "number"],
  FPDFAction_GetURIPath: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_AddFileAttachment: [["number", "number"], "number"],
  FPDFAnnot_AddInkStroke: [["number", "number", "number"], "number"],
  FPDFAnnot_AppendAttachmentPoints: [["number", "number"], "boolean"],
  FPDFAnnot_AppendObject: [["number", "number"], "boolean"],
  FPDFAnnot_CountAttachmentPoints: [["number"], "number"],
  FPDFAnnot_GetAP: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_GetAttachmentPoints: [["number", "number", "number"], "boolean"],
  FPDFAnnot_GetBorder: [["number", "number", "number", "number"], "boolean"],
  FPDFAnnot_GetColor: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFAnnot_GetFileAttachment: [["number"], "number"],
  FPDFAnnot_GetFlags: [["number"], "number"],
  FPDFAnnot_GetFocusableSubtypes: [["number", "number", "number"], "boolean"],
  FPDFAnnot_GetFocusableSubtypesCount: [["number"], "number"],
  FPDFAnnot_GetFontColor: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFAnnot_GetFontSize: [["number", "number", "number"], "boolean"],
  FPDFAnnot_GetFormAdditionalActionJavaScript: [["number", "number", "number", "number", "number"], "number"],
  FPDFAnnot_GetFormControlCount: [["number", "number"], "number"],
  FPDFAnnot_GetFormControlIndex: [["number", "number"], "number"],
  FPDFAnnot_GetFormFieldAlternateName: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_GetFormFieldAtPoint: [["number", "number", "number"], "number"],
  FPDFAnnot_GetFormFieldExportValue: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_GetFormFieldFlags: [["number", "number"], "number"],
  FPDFAnnot_GetFormFieldName: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_GetFormFieldType: [["number", "number"], "number"],
  FPDFAnnot_GetFormFieldValue: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_GetInkListCount: [["number"], "number"],
  FPDFAnnot_GetInkListPath: [["number", "number", "number", "number"], "number"],
  FPDFAnnot_GetLine: [["number", "number", "number"], "boolean"],
  FPDFAnnot_GetLink: [["number"], "number"],
  FPDFAnnot_GetLinkedAnnot: [["number", "string"], "number"],
  FPDFAnnot_GetNumberValue: [["number", "string", "number"], "boolean"],
  FPDFAnnot_GetObject: [["number", "number"], "number"],
  FPDFAnnot_GetObjectCount: [["number"], "number"],
  FPDFAnnot_GetOptionCount: [["number", "number"], "number"],
  FPDFAnnot_GetOptionLabel: [["number", "number", "number", "number", "number"], "number"],
  FPDFAnnot_GetRect: [["number", "number"], "boolean"],
  FPDFAnnot_GetStringValue: [["number", "string", "number", "number"], "number"],
  FPDFAnnot_GetSubtype: [["number"], "number"],
  FPDFAnnot_GetValueType: [["number", "string"], "number"],
  FPDFAnnot_GetVertices: [["number", "number", "number"], "number"],
  FPDFAnnot_HasAttachmentPoints: [["number"], "boolean"],
  FPDFAnnot_HasKey: [["number", "string"], "boolean"],
  FPDFAnnot_IsChecked: [["number", "number"], "boolean"],
  FPDFAnnot_IsObjectSupportedSubtype: [["number"], "boolean"],
  FPDFAnnot_IsOptionSelected: [["number", "number", "number"], "boolean"],
  FPDFAnnot_IsSupportedSubtype: [["number"], "boolean"],
  FPDFAnnot_RemoveInkList: [["number"], "boolean"],
  FPDFAnnot_RemoveObject: [["number", "number"], "boolean"],
  FPDFAnnot_SetAP: [["number", "number", "number"], "boolean"],
  FPDFAnnot_SetAttachmentPoints: [["number", "number", "number"], "boolean"],
  FPDFAnnot_SetBorder: [["number", "number", "number", "number"], "boolean"],
  FPDFAnnot_SetColor: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFAnnot_SetFlags: [["number", "number"], "boolean"],
  FPDFAnnot_SetFocusableSubtypes: [["number", "number", "number"], "boolean"],
  FPDFAnnot_SetFontColor: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFAnnot_SetFormFieldFlags: [["number", "number", "number"], "boolean"],
  FPDFAnnot_SetRect: [["number", "number"], "boolean"],
  FPDFAnnot_SetStringValue: [["number", "string", "number"], "boolean"],
  FPDFAnnot_SetURI: [["number", "number"], "boolean"],
  FPDFAnnot_UpdateObject: [["number", "number"], "boolean"],
  FPDFAttachment_GetFile: [["number", "number", "number", "number"], "boolean"],
  FPDFAttachment_GetName: [["number", "number", "number"], "number"],
  FPDFAttachment_GetStringValue: [["number", "string", "number", "number"], "number"],
  FPDFAttachment_GetSubtype: [["number", "number", "number"], "number"],
  FPDFAttachment_GetValueType: [["number", "string"], "number"],
  FPDFAttachment_HasKey: [["number", "string"], "boolean"],
  FPDFAttachment_SetFile: [["number", "number", "number", "number"], "boolean"],
  FPDFAttachment_SetStringValue: [["number", "string", "number"], "boolean"],
  FPDFAvail_Create: [["number", "number"], "number"],
  FPDFAvail_Destroy: [["number"], null],
  FPDFAvail_GetDocument: [["number", "string"], "number"],
  FPDFAvail_GetFirstPageNum: [["number"], "number"],
  FPDFAvail_IsDocAvail: [["number", "number"], "number"],
  FPDFAvail_IsFormAvail: [["number", "number"], "number"],
  FPDFAvail_IsLinearized: [["number"], "number"],
  FPDFAvail_IsPageAvail: [["number", "number", "number"], "number"],
  FPDFBitmap_Create: [["number", "number", "number"], "number"],
  FPDFBitmap_CreateEx: [["number", "number", "number", "number", "number"], "number"],
  FPDFBitmap_Destroy: [["number"], null],
  FPDFBitmap_FillRect: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFBitmap_GetBuffer: [["number"], "number"],
  FPDFBitmap_GetFormat: [["number"], "number"],
  FPDFBitmap_GetHeight: [["number"], "number"],
  FPDFBitmap_GetStride: [["number"], "number"],
  FPDFBitmap_GetWidth: [["number"], "number"],
  FPDFBookmark_Find: [["number", "number"], "number"],
  FPDFBookmark_GetAction: [["number"], "number"],
  FPDFBookmark_GetCount: [["number"], "number"],
  FPDFBookmark_GetDest: [["number", "number"], "number"],
  FPDFBookmark_GetFirstChild: [["number", "number"], "number"],
  FPDFBookmark_GetNextSibling: [["number", "number"], "number"],
  FPDFBookmark_GetTitle: [["number", "number", "number"], "number"],
  FPDFCatalog_GetLanguage: [["number", "number", "number"], "number"],
  FPDFCatalog_IsTagged: [["number"], "boolean"],
  FPDFCatalog_SetLanguage: [["number", "number"], "boolean"],
  FPDFClipPath_CountPaths: [["number"], "number"],
  FPDFClipPath_CountPathSegments: [["number", "number"], "number"],
  FPDFClipPath_GetPathSegment: [["number", "number", "number"], "number"],
  FPDFDest_GetDestPageIndex: [["number", "number"], "number"],
  FPDFDest_GetLocationInPage: [["number", "number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFDest_GetView: [["number", "number", "number"], "number"],
  FPDFDoc_AddAttachment: [["number", "number"], "number"],
  FPDFDoc_CloseJavaScriptAction: [["number"], null],
  FPDFDoc_DeleteAttachment: [["number", "number"], "boolean"],
  FPDFDOC_ExitFormFillEnvironment: [["number"], null],
  FPDFDoc_GetAttachment: [["number", "number"], "number"],
  FPDFDoc_GetAttachmentCount: [["number"], "number"],
  FPDFDoc_GetJavaScriptAction: [["number", "number"], "number"],
  FPDFDoc_GetJavaScriptActionCount: [["number"], "number"],
  FPDFDoc_GetPageMode: [["number"], "number"],
  FPDFDOC_InitFormFillEnvironment: [["number", "number"], "number"],
  FPDFFont_Close: [["number"], null],
  FPDFFont_GetAscent: [["number", "number", "number"], "boolean"],
  FPDFFont_GetBaseFontName: [["number", "number", "number"], "number"],
  FPDFFont_GetDescent: [["number", "number", "number"], "boolean"],
  FPDFFont_GetFamilyName: [["number", "number", "number"], "number"],
  FPDFFont_GetFlags: [["number"], "number"],
  FPDFFont_GetFontData: [["number", "number", "number", "number"], "boolean"],
  FPDFFont_GetGlyphPath: [["number", "number", "number"], "number"],
  FPDFFont_GetGlyphWidth: [["number", "number", "number", "number"], "boolean"],
  FPDFFont_GetIsEmbedded: [["number"], "number"],
  FPDFFont_GetItalicAngle: [["number", "number"], "boolean"],
  FPDFFont_GetWeight: [["number"], "number"],
  FPDFFormObj_CountObjects: [["number"], "number"],
  FPDFFormObj_GetObject: [["number", "number"], "number"],
  FPDFFormObj_RemoveObject: [["number", "number"], "boolean"],
  FPDFGlyphPath_CountGlyphSegments: [["number"], "number"],
  FPDFGlyphPath_GetGlyphPathSegment: [["number", "number"], "number"],
  FPDFImageObj_GetBitmap: [["number"], "number"],
  FPDFImageObj_GetIccProfileDataDecoded: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFImageObj_GetImageDataDecoded: [["number", "number", "number"], "number"],
  FPDFImageObj_GetImageDataRaw: [["number", "number", "number"], "number"],
  FPDFImageObj_GetImageFilter: [["number", "number", "number", "number"], "number"],
  FPDFImageObj_GetImageFilterCount: [["number"], "number"],
  FPDFImageObj_GetImageMetadata: [["number", "number", "number"], "boolean"],
  FPDFImageObj_GetImagePixelSize: [["number", "number", "number"], "boolean"],
  FPDFImageObj_GetRenderedBitmap: [["number", "number", "number"], "number"],
  FPDFImageObj_LoadJpegFile: [["number", "number", "number", "number"], "boolean"],
  FPDFImageObj_LoadJpegFileInline: [["number", "number", "number", "number"], "boolean"],
  FPDFImageObj_SetBitmap: [["number", "number", "number", "number"], "boolean"],
  FPDFImageObj_SetMatrix: [["number", "number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFJavaScriptAction_GetName: [["number", "number", "number"], "number"],
  FPDFJavaScriptAction_GetScript: [["number", "number", "number"], "number"],
  FPDFLink_CloseWebLinks: [["number"], null],
  FPDFLink_CountQuadPoints: [["number"], "number"],
  FPDFLink_CountRects: [["number", "number"], "number"],
  FPDFLink_CountWebLinks: [["number"], "number"],
  FPDFLink_Enumerate: [["number", "number", "number"], "boolean"],
  FPDFLink_GetAction: [["number"], "number"],
  FPDFLink_GetAnnot: [["number", "number"], "number"],
  FPDFLink_GetAnnotRect: [["number", "number"], "boolean"],
  FPDFLink_GetDest: [["number", "number"], "number"],
  FPDFLink_GetLinkAtPoint: [["number", "number", "number"], "number"],
  FPDFLink_GetLinkZOrderAtPoint: [["number", "number", "number"], "number"],
  FPDFLink_GetQuadPoints: [["number", "number", "number"], "boolean"],
  FPDFLink_GetRect: [["number", "number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFLink_GetTextRange: [["number", "number", "number", "number"], "boolean"],
  FPDFLink_GetURL: [["number", "number", "number", "number"], "number"],
  FPDFLink_LoadWebLinks: [["number"], "number"],
  FPDFPage_CloseAnnot: [["number"], null],
  FPDFPage_CountObjects: [["number"], "number"],
  FPDFPage_CreateAnnot: [["number", "number"], "number"],
  FPDFPage_Delete: [["number", "number"], null],
  FPDFPage_Flatten: [["number", "number"], "number"],
  FPDFPage_FormFieldZOrderAtPoint: [["number", "number", "number", "number"], "number"],
  FPDFPage_GenerateContent: [["number"], "boolean"],
  FPDFPage_GetAnnot: [["number", "number"], "number"],
  FPDFPage_GetAnnotCount: [["number"], "number"],
  FPDFPage_GetAnnotIndex: [["number", "number"], "number"],
  FPDFPage_GetArtBox: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPage_GetBleedBox: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPage_GetCropBox: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPage_GetDecodedThumbnailData: [["number", "number", "number"], "number"],
  FPDFPage_GetMediaBox: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPage_GetObject: [["number", "number"], "number"],
  FPDFPage_GetRawThumbnailData: [["number", "number", "number"], "number"],
  FPDFPage_GetRotation: [["number"], "number"],
  FPDFPage_GetThumbnailAsBitmap: [["number"], "number"],
  FPDFPage_GetTrimBox: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPage_HasFormFieldAtPoint: [["number", "number", "number", "number"], "number"],
  FPDFPage_HasTransparency: [["number"], "boolean"],
  FPDFPage_InsertClipPath: [["number", "number"], null],
  FPDFPage_InsertObject: [["number", "number"], null],
  FPDFPage_InsertObjectAtIndex: [["number", "number", "number"], "boolean"],
  FPDFPage_New: [["number", "number", "number", "number"], "number"],
  FPDFPage_RemoveAnnot: [["number", "number"], "boolean"],
  FPDFPage_RemoveObject: [["number", "number"], "boolean"],
  FPDFPage_SetArtBox: [["number", "number", "number", "number", "number"], null],
  FPDFPage_SetBleedBox: [["number", "number", "number", "number", "number"], null],
  FPDFPage_SetCropBox: [["number", "number", "number", "number", "number"], null],
  FPDFPage_SetMediaBox: [["number", "number", "number", "number", "number"], null],
  FPDFPage_SetRotation: [["number", "number"], null],
  FPDFPage_SetTrimBox: [["number", "number", "number", "number", "number"], null],
  FPDFPage_TransformAnnots: [["number", "number", "number", "number", "number", "number", "number"], null],
  FPDFPage_TransFormWithClip: [["number", "number", "number"], "boolean"],
  FPDFPageObj_AddMark: [["number", "string"], "number"],
  FPDFPageObj_CountMarks: [["number"], "number"],
  FPDFPageObj_CreateNewPath: [["number", "number"], "number"],
  FPDFPageObj_CreateNewRect: [["number", "number", "number", "number"], "number"],
  FPDFPageObj_CreateTextObj: [["number", "number", "number"], "number"],
  FPDFPageObj_Destroy: [["number"], null],
  FPDFPageObj_GetBounds: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPageObj_GetClipPath: [["number"], "number"],
  FPDFPageObj_GetDashArray: [["number", "number", "number"], "boolean"],
  FPDFPageObj_GetDashCount: [["number"], "number"],
  FPDFPageObj_GetDashPhase: [["number", "number"], "boolean"],
  FPDFPageObj_GetFillColor: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPageObj_GetIsActive: [["number", "number"], "boolean"],
  FPDFPageObj_GetLineCap: [["number"], "number"],
  FPDFPageObj_GetLineJoin: [["number"], "number"],
  FPDFPageObj_GetMark: [["number", "number"], "number"],
  FPDFPageObj_GetMarkedContentID: [["number"], "number"],
  FPDFPageObj_GetMatrix: [["number", "number"], "boolean"],
  FPDFPageObj_GetRotatedBounds: [["number", "number"], "boolean"],
  FPDFPageObj_GetStrokeColor: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPageObj_GetStrokeWidth: [["number", "number"], "boolean"],
  FPDFPageObj_GetType: [["number"], "number"],
  FPDFPageObj_HasTransparency: [["number"], "boolean"],
  FPDFPageObj_NewImageObj: [["number"], "number"],
  FPDFPageObj_NewTextObj: [["number", "string", "number"], "number"],
  FPDFPageObj_RemoveMark: [["number", "number"], "boolean"],
  FPDFPageObj_SetBlendMode: [["number", "string"], null],
  FPDFPageObj_SetDashArray: [["number", "number", "number", "number"], "boolean"],
  FPDFPageObj_SetDashPhase: [["number", "number"], "boolean"],
  FPDFPageObj_SetFillColor: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPageObj_SetIsActive: [["number", "boolean"], "boolean"],
  FPDFPageObj_SetLineCap: [["number", "number"], "boolean"],
  FPDFPageObj_SetLineJoin: [["number", "number"], "boolean"],
  FPDFPageObj_SetMatrix: [["number", "number"], "boolean"],
  FPDFPageObj_SetStrokeColor: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPageObj_SetStrokeWidth: [["number", "number"], "boolean"],
  FPDFPageObj_Transform: [["number", "number", "number", "number", "number", "number", "number"], null],
  FPDFPageObj_TransformClipPath: [["number", "number", "number", "number", "number", "number", "number"], null],
  FPDFPageObj_TransformF: [["number", "number"], "boolean"],
  FPDFPageObjMark_CountParams: [["number"], "number"],
  FPDFPageObjMark_GetName: [["number", "number", "number", "number"], "boolean"],
  FPDFPageObjMark_GetParamBlobValue: [["number", "string", "number", "number", "number"], "boolean"],
  FPDFPageObjMark_GetParamFloatValue: [["number", "string", "number"], "boolean"],
  FPDFPageObjMark_GetParamIntValue: [["number", "string", "number"], "boolean"],
  FPDFPageObjMark_GetParamKey: [["number", "number", "number", "number", "number"], "boolean"],
  FPDFPageObjMark_GetParamStringValue: [["number", "string", "number", "number", "number"], "boolean"],
  FPDFPageObjMark_GetParamValueType: [["number", "string"], "number"],
  FPDFPageObjMark_RemoveParam: [["number", "number", "string"], "boolean"],
  FPDFPageObjMark_SetBlobParam: [["number", "number", "number", "string", "number", "number"], "boolean"],
  FPDFPageObjMark_SetFloatParam: [["number", "number", "number", "string", "number"], "boolean"],
  FPDFPageObjMark_SetIntParam: [["number", "number", "number", "string", "number"], "boolean"],
  FPDFPageObjMark_SetStringParam: [["number", "number", "number", "string", "string"], "boolean"],
  FPDFPath_BezierTo: [["number", "number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFPath_Close: [["number"], "boolean"],
  FPDFPath_CountSegments: [["number"], "number"],
  FPDFPath_GetDrawMode: [["number", "number", "number"], "boolean"],
  FPDFPath_GetPathSegment: [["number", "number"], "number"],
  FPDFPath_LineTo: [["number", "number", "number"], "boolean"],
  FPDFPath_MoveTo: [["number", "number", "number"], "boolean"],
  FPDFPath_SetDrawMode: [["number", "number", "boolean"], "boolean"],
  FPDFPathSegment_GetClose: [["number"], "boolean"],
  FPDFPathSegment_GetPoint: [["number", "number", "number"], "boolean"],
  FPDFPathSegment_GetType: [["number"], "number"],
  FPDFSignatureObj_GetByteRange: [["number", "number", "number"], "number"],
  FPDFSignatureObj_GetContents: [["number", "number", "number"], "number"],
  FPDFSignatureObj_GetDocMDPPermission: [["number"], "number"],
  FPDFSignatureObj_GetReason: [["number", "number", "number"], "number"],
  FPDFSignatureObj_GetSubFilter: [["number", "number", "number"], "number"],
  FPDFSignatureObj_GetTime: [["number", "number", "number"], "number"],
  FPDFText_ClosePage: [["number"], null],
  FPDFText_CountChars: [["number"], "number"],
  FPDFText_CountRects: [["number", "number", "number"], "number"],
  FPDFText_FindClose: [["number"], null],
  FPDFText_FindNext: [["number"], "boolean"],
  FPDFText_FindPrev: [["number"], "boolean"],
  FPDFText_FindStart: [["number", "number", "number", "number"], "number"],
  FPDFText_GetBoundedText: [["number", "number", "number", "number", "number", "number", "number"], "number"],
  FPDFText_GetCharAngle: [["number", "number"], "number"],
  FPDFText_GetCharBox: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFText_GetCharIndexAtPos: [["number", "number", "number", "number", "number"], "number"],
  FPDFText_GetCharIndexFromTextIndex: [["number", "number"], "number"],
  FPDFText_GetCharOrigin: [["number", "number", "number", "number"], "boolean"],
  FPDFText_GetFillColor: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFText_GetFontInfo: [["number", "number", "number", "number", "number"], "number"],
  FPDFText_GetFontSize: [["number", "number"], "number"],
  FPDFText_GetFontWeight: [["number", "number"], "number"],
  FPDFText_GetLooseCharBox: [["number", "number", "number"], "boolean"],
  FPDFText_GetMatrix: [["number", "number", "number"], "boolean"],
  FPDFText_GetRect: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFText_GetSchCount: [["number"], "number"],
  FPDFText_GetSchResultIndex: [["number"], "number"],
  FPDFText_GetStrokeColor: [["number", "number", "number", "number", "number", "number"], "boolean"],
  FPDFText_GetText: [["number", "number", "number", "number"], "number"],
  FPDFText_GetTextIndexFromCharIndex: [["number", "number"], "number"],
  FPDFText_GetTextObject: [["number", "number"], "number"],
  FPDFText_GetUnicode: [["number", "number"], "number"],
  FPDFText_HasUnicodeMapError: [["number", "number"], "number"],
  FPDFText_IsGenerated: [["number", "number"], "number"],
  FPDFText_IsHyphen: [["number", "number"], "number"],
  FPDFText_LoadCidType2Font: [["number", "number", "number", "string", "number", "number"], "number"],
  FPDFText_LoadFont: [["number", "number", "number", "number", "boolean"], "number"],
  FPDFText_LoadPage: [["number"], "number"],
  FPDFText_LoadStandardFont: [["number", "string"], "number"],
  FPDFText_SetCharcodes: [["number", "number", "number"], "boolean"],
  FPDFText_SetText: [["number", "number"], "boolean"],
  FPDFTextObj_GetFont: [["number"], "number"],
  FPDFTextObj_GetFontSize: [["number", "number"], "boolean"],
  FPDFTextObj_GetRenderedBitmap: [["number", "number", "number", "number"], "number"],
  FPDFTextObj_GetText: [["number", "number", "number", "number"], "number"],
  FPDFTextObj_GetTextRenderMode: [["number"], "number"],
  FPDFTextObj_SetTextRenderMode: [["number", "number"], "boolean"],
  PDFiumExt_CloseFileWriter: [["number"], null],
  PDFiumExt_CloseFormFillInfo: [["number"], null],
  PDFiumExt_ExitFormFillEnvironment: [["number"], null],
  PDFiumExt_GetFileWriterData: [["number", "number", "number"], "number"],
  PDFiumExt_GetFileWriterSize: [["number"], "number"],
  PDFiumExt_Init: [[], null],
  PDFiumExt_InitFormFillEnvironment: [["number", "number"], "number"],
  PDFiumExt_OpenFileWriter: [[], "number"],
  PDFiumExt_OpenFormFillInfo: [[], "number"],
  PDFiumExt_SaveAsCopy: [["number", "number"], "number"]
};
async function createWrappedModule(pdfium) {
  const module = {
    pdfium
  };
  for (const key in functions) {
    const ident = key;
    const args = functions[ident][0];
    const ret = functions[ident][1];
    module[ident] = pdfium.cwrap(key, ret, args);
  }
  return module;
}
async function init(moduleOverrides) {
  const pdfium = await createPdfium(moduleOverrides);
  return createWrappedModule(pdfium);
}
function readString(wasmModule, readChars, parseChars, defaultLength = 100) {
  let buffer = wasmModule.wasmExports.malloc(defaultLength);
  for (let i = 0; i < defaultLength; i++) {
    wasmModule.HEAP8[buffer + i] = 0;
  }
  const actualLength = readChars(buffer, defaultLength);
  let str;
  if (actualLength > defaultLength) {
    wasmModule.wasmExports.free(buffer);
    buffer = wasmModule.wasmExports.malloc(actualLength);
    for (let i = 0; i < actualLength; i++) {
      wasmModule.HEAP8[buffer + i] = 0;
    }
    readChars(buffer, actualLength);
    str = parseChars(buffer);
  } else {
    str = parseChars(buffer);
  }
  wasmModule.wasmExports.free(buffer);
  return str;
}
function readArrayBuffer(wasmModule, readChars) {
  const bufferSize = readChars(0, 0);
  const bufferPtr = wasmModule.wasmExports.malloc(bufferSize);
  readChars(bufferPtr, bufferSize);
  const arrayBuffer = new ArrayBuffer(bufferSize);
  const view = new DataView(arrayBuffer);
  for (let i = 0; i < bufferSize; i++) {
    view.setInt8(i, wasmModule.getValue(bufferPtr + i, "i8"));
  }
  wasmModule.wasmExports.free(bufferPtr);
  return arrayBuffer;
}
const RESERVED_INFO_KEYS = /* @__PURE__ */ new Set([
  "Title",
  "Author",
  "Subject",
  "Keywords",
  "Producer",
  "Creator",
  "CreationDate",
  "ModDate",
  "Trapped"
]);
function isValidCustomKey(key) {
  if (!key || key.length > 127) return false;
  if (RESERVED_INFO_KEYS.has(key)) return false;
  if (key[0] === "/") return false;
  for (let i = 0; i < key.length; i++) {
    const c = key.charCodeAt(i);
    if (c < 32 || c > 126) return false;
  }
  return true;
}
function computeFormDrawParams(matrix, rect, pageSize, rotation) {
  const rectLeft = rect.origin.x;
  const rectBottom = rect.origin.y;
  const rectRight = rectLeft + rect.size.width;
  const rectTop = rectBottom + rect.size.height;
  const pageWidth = pageSize.width;
  const pageHeight = pageSize.height;
  const scaleX = Math.hypot(matrix.a, matrix.b);
  const scaleY = Math.hypot(matrix.c, matrix.d);
  const swap2 = (rotation & 1) === 1;
  const formsWidth = swap2 ? Math.max(1, Math.round(pageHeight * scaleX)) : Math.max(1, Math.round(pageWidth * scaleX));
  const formsHeight = swap2 ? Math.max(1, Math.round(pageWidth * scaleY)) : Math.max(1, Math.round(pageHeight * scaleY));
  let startX;
  let startY;
  switch (rotation) {
    case Rotation.Degree0:
      startX = -Math.round(rectLeft * scaleX);
      startY = -Math.round(rectBottom * scaleY);
      break;
    case Rotation.Degree90:
      startX = Math.round((rectTop - pageHeight) * scaleX);
      startY = -Math.round(rectLeft * scaleY);
      break;
    case Rotation.Degree180:
      startX = Math.round((rectRight - pageWidth) * scaleX);
      startY = Math.round((rectTop - pageHeight) * scaleY);
      break;
    case Rotation.Degree270:
      startX = -Math.round(rectBottom * scaleX);
      startY = Math.round((rectRight - pageWidth) * scaleY);
      break;
    default:
      startX = -Math.round(rectLeft * scaleX);
      startY = -Math.round(rectBottom * scaleY);
      break;
  }
  return { startX, startY, formsWidth, formsHeight, scaleX, scaleY };
}
const WasmPointer = (ptr) => ptr;
const DEFAULT_CONFIG = {
  pageTtl: 5e3,
  // 5 seconds
  maxPagesPerDocument: 10,
  normalizeRotation: false
};
class PdfCache {
  constructor(pdfium, memoryManager, config = {}) {
    this.pdfium = pdfium;
    this.memoryManager = memoryManager;
    this.docs = /* @__PURE__ */ new Map();
    this.config = { ...DEFAULT_CONFIG, ...config };
  }
  /** Open (or re-use) a document */
  setDocument(id, filePtr, docPtr, normalizeRotation = false) {
    let ctx = this.docs.get(id);
    if (!ctx) {
      const docConfig = { ...this.config, normalizeRotation };
      ctx = new DocumentContext(filePtr, docPtr, this.pdfium, this.memoryManager, docConfig);
      this.docs.set(id, ctx);
    }
  }
  /** Retrieve the DocumentContext for a given PdfDocumentObject */
  getContext(docId) {
    return this.docs.get(docId);
  }
  /** Close & fully release a document and all its pages */
  closeDocument(docId) {
    const ctx = this.docs.get(docId);
    if (!ctx) return false;
    this.docs.delete(docId);
    ctx.dispose();
    return true;
  }
  /** Close all documents */
  closeAllDocuments() {
    for (const ctx of this.docs.values()) {
      ctx.dispose();
    }
    this.docs.clear();
  }
  /** Update cache configuration for all existing documents */
  updateConfig(newConfig) {
    Object.assign(this.config, newConfig);
    for (const ctx of this.docs.values()) {
      ctx.updateConfig(this.config);
    }
  }
  /** Get current cache statistics */
  getCacheStats() {
    const pagesByDocument = {};
    let totalPages = 0;
    for (const [docId, ctx] of this.docs.entries()) {
      const pageCount = ctx.getCacheSize();
      pagesByDocument[docId] = pageCount;
      totalPages += pageCount;
    }
    return {
      documents: this.docs.size,
      totalPages,
      pagesByDocument
    };
  }
}
class DocumentContext {
  constructor(filePtr, docPtr, pdfium, memoryManager, config) {
    this.filePtr = filePtr;
    this.docPtr = docPtr;
    this.memoryManager = memoryManager;
    this.disposed = false;
    this.normalizeRotation = config.normalizeRotation;
    this.pageCache = new PageCache(pdfium, docPtr, config);
  }
  /** Main accessor for pages */
  acquirePage(pageIdx) {
    return this.pageCache.acquire(pageIdx);
  }
  /** Scoped accessor for one-off / bulk operations */
  borrowPage(pageIdx, fn) {
    return this.pageCache.borrowPage(pageIdx, fn);
  }
  /** Update cache configuration */
  updateConfig(config) {
    this.pageCache.updateConfig(config);
  }
  /** Get number of pages currently in cache */
  getCacheSize() {
    return this.pageCache.size();
  }
  /** Tear down all pages + this document */
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.pageCache.forceReleaseAll();
    this.pageCache.pdf.FPDF_CloseDocument(this.docPtr);
    this.memoryManager.free(WasmPointer(this.filePtr));
  }
}
class PageCache {
  constructor(pdf, docPtr, config) {
    this.pdf = pdf;
    this.docPtr = docPtr;
    this.cache = /* @__PURE__ */ new Map();
    this.accessOrder = [];
    this.config = config;
  }
  acquire(pageIdx) {
    let ctx = this.cache.get(pageIdx);
    if (!ctx) {
      this.evictIfNeeded();
      let pagePtr;
      if (this.config.normalizeRotation) {
        pagePtr = this.pdf.EPDF_LoadPageNormalized(this.docPtr, pageIdx, 0);
      } else {
        pagePtr = this.pdf.FPDF_LoadPage(this.docPtr, pageIdx);
      }
      ctx = new PageContext(this.pdf, this.docPtr, pageIdx, pagePtr, this.config.pageTtl, () => {
        this.cache.delete(pageIdx);
        this.removeFromAccessOrder(pageIdx);
      });
      this.cache.set(pageIdx, ctx);
    }
    this.updateAccessOrder(pageIdx);
    ctx.clearExpiryTimer();
    ctx.bumpRefCount();
    return ctx;
  }
  /** Helper: run a function "scoped" to a page.
   *    – if the page was already cached  → .release() (keeps TTL logic)
   *    – if the page was loaded just now → .disposeImmediate() (free right away)
   */
  borrowPage(pageIdx, fn) {
    const existed = this.cache.has(pageIdx);
    const ctx = this.acquire(pageIdx);
    try {
      return fn(ctx);
    } finally {
      existed ? ctx.release() : ctx.disposeImmediate();
    }
  }
  forceReleaseAll() {
    for (const ctx of this.cache.values()) {
      ctx.disposeImmediate();
    }
    this.cache.clear();
    this.accessOrder.length = 0;
  }
  /** Update cache configuration */
  updateConfig(config) {
    this.config = config;
    for (const ctx of this.cache.values()) {
      ctx.updateTtl(config.pageTtl);
    }
    this.evictIfNeeded();
  }
  /** Get current cache size */
  size() {
    return this.cache.size;
  }
  /** Evict least recently used pages if cache exceeds max size */
  evictIfNeeded() {
    while (this.cache.size >= this.config.maxPagesPerDocument) {
      const lruPageIdx = this.accessOrder[0];
      if (lruPageIdx !== void 0) {
        const ctx = this.cache.get(lruPageIdx);
        if (ctx) {
          if (ctx.getRefCount() === 0) {
            ctx.disposeImmediate();
          } else {
            break;
          }
        } else {
          this.removeFromAccessOrder(lruPageIdx);
        }
      } else {
        break;
      }
    }
  }
  /** Update the access order for LRU tracking */
  updateAccessOrder(pageIdx) {
    this.removeFromAccessOrder(pageIdx);
    this.accessOrder.push(pageIdx);
  }
  /** Remove a page from the access order array */
  removeFromAccessOrder(pageIdx) {
    const index = this.accessOrder.indexOf(pageIdx);
    if (index > -1) {
      this.accessOrder.splice(index, 1);
    }
  }
}
class PageContext {
  constructor(pdf, docPtr, pageIdx, pagePtr, ttl, onFinalDispose) {
    this.pdf = pdf;
    this.docPtr = docPtr;
    this.pageIdx = pageIdx;
    this.pagePtr = pagePtr;
    this.onFinalDispose = onFinalDispose;
    this.refCount = 0;
    this.disposed = false;
    this.ttl = ttl;
  }
  /** Called by PageCache.acquire() */
  bumpRefCount() {
    if (this.disposed) throw new Error("Context already disposed");
    this.refCount++;
  }
  /** Get current reference count */
  getRefCount() {
    return this.refCount;
  }
  /** Called by PageCache.acquire() */
  clearExpiryTimer() {
    if (this.expiryTimer) {
      clearTimeout(this.expiryTimer);
      this.expiryTimer = void 0;
    }
  }
  /** Update TTL configuration */
  updateTtl(newTtl) {
    this.ttl = newTtl;
    if (this.expiryTimer && this.refCount === 0) {
      this.clearExpiryTimer();
      this.expiryTimer = setTimeout(() => this.disposeImmediate(), this.ttl);
    }
  }
  /** Called by PageCache.release() internally */
  release() {
    if (this.disposed) return;
    this.refCount--;
    if (this.refCount === 0) {
      this.expiryTimer = setTimeout(() => this.disposeImmediate(), this.ttl);
    }
  }
  /** Tear down _all_ sub-pointers & the page. */
  disposeImmediate() {
    if (this.disposed) return;
    this.disposed = true;
    this.clearExpiryTimer();
    if (this.textPagePtr !== void 0) {
      this.pdf.FPDFText_ClosePage(this.textPagePtr);
    }
    this.pdf.FPDF_ClosePage(this.pagePtr);
    this.onFinalDispose();
  }
  // ── public helpers ──
  /** Always safe: opens (once) and returns the text-page ptr. */
  getTextPage() {
    this.ensureAlive();
    if (this.textPagePtr === void 0) {
      this.textPagePtr = this.pdf.FPDFText_LoadPage(this.pagePtr);
    }
    return this.textPagePtr;
  }
  /**
   * Safely execute \`fn\` with an annotation pointer.
   * Pointer is ALWAYS closed afterwards.
   */
  withAnnotation(annotIdx, fn) {
    this.ensureAlive();
    const annotPtr = this.pdf.FPDFPage_GetAnnot(this.pagePtr, annotIdx);
    try {
      return fn(annotPtr);
    } finally {
      this.pdf.FPDFPage_CloseAnnot(annotPtr);
    }
  }
  /**
   * Safely execute \`fn\` with a fresh form-fill handle.
   * Handle is ALWAYS torn down afterwards — no caching, no stale state.
   */
  withFormHandle(fn) {
    this.ensureAlive();
    const formInfoPtr = this.pdf.PDFiumExt_OpenFormFillInfo();
    const formHandle = this.pdf.PDFiumExt_InitFormFillEnvironment(this.docPtr, formInfoPtr);
    this.pdf.FORM_OnAfterLoadPage(this.pagePtr, formHandle);
    try {
      return fn(formHandle);
    } finally {
      this.pdf.FORM_OnBeforeClosePage(this.pagePtr, formHandle);
      this.pdf.PDFiumExt_ExitFormFillEnvironment(formHandle);
      this.pdf.PDFiumExt_CloseFormFillInfo(formInfoPtr);
    }
  }
  ensureAlive() {
    if (this.disposed) throw new Error("PageContext already disposed");
  }
}
const MEMORY_LIMITS = {
  /** Maximum total memory that can be allocated (2GB) */
  MAX_TOTAL_MEMORY: 2 * 1024 * 1024 * 1024
};
const LIMITS = {
  MEMORY: MEMORY_LIMITS
};
const LOG_SOURCE$3 = "PDFiumEngine";
const LOG_CATEGORY$3 = "MemoryManager";
class MemoryManager {
  constructor(pdfiumModule, logger) {
    this.pdfiumModule = pdfiumModule;
    this.logger = logger;
    this.allocations = /* @__PURE__ */ new Map();
    this.totalAllocated = 0;
  }
  /**
   * Allocate memory with tracking and validation
   */
  malloc(size) {
    if (this.totalAllocated + size > LIMITS.MEMORY.MAX_TOTAL_MEMORY) {
      throw new Error(
        \`Total memory usage would exceed limit: \${this.totalAllocated + size} > \${LIMITS.MEMORY.MAX_TOTAL_MEMORY}\`
      );
    }
    const ptr = this.pdfiumModule.pdfium.wasmExports.malloc(size);
    if (!ptr) {
      throw new Error(\`Failed to allocate \${size} bytes\`);
    }
    const allocation = {
      ptr: WasmPointer(ptr),
      size,
      timestamp: Date.now(),
      stack: this.logger.isEnabled("debug") ? new Error().stack : void 0
    };
    this.allocations.set(ptr, allocation);
    this.totalAllocated += size;
    return WasmPointer(ptr);
  }
  /**
   * Free memory with validation
   */
  free(ptr) {
    const allocation = this.allocations.get(ptr);
    if (!allocation) {
      this.logger.warn(LOG_SOURCE$3, LOG_CATEGORY$3, \`Freeing untracked pointer: \${ptr}\`);
    } else {
      this.totalAllocated -= allocation.size;
      this.allocations.delete(ptr);
    }
    this.pdfiumModule.pdfium.wasmExports.free(ptr);
  }
  /**
   * Get memory statistics
   */
  getStats() {
    return {
      totalAllocated: this.totalAllocated,
      allocationCount: this.allocations.size,
      allocations: this.logger.isEnabled("debug") ? Array.from(this.allocations.values()) : []
    };
  }
  /**
   * Check for memory leaks
   */
  checkLeaks() {
    if (this.allocations.size > 0) {
      this.logger.warn(
        LOG_SOURCE$3,
        LOG_CATEGORY$3,
        \`Potential memory leak: \${this.allocations.size} unfreed allocations\`
      );
      for (const [ptr, alloc] of this.allocations) {
        this.logger.warn(LOG_SOURCE$3, LOG_CATEGORY$3, \`  - \${ptr}: \${alloc.size} bytes\`, alloc.stack);
      }
    }
  }
}
const SYSFONTINFO_SIZE = 36;
const OFFSET_VERSION = 0;
const OFFSET_RELEASE = 4;
const OFFSET_ENUMFONTS = 8;
const OFFSET_MAPFONT = 12;
const OFFSET_GETFONT = 16;
const OFFSET_GETFONTDATA = 20;
const OFFSET_GETFACENAME = 24;
const OFFSET_GETFONTCHARSET = 28;
const OFFSET_DELETEFONT = 32;
const LOG_SOURCE$2 = "pdfium";
const LOG_CATEGORY$2 = "font-fallback";
class FontFallbackManager {
  constructor(config, logger = new NoopLogger()) {
    this.fontHandles = /* @__PURE__ */ new Map();
    this.fontCache = /* @__PURE__ */ new Map();
    this.nextHandleId = 1;
    this.module = null;
    this.enabled = false;
    this.structPtr = 0;
    this.releaseFnPtr = 0;
    this.enumFontsFnPtr = 0;
    this.mapFontFnPtr = 0;
    this.getFontFnPtr = 0;
    this.getFontDataFnPtr = 0;
    this.getFaceNameFnPtr = 0;
    this.getFontCharsetFnPtr = 0;
    this.deleteFontFnPtr = 0;
    this.fontConfig = config;
    this.logger = logger;
  }
  /**
   * Initialize the font fallback system and attach to PDFium module
   */
  initialize(module) {
    if (this.enabled) {
      this.logger.warn(LOG_SOURCE$2, LOG_CATEGORY$2, "Font fallback already initialized");
      return;
    }
    this.module = module;
    const pdfium = module.pdfium;
    if (typeof pdfium.addFunction !== "function") {
      this.logger.error(
        LOG_SOURCE$2,
        LOG_CATEGORY$2,
        "addFunction not available. Make sure WASM is compiled with -sALLOW_TABLE_GROWTH"
      );
      return;
    }
    try {
      this.structPtr = pdfium.wasmExports.malloc(SYSFONTINFO_SIZE);
      if (!this.structPtr) {
        throw new Error("Failed to allocate FPDF_SYSFONTINFO struct");
      }
      for (let i = 0; i < SYSFONTINFO_SIZE; i++) {
        pdfium.setValue(this.structPtr + i, 0, "i8");
      }
      this.releaseFnPtr = pdfium.addFunction((_pThis) => {
      }, "vi");
      this.enumFontsFnPtr = pdfium.addFunction((_pThis, _pMapper) => {
      }, "vii");
      this.mapFontFnPtr = pdfium.addFunction(
        (_pThis, weight, bItalic, charset, pitchFamily, facePtr, bExactPtr) => {
          const face = facePtr ? pdfium.UTF8ToString(facePtr) : "";
          const handle = this.mapFont(weight, bItalic, charset, pitchFamily, face);
          if (bExactPtr) {
            pdfium.setValue(bExactPtr, 0, "i32");
          }
          return handle;
        },
        "iiiiiiii"
      );
      this.getFontFnPtr = pdfium.addFunction((_pThis, facePtr) => {
        const face = facePtr ? pdfium.UTF8ToString(facePtr) : "";
        return this.mapFont(400, 0, 0, 0, face);
      }, "iii");
      this.getFontDataFnPtr = pdfium.addFunction(
        (_pThis, hFont, table, buffer, bufSize) => {
          return this.getFontData(hFont, table, buffer, bufSize);
        },
        "iiiiii"
      );
      this.getFaceNameFnPtr = pdfium.addFunction(
        (_pThis, _hFont, _buffer, _bufSize) => {
          return 0;
        },
        "iiiii"
      );
      this.getFontCharsetFnPtr = pdfium.addFunction((_pThis, hFont) => {
        const handle = this.fontHandles.get(hFont);
        return (handle == null ? void 0 : handle.charset) ?? 0;
      }, "iii");
      this.deleteFontFnPtr = pdfium.addFunction((_pThis, hFont) => {
        this.deleteFont(hFont);
      }, "vii");
      pdfium.setValue(this.structPtr + OFFSET_VERSION, 1, "i32");
      pdfium.setValue(this.structPtr + OFFSET_RELEASE, this.releaseFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_ENUMFONTS, this.enumFontsFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_MAPFONT, this.mapFontFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_GETFONT, this.getFontFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_GETFONTDATA, this.getFontDataFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_GETFACENAME, this.getFaceNameFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_GETFONTCHARSET, this.getFontCharsetFnPtr, "i32");
      pdfium.setValue(this.structPtr + OFFSET_DELETEFONT, this.deleteFontFnPtr, "i32");
      module.FPDF_SetSystemFontInfo(this.structPtr);
      this.enabled = true;
      this.logger.info(
        LOG_SOURCE$2,
        LOG_CATEGORY$2,
        "Font fallback system initialized (pure TypeScript)",
        Object.keys(this.fontConfig.fonts)
      );
    } catch (error) {
      this.logger.error(LOG_SOURCE$2, LOG_CATEGORY$2, "Failed to initialize font fallback", error);
      this.cleanup();
      throw error;
    }
  }
  /**
   * Disable the font fallback system and clean up resources
   */
  disable() {
    if (!this.enabled || !this.module) {
      return;
    }
    this.module.FPDF_SetSystemFontInfo(0);
    this.cleanup();
    this.enabled = false;
    this.logger.debug(LOG_SOURCE$2, LOG_CATEGORY$2, "Font fallback system disabled");
  }
  /**
   * Clean up allocated resources
   */
  cleanup() {
    if (!this.module) return;
    const pdfium = this.module.pdfium;
    if (this.structPtr) {
      pdfium.wasmExports.free(this.structPtr);
      this.structPtr = 0;
    }
    const removeIfExists = (ptr) => {
      if (ptr && typeof pdfium.removeFunction === "function") {
        try {
          pdfium.removeFunction(ptr);
        } catch {
        }
      }
    };
    removeIfExists(this.releaseFnPtr);
    removeIfExists(this.enumFontsFnPtr);
    removeIfExists(this.mapFontFnPtr);
    removeIfExists(this.getFontFnPtr);
    removeIfExists(this.getFontDataFnPtr);
    removeIfExists(this.getFaceNameFnPtr);
    removeIfExists(this.getFontCharsetFnPtr);
    removeIfExists(this.deleteFontFnPtr);
    this.releaseFnPtr = 0;
    this.enumFontsFnPtr = 0;
    this.mapFontFnPtr = 0;
    this.getFontFnPtr = 0;
    this.getFontDataFnPtr = 0;
    this.getFaceNameFnPtr = 0;
    this.getFontCharsetFnPtr = 0;
    this.deleteFontFnPtr = 0;
  }
  /**
   * Check if font fallback is enabled
   */
  isEnabled() {
    return this.enabled;
  }
  /**
   * Get statistics about font loading
   */
  getStats() {
    return {
      handleCount: this.fontHandles.size,
      cacheSize: this.fontCache.size,
      cachedUrls: Array.from(this.fontCache.keys())
    };
  }
  /**
   * Pre-load fonts for specific charsets (optional optimization)
   * This can be called to warm the cache before rendering
   */
  async preloadFonts(charsets) {
    const urls = charsets.map((charset) => this.getFontUrlForCharset(charset)).filter((url) => url !== null);
    const uniqueUrls = [...new Set(urls)];
    await Promise.all(
      uniqueUrls.map(async (url) => {
        if (!this.fontCache.has(url)) {
          try {
            const data = await this.fetchFontAsync(url);
            if (data) {
              this.fontCache.set(url, data);
              this.logger.debug(LOG_SOURCE$2, LOG_CATEGORY$2, \`Pre-loaded font: \${url}\`);
            }
          } catch (error) {
            this.logger.warn(LOG_SOURCE$2, LOG_CATEGORY$2, \`Failed to pre-load font: \${url}\`, error);
          }
        }
      })
    );
  }
  // ============================================================================
  // PDFium Callback Implementations
  // ============================================================================
  /**
   * MapFont - called by PDFium when it needs a font
   */
  mapFont(weight, bItalic, charset, pitchFamily, face) {
    const italic = bItalic !== 0;
    this.logger.debug(LOG_SOURCE$2, LOG_CATEGORY$2, "MapFont called", {
      weight,
      italic,
      charset,
      pitchFamily,
      face
    });
    const result = this.findBestFontMatch(charset, weight, italic);
    if (!result) {
      this.logger.debug(LOG_SOURCE$2, LOG_CATEGORY$2, \`No font configured for charset \${charset}\`);
      return 0;
    }
    const handle = {
      id: this.nextHandleId++,
      charset,
      weight,
      italic,
      url: result.url,
      data: null
    };
    this.fontHandles.set(handle.id, handle);
    this.logger.debug(
      LOG_SOURCE$2,
      LOG_CATEGORY$2,
      \`Created font handle \${handle.id} for \${result.url} (requested: weight=\${weight}, italic=\${italic}, matched: weight=\${result.matchedWeight}, italic=\${result.matchedItalic})\`
    );
    return handle.id;
  }
  /**
   * GetFontData - called by PDFium to get font bytes
   */
  getFontData(fontHandle, table, bufferPtr, bufSize) {
    const handle = this.fontHandles.get(fontHandle);
    if (!handle) {
      this.logger.warn(LOG_SOURCE$2, LOG_CATEGORY$2, \`Unknown font handle: \${fontHandle}\`);
      return 0;
    }
    if (!handle.data) {
      if (this.fontCache.has(handle.url)) {
        handle.data = this.fontCache.get(handle.url);
      } else {
        handle.data = this.fetchFontSync(handle.url);
        if (handle.data) {
          this.fontCache.set(handle.url, handle.data);
        }
      }
    }
    if (!handle.data) {
      this.logger.warn(LOG_SOURCE$2, LOG_CATEGORY$2, \`Failed to load font: \${handle.url}\`);
      return 0;
    }
    const fontData = handle.data;
    if (table !== 0) {
      this.logger.debug(
        LOG_SOURCE$2,
        LOG_CATEGORY$2,
        \`Table \${table} requested - returning 0 to request whole file\`
      );
      return 0;
    }
    if (bufferPtr === 0 || bufSize < fontData.length) {
      return fontData.length;
    }
    if (this.module) {
      const heap = this.module.pdfium.HEAPU8;
      heap.set(fontData, bufferPtr);
      this.logger.debug(
        LOG_SOURCE$2,
        LOG_CATEGORY$2,
        \`Copied \${fontData.length} bytes to buffer for handle \${fontHandle}\`
      );
    }
    return fontData.length;
  }
  /**
   * DeleteFont - called by PDFium when done with a font
   */
  deleteFont(fontHandle) {
    const handle = this.fontHandles.get(fontHandle);
    if (handle) {
      this.logger.debug(LOG_SOURCE$2, LOG_CATEGORY$2, \`Deleting font handle \${fontHandle}\`);
      this.fontHandles.delete(fontHandle);
    }
  }
  // ============================================================================
  // Helper Methods
  // ============================================================================
  /**
   * Find the best matching font variant for the given parameters
   */
  findBestFontMatch(charset, requestedWeight, requestedItalic) {
    const { fonts: fonts2, defaultFont, baseUrl } = this.fontConfig;
    const entry = fonts2[charset] ?? defaultFont;
    if (!entry) {
      return null;
    }
    const variants = this.normalizeToVariants(entry);
    if (variants.length === 0) {
      return null;
    }
    const best = this.selectBestVariant(variants, requestedWeight, requestedItalic);
    let url = best.url;
    if (baseUrl && !url.startsWith("http://") && !url.startsWith("https://") && !url.startsWith("/")) {
      url = \`\${baseUrl}/\${url}\`;
    }
    return {
      url,
      matchedWeight: best.weight ?? 400,
      matchedItalic: best.italic ?? false
    };
  }
  /**
   * Normalize a FontEntry to an array of FontVariants
   */
  normalizeToVariants(entry) {
    if (typeof entry === "string") {
      return [{ url: entry, weight: 400, italic: false }];
    }
    if (Array.isArray(entry)) {
      return entry.map((v) => ({
        url: v.url,
        weight: v.weight ?? 400,
        italic: v.italic ?? false
      }));
    }
    return [{ url: entry.url, weight: entry.weight ?? 400, italic: entry.italic ?? false }];
  }
  /**
   * Select the best matching variant based on weight and italic
   * Uses CSS font matching algorithm principles:
   * 1. Exact italic match preferred
   * 2. Closest weight (with bias toward bolder for weights >= 400)
   */
  selectBestVariant(variants, requestedWeight, requestedItalic) {
    if (variants.length === 1) {
      return variants[0];
    }
    const italicMatches = variants.filter((v) => (v.italic ?? false) === requestedItalic);
    const candidates = italicMatches.length > 0 ? italicMatches : variants;
    let bestMatch = candidates[0];
    let bestDistance = Math.abs((bestMatch.weight ?? 400) - requestedWeight);
    for (const variant of candidates) {
      const variantWeight = variant.weight ?? 400;
      const distance = Math.abs(variantWeight - requestedWeight);
      if (distance < bestDistance) {
        bestMatch = variant;
        bestDistance = distance;
      } else if (distance === bestDistance) {
        const currentWeight = bestMatch.weight ?? 400;
        if (requestedWeight >= 500) {
          if (variantWeight > currentWeight) {
            bestMatch = variant;
          }
        } else {
          if (variantWeight < currentWeight) {
            bestMatch = variant;
          }
        }
      }
    }
    return bestMatch;
  }
  /**
   * Get font URL for a charset (backward compatible helper)
   */
  getFontUrlForCharset(charset) {
    const result = this.findBestFontMatch(charset, 400, false);
    return (result == null ? void 0 : result.url) ?? null;
  }
  /**
   * Fetch font data synchronously
   * Uses custom fontLoader if provided, otherwise falls back to XMLHttpRequest (browser)
   */
  fetchFontSync(pathOrUrl) {
    this.logger.debug(LOG_SOURCE$2, LOG_CATEGORY$2, \`Fetching font synchronously: \${pathOrUrl}\`);
    if (this.fontConfig.fontLoader) {
      try {
        const data = this.fontConfig.fontLoader(pathOrUrl);
        if (data) {
          this.logger.info(
            LOG_SOURCE$2,
            LOG_CATEGORY$2,
            \`Loaded font via custom loader: \${pathOrUrl} (\${data.length} bytes)\`
          );
        } else {
          this.logger.warn(
            LOG_SOURCE$2,
            LOG_CATEGORY$2,
            \`Custom font loader returned null for: \${pathOrUrl}\`
          );
        }
        return data;
      } catch (error) {
        this.logger.error(
          LOG_SOURCE$2,
          LOG_CATEGORY$2,
          \`Error in custom font loader: \${pathOrUrl}\`,
          error
        );
        return null;
      }
    }
    try {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", pathOrUrl, false);
      xhr.responseType = "arraybuffer";
      xhr.send();
      if (xhr.status === 200) {
        const data = new Uint8Array(xhr.response);
        this.logger.info(
          LOG_SOURCE$2,
          LOG_CATEGORY$2,
          \`Loaded font: \${pathOrUrl} (\${data.length} bytes)\`
        );
        return data;
      } else {
        this.logger.error(
          LOG_SOURCE$2,
          LOG_CATEGORY$2,
          \`Failed to load font: \${pathOrUrl} (HTTP \${xhr.status})\`
        );
        return null;
      }
    } catch (error) {
      this.logger.error(LOG_SOURCE$2, LOG_CATEGORY$2, \`Error fetching font: \${pathOrUrl}\`, error);
      return null;
    }
  }
  /**
   * Fetch font data asynchronously (for preloading)
   * Uses custom fontLoader if provided, otherwise falls back to fetch API
   */
  async fetchFontAsync(pathOrUrl) {
    if (this.fontConfig.fontLoader) {
      try {
        return this.fontConfig.fontLoader(pathOrUrl);
      } catch {
        return null;
      }
    }
    try {
      const response = await fetch(pathOrUrl);
      if (response.ok) {
        const buffer = await response.arrayBuffer();
        return new Uint8Array(buffer);
      }
      return null;
    } catch {
      return null;
    }
  }
}
const LOG_SOURCE$1 = "PDFiumEngine";
const LOG_CATEGORY$1 = "Engine";
class PdfiumNative {
  /**
   * Create an instance of PdfiumNative and initialize PDFium
   * @param wasmModule - pdfium wasm module
   * @param options - configuration options
   */
  constructor(pdfiumModule, options = {}) {
    this.pdfiumModule = pdfiumModule;
    this.memoryLeakCheckInterval = null;
    this.fontFallbackManager = null;
    const { logger = new NoopLogger(), fontFallback } = options;
    this.logger = logger;
    this.memoryManager = new MemoryManager(this.pdfiumModule, this.logger);
    this.cache = new PdfCache(this.pdfiumModule, this.memoryManager);
    if (this.logger.isEnabled("debug")) {
      this.memoryLeakCheckInterval = setInterval(() => {
        this.memoryManager.checkLeaks();
      }, 1e4);
    }
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "initialize");
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Initialize\`, "Begin", "General");
    this.pdfiumModule.PDFiumExt_Init();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Initialize\`, "End", "General");
    if (fontFallback) {
      this.fontFallbackManager = new FontFallbackManager(fontFallback, this.logger);
      this.fontFallbackManager.initialize(this.pdfiumModule);
      this.logger.info(LOG_SOURCE$1, LOG_CATEGORY$1, "Font fallback system enabled");
    }
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.destroy}
   *
   * @public
   */
  destroy() {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "destroy");
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Destroy\`, "Begin", "General");
    if (this.fontFallbackManager) {
      this.fontFallbackManager.disable();
      this.fontFallbackManager = null;
    }
    this.pdfiumModule.FPDF_DestroyLibrary();
    if (this.memoryLeakCheckInterval) {
      clearInterval(this.memoryLeakCheckInterval);
      this.memoryLeakCheckInterval = null;
    }
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Destroy\`, "End", "General");
    return PdfTaskHelper.resolve(true);
  }
  /**
   * Get the font fallback manager instance
   * Useful for pre-loading fonts or checking stats
   */
  getFontFallbackManager() {
    return this.fontFallbackManager;
  }
  /** Write a UTF-16LE (WIDESTRING) to wasm, call \`fn(ptr)\`, then free. */
  withWString(value, fn) {
    const length = (value.length + 1) * 2;
    const ptr = this.memoryManager.malloc(length);
    try {
      this.pdfiumModule.pdfium.stringToUTF16(value, ptr, length);
      return fn(ptr);
    } finally {
      this.memoryManager.free(ptr);
    }
  }
  /** Write a float[] to wasm, call \`fn(ptr, count)\`, then free. */
  withFloatArray(values, fn) {
    const arr = values ?? [];
    const bytes = arr.length * 4;
    const ptr = bytes ? this.memoryManager.malloc(bytes) : WasmPointer(0);
    try {
      if (bytes) {
        for (let i = 0; i < arr.length; i++) {
          this.pdfiumModule.pdfium.setValue(ptr + i * 4, arr[i], "float");
        }
      }
      return fn(ptr, arr.length);
    } finally {
      if (bytes) this.memoryManager.free(ptr);
    }
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.openDocument}
   *
   * @public
   */
  openDocumentBuffer(file, options) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "openDocumentBuffer", file, options);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`OpenDocumentBuffer\`, "Begin", file.id);
    const normalizeRotation = (options == null ? void 0 : options.normalizeRotation) ?? false;
    const array = new Uint8Array(file.content);
    const length = array.length;
    const filePtr = this.memoryManager.malloc(length);
    this.pdfiumModule.pdfium.HEAPU8.set(array, filePtr);
    const docPtr = this.pdfiumModule.FPDF_LoadMemDocument(filePtr, length, (options == null ? void 0 : options.password) ?? "");
    if (!docPtr) {
      const lastError = this.pdfiumModule.FPDF_GetLastError();
      this.logger.error(LOG_SOURCE$1, LOG_CATEGORY$1, \`FPDF_LoadMemDocument failed with \${lastError}\`);
      this.memoryManager.free(filePtr);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`OpenDocumentBuffer\`, "End", file.id);
      return PdfTaskHelper.reject({
        code: lastError,
        message: \`FPDF_LoadMemDocument failed\`
      });
    }
    const pageCount = this.pdfiumModule.FPDF_GetPageCount(docPtr);
    const pages = [];
    const sizePtr = this.memoryManager.malloc(8);
    const boxPtr = this.memoryManager.malloc(16);
    for (let index = 0; index < pageCount; index++) {
      const result = normalizeRotation ? this.pdfiumModule.EPDF_GetPageSizeByIndexNormalized(docPtr, index, sizePtr) : this.pdfiumModule.FPDF_GetPageSizeByIndexF(docPtr, index, sizePtr);
      if (!result) {
        const lastError = this.pdfiumModule.FPDF_GetLastError();
        this.logger.error(
          LOG_SOURCE$1,
          LOG_CATEGORY$1,
          \`\${normalizeRotation ? "EPDF_GetPageSizeByIndexNormalized" : "FPDF_GetPageSizeByIndexF"} failed with \${lastError}\`
        );
        this.memoryManager.free(sizePtr);
        this.memoryManager.free(boxPtr);
        this.pdfiumModule.FPDF_CloseDocument(docPtr);
        this.memoryManager.free(filePtr);
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`OpenDocumentBuffer\`, "End", file.id);
        return PdfTaskHelper.reject({
          code: lastError,
          message: \`\${normalizeRotation ? "EPDF_GetPageSizeByIndexNormalized" : "FPDF_GetPageSizeByIndexF"} failed\`
        });
      }
      const rotation = this.pdfiumModule.EPDF_GetPageRotationByIndex(docPtr, index);
      const objectNumber = this.pdfiumModule.EPDFDoc_GetPageObjectNumberByIndex(docPtr, index);
      const boxes = this.readPageBoxes(docPtr, index, boxPtr);
      const page = {
        index,
        size: {
          width: this.pdfiumModule.pdfium.getValue(sizePtr, "float"),
          height: this.pdfiumModule.pdfium.getValue(sizePtr + 4, "float")
        },
        rotation,
        objectNumber,
        boxes
      };
      pages.push(page);
    }
    this.memoryManager.free(sizePtr);
    this.memoryManager.free(boxPtr);
    const isEncrypted = this.pdfiumModule.EPDF_IsEncrypted(docPtr);
    const isOwnerUnlocked = this.pdfiumModule.EPDF_IsOwnerUnlocked(docPtr);
    const permissions = this.pdfiumModule.FPDF_GetDocPermissions(docPtr);
    const pdfDoc = {
      id: file.id,
      pageCount,
      pages,
      isEncrypted,
      isOwnerUnlocked,
      permissions,
      normalizedRotation: normalizeRotation
    };
    this.cache.setDocument(file.id, filePtr, docPtr, normalizeRotation);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`OpenDocumentBuffer\`, "End", file.id);
    return PdfTaskHelper.resolve(pdfDoc);
  }
  /**
   * Create a new empty PDF document and register it in the cache.
   *
   * @param id - unique document identifier
   * @returns task containing the empty PdfDocumentObject
   */
  createDocument(id) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "createDocument", id);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "CreateDocument", "Begin", id);
    const docPtr = this.pdfiumModule.FPDF_CreateNewDocument();
    if (!docPtr) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "CreateDocument", "End", id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "can not create new document"
      });
    }
    const pdfDoc = {
      id,
      pageCount: 0,
      pages: [],
      isEncrypted: false,
      isOwnerUnlocked: true,
      permissions: 4294967295,
      normalizedRotation: false
    };
    this.cache.setDocument(id, 0, docPtr, false);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "CreateDocument", "End", id);
    return PdfTaskHelper.resolve(pdfDoc);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getMetadata}
   *
   * @public
   */
  getMetadata(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getMetadata", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetMetadata\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetMetadata\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const creationRaw = this.readMetaText(ctx.docPtr, "CreationDate");
    const modRaw = this.readMetaText(ctx.docPtr, "ModDate");
    const metadata = {
      title: this.readMetaText(ctx.docPtr, "Title"),
      author: this.readMetaText(ctx.docPtr, "Author"),
      subject: this.readMetaText(ctx.docPtr, "Subject"),
      keywords: this.readMetaText(ctx.docPtr, "Keywords"),
      producer: this.readMetaText(ctx.docPtr, "Producer"),
      creator: this.readMetaText(ctx.docPtr, "Creator"),
      creationDate: creationRaw ? pdfDateToDate(creationRaw) ?? null : null,
      modificationDate: modRaw ? pdfDateToDate(modRaw) ?? null : null,
      trapped: this.getMetaTrapped(ctx.docPtr),
      custom: this.readAllMeta(ctx.docPtr, true)
    };
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetMetadata\`, "End", doc.id);
    return PdfTaskHelper.resolve(metadata);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.setMetadata}
   *
   * @public
   */
  setMetadata(doc, meta) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "setMetadata", doc, meta);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "SetMetadata", "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "SetMetadata", "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const strMap = [
      ["title", "Title"],
      ["author", "Author"],
      ["subject", "Subject"],
      ["keywords", "Keywords"],
      ["producer", "Producer"],
      ["creator", "Creator"]
    ];
    let ok = true;
    for (const [field, key] of strMap) {
      const v = meta[field];
      if (v === void 0) continue;
      const s = v === null ? null : v;
      if (!this.setMetaText(ctx.docPtr, key, s)) ok = false;
    }
    const writeDate = (field, key) => {
      const v = meta[field];
      if (v === void 0) return;
      if (v === null) {
        if (!this.setMetaText(ctx.docPtr, key, null)) ok = false;
        return;
      }
      const d = v;
      const raw = dateToPdfDate(d);
      if (!this.setMetaText(ctx.docPtr, key, raw)) ok = false;
    };
    writeDate("creationDate", "CreationDate");
    writeDate("modificationDate", "ModDate");
    if (meta.trapped !== void 0) {
      if (!this.setMetaTrapped(ctx.docPtr, meta.trapped ?? null)) ok = false;
    }
    if (meta.custom !== void 0) {
      for (const [key, value] of Object.entries(meta.custom)) {
        if (!isValidCustomKey(key)) {
          this.logger.warn(LOG_SOURCE$1, LOG_CATEGORY$1, "Invalid custom metadata key skipped", key);
          continue;
        }
        if (!this.setMetaText(ctx.docPtr, key, value ?? null)) ok = false;
      }
    }
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "SetMetadata", "End", doc.id);
    return ok ? PdfTaskHelper.resolve(true) : PdfTaskHelper.reject({
      code: PdfErrorCode.Unknown,
      message: "one or more metadata fields could not be written"
    });
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getDocPermissions}
   *
   * @public
   */
  getDocPermissions(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getDocPermissions", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`getDocPermissions\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`getDocPermissions\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const permissions = this.pdfiumModule.FPDF_GetDocPermissions(ctx.docPtr);
    return PdfTaskHelper.resolve(permissions);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getDocUserPermissions}
   *
   * @public
   */
  getDocUserPermissions(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getDocUserPermissions", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`getDocUserPermissions\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`getDocUserPermissions\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const permissions = this.pdfiumModule.FPDF_GetDocUserPermissions(ctx.docPtr);
    return PdfTaskHelper.resolve(permissions);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getSignatures}
   *
   * @public
   */
  getSignatures(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getSignatures", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetSignatures\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetSignatures\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const signatures = [];
    const count = this.pdfiumModule.FPDF_GetSignatureCount(ctx.docPtr);
    for (let i = 0; i < count; i++) {
      const signatureObjPtr = this.pdfiumModule.FPDF_GetSignatureObject(ctx.docPtr, i);
      const contents = readArrayBuffer(this.pdfiumModule.pdfium, (buffer, bufferSize) => {
        return this.pdfiumModule.FPDFSignatureObj_GetContents(signatureObjPtr, buffer, bufferSize);
      });
      const byteRange = readArrayBuffer(this.pdfiumModule.pdfium, (buffer, bufferSize) => {
        return this.pdfiumModule.FPDFSignatureObj_GetByteRange(signatureObjPtr, buffer, bufferSize) * 4;
      });
      const subFilter = readArrayBuffer(this.pdfiumModule.pdfium, (buffer, bufferSize) => {
        return this.pdfiumModule.FPDFSignatureObj_GetSubFilter(signatureObjPtr, buffer, bufferSize);
      });
      const reason = readString(
        this.pdfiumModule.pdfium,
        (buffer, bufferLength) => {
          return this.pdfiumModule.FPDFSignatureObj_GetReason(
            signatureObjPtr,
            buffer,
            bufferLength
          );
        },
        this.pdfiumModule.pdfium.UTF16ToString
      );
      const time = readString(
        this.pdfiumModule.pdfium,
        (buffer, bufferLength) => {
          return this.pdfiumModule.FPDFSignatureObj_GetTime(signatureObjPtr, buffer, bufferLength);
        },
        this.pdfiumModule.pdfium.UTF8ToString
      );
      const docMDP = this.pdfiumModule.FPDFSignatureObj_GetDocMDPPermission(signatureObjPtr);
      signatures.push({
        contents,
        byteRange,
        subFilter,
        reason,
        time,
        docMDP
      });
    }
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetSignatures\`, "End", doc.id);
    return PdfTaskHelper.resolve(signatures);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getBookmarks}
   *
   * @public
   */
  getBookmarks(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getBookmarks", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetBookmarks\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`getBookmarks\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const bookmarks = this.readPdfBookmarks(ctx.docPtr, 0);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetBookmarks\`, "End", doc.id);
    return PdfTaskHelper.resolve({
      bookmarks
    });
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.setBookmarks}
   *
   * @public
   */
  setBookmarks(doc, list) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "setBookmarks", doc, list);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SetBookmarks\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SetBookmarks\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    if (!this.pdfiumModule.EPDFBookmark_Clear(ctx.docPtr)) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SetBookmarks\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: "failed to clear existing bookmarks"
      });
    }
    const build = (parentPtr, items) => {
      var _a;
      for (const item of items) {
        const bmPtr = this.withWString(
          item.title ?? "",
          (wptr) => this.pdfiumModule.EPDFBookmark_AppendChild(ctx.docPtr, parentPtr, wptr)
        );
        if (!bmPtr) return false;
        if (item.target) {
          const ok2 = this.applyBookmarkTarget(ctx.docPtr, bmPtr, item.target);
          if (!ok2) return false;
        }
        if ((_a = item.children) == null ? void 0 : _a.length) {
          const ok2 = build(bmPtr, item.children);
          if (!ok2) return false;
        }
      }
      return true;
    };
    const ok = build(
      /*top-level*/
      0,
      list
    );
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SetBookmarks\`, "End", doc.id);
    if (!ok) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: "failed to build bookmark tree"
      });
    }
    return PdfTaskHelper.resolve(true);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.deleteBookmarks}
   *
   * @public
   */
  deleteBookmarks(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "deleteBookmarks", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteBookmarks\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteBookmarks\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const ok = this.pdfiumModule.EPDFBookmark_Clear(ctx.docPtr);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteBookmarks\`, "End", doc.id);
    return ok ? PdfTaskHelper.resolve(true) : PdfTaskHelper.reject({
      code: PdfErrorCode.Unknown,
      message: "failed to clear bookmarks"
    });
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.renderPage}
   *
   * @public
   */
  renderPageRaw(doc, page, options) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "renderPage", doc, page, options);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`RenderPage\`, "Begin", \`\${doc.id}-\${page.index}\`);
    const rect = { origin: { x: 0, y: 0 }, size: page.size };
    const task = this.renderRectEncoded(doc, page, rect, options);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`RenderPage\`, "End", \`\${doc.id}-\${page.index}\`);
    return task;
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.renderPageRect}
   *
   * @public
   */
  renderPageRect(doc, page, rect, options) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "renderPageRect", doc, page, rect, options);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderPageRect\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const task = this.renderRectEncoded(doc, page, rect, options);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`RenderPageRect\`, "End", \`\${doc.id}-\${page.index}\`);
    return task;
  }
  getDocumentJavaScriptActions(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getDocumentJavaScriptActions", doc);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const count = this.pdfiumModule.FPDFDoc_GetJavaScriptActionCount(ctx.docPtr);
    if (count < 0) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: "failed to read document javascript actions"
      });
    }
    const actions = [];
    for (let index = 0; index < count; index++) {
      const actionPtr = this.pdfiumModule.FPDFDoc_GetJavaScriptAction(ctx.docPtr, index);
      if (!actionPtr) continue;
      try {
        const name = readString(
          this.pdfiumModule.pdfium,
          (buffer, bufferLength) => this.pdfiumModule.FPDFJavaScriptAction_GetName(actionPtr, buffer, bufferLength),
          this.pdfiumModule.pdfium.UTF16ToString
        ) ?? "";
        const script = readString(
          this.pdfiumModule.pdfium,
          (buffer, bufferLength) => this.pdfiumModule.FPDFJavaScriptAction_GetScript(actionPtr, buffer, bufferLength),
          this.pdfiumModule.pdfium.UTF16ToString
        ) ?? "";
        if (!script) continue;
        actions.push({
          id: \`document:\${index}:\${name}\`,
          trigger: PdfJavaScriptActionTrigger.DocumentNamed,
          name,
          script
        });
      } finally {
        this.pdfiumModule.FPDFDoc_CloseJavaScriptAction(actionPtr);
      }
    }
    return PdfTaskHelper.resolve(actions);
  }
  getPageAnnoWidgets(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageAnnoWidgets", doc, page);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnoWidgets\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`GetPageAnnoWidgets\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const annotationWidgets = this.readPageAnnoWidgets(doc, ctx, page);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnoWidgets\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnoWidgets\`,
      \`\${doc.id}-\${page.index}\`,
      annotationWidgets
    );
    return PdfTaskHelper.resolve(annotationWidgets);
  }
  getPageWidgetJavaScriptActions(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageWidgetJavaScriptActions", doc, page);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const actions = [];
    ctx.borrowPage(page.index, (pageCtx) => {
      pageCtx.withFormHandle((formHandle) => {
        const annotCount = this.pdfiumModule.FPDFPage_GetAnnotCount(pageCtx.pagePtr);
        for (let i = 0; i < annotCount; i++) {
          pageCtx.withAnnotation(i, (annotPtr) => {
            const subtype = this.pdfiumModule.FPDFAnnot_GetSubtype(
              annotPtr
            );
            if (subtype !== PdfAnnotationSubtype.WIDGET) return;
            let annotationId = this.getAnnotString(annotPtr, "NM");
            if (!annotationId) {
              annotationId = uuidV4();
              this.setAnnotString(annotPtr, "NM", annotationId);
            }
            const fieldName = readString(
              this.pdfiumModule.pdfium,
              (buffer, bufferLength) => this.pdfiumModule.FPDFAnnot_GetFormFieldName(
                formHandle,
                annotPtr,
                buffer,
                bufferLength
              ),
              this.pdfiumModule.pdfium.UTF16ToString
            ) ?? "";
            const eventConfigs = [
              {
                event: PDF_ANNOT_AACTION_EVENT.KEY_STROKE,
                eventType: PdfJavaScriptWidgetEventType.Keystroke,
                trigger: PdfJavaScriptActionTrigger.WidgetKeystroke
              },
              {
                event: PDF_ANNOT_AACTION_EVENT.FORMAT,
                eventType: PdfJavaScriptWidgetEventType.Format,
                trigger: PdfJavaScriptActionTrigger.WidgetFormat
              },
              {
                event: PDF_ANNOT_AACTION_EVENT.VALIDATE,
                eventType: PdfJavaScriptWidgetEventType.Validate,
                trigger: PdfJavaScriptActionTrigger.WidgetValidate
              },
              {
                event: PDF_ANNOT_AACTION_EVENT.CALCULATE,
                eventType: PdfJavaScriptWidgetEventType.Calculate,
                trigger: PdfJavaScriptActionTrigger.WidgetCalculate
              }
            ];
            for (const config of eventConfigs) {
              const script = readString(
                this.pdfiumModule.pdfium,
                (buffer, bufferLength) => this.pdfiumModule.FPDFAnnot_GetFormAdditionalActionJavaScript(
                  formHandle,
                  annotPtr,
                  config.event,
                  buffer,
                  bufferLength
                ),
                this.pdfiumModule.pdfium.UTF16ToString
              ) ?? "";
              if (!script) continue;
              actions.push({
                id: \`widget:\${page.index}:\${annotationId}:\${config.eventType}\`,
                trigger: config.trigger,
                eventType: config.eventType,
                pageIndex: page.index,
                annotationId,
                fieldName,
                script
              });
            }
          });
        }
      });
    });
    return PdfTaskHelper.resolve(actions);
  }
  regenerateWidgetAppearances(doc, page, annotationIds) {
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const idSet = new Set(annotationIds);
    let regenerated = 0;
    ctx.borrowPage(page.index, (pageCtx) => {
      const count = this.pdfiumModule.FPDFPage_GetAnnotCount(pageCtx.pagePtr);
      for (let i = 0; i < count; i++) {
        pageCtx.withAnnotation(i, (annotPtr) => {
          const nm = this.getAnnotString(annotPtr, "NM");
          if (nm && idSet.has(nm)) {
            this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotPtr);
            regenerated++;
          }
        });
      }
      if (regenerated > 0) {
        this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
      }
    });
    return PdfTaskHelper.resolve(regenerated > 0);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getPageAnnotations}
   *
   * @public
   */
  getPageAnnotations(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageAnnotations", doc, page);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnotations\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`GetPageAnnotations\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const annotations = this.readPageAnnotations(doc, ctx, page);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnotations\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnotations\`,
      \`\${doc.id}-\${page.index}\`,
      annotations
    );
    return PdfTaskHelper.resolve(annotations);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.createPageAnnotation}
   *
   * @public
   */
  createPageAnnotation(doc, page, annotation, context) {
    var _a;
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "createPageAnnotation", doc, page, annotation);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`CreatePageAnnotation\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`CreatePageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    let annotationPtr;
    let widgetFormInfoPtr;
    let widgetFormHandle;
    if (annotation.type === PdfAnnotationSubtype.WIDGET) {
      const widget = annotation;
      widgetFormInfoPtr = this.pdfiumModule.PDFiumExt_OpenFormFillInfo();
      widgetFormHandle = this.pdfiumModule.PDFiumExt_InitFormFillEnvironment(
        ctx.docPtr,
        widgetFormInfoPtr
      );
      this.pdfiumModule.FORM_OnAfterLoadPage(pageCtx.pagePtr, widgetFormHandle);
      const fieldName = ((_a = widget.field) == null ? void 0 : _a.name) ?? "";
      annotationPtr = this.withWString(
        fieldName,
        (namePtr) => this.pdfiumModule.EPDFPage_CreateFormField(
          pageCtx.pagePtr,
          widgetFormHandle,
          widget.field.type,
          namePtr
        )
      );
    } else {
      annotationPtr = this.pdfiumModule.EPDFPage_CreateAnnot(pageCtx.pagePtr, annotation.type);
    }
    if (!annotationPtr) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`CreatePageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      pageCtx.release();
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateAnnot,
        message: "can not create annotation with specified type"
      });
    }
    if (!annotation.id) {
      annotation.id = uuidV4();
    }
    if (!this.setAnnotString(annotationPtr, "NM", annotation.id)) {
      this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
      pageCtx.release();
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantSetAnnotString,
        message: "can not set the name of the annotation"
      });
    }
    if (!this.setPageAnnoRect(doc, page, annotationPtr, annotation.rect)) {
      this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
      pageCtx.release();
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`CreatePageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantSetAnnotRect,
        message: "can not set the rect of the annotation"
      });
    }
    const saveAnnotation = this.prepareAnnotationForSave(annotation);
    let isSucceed = false;
    switch (saveAnnotation.type) {
      case PdfAnnotationSubtype.INK:
        isSucceed = this.addInkStroke(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.STAMP:
        isSucceed = this.addStampContent(
          doc,
          ctx.docPtr,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation,
          context
        );
        break;
      case PdfAnnotationSubtype.TEXT:
        isSucceed = this.addTextContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.FREETEXT:
        isSucceed = this.addFreeTextContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.LINE:
        isSucceed = this.addLineContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.POLYLINE:
      case PdfAnnotationSubtype.POLYGON:
        isSucceed = this.addPolyContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.CIRCLE:
      case PdfAnnotationSubtype.SQUARE:
        isSucceed = this.addShapeContent(doc, page, pageCtx.pagePtr, annotationPtr, saveAnnotation);
        break;
      case PdfAnnotationSubtype.UNDERLINE:
      case PdfAnnotationSubtype.STRIKEOUT:
      case PdfAnnotationSubtype.SQUIGGLY:
      case PdfAnnotationSubtype.HIGHLIGHT:
        isSucceed = this.addTextMarkupContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.LINK:
        isSucceed = this.addLinkContent(
          doc,
          page,
          ctx.docPtr,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.CARET:
        isSucceed = this.addCaretContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.REDACT:
        isSucceed = this.addRedactContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotationPtr,
          saveAnnotation
        );
        break;
      case PdfAnnotationSubtype.WIDGET: {
        const widget = saveAnnotation;
        if (widgetFormHandle !== void 0) {
          switch (widget.field.type) {
            case PDF_FORM_FIELD_TYPE.TEXTFIELD:
              isSucceed = this.addTextFieldContent(widgetFormHandle, annotationPtr, widget);
              break;
            case PDF_FORM_FIELD_TYPE.CHECKBOX:
            case PDF_FORM_FIELD_TYPE.RADIOBUTTON:
              isSucceed = this.addToggleFieldContent(widgetFormHandle, annotationPtr, widget);
              break;
            case PDF_FORM_FIELD_TYPE.COMBOBOX:
            case PDF_FORM_FIELD_TYPE.LISTBOX:
              isSucceed = this.addChoiceFieldContent(widgetFormHandle, annotationPtr, widget);
              break;
          }
        }
        break;
      }
    }
    if (widgetFormHandle !== void 0) {
      this.pdfiumModule.FORM_OnBeforeClosePage(pageCtx.pagePtr, widgetFormHandle);
      this.pdfiumModule.PDFiumExt_ExitFormFillEnvironment(widgetFormHandle);
    }
    if (widgetFormInfoPtr !== void 0) {
      this.pdfiumModule.PDFiumExt_CloseFormFillInfo(widgetFormInfoPtr);
    }
    if (!isSucceed) {
      this.removeAnnotationByName(pageCtx.pagePtr, annotation.id);
      this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
      pageCtx.release();
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`CreatePageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantSetAnnotContent,
        message: "can not add content of the annotation"
      });
    }
    if (annotation.type === PdfAnnotationSubtype.WIDGET) {
      this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotationPtr);
    } else if (annotation.blendMode !== void 0) {
      this.pdfiumModule.EPDFAnnot_GenerateAppearanceWithBlend(annotationPtr, annotation.blendMode);
    } else {
      this.pdfiumModule.EPDFAnnot_GenerateAppearance(annotationPtr);
    }
    this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
    this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
    pageCtx.release();
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`CreatePageAnnotation\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    return PdfTaskHelper.resolve(annotation.id);
  }
  /**
   * Update an existing page annotation in-place
   *
   *  • Locates the annot by page-local index (\`annotation.id\`)
   *  • Re-writes its /Rect and type-specific payload
   *  • Calls FPDFPage_GenerateContent so the new appearance is rendered
   *
   * @returns PdfTask<boolean>  –  true on success
   */
  updatePageAnnotation(doc, page, annotation, options) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "updatePageAnnotation", doc, page, annotation);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "UpdatePageAnnotation",
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        "UpdatePageAnnotation",
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const annotPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
    if (!annotPtr) {
      pageCtx.release();
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        "UpdatePageAnnotation",
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({ code: PdfErrorCode.NotFound, message: "annotation not found" });
    }
    if (!this.setPageAnnoRect(doc, page, annotPtr, annotation.rect)) {
      this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
      pageCtx.release();
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        "UpdatePageAnnotation",
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantSetAnnotRect,
        message: "failed to move annotation"
      });
    }
    const saveAnnotation = this.prepareAnnotationForSave(annotation);
    let ok = false;
    switch (saveAnnotation.type) {
      /* ── Ink ─────────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.INK: {
        if (!this.pdfiumModule.FPDFAnnot_RemoveInkList(annotPtr)) break;
        ok = this.addInkStroke(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Stamp ───────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.STAMP: {
        ok = this.addStampContent(
          doc,
          ctx.docPtr,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      case PdfAnnotationSubtype.TEXT: {
        ok = this.addTextContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Free text ────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.FREETEXT: {
        ok = this.addFreeTextContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Shape ───────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.CIRCLE:
      case PdfAnnotationSubtype.SQUARE: {
        ok = this.addShapeContent(doc, page, pageCtx.pagePtr, annotPtr, saveAnnotation);
        break;
      }
      /* ── Line ─────────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.LINE: {
        ok = this.addLineContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Polygon / Polyline ───────────────────────────────────────────────── */
      case PdfAnnotationSubtype.POLYGON:
      case PdfAnnotationSubtype.POLYLINE: {
        ok = this.addPolyContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Text-markup family ──────────────────────────────────────────────── */
      case PdfAnnotationSubtype.HIGHLIGHT:
      case PdfAnnotationSubtype.UNDERLINE:
      case PdfAnnotationSubtype.STRIKEOUT:
      case PdfAnnotationSubtype.SQUIGGLY: {
        ok = this.addTextMarkupContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Link ─────────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.LINK: {
        ok = this.addLinkContent(
          doc,
          page,
          ctx.docPtr,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Caret ────────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.CARET: {
        ok = this.addCaretContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Redact ───────────────────────────────────────────────────────────── */
      case PdfAnnotationSubtype.REDACT: {
        ok = this.addRedactContent(
          doc,
          page,
          pageCtx.pagePtr,
          annotPtr,
          saveAnnotation
        );
        break;
      }
      /* ── Widget (form field) ─────────────────────────────────────────────── */
      case PdfAnnotationSubtype.WIDGET: {
        const widget = saveAnnotation;
        pageCtx.withFormHandle((formHandle) => {
          switch (widget.field.type) {
            case PDF_FORM_FIELD_TYPE.TEXTFIELD:
              ok = this.addTextFieldContent(formHandle, annotPtr, widget);
              break;
            case PDF_FORM_FIELD_TYPE.CHECKBOX:
            case PDF_FORM_FIELD_TYPE.RADIOBUTTON:
              ok = this.addToggleFieldContent(formHandle, annotPtr, widget);
              break;
            case PDF_FORM_FIELD_TYPE.COMBOBOX:
            case PDF_FORM_FIELD_TYPE.LISTBOX:
              ok = this.addChoiceFieldContent(formHandle, annotPtr, widget);
              break;
          }
        });
        break;
      }
      /* ── Unsupported edits – fall through to error ───────────────────────── */
      default:
        ok = false;
    }
    if (ok && (options == null ? void 0 : options.regenerateAppearance) !== false) {
      if (annotation.type === PdfAnnotationSubtype.WIDGET) {
        this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotPtr);
      } else if (annotation.blendMode !== void 0) {
        this.pdfiumModule.EPDFAnnot_GenerateAppearanceWithBlend(annotPtr, annotation.blendMode);
      } else {
        this.pdfiumModule.EPDFAnnot_GenerateAppearance(annotPtr);
      }
      this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
    }
    this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
    pageCtx.release();
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "UpdatePageAnnotation",
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    return ok ? PdfTaskHelper.resolve(true) : PdfTaskHelper.reject({
      code: PdfErrorCode.CantSetAnnotContent,
      message: "failed to update annotation"
    });
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.removePageAnnotation}
   *
   * @public
   */
  removePageAnnotation(doc, page, annotation) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "removePageAnnotation", doc, page, annotation);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RemovePageAnnotation\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RemovePageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    let result = false;
    result = this.removeAnnotationByName(pageCtx.pagePtr, annotation.id);
    if (!result) {
      this.logger.error(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`FPDFPage_RemoveAnnot Failed\`,
        \`\${doc.id}-\${page.index}\`
      );
    } else {
      result = this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
      if (!result) {
        this.logger.error(
          LOG_SOURCE$1,
          LOG_CATEGORY$1,
          \`FPDFPage_GenerateContent Failed\`,
          \`\${doc.id}-\${page.index}\`
        );
      }
    }
    pageCtx.release();
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RemovePageAnnotation\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    return PdfTaskHelper.resolve(result);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getPageTextRects}
   *
   * @public
   */
  getPageTextRects(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageTextRects", doc, page);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageTextRects\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`GetPageTextRects\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const textPagePtr = this.pdfiumModule.FPDFText_LoadPage(pageCtx.pagePtr);
    const textRects = this.readPageTextRects(page, pageCtx.docPtr, pageCtx.pagePtr, textPagePtr);
    this.pdfiumModule.FPDFText_ClosePage(textPagePtr);
    pageCtx.release();
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageTextRects\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    return PdfTaskHelper.resolve(textRects);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.renderThumbnail}
   *
   * @public
   */
  renderThumbnailRaw(doc, page, options) {
    const { scaleFactor = 1, ...rest } = options ?? {};
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "renderThumbnail", doc, page, options);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderThumbnail\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RenderThumbnail\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const result = this.renderPageRaw(doc, page, {
      scaleFactor: Math.max(scaleFactor, 0.5),
      ...rest
    });
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`RenderThumbnail\`, "End", \`\${doc.id}-\${page.index}\`);
    return result;
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getAttachments}
   *
   * @public
   */
  getAttachments(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getAttachments", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetAttachments\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetAttachments\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const attachments = [];
    const count = this.pdfiumModule.FPDFDoc_GetAttachmentCount(ctx.docPtr);
    for (let i = 0; i < count; i++) {
      const attachment = this.readPdfAttachment(ctx.docPtr, i);
      attachments.push(attachment);
    }
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`GetAttachments\`, "End", doc.id);
    return PdfTaskHelper.resolve(attachments);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.addAttachment}
   *
   * @public
   */
  addAttachment(doc, params) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "addAttachment", doc, params == null ? void 0 : params.name);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const { name, description, mimeType, data } = params ?? {};
    if (!name) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.NotFound,
        message: "attachment name is required"
      });
    }
    if (!data || (data instanceof Uint8Array ? data.byteLength === 0 : data.byteLength === 0)) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.NotFound,
        message: "attachment data is empty"
      });
    }
    const attachmentPtr = this.withWString(
      name,
      (wNamePtr) => this.pdfiumModule.FPDFDoc_AddAttachment(ctx.docPtr, wNamePtr)
    );
    if (!attachmentPtr) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: \`An attachment named "\${name}" already exists\`
      });
    }
    this.withWString(
      description,
      (wDescriptionPtr) => this.pdfiumModule.EPDFAttachment_SetDescription(attachmentPtr, wDescriptionPtr)
    );
    this.pdfiumModule.EPDFAttachment_SetSubtype(attachmentPtr, mimeType);
    const u8 = data instanceof Uint8Array ? data : new Uint8Array(data);
    const len = u8.byteLength;
    const contentPtr = this.memoryManager.malloc(len);
    try {
      this.pdfiumModule.pdfium.HEAPU8.set(u8, contentPtr);
      const ok = this.pdfiumModule.FPDFAttachment_SetFile(
        attachmentPtr,
        ctx.docPtr,
        contentPtr,
        len
      );
      if (!ok) {
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "End", doc.id);
        return PdfTaskHelper.reject({
          code: PdfErrorCode.Unknown,
          message: "failed to write attachment bytes"
        });
      }
    } finally {
      this.memoryManager.free(contentPtr);
    }
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`AddAttachment\`, "End", doc.id);
    return PdfTaskHelper.resolve(true);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.removeAttachment}
   *
   * @public
   */
  removeAttachment(doc, attachment) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "deleteAttachment", doc, attachment);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteAttachment\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteAttachment\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const count = this.pdfiumModule.FPDFDoc_GetAttachmentCount(ctx.docPtr);
    if (attachment.index < 0 || attachment.index >= count) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteAttachment\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: \`attachment index \${attachment.index} out of range\`
      });
    }
    const ok = this.pdfiumModule.FPDFDoc_DeleteAttachment(ctx.docPtr, attachment.index);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`DeleteAttachment\`, "End", doc.id);
    if (!ok) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: "failed to delete attachment"
      });
    }
    return PdfTaskHelper.resolve(true);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.readAttachmentContent}
   *
   * @public
   */
  readAttachmentContent(doc, attachment) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "readAttachmentContent", doc, attachment);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ReadAttachmentContent\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ReadAttachmentContent\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const attachmentPtr = this.pdfiumModule.FPDFDoc_GetAttachment(ctx.docPtr, attachment.index);
    const sizePtr = this.memoryManager.malloc(4);
    if (!this.pdfiumModule.FPDFAttachment_GetFile(attachmentPtr, 0, 0, sizePtr)) {
      this.memoryManager.free(sizePtr);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ReadAttachmentContent\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantReadAttachmentSize,
        message: "can not read attachment size"
      });
    }
    const size = this.pdfiumModule.pdfium.getValue(sizePtr, "i32") >>> 0;
    const contentPtr = this.memoryManager.malloc(size);
    if (!this.pdfiumModule.FPDFAttachment_GetFile(attachmentPtr, contentPtr, size, sizePtr)) {
      this.memoryManager.free(sizePtr);
      this.memoryManager.free(contentPtr);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ReadAttachmentContent\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantReadAttachmentContent,
        message: "can not read attachment content"
      });
    }
    const buffer = new ArrayBuffer(size);
    const view = new DataView(buffer);
    for (let i = 0; i < size; i++) {
      view.setInt8(i, this.pdfiumModule.pdfium.getValue(contentPtr + i, "i8"));
    }
    this.memoryManager.free(sizePtr);
    this.memoryManager.free(contentPtr);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ReadAttachmentContent\`, "End", doc.id);
    return PdfTaskHelper.resolve(buffer);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.setFormFieldValue}
   *
   * @public
   */
  setFormFieldValue(doc, page, annotation, value) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "SetFormFieldValue", doc, annotation, value);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`SetFormFieldValue\`,
      "Begin",
      \`\${doc.id}-\${annotation.id}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "SetFormFieldValue", "document is not opened");
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`SetFormFieldValue\`,
        "End",
        \`\${doc.id}-\${annotation.id}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    try {
      return pageCtx.withFormHandle((formHandle) => {
        const annotationPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
        if (!annotationPtr) {
          return PdfTaskHelper.reject({
            code: PdfErrorCode.NotFound,
            message: "annotation not found"
          });
        }
        try {
          if (!this.pdfiumModule.FORM_SetFocusedAnnot(formHandle, annotationPtr)) {
            return PdfTaskHelper.reject({
              code: PdfErrorCode.CantFocusAnnot,
              message: "failed to set focused annotation"
            });
          }
          switch (value.kind) {
            case "text": {
              if (!this.pdfiumModule.FORM_SelectAllText(formHandle, pageCtx.pagePtr)) {
                this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                return PdfTaskHelper.reject({
                  code: PdfErrorCode.CantSelectText,
                  message: "failed to select all text"
                });
              }
              const length = 2 * (value.text.length + 1);
              const textPtr = this.memoryManager.malloc(length);
              this.pdfiumModule.pdfium.stringToUTF16(value.text, textPtr, length);
              this.pdfiumModule.FORM_ReplaceSelection(formHandle, pageCtx.pagePtr, textPtr);
              this.memoryManager.free(textPtr);
              break;
            }
            case "selection": {
              if (!this.pdfiumModule.FORM_SetIndexSelected(
                formHandle,
                pageCtx.pagePtr,
                value.index,
                value.isSelected
              )) {
                this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                return PdfTaskHelper.reject({
                  code: PdfErrorCode.CantSelectOption,
                  message: "failed to set index selected"
                });
              }
              break;
            }
            case "checked": {
              const rawChecked = this.pdfiumModule.FPDFAnnot_IsChecked(formHandle, annotationPtr);
              const currentlyChecked = !!rawChecked;
              if (currentlyChecked !== value.checked) {
                const kReturn = 13;
                if (!this.pdfiumModule.FORM_OnChar(formHandle, pageCtx.pagePtr, kReturn, 0)) {
                  this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                  return PdfTaskHelper.reject({
                    code: PdfErrorCode.CantCheckField,
                    message: "failed to set field checked"
                  });
                }
              }
              break;
            }
          }
          this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
          this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotationPtr);
          return PdfTaskHelper.resolve(true);
        } finally {
          this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
        }
      });
    } finally {
      pageCtx.release();
    }
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.setFormFieldState}
   *
   * @public
   */
  setFormFieldState(doc, page, annotation, field) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "SetFormFieldState", doc, annotation, field);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`SetFormFieldState\`,
      "Begin",
      \`\${doc.id}-\${annotation.id}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "SetFormFieldState", "document is not opened");
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`SetFormFieldState\`,
        "End",
        \`\${doc.id}-\${annotation.id}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    try {
      return pageCtx.withFormHandle((formHandle) => {
        const annotationPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
        if (!annotationPtr) {
          return PdfTaskHelper.reject({
            code: PdfErrorCode.NotFound,
            message: "annotation not found"
          });
        }
        try {
          if (!this.pdfiumModule.FORM_SetFocusedAnnot(formHandle, annotationPtr)) {
            return PdfTaskHelper.reject({
              code: PdfErrorCode.CantFocusAnnot,
              message: "failed to set focused annotation"
            });
          }
          switch (field.type) {
            case PDF_FORM_FIELD_TYPE.TEXTFIELD: {
              if (!this.pdfiumModule.FORM_SelectAllText(formHandle, pageCtx.pagePtr)) {
                this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                return PdfTaskHelper.reject({
                  code: PdfErrorCode.CantSelectText,
                  message: "failed to select all text"
                });
              }
              const length = 2 * (field.value.length + 1);
              const textPtr = this.memoryManager.malloc(length);
              this.pdfiumModule.pdfium.stringToUTF16(field.value, textPtr, length);
              this.pdfiumModule.FORM_ReplaceSelection(formHandle, pageCtx.pagePtr, textPtr);
              this.memoryManager.free(textPtr);
              break;
            }
            case PDF_FORM_FIELD_TYPE.CHECKBOX:
            case PDF_FORM_FIELD_TYPE.RADIOBUTTON: {
              const currentlyChecked = !!this.pdfiumModule.FPDFAnnot_IsChecked(
                formHandle,
                annotationPtr
              );
              const desiredChecked = annotation.exportValue != null && field.value === annotation.exportValue;
              if (currentlyChecked !== desiredChecked) {
                const kReturn = 13;
                if (!this.pdfiumModule.FORM_OnChar(formHandle, pageCtx.pagePtr, kReturn, 0)) {
                  this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                  return PdfTaskHelper.reject({
                    code: PdfErrorCode.CantCheckField,
                    message: "failed to set field checked"
                  });
                }
              }
              break;
            }
            case PDF_FORM_FIELD_TYPE.COMBOBOX: {
              const selectedIndex = field.options.findIndex((opt) => opt.isSelected);
              if (selectedIndex >= 0) {
                if (!this.pdfiumModule.FORM_SetIndexSelected(
                  formHandle,
                  pageCtx.pagePtr,
                  selectedIndex,
                  true
                )) {
                  this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                  return PdfTaskHelper.reject({
                    code: PdfErrorCode.CantSelectOption,
                    message: "failed to set index selected"
                  });
                }
              }
              break;
            }
            case PDF_FORM_FIELD_TYPE.LISTBOX: {
              for (let i = 0; i < field.options.length; i++) {
                if (!this.pdfiumModule.FORM_SetIndexSelected(
                  formHandle,
                  pageCtx.pagePtr,
                  i,
                  field.options[i].isSelected
                )) {
                  this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
                  return PdfTaskHelper.reject({
                    code: PdfErrorCode.CantSelectOption,
                    message: "failed to set index selected"
                  });
                }
              }
              break;
            }
            default:
              break;
          }
          this.pdfiumModule.FORM_ForceToKillFocus(formHandle);
          if (field.type !== PDF_FORM_FIELD_TYPE.CHECKBOX && field.type !== PDF_FORM_FIELD_TYPE.RADIOBUTTON) {
            this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotationPtr);
          }
          this.logger.perf(
            LOG_SOURCE$1,
            LOG_CATEGORY$1,
            \`SetFormFieldState\`,
            "End",
            \`\${doc.id}-\${annotation.id}\`
          );
          return PdfTaskHelper.resolve(true);
        } finally {
          this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
        }
      });
    } finally {
      pageCtx.release();
    }
  }
  renameWidgetField(doc, page, annotation, name) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "RenameWidgetField", doc, annotation, name);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenameWidgetField\`,
      "Begin",
      \`\${doc.id}-\${annotation.id}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RenameWidgetField\`,
        "End",
        \`\${doc.id}-\${annotation.id}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    try {
      return pageCtx.withFormHandle((formHandle) => {
        const annotationPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
        if (!annotationPtr) {
          return PdfTaskHelper.reject({
            code: PdfErrorCode.NotFound,
            message: "annotation not found"
          });
        }
        try {
          const ok = this.withWString(
            name,
            (namePtr) => this.pdfiumModule.EPDFAnnot_SetFormFieldName(formHandle, annotationPtr, namePtr)
          );
          if (!ok) {
            return PdfTaskHelper.reject({
              code: PdfErrorCode.CantSetAnnotString,
              message: "failed to rename widget field"
            });
          }
          this.logger.perf(
            LOG_SOURCE$1,
            LOG_CATEGORY$1,
            \`RenameWidgetField\`,
            "End",
            \`\${doc.id}-\${annotation.id}\`
          );
          return PdfTaskHelper.resolve(true);
        } finally {
          this.pdfiumModule.FPDFPage_CloseAnnot(annotationPtr);
        }
      });
    } finally {
      pageCtx.release();
    }
  }
  shareWidgetField(doc, sourcePage, sourceAnnotation, targetPage, targetAnnotation) {
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "ShareWidgetField",
      doc,
      sourceAnnotation,
      targetAnnotation
    );
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`ShareWidgetField\`,
      "Begin",
      \`\${doc.id}-\${sourceAnnotation.id}-\${targetAnnotation.id}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`ShareWidgetField\`,
        "End",
        \`\${doc.id}-\${sourceAnnotation.id}-\${targetAnnotation.id}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const sourcePageCtx = ctx.acquirePage(sourcePage.index);
    const targetPageCtx = targetPage.index === sourcePage.index ? sourcePageCtx : ctx.acquirePage(targetPage.index);
    try {
      return sourcePageCtx.withFormHandle((formHandle) => {
        let targetPageLoaded = false;
        if (targetPageCtx !== sourcePageCtx) {
          this.pdfiumModule.FORM_OnAfterLoadPage(targetPageCtx.pagePtr, formHandle);
          targetPageLoaded = true;
        }
        const sourceAnnotationPtr = this.getAnnotationByName(
          sourcePageCtx.pagePtr,
          sourceAnnotation.id
        );
        const targetAnnotationPtr = this.getAnnotationByName(
          targetPageCtx.pagePtr,
          targetAnnotation.id
        );
        if (!sourceAnnotationPtr || !targetAnnotationPtr) {
          if (sourceAnnotationPtr) {
            this.pdfiumModule.FPDFPage_CloseAnnot(sourceAnnotationPtr);
          }
          if (targetAnnotationPtr) {
            this.pdfiumModule.FPDFPage_CloseAnnot(targetAnnotationPtr);
          }
          if (targetPageLoaded) {
            this.pdfiumModule.FORM_OnBeforeClosePage(targetPageCtx.pagePtr, formHandle);
          }
          return PdfTaskHelper.reject({
            code: PdfErrorCode.NotFound,
            message: "annotation not found"
          });
        }
        try {
          const ok = this.pdfiumModule.EPDFAnnot_ShareFormField(
            formHandle,
            sourceAnnotationPtr,
            targetAnnotationPtr
          );
          if (!ok) {
            return PdfTaskHelper.reject({
              code: PdfErrorCode.Unknown,
              message: "failed to share widget field"
            });
          }
          this.logger.perf(
            LOG_SOURCE$1,
            LOG_CATEGORY$1,
            \`ShareWidgetField\`,
            "End",
            \`\${doc.id}-\${sourceAnnotation.id}-\${targetAnnotation.id}\`
          );
          return PdfTaskHelper.resolve(true);
        } finally {
          this.pdfiumModule.FPDFPage_CloseAnnot(sourceAnnotationPtr);
          this.pdfiumModule.FPDFPage_CloseAnnot(targetAnnotationPtr);
          if (targetPageLoaded) {
            this.pdfiumModule.FORM_OnBeforeClosePage(targetPageCtx.pagePtr, formHandle);
          }
        }
      });
    } finally {
      sourcePageCtx.release();
      if (targetPageCtx !== sourcePageCtx) {
        targetPageCtx.release();
      }
    }
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.flattenPage}
   *
   * @public
   */
  flattenPage(doc, page, options) {
    const { flag = PdfPageFlattenFlag.Display } = options ?? {};
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "flattenPage", doc, page, flag);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`flattenPage\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`flattenPage\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const result = this.pdfiumModule.FPDFPage_Flatten(pageCtx.pagePtr, flag);
    pageCtx.release();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`flattenPage\`, "End", doc.id);
    return PdfTaskHelper.resolve(result);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.extractPages}
   *
   * @public
   */
  extractPages(doc, pageIndexes) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "extractPages", doc, pageIndexes);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractPages\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractPages\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const newDocPtr = this.pdfiumModule.FPDF_CreateNewDocument();
    if (!newDocPtr) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractPages\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "can not create new document"
      });
    }
    const pageIndexesPtr = this.memoryManager.malloc(pageIndexes.length * 4);
    for (let i = 0; i < pageIndexes.length; i++) {
      this.pdfiumModule.pdfium.setValue(pageIndexesPtr + i * 4, pageIndexes[i], "i32");
    }
    if (!this.pdfiumModule.FPDF_ImportPagesByIndex(
      newDocPtr,
      ctx.docPtr,
      pageIndexesPtr,
      pageIndexes.length,
      0
    )) {
      this.pdfiumModule.FPDF_CloseDocument(newDocPtr);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractPages\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantImportPages,
        message: "can not import pages to new document"
      });
    }
    const buffer = this.saveDocument(newDocPtr);
    this.pdfiumModule.FPDF_CloseDocument(newDocPtr);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractPages\`, "End", doc.id);
    return PdfTaskHelper.resolve(buffer);
  }
  /**
   * Import pages from a source document into a destination document.
   *
   * @param destDoc - destination document (must be open in cache)
   * @param srcDoc - source document (must be open in cache)
   * @param srcPageIndices - zero-based page indices in the source document
   * @param insertIndex - position to insert at in destination (defaults to end)
   * @returns task containing the newly added PdfPageObjects
   */
  importPages(destDoc, srcDoc, srcPageIndices, insertIndex) {
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "importPages",
      destDoc.id,
      srcDoc.id,
      srcPageIndices
    );
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "ImportPages", "Begin", destDoc.id);
    const destCtx = this.cache.getContext(destDoc.id);
    if (!destCtx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "ImportPages", "End", destDoc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "destination document is not open"
      });
    }
    const srcCtx = this.cache.getContext(srcDoc.id);
    if (!srcCtx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "ImportPages", "End", destDoc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "source document is not open"
      });
    }
    const destInsertIndex = insertIndex ?? this.pdfiumModule.FPDF_GetPageCount(destCtx.docPtr);
    const indicesPtr = this.memoryManager.malloc(srcPageIndices.length * 4);
    for (let i = 0; i < srcPageIndices.length; i++) {
      this.pdfiumModule.pdfium.setValue(indicesPtr + i * 4, srcPageIndices[i], "i32");
    }
    if (!this.pdfiumModule.FPDF_ImportPagesByIndex(
      destCtx.docPtr,
      srcCtx.docPtr,
      indicesPtr,
      srcPageIndices.length,
      destInsertIndex
    )) {
      this.memoryManager.free(indicesPtr);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "ImportPages", "End", destDoc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantImportPages,
        message: "can not import pages into destination document"
      });
    }
    this.memoryManager.free(indicesPtr);
    const newPages = [];
    const sizePtr = this.memoryManager.malloc(8);
    const normalizeRotation = destCtx.normalizeRotation;
    for (let i = 0; i < srcPageIndices.length; i++) {
      const newPageIndex = destInsertIndex + i;
      const result = normalizeRotation ? this.pdfiumModule.EPDF_GetPageSizeByIndexNormalized(destCtx.docPtr, newPageIndex, sizePtr) : this.pdfiumModule.FPDF_GetPageSizeByIndexF(destCtx.docPtr, newPageIndex, sizePtr);
      if (!result) {
        this.memoryManager.free(sizePtr);
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "ImportPages", "End", destDoc.id);
        return PdfTaskHelper.reject({
          code: PdfErrorCode.Unknown,
          message: \`failed to read metadata for imported page \${newPageIndex}\`
        });
      }
      const rotation = this.pdfiumModule.EPDF_GetPageRotationByIndex(
        destCtx.docPtr,
        newPageIndex
      );
      const objectNumber = this.pdfiumModule.EPDFDoc_GetPageObjectNumberByIndex(
        destCtx.docPtr,
        newPageIndex
      );
      newPages.push({
        index: newPageIndex,
        size: {
          width: this.pdfiumModule.pdfium.getValue(sizePtr, "float"),
          height: this.pdfiumModule.pdfium.getValue(sizePtr + 4, "float")
        },
        rotation,
        objectNumber
      });
    }
    this.memoryManager.free(sizePtr);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "ImportPages", "End", destDoc.id);
    return PdfTaskHelper.resolve(newPages);
  }
  deletePage(doc, pageIndex) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "deletePage", doc.id, pageIndex);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "DeletePage", "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "DeletePage", "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document is not open"
      });
    }
    const pageCount = this.pdfiumModule.FPDF_GetPageCount(ctx.docPtr);
    if (pageIndex < 0 || pageIndex >= pageCount) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "DeletePage", "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantDeletePage,
        message: \`page index \${pageIndex} out of range (0..\${pageCount - 1})\`
      });
    }
    this.pdfiumModule.FPDFPage_Delete(ctx.docPtr, pageIndex);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "DeletePage", "End", doc.id);
    return PdfTaskHelper.resolve(true);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.extractText}
   *
   * @public
   */
  extractText(doc, pageIndexes) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "extractText", doc, pageIndexes);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractText\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractText\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const strings = [];
    for (let i = 0; i < pageIndexes.length; i++) {
      const pageCtx = ctx.acquirePage(pageIndexes[i]);
      const textPagePtr = this.pdfiumModule.FPDFText_LoadPage(pageCtx.pagePtr);
      const charCount = this.pdfiumModule.FPDFText_CountChars(textPagePtr);
      const bufferPtr = this.memoryManager.malloc((charCount + 1) * 2);
      this.pdfiumModule.FPDFText_GetText(textPagePtr, 0, charCount, bufferPtr);
      const text2 = this.pdfiumModule.pdfium.UTF16ToString(bufferPtr);
      this.memoryManager.free(bufferPtr);
      strings.push(text2);
      this.pdfiumModule.FPDFText_ClosePage(textPagePtr);
      pageCtx.release();
    }
    const text = strings.join("\\n\\n");
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`ExtractText\`, "End", doc.id);
    return PdfTaskHelper.resolve(text);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.getTextSlices}
   *
   * @public
   */
  getTextSlices(doc, slices) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getTextSlices", doc, slices);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetTextSlices", "Begin", doc.id);
    if (slices.length === 0) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetTextSlices", "End", doc.id);
      return PdfTaskHelper.resolve([]);
    }
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetTextSlices", "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    try {
      const out = new Array(slices.length);
      const byPage = /* @__PURE__ */ new Map();
      slices.forEach((s, i) => {
        (byPage.get(s.pageIndex) ?? byPage.set(s.pageIndex, []).get(s.pageIndex)).push({
          slice: s,
          pos: i
        });
      });
      for (const [pageIdx, list] of byPage) {
        const pageCtx = ctx.acquirePage(pageIdx);
        const textPagePtr = pageCtx.getTextPage();
        for (const { slice, pos } of list) {
          const bufPtr = this.memoryManager.malloc(2 * (slice.charCount + 1));
          this.pdfiumModule.FPDFText_GetText(textPagePtr, slice.charIndex, slice.charCount, bufPtr);
          out[pos] = stripPdfUnwantedMarkers(this.pdfiumModule.pdfium.UTF16ToString(bufPtr));
          this.memoryManager.free(bufPtr);
        }
        pageCtx.release();
      }
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetTextSlices", "End", doc.id);
      return PdfTaskHelper.resolve(out);
    } catch (e) {
      this.logger.error(LOG_SOURCE$1, LOG_CATEGORY$1, "getTextSlices error", e);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetTextSlices", "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: String(e)
      });
    }
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.merge}
   *
   * @public
   */
  merge(files) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "merge", files);
    const fileIds = files.map((file2) => file2.id).join(".");
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Merge\`, "Begin", fileIds);
    const newDocPtr = this.pdfiumModule.FPDF_CreateNewDocument();
    if (!newDocPtr) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Merge\`, "End", fileIds);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "can not create new document"
      });
    }
    const ptrs = [];
    for (const file2 of files.reverse()) {
      const array = new Uint8Array(file2.content);
      const length = array.length;
      const filePtr = this.memoryManager.malloc(length);
      this.pdfiumModule.pdfium.HEAPU8.set(array, filePtr);
      const docPtr = this.pdfiumModule.FPDF_LoadMemDocument(filePtr, length, "");
      if (!docPtr) {
        const lastError = this.pdfiumModule.FPDF_GetLastError();
        this.logger.error(
          LOG_SOURCE$1,
          LOG_CATEGORY$1,
          \`FPDF_LoadMemDocument failed with \${lastError}\`
        );
        this.memoryManager.free(filePtr);
        for (const ptr of ptrs) {
          this.pdfiumModule.FPDF_CloseDocument(ptr.docPtr);
          this.memoryManager.free(ptr.filePtr);
        }
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Merge\`, "End", fileIds);
        return PdfTaskHelper.reject({
          code: lastError,
          message: \`FPDF_LoadMemDocument failed\`
        });
      }
      ptrs.push({ filePtr, docPtr });
      if (!this.pdfiumModule.FPDF_ImportPages(newDocPtr, docPtr, "", 0)) {
        this.pdfiumModule.FPDF_CloseDocument(newDocPtr);
        for (const ptr of ptrs) {
          this.pdfiumModule.FPDF_CloseDocument(ptr.docPtr);
          this.memoryManager.free(ptr.filePtr);
        }
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Merge\`, "End", fileIds);
        return PdfTaskHelper.reject({
          code: PdfErrorCode.CantImportPages,
          message: "can not import pages to new document"
        });
      }
    }
    const buffer = this.saveDocument(newDocPtr);
    this.pdfiumModule.FPDF_CloseDocument(newDocPtr);
    for (const ptr of ptrs) {
      this.pdfiumModule.FPDF_CloseDocument(ptr.docPtr);
      this.memoryManager.free(ptr.filePtr);
    }
    const file = {
      id: \`\${Math.random()}\`,
      content: buffer
    };
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`Merge\`, "End", fileIds);
    return PdfTaskHelper.resolve(file);
  }
  /**
   * Merges specific pages from multiple PDF documents in a custom order
   *
   * @param mergeConfigs Array of configurations specifying which pages to merge from which documents
   * @returns A PdfTask that resolves with the merged PDF file
   * @public
   */
  mergePages(mergeConfigs) {
    const configIds = mergeConfigs.map((config) => \`\${config.docId}:\${config.pageIndices.join(",")}\`).join("|");
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "mergePages", mergeConfigs);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`MergePages\`, "Begin", configIds);
    const newDocPtr = this.pdfiumModule.FPDF_CreateNewDocument();
    if (!newDocPtr) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`MergePages\`, "End", configIds);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "Cannot create new document"
      });
    }
    try {
      for (const config of [...mergeConfigs].reverse()) {
        const ctx = this.cache.getContext(config.docId);
        if (!ctx) {
          this.logger.warn(
            LOG_SOURCE$1,
            LOG_CATEGORY$1,
            \`Document \${config.docId} is not open, skipping\`
          );
          continue;
        }
        const pageCount = this.pdfiumModule.FPDF_GetPageCount(ctx.docPtr);
        const validPageIndices = config.pageIndices.filter(
          (index) => index >= 0 && index < pageCount
        );
        if (validPageIndices.length === 0) {
          continue;
        }
        const pageString = validPageIndices.map((index) => index + 1).join(",");
        try {
          if (!this.pdfiumModule.FPDF_ImportPages(
            newDocPtr,
            ctx.docPtr,
            pageString,
            0
            // Insert at the beginning
          )) {
            throw new Error(\`Failed to import pages \${pageString} from document \${config.docId}\`);
          }
        } finally {
        }
      }
      const buffer = this.saveDocument(newDocPtr);
      const file = {
        id: \`\${Math.random()}\`,
        content: buffer
      };
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`MergePages\`, "End", configIds);
      return PdfTaskHelper.resolve(file);
    } catch (error) {
      this.logger.error(LOG_SOURCE$1, LOG_CATEGORY$1, "mergePages failed", error);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`MergePages\`, "End", configIds);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantImportPages,
        message: error instanceof Error ? error.message : "Failed to merge pages"
      });
    } finally {
      if (newDocPtr) {
        this.pdfiumModule.FPDF_CloseDocument(newDocPtr);
      }
    }
  }
  /**
   * Sets AES-256 encryption on a document.
   * Must be called before saveAsCopy() for encryption to take effect.
   *
   * @param doc - Document to encrypt
   * @param userPassword - Password to open document (empty = no open password)
   * @param ownerPassword - Password to change permissions (required)
   * @param allowedFlags - OR'd PdfPermissionFlag values indicating allowed actions
   * @returns true on success, false if already encrypted or invalid params
   *
   * @public
   */
  setDocumentEncryption(doc, userPassword, ownerPassword, allowedFlags) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "setDocumentEncryption", doc, allowedFlags);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const result = this.pdfiumModule.EPDF_SetEncryption(
      ctx.docPtr,
      userPassword,
      ownerPassword,
      allowedFlags
    );
    return PdfTaskHelper.resolve(result);
  }
  /**
   * Marks document for encryption removal on save.
   * When saveAsCopy is called, the document will be saved without encryption.
   *
   * @param doc - Document to remove encryption from
   * @returns true on success
   *
   * @public
   */
  removeEncryption(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "removeEncryption", doc);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const result = this.pdfiumModule.EPDF_RemoveEncryption(ctx.docPtr);
    return PdfTaskHelper.resolve(result);
  }
  /**
   * Attempts to unlock owner permissions for an already-opened encrypted document.
   *
   * @param doc - Document to unlock
   * @param ownerPassword - The owner password
   * @returns true on success, false on failure
   *
   * @public
   */
  unlockOwnerPermissions(doc, ownerPassword) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "unlockOwnerPermissions", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const success = this.pdfiumModule.EPDF_UnlockOwnerPermissions(ctx.docPtr, ownerPassword);
    return PdfTaskHelper.resolve(success);
  }
  /**
   * Check if a document is encrypted.
   *
   * @param doc - Document to check
   * @returns true if the document is encrypted
   *
   * @public
   */
  isEncrypted(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "isEncrypted", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const result = this.pdfiumModule.EPDF_IsEncrypted(ctx.docPtr);
    return PdfTaskHelper.resolve(result);
  }
  /**
   * Check if owner permissions are currently unlocked.
   *
   * @param doc - Document to check
   * @returns true if owner permissions are unlocked
   *
   * @public
   */
  isOwnerUnlocked(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "isOwnerUnlocked", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const result = this.pdfiumModule.EPDF_IsOwnerUnlocked(ctx.docPtr);
    return PdfTaskHelper.resolve(result);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.saveAsCopy}
   *
   * @public
   */
  saveAsCopy(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "saveAsCopy", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SaveAsCopy\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SaveAsCopy\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const buffer = this.saveDocument(ctx.docPtr);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SaveAsCopy\`, "End", doc.id);
    return PdfTaskHelper.resolve(buffer);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.closeDocument}
   *
   * @public
   */
  closeDocument(doc) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "closeDocument", doc);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`CloseDocument\`, "Begin", doc.id);
    this.cache.closeDocument(doc.id);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`CloseDocument\`, "End", doc.id);
    return PdfTaskHelper.resolve(true);
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.closeAllDocuments}
   *
   * @public
   */
  closeAllDocuments() {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "closeAllDocuments");
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`CloseAllDocuments\`, "Begin");
    this.cache.closeAllDocuments();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`CloseAllDocuments\`, "End");
    return PdfTaskHelper.resolve(true);
  }
  /**
   * Add text content to annotation
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to text annotation
   * @param annotation - text annotation
   * @returns whether text content is added to annotation
   *
   * @private
   */
  addTextContent(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.setAnnotationName(
      annotationPtr,
      annotation.name ?? annotation.icon ?? PdfAnnotationName.Comment
    )) {
      return false;
    }
    if (annotation.state && !this.setAnnotString(annotationPtr, "State", annotation.state)) {
      return false;
    }
    if (annotation.stateModel && !this.setAnnotString(annotationPtr, "StateModel", annotation.stateModel)) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    const strokeColor = annotation.strokeColor ?? annotation.color ?? "#FFFF00";
    if (!this.setAnnotationColor(annotationPtr, strokeColor, PdfAnnotationColorType.Color)) {
      return false;
    }
    if (!annotation.flags) {
      if (!this.setAnnotationFlags(annotationPtr, ["print", "noZoom", "noRotate"])) {
        return false;
      }
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add caret content to annotation
   * @param doc - document object
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to caret annotation
   * @param annotation - caret annotation
   * @returns whether caret content is added to annotation
   *
   * @private
   */
  addCaretContent(doc, page, pagePtr, annotationPtr, annotation) {
    if (annotation.strokeColor) {
      this.setAnnotationColor(annotationPtr, annotation.strokeColor, PdfAnnotationColorType.Color);
    }
    if (annotation.opacity !== void 0) {
      this.setAnnotationOpacity(annotationPtr, annotation.opacity);
    }
    if (annotation.intent) {
      this.setAnnotIntent(annotationPtr, annotation.intent);
    }
    this.setRectangleDifferences(annotationPtr, annotation.rectangleDifferences);
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add free text content to annotation
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to free text annotation
   * @param annotation - free text annotation
   * @returns whether free text content is added to annotation
   *
   * @private
   */
  addFreeTextContent(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.setBorderStyle(
      annotationPtr,
      PdfAnnotationBorderStyle.SOLID,
      annotation.strokeWidth ?? 0
    )) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    if (!this.setAnnotationTextAlignment(annotationPtr, annotation.textAlign)) {
      return false;
    }
    if (!this.setAnnotationVerticalAlignment(annotationPtr, annotation.verticalAlign)) {
      return false;
    }
    const daColor = annotation.strokeColor ?? annotation.fontColor;
    if (!this.setAnnotationDefaultAppearance(
      annotationPtr,
      annotation.fontFamily === PdfStandardFont.Unknown ? PdfStandardFont.Helvetica : annotation.fontFamily,
      annotation.fontSize,
      daColor
    )) {
      return false;
    }
    if (annotation.strokeColor && annotation.strokeColor !== annotation.fontColor) {
      this.setAnnotationColor(
        annotationPtr,
        annotation.fontColor,
        PdfAnnotationColorType.TextColor
      );
    }
    if (annotation.intent && !this.setAnnotIntent(annotationPtr, annotation.intent)) {
      return false;
    }
    if (annotation.calloutLine && annotation.calloutLine.length >= 2 && !this.setCalloutLine(doc, page, annotationPtr, annotation.calloutLine)) {
      return false;
    }
    if (annotation.lineEnding !== void 0 && !this.setLineEndings(annotationPtr, PdfAnnotationLineEnding.None, annotation.lineEnding)) {
      return false;
    }
    const bgColor = annotation.color ?? annotation.backgroundColor;
    if (!bgColor || bgColor === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.Color)) {
        return false;
      }
    } else if (!this.setAnnotationColor(annotationPtr, bgColor ?? "#FFFFFF", PdfAnnotationColorType.Color)) {
      return false;
    }
    this.setRectangleDifferences(annotationPtr, annotation.rectangleDifferences);
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  addTextFieldContent(formHandle, annotationPtr, annotation) {
    if (!this.setAnnotationDefaultAppearance(
      annotationPtr,
      annotation.fontFamily,
      annotation.fontSize,
      annotation.fontColor
    )) {
      return false;
    }
    if (!this.setBorderStyle(
      annotationPtr,
      PdfAnnotationBorderStyle.SOLID,
      annotation.strokeWidth ?? 1
    )) {
      return false;
    }
    if (annotation.strokeColor && annotation.strokeColor !== "transparent") {
      this.setMKColor(annotationPtr, 0, annotation.strokeColor);
    } else {
      this.clearMKColor(annotationPtr, 0);
    }
    if (annotation.color && annotation.color !== "transparent") {
      this.setMKColor(annotationPtr, 1, annotation.color);
    } else {
      this.clearMKColor(annotationPtr, 1);
    }
    const userFlags = annotation.field.flag ?? PDF_FORM_FIELD_FLAG.NONE;
    this.pdfiumModule.FPDFAnnot_SetFormFieldFlags(formHandle, annotationPtr, userFlags);
    if (annotation.field.name) {
      this.withWString(
        annotation.field.name,
        (namePtr) => this.pdfiumModule.EPDFAnnot_SetFormFieldName(formHandle, annotationPtr, namePtr)
      );
    }
    this.withWString(
      annotation.field.value ?? "",
      (valuePtr) => this.pdfiumModule.EPDFAnnot_SetFormFieldValue(formHandle, annotationPtr, valuePtr)
    );
    const textField = annotation.field;
    if (textField.maxLen != null && textField.maxLen > 0) {
      this.pdfiumModule.EPDFAnnot_SetNumberValue(annotationPtr, "MaxLen", textField.maxLen);
    }
    return true;
  }
  addToggleFieldContent(formHandle, annotationPtr, annotation) {
    if (!this.setBorderStyle(
      annotationPtr,
      PdfAnnotationBorderStyle.SOLID,
      annotation.strokeWidth ?? 1
    )) {
      return false;
    }
    if (annotation.strokeColor && annotation.strokeColor !== "transparent") {
      this.setMKColor(annotationPtr, 0, annotation.strokeColor);
    } else {
      this.clearMKColor(annotationPtr, 0);
    }
    if (annotation.color && annotation.color !== "transparent") {
      this.setMKColor(annotationPtr, 1, annotation.color);
    } else {
      this.clearMKColor(annotationPtr, 1);
    }
    let finalFlags = annotation.field.flag ?? PDF_FORM_FIELD_FLAG.NONE;
    if (annotation.field.type === PDF_FORM_FIELD_TYPE.RADIOBUTTON) {
      finalFlags |= PDF_FORM_FIELD_FLAG.BUTTON_RADIO | PDF_FORM_FIELD_FLAG.BUTTON_NOTOGGLETOOFF;
    }
    this.pdfiumModule.FPDFAnnot_SetFormFieldFlags(formHandle, annotationPtr, finalFlags);
    if (annotation.field.name) {
      this.withWString(
        annotation.field.name,
        (namePtr) => this.pdfiumModule.EPDFAnnot_SetFormFieldName(formHandle, annotationPtr, namePtr)
      );
    }
    return true;
  }
  addChoiceFieldContent(formHandle, annotationPtr, annotation) {
    if (!this.setAnnotationDefaultAppearance(
      annotationPtr,
      annotation.fontFamily,
      annotation.fontSize,
      annotation.fontColor
    )) {
      return false;
    }
    if (!this.setBorderStyle(
      annotationPtr,
      PdfAnnotationBorderStyle.SOLID,
      annotation.strokeWidth ?? 1
    )) {
      return false;
    }
    if (annotation.strokeColor && annotation.strokeColor !== "transparent") {
      this.setMKColor(annotationPtr, 0, annotation.strokeColor);
    } else {
      this.clearMKColor(annotationPtr, 0);
    }
    if (annotation.color && annotation.color !== "transparent") {
      this.setMKColor(annotationPtr, 1, annotation.color);
    } else {
      this.clearMKColor(annotationPtr, 1);
    }
    let choiceFlags = annotation.field.flag ?? PDF_FORM_FIELD_FLAG.NONE;
    if (annotation.field.type === PDF_FORM_FIELD_TYPE.COMBOBOX) {
      choiceFlags |= 1 << 17;
    }
    this.pdfiumModule.FPDFAnnot_SetFormFieldFlags(formHandle, annotationPtr, choiceFlags);
    if (annotation.field.name) {
      this.withWString(
        annotation.field.name,
        (namePtr) => this.pdfiumModule.EPDFAnnot_SetFormFieldName(formHandle, annotationPtr, namePtr)
      );
    }
    const field = annotation.field;
    const options = field.options ?? [];
    if (options.length > 0) {
      const ptrSize = 4;
      const arrayPtr = this.memoryManager.malloc(options.length * ptrSize);
      const labelPtrs = [];
      try {
        for (let i = 0; i < options.length; i++) {
          const label = options[i].label;
          const byteLen = (label.length + 1) * 2;
          const labelPtr = this.memoryManager.malloc(byteLen);
          this.pdfiumModule.pdfium.stringToUTF16(label, labelPtr, byteLen);
          labelPtrs.push(labelPtr);
          this.pdfiumModule.pdfium.setValue(arrayPtr + i * ptrSize, labelPtr, "*");
        }
        this.pdfiumModule.EPDFAnnot_SetFormFieldOptions(
          formHandle,
          annotationPtr,
          arrayPtr,
          options.length
        );
      } finally {
        for (const ptr of labelPtrs) {
          this.memoryManager.free(WasmPointer(ptr));
        }
        this.memoryManager.free(arrayPtr);
      }
    }
    const selectedOption = options.find((opt) => opt.isSelected);
    const value = (selectedOption == null ? void 0 : selectedOption.label) ?? annotation.field.value ?? "";
    this.withWString(
      value,
      (valuePtr) => this.pdfiumModule.EPDFAnnot_SetFormFieldValue(formHandle, annotationPtr, valuePtr)
    );
    return true;
  }
  setMKColor(annotationPtr, mkType, webColor) {
    const { red, green, blue } = webColorToPdfColor(webColor);
    return this.pdfiumModule.EPDFAnnot_SetMKColor(
      annotationPtr,
      mkType,
      red & 255,
      green & 255,
      blue & 255
    );
  }
  clearMKColor(annotationPtr, mkType) {
    return this.pdfiumModule.EPDFAnnot_ClearMKColor(annotationPtr, mkType);
  }
  getMKColor(annotationPtr, mkType) {
    const rPtr = this.memoryManager.malloc(4);
    const gPtr = this.memoryManager.malloc(4);
    const bPtr = this.memoryManager.malloc(4);
    try {
      const ok = this.pdfiumModule.EPDFAnnot_GetMKColor(annotationPtr, mkType, rPtr, gPtr, bPtr);
      if (!ok) return void 0;
      const r = this.pdfiumModule.pdfium.getValue(rPtr, "i32") & 255;
      const g = this.pdfiumModule.pdfium.getValue(gPtr, "i32") & 255;
      const b = this.pdfiumModule.pdfium.getValue(bPtr, "i32") & 255;
      return pdfColorToWebColor({ red: r, green: g, blue: b });
    } finally {
      this.memoryManager.free(bPtr);
      this.memoryManager.free(gPtr);
      this.memoryManager.free(rPtr);
    }
  }
  /**
   * Set the rect of specified annotation
   * @param page - page info that the annotation is belonged to
   * @param pagePtr - pointer of page object
   * @param annotationPtr - pointer to annotation object
   * @param inkList - ink lists that added to the annotation
   * @returns whether the ink lists is setted
   *
   * @private
   */
  addInkStroke(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.setBorderStyle(annotationPtr, PdfAnnotationBorderStyle.SOLID, annotation.strokeWidth)) {
      return false;
    }
    if (!this.setInkList(doc, page, annotationPtr, annotation.inkList)) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    const strokeColor = annotation.strokeColor ?? annotation.color ?? "#FFFF00";
    if (!this.setAnnotationColor(annotationPtr, strokeColor, PdfAnnotationColorType.Color)) {
      return false;
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add line content to annotation
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to line annotation
   * @param annotation - line annotation
   * @returns whether line content is added to annotation
   *
   * @private
   */
  addLineContent(doc, page, pagePtr, annotationPtr, annotation) {
    var _a, _b;
    if (!this.setLinePoints(
      doc,
      page,
      annotationPtr,
      annotation.linePoints.start,
      annotation.linePoints.end
    )) {
      return false;
    }
    if (!this.setLineEndings(
      annotationPtr,
      ((_a = annotation.lineEndings) == null ? void 0 : _a.start) ?? PdfAnnotationLineEnding.None,
      ((_b = annotation.lineEndings) == null ? void 0 : _b.end) ?? PdfAnnotationLineEnding.None
    )) {
      return false;
    }
    if (!this.setBorderStyle(annotationPtr, annotation.strokeStyle, annotation.strokeWidth)) {
      return false;
    }
    if (!this.setBorderDashPattern(annotationPtr, annotation.strokeDashArray ?? [])) {
      return false;
    }
    if (annotation.intent && !this.setAnnotIntent(annotationPtr, annotation.intent)) {
      return false;
    }
    if (!annotation.color || annotation.color === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.InteriorColor)) {
        return false;
      }
    } else if (!this.setAnnotationColor(
      annotationPtr,
      annotation.color ?? "#FFFF00",
      PdfAnnotationColorType.InteriorColor
    )) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    if (!this.setAnnotationColor(
      annotationPtr,
      annotation.strokeColor ?? "#FFFF00",
      PdfAnnotationColorType.Color
    )) {
      return false;
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add polygon or polyline content to annotation
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to polygon or polyline annotation
   * @param annotation - polygon or polyline annotation
   * @returns whether polygon or polyline content is added to annotation
   *
   * @private
   */
  addPolyContent(doc, page, pagePtr, annotationPtr, annotation) {
    var _a, _b;
    if (annotation.type === PdfAnnotationSubtype.POLYLINE && !this.setLineEndings(
      annotationPtr,
      ((_a = annotation.lineEndings) == null ? void 0 : _a.start) ?? PdfAnnotationLineEnding.None,
      ((_b = annotation.lineEndings) == null ? void 0 : _b.end) ?? PdfAnnotationLineEnding.None
    )) {
      return false;
    }
    if (!this.setPdfAnnoVertices(doc, page, annotationPtr, annotation.vertices)) {
      return false;
    }
    if (!this.setBorderStyle(annotationPtr, annotation.strokeStyle, annotation.strokeWidth)) {
      return false;
    }
    if (!this.setBorderDashPattern(annotationPtr, annotation.strokeDashArray ?? [])) {
      return false;
    }
    if (annotation.intent && !this.setAnnotIntent(annotationPtr, annotation.intent)) {
      return false;
    }
    if (!annotation.color || annotation.color === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.InteriorColor)) {
        return false;
      }
    } else if (!this.setAnnotationColor(
      annotationPtr,
      annotation.color ?? "#FFFF00",
      PdfAnnotationColorType.InteriorColor
    )) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    if (!this.setAnnotationColor(
      annotationPtr,
      annotation.strokeColor ?? "#FFFF00",
      PdfAnnotationColorType.Color
    )) {
      return false;
    }
    if (annotation.type === PdfAnnotationSubtype.POLYGON) {
      const poly = annotation;
      this.setRectangleDifferences(annotationPtr, poly.rectangleDifferences);
      this.setBorderEffect(annotationPtr, poly.cloudyBorderIntensity);
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add link content (action or destination) to a link annotation
   * @param docPtr - pointer to pdf document
   * @param pagePtr - pointer to the page
   * @param annotationPtr - pointer to pdf annotation
   * @param annotation - the link annotation object
   * @returns true if successful
   *
   * @private
   */
  addLinkContent(doc, page, docPtr, pagePtr, annotationPtr, annotation) {
    const style = annotation.strokeStyle ?? PdfAnnotationBorderStyle.UNDERLINE;
    const width = annotation.strokeWidth ?? 2;
    if (!this.setBorderStyle(annotationPtr, style, width)) {
      return false;
    }
    if (annotation.strokeDashArray && !this.setBorderDashPattern(annotationPtr, annotation.strokeDashArray)) {
      return false;
    }
    if (annotation.strokeColor) {
      if (!this.setAnnotationColor(
        annotationPtr,
        annotation.strokeColor,
        PdfAnnotationColorType.Color
      )) {
        return false;
      }
    }
    if (annotation.target) {
      if (!this.applyLinkTarget(docPtr, annotationPtr, annotation.target)) {
        return false;
      }
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add shape content to annotation
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to shape annotation
   * @param annotation - shape annotation
   * @returns whether shape content is added to annotation
   *
   * @private
   */
  addShapeContent(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.setBorderStyle(annotationPtr, annotation.strokeStyle, annotation.strokeWidth)) {
      return false;
    }
    if (!this.setBorderDashPattern(annotationPtr, annotation.strokeDashArray ?? [])) {
      return false;
    }
    if (!annotation.color || annotation.color === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.InteriorColor)) {
        return false;
      }
    } else if (!this.setAnnotationColor(
      annotationPtr,
      annotation.color ?? "#FFFF00",
      PdfAnnotationColorType.InteriorColor
    )) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    if (!this.setAnnotationColor(
      annotationPtr,
      annotation.strokeColor ?? "#FFFF00",
      PdfAnnotationColorType.Color
    )) {
      return false;
    }
    this.setRectangleDifferences(annotationPtr, annotation.rectangleDifferences);
    this.setBorderEffect(annotationPtr, annotation.cloudyBorderIntensity);
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add highlight content to annotation
   * @param page - page info
   * @param annotationPtr - pointer to highlight annotation
   * @param annotation - highlight annotation
   * @returns whether highlight content is added to annotation
   *
   * @private
   */
  addTextMarkupContent(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.syncQuadPointsAnno(doc, page, annotationPtr, annotation.segmentRects)) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    const strokeColor = annotation.strokeColor ?? annotation.color ?? "#FFFF00";
    if (!this.setAnnotationColor(annotationPtr, strokeColor, PdfAnnotationColorType.Color)) {
      return false;
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add content to redact annotation
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to redact annotation
   * @param annotation - redact annotation
   * @returns whether redact content is added to annotation
   *
   * @private
   */
  addRedactContent(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.syncQuadPointsAnno(doc, page, annotationPtr, annotation.segmentRects)) {
      return false;
    }
    if (!this.setAnnotationOpacity(annotationPtr, annotation.opacity ?? 1)) {
      return false;
    }
    if (!annotation.color || annotation.color === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.InteriorColor)) {
        return false;
      }
    } else if (!this.setAnnotationColor(
      annotationPtr,
      annotation.color,
      PdfAnnotationColorType.InteriorColor
    )) {
      return false;
    }
    if (!annotation.overlayColor || annotation.overlayColor === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.OverlayColor)) {
        return false;
      }
    } else if (!this.setAnnotationColor(
      annotationPtr,
      annotation.overlayColor,
      PdfAnnotationColorType.OverlayColor
    )) {
      return false;
    }
    if (!annotation.strokeColor || annotation.strokeColor === "transparent") {
      if (!this.pdfiumModule.EPDFAnnot_ClearColor(annotationPtr, PdfAnnotationColorType.Color)) {
        return false;
      }
    } else if (!this.setAnnotationColor(annotationPtr, annotation.strokeColor, PdfAnnotationColorType.Color)) {
      return false;
    }
    if (!this.setOverlayText(annotationPtr, annotation.overlayText)) {
      return false;
    }
    if (annotation.overlayTextRepeat !== void 0 && !this.setOverlayTextRepeat(annotationPtr, annotation.overlayTextRepeat)) {
      return false;
    }
    if (annotation.fontFamily !== void 0 || annotation.fontSize !== void 0) {
      const font = annotation.fontFamily == null || annotation.fontFamily === PdfStandardFont.Unknown ? PdfStandardFont.Helvetica : annotation.fontFamily;
      if (!this.setAnnotationDefaultAppearance(
        annotationPtr,
        font,
        annotation.fontSize ?? 12,
        annotation.fontColor ?? "#000000"
      )) {
        return false;
      }
    }
    if (annotation.textAlign !== void 0 && !this.setAnnotationTextAlignment(annotationPtr, annotation.textAlign)) {
      return false;
    }
    return this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation);
  }
  /**
   * Add contents to stamp annotation
   * @param doc - pdf document object
   * @param docPtr - pointer to pdf document object
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to stamp annotation
   * @param rect - rect of stamp annotation
   * @param contents - contents of stamp annotation
   * @returns whether contents is added to annotation
   *
   * @private
   */
  addStampContent(doc, docPtr, page, pagePtr, annotationPtr, annotation, context) {
    const stampName = annotation.name ?? annotation.icon;
    if (stampName && !this.setAnnotationName(annotationPtr, stampName)) {
      return false;
    }
    if (context && "data" in context && context.data) {
      const meta = getImageMetadata(context.data);
      if (!meta) return false;
      if (meta.mimeType === "application/pdf") {
        if (!this.setAppearanceFromPdf(docPtr, annotationPtr, context.data)) {
          return false;
        }
      } else {
        for (let i = this.pdfiumModule.FPDFAnnot_GetObjectCount(annotationPtr) - 1; i >= 0; i--) {
          this.pdfiumModule.FPDFAnnot_RemoveObject(annotationPtr, i);
        }
        if (meta.mimeType === "image/png") {
          if (!this.addPngImageObject(
            doc,
            docPtr,
            page,
            pagePtr,
            annotationPtr,
            annotation.rect,
            context.data
          )) {
            return false;
          }
        } else if (meta.mimeType === "image/jpeg") {
          if (!this.addJpegImageObject(
            doc,
            docPtr,
            page,
            pagePtr,
            annotationPtr,
            annotation.rect,
            context.data
          )) {
            return false;
          }
        }
      }
    } else if (context && "imageData" in context && context.imageData) {
      for (let i = this.pdfiumModule.FPDFAnnot_GetObjectCount(annotationPtr) - 1; i >= 0; i--) {
        this.pdfiumModule.FPDFAnnot_RemoveObject(annotationPtr, i);
      }
      if (!this.addImageObject(
        doc,
        docPtr,
        page,
        pagePtr,
        annotationPtr,
        annotation.rect,
        context.imageData
      )) {
        return false;
      }
    } else if (context && "appearance" in context && context.appearance) {
      if (!this.setAppearanceFromPdf(docPtr, annotationPtr, context.appearance)) {
        return false;
      }
    }
    if (!this.applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation)) {
      return false;
    }
    return !!this.pdfiumModule.EPDFAnnot_UpdateAppearanceToRect(annotationPtr, PdfStampFit.Cover);
  }
  /**
   * Set an annotation's appearance from a single-page PDF document.
   * Loads the PDF into WASM memory, calls the native SetAppearanceFromPage,
   * then cleans up.
   */
  setAppearanceFromPdf(docPtr, annotationPtr, appearance) {
    const data = new Uint8Array(appearance);
    const filePtr = this.memoryManager.malloc(data.byteLength);
    this.pdfiumModule.pdfium.HEAPU8.set(data, filePtr);
    const tempDocPtr = this.pdfiumModule.FPDF_LoadMemDocument(filePtr, data.byteLength, "");
    if (!tempDocPtr) {
      this.memoryManager.free(filePtr);
      return false;
    }
    const ok = this.pdfiumModule.EPDFAnnot_SetAppearanceFromPage(annotationPtr, tempDocPtr, 0);
    this.pdfiumModule.FPDF_CloseDocument(tempDocPtr);
    this.memoryManager.free(filePtr);
    return !!ok;
  }
  /**
   * Add image object to annotation
   * @param doc - pdf document object
   * @param docPtr - pointer to pdf document object
   * @param page - page info
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to stamp annotation
   * @param position - position of image
   * @param imageData - data of image
   * @returns whether image is added to annotation
   *
   * @private
   */
  addImageObject(doc, docPtr, page, pagePtr, annotationPtr, rect, imageData) {
    const bytesPerPixel = 4;
    const pixelCount = imageData.width * imageData.height;
    const bitmapBufferPtr = this.memoryManager.malloc(bytesPerPixel * pixelCount);
    if (!bitmapBufferPtr) {
      return false;
    }
    for (let i = 0; i < pixelCount; i++) {
      const red = imageData.data[i * bytesPerPixel];
      const green = imageData.data[i * bytesPerPixel + 1];
      const blue = imageData.data[i * bytesPerPixel + 2];
      const alpha = imageData.data[i * bytesPerPixel + 3];
      this.pdfiumModule.pdfium.setValue(bitmapBufferPtr + i * bytesPerPixel, blue, "i8");
      this.pdfiumModule.pdfium.setValue(bitmapBufferPtr + i * bytesPerPixel + 1, green, "i8");
      this.pdfiumModule.pdfium.setValue(bitmapBufferPtr + i * bytesPerPixel + 2, red, "i8");
      this.pdfiumModule.pdfium.setValue(bitmapBufferPtr + i * bytesPerPixel + 3, alpha, "i8");
    }
    const format = 4;
    const bitmapPtr = this.pdfiumModule.FPDFBitmap_CreateEx(
      imageData.width,
      imageData.height,
      format,
      bitmapBufferPtr,
      0
    );
    if (!bitmapPtr) {
      this.memoryManager.free(bitmapBufferPtr);
      return false;
    }
    const imageObjectPtr = this.pdfiumModule.FPDFPageObj_NewImageObj(docPtr);
    if (!imageObjectPtr) {
      this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
      this.memoryManager.free(bitmapBufferPtr);
      return false;
    }
    if (!this.pdfiumModule.FPDFImageObj_SetBitmap(pagePtr, 0, imageObjectPtr, bitmapPtr)) {
      this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      this.memoryManager.free(bitmapBufferPtr);
      return false;
    }
    const matrixPtr = this.memoryManager.malloc(6 * 4);
    this.pdfiumModule.pdfium.setValue(matrixPtr, rect.size.width, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 4, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 8, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 12, rect.size.height, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 16, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 20, 0, "float");
    if (!this.pdfiumModule.FPDFPageObj_SetMatrix(imageObjectPtr, matrixPtr)) {
      this.memoryManager.free(matrixPtr);
      this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      this.memoryManager.free(bitmapBufferPtr);
      return false;
    }
    this.memoryManager.free(matrixPtr);
    const pagePos = this.convertDevicePointToPagePoint(doc, page, {
      x: rect.origin.x,
      y: rect.origin.y + rect.size.height
      // shift down by the authored display height
    });
    this.pdfiumModule.FPDFPageObj_Transform(imageObjectPtr, 1, 0, 0, 1, pagePos.x, pagePos.y);
    if (!this.pdfiumModule.FPDFAnnot_AppendObject(annotationPtr, imageObjectPtr)) {
      this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      this.memoryManager.free(bitmapBufferPtr);
      return false;
    }
    this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
    this.memoryManager.free(bitmapBufferPtr);
    return true;
  }
  /**
   * Add PNG image object to annotation using native PNG import.
   * Passes raw PNG bytes to PDFium which decodes and stores them with
   * FlateDecode + PNG prediction filters for optimal compression.
   *
   * @private
   */
  addPngImageObject(doc, docPtr, page, pagePtr, annotationPtr, rect, pngData) {
    const imageObjectPtr = this.pdfiumModule.FPDFPageObj_NewImageObj(docPtr);
    if (!imageObjectPtr) {
      return false;
    }
    const pngBytes = new Uint8Array(pngData);
    const pngPtr = this.memoryManager.malloc(pngBytes.byteLength);
    if (!pngPtr) {
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    this.pdfiumModule.pdfium.HEAPU8.set(pngBytes, pngPtr);
    if (!this.pdfiumModule.EPDFImageObj_SetPng(
      pagePtr,
      0,
      imageObjectPtr,
      pngPtr,
      pngBytes.byteLength
    )) {
      this.memoryManager.free(pngPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    this.memoryManager.free(pngPtr);
    const matrixPtr = this.memoryManager.malloc(6 * 4);
    this.pdfiumModule.pdfium.setValue(matrixPtr, rect.size.width, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 4, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 8, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 12, rect.size.height, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 16, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 20, 0, "float");
    if (!this.pdfiumModule.FPDFPageObj_SetMatrix(imageObjectPtr, matrixPtr)) {
      this.memoryManager.free(matrixPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    this.memoryManager.free(matrixPtr);
    const pagePos = this.convertDevicePointToPagePoint(doc, page, {
      x: rect.origin.x,
      y: rect.origin.y + rect.size.height
    });
    this.pdfiumModule.FPDFPageObj_Transform(imageObjectPtr, 1, 0, 0, 1, pagePos.x, pagePos.y);
    if (!this.pdfiumModule.FPDFAnnot_AppendObject(annotationPtr, imageObjectPtr)) {
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    return true;
  }
  /**
   * Add JPEG image object to annotation using native JPEG pass-through.
   * Passes raw JPEG bytes to PDFium which embeds them as a DCTDecode
   * stream — no decode/re-encode roundtrip.
   *
   * @private
   */
  addJpegImageObject(doc, docPtr, page, pagePtr, annotationPtr, rect, jpegData) {
    const imageObjectPtr = this.pdfiumModule.FPDFPageObj_NewImageObj(docPtr);
    if (!imageObjectPtr) {
      return false;
    }
    const jpegBytes = new Uint8Array(jpegData);
    const jpegPtr = this.memoryManager.malloc(jpegBytes.byteLength);
    if (!jpegPtr) {
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    this.pdfiumModule.pdfium.HEAPU8.set(jpegBytes, jpegPtr);
    if (!this.pdfiumModule.EPDFImageObj_SetJpeg(
      pagePtr,
      0,
      imageObjectPtr,
      jpegPtr,
      jpegBytes.byteLength
    )) {
      this.memoryManager.free(jpegPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    this.memoryManager.free(jpegPtr);
    const matrixPtr = this.memoryManager.malloc(6 * 4);
    this.pdfiumModule.pdfium.setValue(matrixPtr, rect.size.width, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 4, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 8, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 12, rect.size.height, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 16, 0, "float");
    this.pdfiumModule.pdfium.setValue(matrixPtr + 20, 0, "float");
    if (!this.pdfiumModule.FPDFPageObj_SetMatrix(imageObjectPtr, matrixPtr)) {
      this.memoryManager.free(matrixPtr);
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    this.memoryManager.free(matrixPtr);
    const pagePos = this.convertDevicePointToPagePoint(doc, page, {
      x: rect.origin.x,
      y: rect.origin.y + rect.size.height
    });
    this.pdfiumModule.FPDFPageObj_Transform(imageObjectPtr, 1, 0, 0, 1, pagePos.x, pagePos.y);
    if (!this.pdfiumModule.FPDFAnnot_AppendObject(annotationPtr, imageObjectPtr)) {
      this.pdfiumModule.FPDFPageObj_Destroy(imageObjectPtr);
      return false;
    }
    return true;
  }
  /**
   * Save document to array buffer
   * @param docPtr - pointer to pdf document
   * @returns array buffer contains the pdf content
   *
   * @private
   */
  saveDocument(docPtr) {
    const writerPtr = this.pdfiumModule.PDFiumExt_OpenFileWriter();
    this.pdfiumModule.PDFiumExt_SaveAsCopy(docPtr, writerPtr);
    const size = this.pdfiumModule.PDFiumExt_GetFileWriterSize(writerPtr);
    const dataPtr = this.memoryManager.malloc(size);
    this.pdfiumModule.PDFiumExt_GetFileWriterData(writerPtr, dataPtr, size);
    const buffer = new ArrayBuffer(size);
    const view = new DataView(buffer);
    for (let i = 0; i < size; i++) {
      view.setInt8(i, this.pdfiumModule.pdfium.getValue(dataPtr + i, "i8"));
    }
    this.memoryManager.free(dataPtr);
    this.pdfiumModule.PDFiumExt_CloseFileWriter(writerPtr);
    return buffer;
  }
  /**
   * Read Catalog /Lang via EPDFCatalog_GetLanguage (UTF-16LE → JS string).
   * Returns:
   *   null  -> /Lang not present (getter returned 0) OR doc not open,
   *   ''    -> /Lang exists but is explicitly empty,
   *   'en', 'en-US', ... -> normal tag.
   *
   * Note: EPDFCatalog_GetLanguage lengths are BYTES (incl. trailing NUL).
   *
   * @private
   */
  readCatalogLanguage(docPtr) {
    const byteLen = this.pdfiumModule.EPDFCatalog_GetLanguage(docPtr, 0, 0) >>> 0;
    if (byteLen === 0) return null;
    if (byteLen === 2) return "";
    return readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => this.pdfiumModule.EPDFCatalog_GetLanguage(docPtr, buffer, bufferLength),
      this.pdfiumModule.pdfium.UTF16ToString,
      byteLen
    );
  }
  /**
   * Read metadata from pdf document
   * @param docPtr - pointer to pdf document
   * @param key - key of metadata field
   * @returns metadata value
   *
   * @private
   */
  readMetaText(docPtr, key) {
    const exists = !!this.pdfiumModule.EPDF_HasMetaText(docPtr, key);
    if (!exists) return null;
    const len = this.pdfiumModule.FPDF_GetMetaText(docPtr, key, 0, 0);
    if (len === 2) return "";
    return readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => this.pdfiumModule.FPDF_GetMetaText(docPtr, key, buffer, bufferLength),
      this.pdfiumModule.pdfium.UTF16ToString,
      len
    );
  }
  /**
   * Write metadata into the PDF's Info dictionary.
   * If \`value\` is null or empty string, the key is removed.
   * @param docPtr - pointer to pdf document
   * @param key - key of metadata field
   * @param value - value of metadata field
   * @returns whether metadata is written to the pdf document
   *
   * @private
   */
  setMetaText(docPtr, key, value) {
    if (value == null || value.length === 0) {
      const ok = this.pdfiumModule.EPDF_SetMetaText(docPtr, key, 0);
      return !!ok;
    }
    const bytes = 2 * (value.length + 1);
    const ptr = this.memoryManager.malloc(bytes);
    try {
      this.pdfiumModule.pdfium.stringToUTF16(value, ptr, bytes);
      const ok = this.pdfiumModule.EPDF_SetMetaText(docPtr, key, ptr);
      return !!ok;
    } finally {
      this.memoryManager.free(ptr);
    }
  }
  /**
   * Read the document's trapped status via PDFium.
   * Falls back to \`Unknown\` on unexpected values.
   *
   * @private
   */
  getMetaTrapped(docPtr) {
    const raw = Number(this.pdfiumModule.EPDF_GetMetaTrapped(docPtr));
    switch (raw) {
      case PdfTrappedStatus.NotSet:
      case PdfTrappedStatus.True:
      case PdfTrappedStatus.False:
      case PdfTrappedStatus.Unknown:
        return raw;
      default:
        return PdfTrappedStatus.Unknown;
    }
  }
  /**
   * Write (or clear) the document's trapped status via PDFium.
   * Pass \`null\`/\`undefined\` to remove the \`/Trapped\` key.
   *
   * @private
   */
  setMetaTrapped(docPtr, status) {
    const toSet = status == null || status === void 0 ? PdfTrappedStatus.NotSet : status;
    const valid = toSet === PdfTrappedStatus.NotSet || toSet === PdfTrappedStatus.True || toSet === PdfTrappedStatus.False || toSet === PdfTrappedStatus.Unknown;
    if (!valid) return false;
    return !!this.pdfiumModule.EPDF_SetMetaTrapped(docPtr, toSet);
  }
  /**
   * Get the number of keys in the document's Info dictionary.
   * @param docPtr - pointer to pdf document
   * @param customOnly - if true, only count non-reserved (custom) keys; if false, count all keys.
   * @returns the number of keys (possibly 0). On error, returns 0.
   *
   * @private
   */
  getMetaKeyCount(docPtr, customOnly) {
    return Number(this.pdfiumModule.EPDF_GetMetaKeyCount(docPtr, customOnly)) | 0;
  }
  /**
   * Get the name of the Info dictionary key at |index|.
   * @param docPtr - pointer to pdf document
   * @param index - 0-based key index in the order returned by PDFium.
   * @param customOnly - if true, indexes only over non-reserved (custom) keys; if false, indexes over all keys.
   * @returns the name of the key, or null if the key is not found.
   *
   * @private
   */
  getMetaKeyName(docPtr, index, customOnly) {
    const len = this.pdfiumModule.EPDF_GetMetaKeyName(docPtr, index, customOnly, 0, 0);
    if (!len) return null;
    return readString(
      this.pdfiumModule.pdfium,
      (buffer, buflen) => this.pdfiumModule.EPDF_GetMetaKeyName(docPtr, index, customOnly, buffer, buflen),
      this.pdfiumModule.pdfium.UTF8ToString,
      len
    );
  }
  /**
   * Read all metadata from the document's Info dictionary.
   * @param docPtr - pointer to pdf document
   * @param customOnly - if true, only read non-reserved (custom) keys; if false, read all keys.
   * @returns all metadata
   *
   * @private
   */
  readAllMeta(docPtr, customOnly = true) {
    const n = this.getMetaKeyCount(docPtr, customOnly);
    const out = {};
    for (let i = 0; i < n; i++) {
      const key = this.getMetaKeyName(docPtr, i, customOnly);
      if (!key) continue;
      out[key] = this.readMetaText(docPtr, key);
    }
    return out;
  }
  /**
   * Read bookmarks in the pdf document
   * @param docPtr - pointer to pdf document
   * @param rootBookmarkPtr - pointer to root bookmark
   * @returns bookmarks in the pdf document
   *
   * @private
   */
  readPdfBookmarks(docPtr, rootBookmarkPtr = 0) {
    let bookmarkPtr = this.pdfiumModule.FPDFBookmark_GetFirstChild(docPtr, rootBookmarkPtr);
    const bookmarks = [];
    while (bookmarkPtr) {
      const bookmark = this.readPdfBookmark(docPtr, bookmarkPtr);
      bookmarks.push(bookmark);
      const nextBookmarkPtr = this.pdfiumModule.FPDFBookmark_GetNextSibling(docPtr, bookmarkPtr);
      bookmarkPtr = nextBookmarkPtr;
    }
    return bookmarks;
  }
  /**
   * Read bookmark in the pdf document
   * @param docPtr - pointer to pdf document
   * @param bookmarkPtr - pointer to bookmark object
   * @returns pdf bookmark object
   *
   * @private
   */
  readPdfBookmark(docPtr, bookmarkPtr) {
    const title = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.FPDFBookmark_GetTitle(bookmarkPtr, buffer, bufferLength);
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const bookmarks = this.readPdfBookmarks(docPtr, bookmarkPtr);
    const target = this.readPdfBookmarkTarget(
      docPtr,
      () => {
        return this.pdfiumModule.FPDFBookmark_GetAction(bookmarkPtr);
      },
      () => {
        return this.pdfiumModule.FPDFBookmark_GetDest(docPtr, bookmarkPtr);
      }
    );
    return {
      title,
      target,
      children: bookmarks
    };
  }
  /**
   * Read text rects in pdf page
   * @param page - pdf page info
   * @param docPtr - pointer to pdf document
   * @param pagePtr - pointer to pdf page
   * @param textPagePtr - pointer to pdf text page
   * @returns text rects in the pdf page
   *
   * @public
   */
  readPageTextRects(page, docPtr, pagePtr, textPagePtr) {
    const rectsCount = this.pdfiumModule.FPDFText_CountRects(textPagePtr, 0, -1);
    const textRects = [];
    for (let i = 0; i < rectsCount; i++) {
      const topPtr = this.memoryManager.malloc(8);
      const leftPtr = this.memoryManager.malloc(8);
      const rightPtr = this.memoryManager.malloc(8);
      const bottomPtr = this.memoryManager.malloc(8);
      const isSucceed = this.pdfiumModule.FPDFText_GetRect(
        textPagePtr,
        i,
        leftPtr,
        topPtr,
        rightPtr,
        bottomPtr
      );
      if (!isSucceed) {
        this.memoryManager.free(leftPtr);
        this.memoryManager.free(topPtr);
        this.memoryManager.free(rightPtr);
        this.memoryManager.free(bottomPtr);
        continue;
      }
      const left = this.pdfiumModule.pdfium.getValue(leftPtr, "double");
      const top = this.pdfiumModule.pdfium.getValue(topPtr, "double");
      const right = this.pdfiumModule.pdfium.getValue(rightPtr, "double");
      const bottom = this.pdfiumModule.pdfium.getValue(bottomPtr, "double");
      this.memoryManager.free(leftPtr);
      this.memoryManager.free(topPtr);
      this.memoryManager.free(rightPtr);
      this.memoryManager.free(bottomPtr);
      const deviceXPtr = this.memoryManager.malloc(4);
      const deviceYPtr = this.memoryManager.malloc(4);
      this.pdfiumModule.FPDF_PageToDevice(
        pagePtr,
        0,
        0,
        page.size.width,
        page.size.height,
        0,
        left,
        top,
        deviceXPtr,
        deviceYPtr
      );
      const x = this.pdfiumModule.pdfium.getValue(deviceXPtr, "i32");
      const y = this.pdfiumModule.pdfium.getValue(deviceYPtr, "i32");
      this.memoryManager.free(deviceXPtr);
      this.memoryManager.free(deviceYPtr);
      const rect = {
        origin: {
          x,
          y
        },
        size: {
          width: Math.ceil(Math.abs(right - left)),
          height: Math.ceil(Math.abs(top - bottom))
        }
      };
      const utf16Length = this.pdfiumModule.FPDFText_GetBoundedText(
        textPagePtr,
        left,
        top,
        right,
        bottom,
        0,
        0
      );
      const bytesCount = (utf16Length + 1) * 2;
      const textBuffer = this.memoryManager.malloc(bytesCount);
      this.pdfiumModule.FPDFText_GetBoundedText(
        textPagePtr,
        left,
        top,
        right,
        bottom,
        textBuffer,
        utf16Length
      );
      const content = this.pdfiumModule.pdfium.UTF16ToString(textBuffer);
      this.memoryManager.free(textBuffer);
      const charIndex = this.pdfiumModule.FPDFText_GetCharIndexAtPos(textPagePtr, left, top, 2, 2);
      let fontFamily = "";
      let fontSize = rect.size.height;
      if (charIndex >= 0) {
        fontSize = this.pdfiumModule.FPDFText_GetFontSize(textPagePtr, charIndex);
        const fontNameLength = this.pdfiumModule.FPDFText_GetFontInfo(
          textPagePtr,
          charIndex,
          0,
          0,
          0
        );
        const bytesCount2 = fontNameLength + 1;
        const textBufferPtr = this.memoryManager.malloc(bytesCount2);
        const flagsPtr = this.memoryManager.malloc(4);
        this.pdfiumModule.FPDFText_GetFontInfo(
          textPagePtr,
          charIndex,
          textBufferPtr,
          bytesCount2,
          flagsPtr
        );
        fontFamily = this.pdfiumModule.pdfium.UTF8ToString(textBufferPtr);
        this.memoryManager.free(textBufferPtr);
        this.memoryManager.free(flagsPtr);
      }
      const textRect = {
        content,
        rect,
        font: {
          family: fontFamily,
          size: fontSize
        }
      };
      textRects.push(textRect);
    }
    return textRects;
  }
  /**
   * Return geometric + logical text layout for one page
   * (glyph-only implementation, no FPDFText_GetRect).
   *
   * @public
   */
  getPageGeometry(doc, page) {
    const label = "getPageGeometry";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const textPagePtr = pageCtx.getTextPage();
    const glyphCount = this.pdfiumModule.FPDFText_CountChars(textPagePtr);
    const glyphs = [];
    for (let i = 0; i < glyphCount; i++) {
      const g = this.readGlyphInfo(page, pageCtx.pagePtr, textPagePtr, i);
      glyphs.push(g);
    }
    const runs = this.buildRunsFromGlyphs(glyphs, textPagePtr);
    pageCtx.release();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", doc.id);
    return PdfTaskHelper.resolve({ runs });
  }
  /**
   * Group consecutive glyphs that belong to the same CPDF_TextObject
   * using FPDFText_GetTextObject(), and calculate rotation from glyph positions.
   */
  buildRunsFromGlyphs(glyphs, textPagePtr) {
    const runs = [];
    let current = null;
    let curObjPtr = null;
    let bounds = null;
    for (let i = 0; i < glyphs.length; i++) {
      const g = glyphs[i];
      const objPtr = this.pdfiumModule.FPDFText_GetTextObject(textPagePtr, i);
      if (objPtr !== curObjPtr) {
        curObjPtr = objPtr;
        current = {
          rect: {
            x: g.origin.x,
            y: g.origin.y,
            width: g.size.width,
            height: g.size.height
          },
          charStart: i,
          glyphs: [],
          fontSize: this.pdfiumModule.FPDFText_GetFontSize(textPagePtr, i)
        };
        bounds = {
          minX: g.origin.x,
          minY: g.origin.y,
          maxX: g.origin.x + g.size.width,
          maxY: g.origin.y + g.size.height
        };
        runs.push(current);
      }
      current.glyphs.push({
        x: g.origin.x,
        y: g.origin.y,
        width: g.size.width,
        height: g.size.height,
        flags: g.isEmpty ? 2 : g.isSpace ? 1 : 0,
        ...g.tightOrigin && { tightX: g.tightOrigin.x, tightY: g.tightOrigin.y },
        ...g.tightSize && { tightWidth: g.tightSize.width, tightHeight: g.tightSize.height }
      });
      if (g.isEmpty) {
        continue;
      }
      const right = g.origin.x + g.size.width;
      const bottom = g.origin.y + g.size.height;
      bounds.minX = Math.min(bounds.minX, g.origin.x);
      bounds.minY = Math.min(bounds.minY, g.origin.y);
      bounds.maxX = Math.max(bounds.maxX, right);
      bounds.maxY = Math.max(bounds.maxY, bottom);
      current.rect.x = bounds.minX;
      current.rect.y = bounds.minY;
      current.rect.width = bounds.maxX - bounds.minX;
      current.rect.height = bounds.maxY - bounds.minY;
    }
    return runs;
  }
  /**
   * Rich text runs: groups consecutive characters sharing the same
   * text object, font, size, and fill color into structured segments
   * with full font metadata and bounding boxes in PDF page coordinates.
   *
   * @public
   */
  getPageTextRuns(doc, page) {
    const label = "getPageTextRuns";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const textPagePtr = pageCtx.getTextPage();
    const charCount = this.pdfiumModule.FPDFText_CountChars(textPagePtr);
    const runs = [];
    let runStart = 0;
    let curObjPtr = null;
    let curFont = null;
    let curFontSize = 0;
    let curColor = null;
    let bounds = null;
    const flushRun = (end) => {
      if (curObjPtr === null || curFont === null || curColor === null || bounds === null) return;
      const count = end - runStart;
      if (count <= 0) return;
      const bufPtr = this.memoryManager.malloc(2 * (count + 1));
      this.pdfiumModule.FPDFText_GetText(textPagePtr, runStart, count, bufPtr);
      const text = stripPdfUnwantedMarkers(this.pdfiumModule.pdfium.UTF16ToString(bufPtr));
      this.memoryManager.free(bufPtr);
      runs.push({
        text,
        rect: {
          origin: { x: bounds.minX, y: bounds.minY },
          size: {
            width: Math.max(1, bounds.maxX - bounds.minX),
            height: Math.max(1, bounds.maxY - bounds.minY)
          }
        },
        font: curFont,
        fontSize: curFontSize,
        color: curColor,
        charIndex: runStart,
        charCount: count
      });
    };
    const rPtr = this.memoryManager.malloc(4);
    const gPtr = this.memoryManager.malloc(4);
    const bPtr = this.memoryManager.malloc(4);
    const aPtr = this.memoryManager.malloc(4);
    const rectPtr = this.memoryManager.malloc(16);
    const dx1Ptr = this.memoryManager.malloc(4);
    const dy1Ptr = this.memoryManager.malloc(4);
    const dx2Ptr = this.memoryManager.malloc(4);
    const dy2Ptr = this.memoryManager.malloc(4);
    const italicAnglePtr = this.memoryManager.malloc(4);
    for (let i = 0; i < charCount; i++) {
      const uc = this.pdfiumModule.FPDFText_GetUnicode(textPagePtr, i);
      if (uc === 65534 || uc === 65533) continue;
      const objPtr = this.pdfiumModule.FPDFText_GetTextObject(textPagePtr, i);
      if (objPtr === 0) continue;
      const fontSize = this.pdfiumModule.FPDFText_GetFontSize(textPagePtr, i);
      this.pdfiumModule.FPDFText_GetFillColor(textPagePtr, i, rPtr, gPtr, bPtr, aPtr);
      const red = this.pdfiumModule.pdfium.getValue(rPtr, "i32") & 255;
      const green = this.pdfiumModule.pdfium.getValue(gPtr, "i32") & 255;
      const blue = this.pdfiumModule.pdfium.getValue(bPtr, "i32") & 255;
      const alpha = this.pdfiumModule.pdfium.getValue(aPtr, "i32") & 255;
      const fontInfo = this.readFontInfoFromTextObject(objPtr, italicAnglePtr);
      const needNewRun = curObjPtr === null || objPtr !== curObjPtr || fontInfo.name !== curFont.name || Math.abs(fontSize - curFontSize) > 0.01 || red !== curColor.red || green !== curColor.green || blue !== curColor.blue;
      if (needNewRun) {
        flushRun(i);
        curObjPtr = objPtr;
        curFont = fontInfo;
        curFontSize = fontSize;
        curColor = { red, green, blue, alpha };
        runStart = i;
        bounds = null;
      }
      if (this.pdfiumModule.FPDFText_GetLooseCharBox(textPagePtr, i, rectPtr)) {
        const left = this.pdfiumModule.pdfium.getValue(rectPtr, "float");
        const top = this.pdfiumModule.pdfium.getValue(rectPtr + 4, "float");
        const right = this.pdfiumModule.pdfium.getValue(rectPtr + 8, "float");
        const bottom = this.pdfiumModule.pdfium.getValue(rectPtr + 12, "float");
        if (left !== right && top !== bottom) {
          this.pdfiumModule.FPDF_PageToDevice(
            pageCtx.pagePtr,
            0,
            0,
            page.size.width,
            page.size.height,
            0,
            left,
            top,
            dx1Ptr,
            dy1Ptr
          );
          this.pdfiumModule.FPDF_PageToDevice(
            pageCtx.pagePtr,
            0,
            0,
            page.size.width,
            page.size.height,
            0,
            right,
            bottom,
            dx2Ptr,
            dy2Ptr
          );
          const x1 = this.pdfiumModule.pdfium.getValue(dx1Ptr, "i32");
          const y1 = this.pdfiumModule.pdfium.getValue(dy1Ptr, "i32");
          const x2 = this.pdfiumModule.pdfium.getValue(dx2Ptr, "i32");
          const y2 = this.pdfiumModule.pdfium.getValue(dy2Ptr, "i32");
          const cx = Math.min(x1, x2);
          const cy = Math.min(y1, y2);
          const cw = Math.abs(x2 - x1);
          const ch = Math.abs(y2 - y1);
          if (bounds === null) {
            bounds = { minX: cx, minY: cy, maxX: cx + cw, maxY: cy + ch };
          } else {
            bounds.minX = Math.min(bounds.minX, cx);
            bounds.minY = Math.min(bounds.minY, cy);
            bounds.maxX = Math.max(bounds.maxX, cx + cw);
            bounds.maxY = Math.max(bounds.maxY, cy + ch);
          }
        }
      }
    }
    flushRun(charCount);
    [rPtr, gPtr, bPtr, aPtr, rectPtr, dx1Ptr, dy1Ptr, dx2Ptr, dy2Ptr, italicAnglePtr].forEach(
      (p) => this.memoryManager.free(p)
    );
    pageCtx.release();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", doc.id);
    return PdfTaskHelper.resolve({ runs });
  }
  /**
   * Read font metadata from a text object handle via FPDFFont_* APIs.
   */
  readFontInfoFromTextObject(textObjPtr, italicAnglePtr) {
    const fontPtr = this.pdfiumModule.FPDFTextObj_GetFont(textObjPtr);
    let name = "";
    let familyName = "";
    let weight = 400;
    let italic = false;
    let monospaced = false;
    let embedded = false;
    if (fontPtr) {
      const nameLen = this.pdfiumModule.FPDFFont_GetBaseFontName(fontPtr, 0, 0);
      if (nameLen > 0) {
        const nameBuf = this.memoryManager.malloc(nameLen + 1);
        this.pdfiumModule.FPDFFont_GetBaseFontName(fontPtr, nameBuf, nameLen + 1);
        name = this.pdfiumModule.pdfium.UTF8ToString(nameBuf);
        this.memoryManager.free(nameBuf);
      }
      const famLen = this.pdfiumModule.FPDFFont_GetFamilyName(fontPtr, 0, 0);
      if (famLen > 0) {
        const famBuf = this.memoryManager.malloc(famLen + 1);
        this.pdfiumModule.FPDFFont_GetFamilyName(fontPtr, famBuf, famLen + 1);
        familyName = this.pdfiumModule.pdfium.UTF8ToString(famBuf);
        this.memoryManager.free(famBuf);
      }
      weight = this.pdfiumModule.FPDFFont_GetWeight(fontPtr);
      embedded = this.pdfiumModule.FPDFFont_GetIsEmbedded(fontPtr) !== 0;
      if (this.pdfiumModule.FPDFFont_GetItalicAngle(fontPtr, italicAnglePtr)) {
        const angle = this.pdfiumModule.pdfium.getValue(italicAnglePtr, "i32");
        italic = angle !== 0;
      }
      const flags = this.pdfiumModule.FPDFFont_GetFlags(fontPtr);
      monospaced = (flags & 1) !== 0;
    }
    return { name, familyName, weight, italic, monospaced, embedded };
  }
  /**
   * Extract glyph geometry + metadata for \`charIndex\`
   *
   * Returns device–space coordinates:
   *   x,y  → **top-left** corner (integer-pixels)
   *   w,h  → width / height (integer-pixels, ≥ 1)
   *
   * And two flags:
   *   isSpace → true if the glyph's Unicode code-point is U+0020
   */
  readGlyphInfo(page, pagePtr, textPagePtr, charIndex) {
    const dx1Ptr = this.memoryManager.malloc(4);
    const dy1Ptr = this.memoryManager.malloc(4);
    const dx2Ptr = this.memoryManager.malloc(4);
    const dy2Ptr = this.memoryManager.malloc(4);
    const rectPtr = this.memoryManager.malloc(16);
    const tLeftPtr = this.memoryManager.malloc(8);
    const tRightPtr = this.memoryManager.malloc(8);
    const tBottomPtr = this.memoryManager.malloc(8);
    const tTopPtr = this.memoryManager.malloc(8);
    const allPtrs = [
      rectPtr,
      dx1Ptr,
      dy1Ptr,
      dx2Ptr,
      dy2Ptr,
      tLeftPtr,
      tRightPtr,
      tBottomPtr,
      tTopPtr
    ];
    let x = 0, y = 0, width = 0, height = 0, isSpace = false;
    let tightOrigin;
    let tightSize;
    if (this.pdfiumModule.FPDFText_GetLooseCharBox(textPagePtr, charIndex, rectPtr)) {
      const left = this.pdfiumModule.pdfium.getValue(rectPtr, "float");
      const top = this.pdfiumModule.pdfium.getValue(rectPtr + 4, "float");
      const right = this.pdfiumModule.pdfium.getValue(rectPtr + 8, "float");
      const bottom = this.pdfiumModule.pdfium.getValue(rectPtr + 12, "float");
      if (left === right || top === bottom) {
        allPtrs.forEach((p) => this.memoryManager.free(p));
        return {
          origin: { x: 0, y: 0 },
          size: { width: 0, height: 0 },
          isEmpty: true
        };
      }
      this.pdfiumModule.FPDF_PageToDevice(
        pagePtr,
        0,
        0,
        page.size.width,
        page.size.height,
        0,
        left,
        top,
        dx1Ptr,
        dy1Ptr
      );
      this.pdfiumModule.FPDF_PageToDevice(
        pagePtr,
        0,
        0,
        page.size.width,
        page.size.height,
        0,
        right,
        bottom,
        dx2Ptr,
        dy2Ptr
      );
      const x1 = this.pdfiumModule.pdfium.getValue(dx1Ptr, "i32");
      const y1 = this.pdfiumModule.pdfium.getValue(dy1Ptr, "i32");
      const x2 = this.pdfiumModule.pdfium.getValue(dx2Ptr, "i32");
      const y2 = this.pdfiumModule.pdfium.getValue(dy2Ptr, "i32");
      x = Math.min(x1, x2);
      y = Math.min(y1, y2);
      width = Math.max(1, Math.abs(x2 - x1));
      height = Math.max(1, Math.abs(y2 - y1));
      if (this.pdfiumModule.FPDFText_GetCharBox(
        textPagePtr,
        charIndex,
        tLeftPtr,
        tRightPtr,
        tBottomPtr,
        tTopPtr
      )) {
        const tLeft = this.pdfiumModule.pdfium.getValue(tLeftPtr, "double");
        const tRight = this.pdfiumModule.pdfium.getValue(tRightPtr, "double");
        const tBottom = this.pdfiumModule.pdfium.getValue(tBottomPtr, "double");
        const tTop = this.pdfiumModule.pdfium.getValue(tTopPtr, "double");
        this.pdfiumModule.FPDF_PageToDevice(
          pagePtr,
          0,
          0,
          page.size.width,
          page.size.height,
          0,
          tLeft,
          tTop,
          dx1Ptr,
          dy1Ptr
        );
        this.pdfiumModule.FPDF_PageToDevice(
          pagePtr,
          0,
          0,
          page.size.width,
          page.size.height,
          0,
          tRight,
          tBottom,
          dx2Ptr,
          dy2Ptr
        );
        const tx1 = this.pdfiumModule.pdfium.getValue(dx1Ptr, "i32");
        const ty1 = this.pdfiumModule.pdfium.getValue(dy1Ptr, "i32");
        const tx2 = this.pdfiumModule.pdfium.getValue(dx2Ptr, "i32");
        const ty2 = this.pdfiumModule.pdfium.getValue(dy2Ptr, "i32");
        tightOrigin = { x: Math.min(tx1, tx2), y: Math.min(ty1, ty2) };
        tightSize = {
          width: Math.max(1, Math.abs(tx2 - tx1)),
          height: Math.max(1, Math.abs(ty2 - ty1))
        };
      }
      const uc = this.pdfiumModule.FPDFText_GetUnicode(textPagePtr, charIndex);
      isSpace = uc === 32;
    }
    allPtrs.forEach((p) => this.memoryManager.free(p));
    return {
      origin: { x, y },
      size: { width, height },
      ...tightOrigin && { tightOrigin },
      ...tightSize && { tightSize },
      ...isSpace && { isSpace }
    };
  }
  /**
   * Geometry-only text extraction
   * ------------------------------------------
   * Returns every glyph on the requested page
   * in the logical order delivered by PDFium.
   *
   * The promise resolves to an array of objects:
   *   {
   *     idx:     number;            // glyph index on the page (0…n-1)
   *     origin:  { x: number; y: number };
   *     size:    { width: number;  height: number };
   *     angle:   number;            // degrees, counter-clock-wise
   *     isSpace: boolean;           // true  → U+0020
   *   }
   *
   * No Unicode is included; front-end decides whether to hydrate it.
   */
  getPageGlyphs(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageGlyphs", doc, page);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageGlyphs", "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageGlyphs", "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const textPagePtr = pageCtx.getTextPage();
    const total = this.pdfiumModule.FPDFText_CountChars(textPagePtr);
    const glyphs = new Array(total);
    for (let i = 0; i < total; i++) {
      const g = this.readGlyphInfo(page, pageCtx.pagePtr, textPagePtr, i);
      if (g.isEmpty) {
        continue;
      }
      glyphs[i] = { ...g };
    }
    pageCtx.release();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageGlyphs", "End", doc.id);
    return PdfTaskHelper.resolve(glyphs);
  }
  readCharBox(page, pagePtr, textPagePtr, charIndex) {
    const topPtr = this.memoryManager.malloc(8);
    const leftPtr = this.memoryManager.malloc(8);
    const bottomPtr = this.memoryManager.malloc(8);
    const rightPtr = this.memoryManager.malloc(8);
    let x = 0;
    let y = 0;
    let width = 0;
    let height = 0;
    if (this.pdfiumModule.FPDFText_GetCharBox(
      textPagePtr,
      charIndex,
      leftPtr,
      rightPtr,
      bottomPtr,
      topPtr
    )) {
      const top = this.pdfiumModule.pdfium.getValue(topPtr, "double");
      const left = this.pdfiumModule.pdfium.getValue(leftPtr, "double");
      const bottom = this.pdfiumModule.pdfium.getValue(bottomPtr, "double");
      const right = this.pdfiumModule.pdfium.getValue(rightPtr, "double");
      const deviceXPtr = this.memoryManager.malloc(4);
      const deviceYPtr = this.memoryManager.malloc(4);
      this.pdfiumModule.FPDF_PageToDevice(
        pagePtr,
        0,
        0,
        page.size.width,
        page.size.height,
        0,
        left,
        top,
        deviceXPtr,
        deviceYPtr
      );
      x = this.pdfiumModule.pdfium.getValue(deviceXPtr, "i32");
      y = this.pdfiumModule.pdfium.getValue(deviceYPtr, "i32");
      this.memoryManager.free(deviceXPtr);
      this.memoryManager.free(deviceYPtr);
      width = Math.ceil(Math.abs(right - left));
      height = Math.ceil(Math.abs(top - bottom));
    }
    this.memoryManager.free(topPtr);
    this.memoryManager.free(leftPtr);
    this.memoryManager.free(bottomPtr);
    this.memoryManager.free(rightPtr);
    return {
      origin: {
        x,
        y
      },
      size: {
        width,
        height
      }
    };
  }
  /**
   * Read page annotations
   *
   * @param doc - pdf document object
   * @param ctx - document context
   * @param page - page info
   * @returns annotations on the pdf page
   *
   * @private
   */
  readPageAnnotations(doc, ctx, page) {
    return ctx.borrowPage(page.index, (pageCtx) => {
      return pageCtx.withFormHandle((formHandle) => {
        const annotationCount = this.pdfiumModule.FPDFPage_GetAnnotCount(pageCtx.pagePtr);
        const annotations = [];
        for (let i = 0; i < annotationCount; i++) {
          pageCtx.withAnnotation(i, (annotPtr) => {
            const anno = this.readPageAnnotation(doc, ctx.docPtr, page, annotPtr, formHandle);
            if (anno) annotations.push(anno);
          });
        }
        return annotations;
      });
    });
  }
  /**
   *
   *
   * @param ctx - document context
   * @param page - page info
   * @returns form fields on the pdf page
   *
   * @private
   */
  readPageAnnoWidgets(doc, ctx, page) {
    return ctx.borrowPage(page.index, (pageCtx) => {
      return pageCtx.withFormHandle((formHandle) => {
        const annotationCount = this.pdfiumModule.FPDFPage_GetAnnotCount(pageCtx.pagePtr);
        const annotations = [];
        for (let i = 0; i < annotationCount; i++) {
          pageCtx.withAnnotation(i, (annotPtr) => {
            const anno = this.readPageAnnoWidget(doc, page, annotPtr, formHandle);
            if (anno) annotations.push(anno);
          });
        }
        return annotations;
      });
    });
  }
  /**
   * Read page annotations
   * Read page annotations without loading the page (raw approach)
   *
   * @param doc - pdf document object
   * @param ctx - document context
   * @param page - page info
   * @returns annotations on the pdf page
   *
   * @private
   */
  readPageAnnotationsRaw(doc, ctx, page, formHandle) {
    const count = this.pdfiumModule.EPDFPage_GetAnnotCountRaw(ctx.docPtr, page.index);
    if (count <= 0) return [];
    const out = [];
    for (let i = 0; i < count; ++i) {
      const annotPtr = this.pdfiumModule.EPDFPage_GetAnnotRaw(ctx.docPtr, page.index, i);
      if (!annotPtr) continue;
      try {
        const anno = this.readPageAnnotation(doc, ctx.docPtr, page, annotPtr, formHandle);
        if (anno) out.push(anno);
      } finally {
        this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
      }
    }
    return out;
  }
  /**
   * Read page form field
   *
   * @param ctx - document context
   * @param page - page info
   * @param annotationPtr - pointer to pdf annotation
   * @param pageCtx - page context
   * @returns form field
   *
   * @private
   */
  readPageAnnoWidget(doc, page, annotationPtr, formHandle) {
    let index = this.getAnnotString(annotationPtr, "NM");
    if (!index) {
      index = uuidV4();
      this.setAnnotString(annotationPtr, "NM", index);
    }
    const subType = this.pdfiumModule.FPDFAnnot_GetSubtype(
      annotationPtr
    );
    if (subType !== PdfAnnotationSubtype.WIDGET) return;
    return this.readPdfWidgetAnno(doc, page, annotationPtr, formHandle, index);
  }
  /*
   * Get page annotations (public API, returns Task)
   *
   * @param doc - pdf document
   * @param page - page info
   * @returns task with annotations on the pdf page
   *
   * @public
   */
  getPageAnnotationsRaw(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getPageAnnotationsRaw", doc, page);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`GetPageAnnotationsRaw\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const formInfoPtr = this.pdfiumModule.PDFiumExt_OpenFormFillInfo();
    const formHandle = this.pdfiumModule.PDFiumExt_InitFormFillEnvironment(ctx.docPtr, formInfoPtr);
    try {
      const out = this.readPageAnnotationsRaw(doc, ctx, page, formHandle);
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`GetPageAnnotationsRaw\`,
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      this.logger.debug(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        "getPageAnnotationsRaw",
        \`\${doc.id}-\${page.index}\`,
        out
      );
      return PdfTaskHelper.resolve(out);
    } finally {
      this.pdfiumModule.PDFiumExt_ExitFormFillEnvironment(formHandle);
      this.pdfiumModule.PDFiumExt_CloseFormFillInfo(formInfoPtr);
    }
  }
  /**
   * Read pdf annotation from pdf document
   *
   * @param doc - pdf document object
   * @param docPtr - pointer to pdf document
   * @param page - page info
   * @param annotationPtr - pointer to pdf annotation
   * @param formHandle - optional form fill handle for widget annotations
   * @returns pdf annotation
   *
   * @private
   */
  readPageAnnotation(doc, docPtr, page, annotationPtr, formHandle) {
    let index = this.getAnnotString(annotationPtr, "NM");
    if (!index) {
      index = uuidV4();
      this.setAnnotString(annotationPtr, "NM", index);
    }
    const subType = this.pdfiumModule.FPDFAnnot_GetSubtype(
      annotationPtr
    );
    let annotation;
    switch (subType) {
      case PdfAnnotationSubtype.TEXT:
        {
          annotation = this.readPdfTextAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.FREETEXT:
        {
          annotation = this.readPdfFreeTextAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.LINK:
        {
          annotation = this.readPdfLinkAnno(doc, page, docPtr, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.WIDGET:
        {
          if (formHandle !== void 0) {
            return this.readPdfWidgetAnno(doc, page, annotationPtr, formHandle, index);
          }
        }
        break;
      case PdfAnnotationSubtype.FILEATTACHMENT:
        {
          annotation = this.readPdfFileAttachmentAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.INK:
        {
          annotation = this.readPdfInkAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.POLYGON:
        {
          annotation = this.readPdfPolygonAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.POLYLINE:
        {
          annotation = this.readPdfPolylineAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.LINE:
        {
          annotation = this.readPdfLineAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.HIGHLIGHT:
        annotation = this.readPdfHighlightAnno(doc, page, annotationPtr, index);
        break;
      case PdfAnnotationSubtype.STAMP:
        {
          annotation = this.readPdfStampAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.SQUARE:
        {
          annotation = this.readPdfSquareAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.CIRCLE:
        {
          annotation = this.readPdfCircleAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.UNDERLINE:
        {
          annotation = this.readPdfUnderlineAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.SQUIGGLY:
        {
          annotation = this.readPdfSquigglyAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.STRIKEOUT:
        {
          annotation = this.readPdfStrikeOutAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.CARET:
        {
          annotation = this.readPdfCaretAnno(doc, page, annotationPtr, index);
        }
        break;
      case PdfAnnotationSubtype.REDACT:
        {
          annotation = this.readPdfRedactAnno(doc, page, annotationPtr, index);
        }
        break;
      default:
        {
          annotation = this.readPdfAnno(doc, page, subType, annotationPtr, index);
        }
        break;
    }
    if (annotation) {
      annotation = this.reverseRotateAnnotationOnLoad(annotation);
      const apModes = this.pdfiumModule.EPDFAnnot_GetAvailableAppearanceModes(annotationPtr);
      if (apModes) {
        annotation.appearanceModes = apModes;
      }
    }
    return annotation;
  }
  /**
   * On load, if a vertex-type annotation has rotation metadata in EPDFCustom,
   * reverse-rotate the PDF's physically rotated vertices by -rotation to recover
   * the unrotated vertices for runtime editing.
   */
  reverseRotateAnnotationOnLoad(annotation) {
    const rotation = annotation.rotation;
    const unrotatedRect = annotation.unrotatedRect;
    if (!rotation || rotation === 0 || !unrotatedRect) {
      return annotation;
    }
    const center = {
      x: unrotatedRect.origin.x + unrotatedRect.size.width / 2,
      y: unrotatedRect.origin.y + unrotatedRect.size.height / 2
    };
    switch (annotation.type) {
      case PdfAnnotationSubtype.INK: {
        const ink = annotation;
        const unrotatedInkList = ink.inkList.map((stroke) => ({
          points: stroke.points.map((p) => this.rotatePointForSave(p, center, -rotation))
        }));
        return { ...ink, inkList: unrotatedInkList };
      }
      case PdfAnnotationSubtype.LINE: {
        const line = annotation;
        return {
          ...line,
          linePoints: {
            start: this.rotatePointForSave(line.linePoints.start, center, -rotation),
            end: this.rotatePointForSave(line.linePoints.end, center, -rotation)
          }
        };
      }
      case PdfAnnotationSubtype.POLYGON: {
        const poly = annotation;
        return {
          ...poly,
          vertices: poly.vertices.map((v) => this.rotatePointForSave(v, center, -rotation))
        };
      }
      case PdfAnnotationSubtype.POLYLINE: {
        const polyline = annotation;
        return {
          ...polyline,
          vertices: polyline.vertices.map((v) => this.rotatePointForSave(v, center, -rotation))
        };
      }
      default:
        return annotation;
    }
  }
  /**
   * Return the colour stored directly in the annotation dictionary's \`/C\` entry.
   *
   * Most PDFs created by Acrobat, Microsoft Office, LaTeX, etc. include this entry.
   * When the key is absent (common in macOS Preview, Chrome, Drawboard) the call
   * fails and the function returns \`undefined\`.
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @returns An RGBA tuple (0-255 channels) or \`undefined\` if no \`/C\` entry exists
   *
   * @private
   */
  readAnnotationColor(annotationPtr, colorType = PdfAnnotationColorType.Color) {
    const rPtr = this.memoryManager.malloc(4);
    const gPtr = this.memoryManager.malloc(4);
    const bPtr = this.memoryManager.malloc(4);
    const ok = this.pdfiumModule.EPDFAnnot_GetColor(annotationPtr, colorType, rPtr, gPtr, bPtr);
    let colour;
    if (ok) {
      colour = {
        red: this.pdfiumModule.pdfium.getValue(rPtr, "i32") & 255,
        green: this.pdfiumModule.pdfium.getValue(gPtr, "i32") & 255,
        blue: this.pdfiumModule.pdfium.getValue(bPtr, "i32") & 255
      };
    }
    this.memoryManager.free(rPtr);
    this.memoryManager.free(gPtr);
    this.memoryManager.free(bPtr);
    return colour;
  }
  /**
   * Get the fill/stroke colour annotation.
   *
   * @param annotationPtr - pointer to the annotation whose colour is being set
   * @param colorType - which colour to get (0 = fill, 1 = stroke)
   * @returns WebColor with hex color
   *
   * @private
   */
  getAnnotationColor(annotationPtr, colorType = PdfAnnotationColorType.Color) {
    const annotationColor = this.readAnnotationColor(annotationPtr, colorType);
    return annotationColor ? pdfColorToWebColor(annotationColor) : void 0;
  }
  /**
   * Set the fill/stroke colour for a **Highlight / Underline / StrikeOut / Squiggly** markup annotation.
   *
   * @param annotationPtr - pointer to the annotation whose colour is being set
   * @param webAlphaColor - WebAlphaColor with hex color and opacity (0-1)
   * @param shouldClearAP - whether to clear the /AP entry
   * @param which - which colour to set (0 = fill, 1 = stroke)
   * @returns \`true\` if the operation was successful
   *
   * @private
   */
  setAnnotationColor(annotationPtr, webColor, colorType = PdfAnnotationColorType.Color) {
    const pdfColor = webColorToPdfColor(webColor);
    return this.pdfiumModule.EPDFAnnot_SetColor(
      annotationPtr,
      colorType,
      pdfColor.red & 255,
      pdfColor.green & 255,
      pdfColor.blue & 255
    );
  }
  /**
   * Get the opacity of the annotation.
   *
   * @param annotationPtr - pointer to the annotation whose opacity is being set
   * @returns opacity (0-1)
   *
   * @private
   */
  getAnnotationOpacity(annotationPtr) {
    const opacityPtr = this.memoryManager.malloc(4);
    const ok = this.pdfiumModule.EPDFAnnot_GetOpacity(annotationPtr, opacityPtr);
    const opacity = ok ? this.pdfiumModule.pdfium.getValue(opacityPtr, "i32") : 255;
    this.memoryManager.free(opacityPtr);
    return pdfAlphaToWebOpacity(opacity);
  }
  /**
   * Set the opacity of the annotation.
   *
   * @param annotationPtr - pointer to the annotation whose opacity is being set
   * @param opacity - opacity (0-1)
   * @returns true on success
   *
   * @private
   */
  setAnnotationOpacity(annotationPtr, opacity) {
    const pdfOpacity = webOpacityToPdfAlpha(opacity);
    return this.pdfiumModule.EPDFAnnot_SetOpacity(annotationPtr, pdfOpacity & 255);
  }
  /**
   * Get the rotation angle (in degrees) from the annotation's /Rotate entry.
   * Returns 0 if no rotation is set or on error.
   *
   * @param annotationPtr - pointer to the annotation
   * @returns rotation in degrees (0 if not set)
   */
  getAnnotationRotation(annotationPtr) {
    const rotationPtr = this.memoryManager.malloc(4);
    const ok = this.pdfiumModule.EPDFAnnot_GetRotate(annotationPtr, rotationPtr);
    if (!ok) {
      this.memoryManager.free(rotationPtr);
      return 0;
    }
    const rotation = this.pdfiumModule.pdfium.getValue(rotationPtr, "float");
    this.memoryManager.free(rotationPtr);
    return rotation;
  }
  /**
   * Set the rotation angle (in degrees) on the annotation's /Rotate entry.
   * A value of 0 removes the /Rotate key.
   *
   * @param annotationPtr - pointer to the annotation
   * @param rotation - rotation in degrees (clockwise)
   * @returns true on success
   */
  setAnnotationRotation(annotationPtr, rotation) {
    return !!this.pdfiumModule.EPDFAnnot_SetRotate(annotationPtr, rotation);
  }
  /**
   * Get the EmbedPDF extended rotation (in degrees) from the annotation's
   * /EPDFRotate entry. Returns 0 if not set or on error.
   *
   * @param annotationPtr - pointer to the annotation
   * @returns rotation in degrees (0 if not set)
   */
  getAnnotExtendedRotation(annotationPtr) {
    const rotationPtr = this.memoryManager.malloc(4);
    const ok = this.pdfiumModule.EPDFAnnot_GetExtendedRotation(annotationPtr, rotationPtr);
    if (!ok) {
      this.memoryManager.free(rotationPtr);
      return 0;
    }
    const rotation = this.pdfiumModule.pdfium.getValue(rotationPtr, "float");
    this.memoryManager.free(rotationPtr);
    return rotation;
  }
  /**
   * Set the EmbedPDF extended rotation (in degrees) on the annotation's
   * /EPDFRotate entry. A value of 0 removes the key.
   *
   * @param annotationPtr - pointer to the annotation
   * @param rotation - rotation in degrees
   * @returns true on success
   */
  setAnnotExtendedRotation(annotationPtr, rotation) {
    return !!this.pdfiumModule.EPDFAnnot_SetExtendedRotation(annotationPtr, rotation);
  }
  /**
   * Read the EmbedPDF unrotated rect from the annotation's /EPDFUnrotatedRect
   * entry. Returns the raw page-space rect (same format as \`readPageAnnoRect\`)
   * or null if not set.
   *
   * @param annotationPtr - pointer to the annotation
   * @returns raw \`{ left, top, right, bottom }\` in page coords, or null
   */
  readAnnotUnrotatedRect(annotationPtr) {
    const rectPtr = this.memoryManager.malloc(4 * 4);
    const ok = this.pdfiumModule.EPDFAnnot_GetUnrotatedRect(annotationPtr, rectPtr);
    if (!ok) {
      this.memoryManager.free(rectPtr);
      return null;
    }
    const left = this.pdfiumModule.pdfium.getValue(rectPtr, "float");
    const top = this.pdfiumModule.pdfium.getValue(rectPtr + 4, "float");
    const right = this.pdfiumModule.pdfium.getValue(rectPtr + 8, "float");
    const bottom = this.pdfiumModule.pdfium.getValue(rectPtr + 12, "float");
    this.memoryManager.free(rectPtr);
    if (left === 0 && top === 0 && right === 0 && bottom === 0) {
      return null;
    }
    return { left, top, right, bottom };
  }
  /**
   * Write the EmbedPDF unrotated rect (/EPDFUnrotatedRect) for an annotation.
   * Accepts a device-space \`Rect\` and converts to page coordinates internally,
   * following the same pattern as \`setPageAnnoRect\`.
   *
   * @param doc  - pdf document object
   * @param page - pdf page object
   * @param annotPtr - pointer to the annotation
   * @param rect - device-space rect to store as the unrotated rect
   * @returns true on success
   */
  setAnnotUnrotatedRect(doc, page, annotPtr, rect) {
    const x0d = rect.origin.x;
    const y0d = rect.origin.y;
    const x1d = rect.origin.x + rect.size.width;
    const y1d = rect.origin.y + rect.size.height;
    const TL = this.convertDevicePointToPagePoint(doc, page, { x: x0d, y: y0d });
    const TR = this.convertDevicePointToPagePoint(doc, page, { x: x1d, y: y0d });
    const BR = this.convertDevicePointToPagePoint(doc, page, { x: x1d, y: y1d });
    const BL = this.convertDevicePointToPagePoint(doc, page, { x: x0d, y: y1d });
    let left = Math.min(TL.x, TR.x, BR.x, BL.x);
    let right = Math.max(TL.x, TR.x, BR.x, BL.x);
    let bottom = Math.min(TL.y, TR.y, BR.y, BL.y);
    let top = Math.max(TL.y, TR.y, BR.y, BL.y);
    if (left > right) [left, right] = [right, left];
    if (bottom > top) [bottom, top] = [top, bottom];
    const ptr = this.memoryManager.malloc(16);
    const pdf = this.pdfiumModule.pdfium;
    pdf.setValue(ptr + 0, left, "float");
    pdf.setValue(ptr + 4, top, "float");
    pdf.setValue(ptr + 8, right, "float");
    pdf.setValue(ptr + 12, bottom, "float");
    const ok = this.pdfiumModule.EPDFAnnot_SetUnrotatedRect(annotPtr, ptr);
    this.memoryManager.free(ptr);
    return !!ok;
  }
  /**
   * Fetch the \`/Q\` text-alignment value from a **FreeText** annotation.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @returns \`PdfTextAlignment\`
   */
  getAnnotationTextAlignment(annotationPtr) {
    return this.pdfiumModule.EPDFAnnot_GetTextAlignment(annotationPtr);
  }
  /**
   * Write the \`/Q\` text-alignment value into a **FreeText** annotation
   * and clear the existing appearance stream so it can be regenerated.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @param alignment     \`PdfTextAlignment\`
   * @returns \`true\` on success
   */
  setAnnotationTextAlignment(annotationPtr, alignment) {
    return !!this.pdfiumModule.EPDFAnnot_SetTextAlignment(annotationPtr, alignment);
  }
  /**
   * Fetch the \`/EPDF:VerticalAlignment\` vertical-alignment value from a **FreeText** annotation.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @returns \`PdfVerticalAlignment\`
   */
  getAnnotationVerticalAlignment(annotationPtr) {
    return this.pdfiumModule.EPDFAnnot_GetVerticalAlignment(annotationPtr);
  }
  /**
   * Write the \`/EPDF:VerticalAlignment\` vertical-alignment value into a **FreeText** annotation
   * and clear the existing appearance stream so it can be regenerated.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @param alignment     \`PdfVerticalAlignment\`
   * @returns \`true\` on success
   */
  setAnnotationVerticalAlignment(annotationPtr, alignment) {
    return !!this.pdfiumModule.EPDFAnnot_SetVerticalAlignment(annotationPtr, alignment);
  }
  /**
   * Get the overlay text from a Redact annotation.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @returns overlay text string or \`undefined\` if not set
   *
   * @private
   */
  getOverlayText(annotationPtr) {
    const len = this.pdfiumModule.EPDFAnnot_GetOverlayText(annotationPtr, 0, 0);
    if (len === 0) return void 0;
    const bytes = (len + 1) * 2;
    const ptr = this.memoryManager.malloc(bytes);
    this.pdfiumModule.EPDFAnnot_GetOverlayText(annotationPtr, ptr, bytes);
    const value = this.pdfiumModule.pdfium.UTF16ToString(ptr);
    this.memoryManager.free(ptr);
    return value || void 0;
  }
  /**
   * Set the overlay text on a Redact annotation.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @param text overlay text to set, or undefined/empty to clear
   * @returns \`true\` on success
   *
   * @private
   */
  setOverlayText(annotationPtr, text) {
    if (!text) {
      return this.pdfiumModule.EPDFAnnot_SetOverlayText(annotationPtr, 0);
    }
    return this.withWString(text, (wPtr) => {
      return this.pdfiumModule.EPDFAnnot_SetOverlayText(annotationPtr, wPtr);
    });
  }
  /**
   * Get whether overlay text repeats in a Redact annotation.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @returns \`true\` if overlay text repeats
   *
   * @private
   */
  getOverlayTextRepeat(annotationPtr) {
    return this.pdfiumModule.EPDFAnnot_GetOverlayTextRepeat(annotationPtr);
  }
  /**
   * Set whether overlay text repeats in a Redact annotation.
   *
   * @param annotationPtr pointer returned by \`FPDFPage_GetAnnot\`
   * @param repeat whether overlay text should repeat
   * @returns \`true\` on success
   *
   * @private
   */
  setOverlayTextRepeat(annotationPtr, repeat) {
    return this.pdfiumModule.EPDFAnnot_SetOverlayTextRepeat(annotationPtr, repeat);
  }
  /**
   * Return the **default appearance** (font, size, colour) declared in the
   * \`/DA\` string of a **FreeText** annotation.
   *
   * @param annotationPtr  pointer to \`FPDF_ANNOTATION\`
   * @returns \`{ font, fontSize, color }\` or \`undefined\` when PDFium returns false
   *
   * NOTE – \`font\` is the raw \`FPDF_STANDARD_FONT\` enum value that PDFium uses
   *        (same range as the C API: 0 = Courier, 12 = ZapfDingbats, …).
   */
  getAnnotationDefaultAppearance(annotationPtr) {
    const fontPtr = this.memoryManager.malloc(4);
    const sizePtr = this.memoryManager.malloc(4);
    const rPtr = this.memoryManager.malloc(4);
    const gPtr = this.memoryManager.malloc(4);
    const bPtr = this.memoryManager.malloc(4);
    const ok = !!this.pdfiumModule.EPDFAnnot_GetDefaultAppearance(
      annotationPtr,
      fontPtr,
      sizePtr,
      rPtr,
      gPtr,
      bPtr
    );
    if (!ok) {
      [fontPtr, sizePtr, rPtr, gPtr, bPtr].forEach((p) => this.memoryManager.free(p));
      return;
    }
    const pdf = this.pdfiumModule.pdfium;
    const font = pdf.getValue(fontPtr, "i32");
    const fontSize = pdf.getValue(sizePtr, "float");
    const red = pdf.getValue(rPtr, "i32") & 255;
    const green = pdf.getValue(gPtr, "i32") & 255;
    const blue = pdf.getValue(bPtr, "i32") & 255;
    [fontPtr, sizePtr, rPtr, gPtr, bPtr].forEach((p) => this.memoryManager.free(p));
    return {
      fontFamily: font,
      fontSize,
      fontColor: pdfColorToWebColor({ red, green, blue })
    };
  }
  /**
   * Write a **default appearance** (\`/DA\`) into a FreeText annotation.
   *
   * @param annotationPtr pointer to \`FPDF_ANNOTATION\`
   * @param font          \`FPDF_STANDARD_FONT\` enum value
   * @param fontSize      size in points (≥ 0)
   * @param color         CSS-style \`#rrggbb\` string (alpha ignored)
   * @returns \`true\` on success
   */
  setAnnotationDefaultAppearance(annotationPtr, font, fontSize, color) {
    const { red, green, blue } = webColorToPdfColor(color);
    return !!this.pdfiumModule.EPDFAnnot_SetDefaultAppearance(
      annotationPtr,
      font,
      fontSize,
      red & 255,
      green & 255,
      blue & 255
    );
  }
  /**
   * Border‐style + width helper
   *
   * Tries the new PDFium helper \`EPDFAnnot_GetBorderStyle()\` (patch series
   * 9 July 2025).
   *
   * @param  annotationPtr  pointer to an \`FPDF_ANNOTATION\`
   * @returns \`{ ok, style, width }\`
   *          • \`ok\`     – \`true\` when the call succeeded
   *          • \`style\`  – \`PdfAnnotationBorderStyle\` enum
   *          • \`width\`  – stroke-width in points (defaults to 0 pt)
   */
  getBorderStyle(annotationPtr) {
    const widthPtr = this.memoryManager.malloc(4);
    let width = 0;
    let style = PdfAnnotationBorderStyle.UNKNOWN;
    let ok = false;
    style = this.pdfiumModule.EPDFAnnot_GetBorderStyle(annotationPtr, widthPtr);
    width = this.pdfiumModule.pdfium.getValue(widthPtr, "float");
    ok = style !== PdfAnnotationBorderStyle.UNKNOWN;
    this.memoryManager.free(widthPtr);
    return { ok, style, width };
  }
  setBorderStyle(annotationPtr, style, width) {
    const effectiveStyle = style === PdfAnnotationBorderStyle.CLOUDY ? PdfAnnotationBorderStyle.SOLID : style;
    return this.pdfiumModule.EPDFAnnot_SetBorderStyle(annotationPtr, effectiveStyle, width);
  }
  /**
   * Get the /Name entry of the annotation
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @returns \`PdfAnnotationName\`
   */
  getAnnotationName(annotationPtr) {
    return this.pdfiumModule.EPDFAnnot_GetName(annotationPtr);
  }
  /**
   * Set the /Name entry of the annotation
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param name - \`PdfAnnotationName\`
   * @returns \`true\` on success
   */
  setAnnotationName(annotationPtr, name) {
    return this.pdfiumModule.EPDFAnnot_SetName(annotationPtr, name);
  }
  /**
   * Get the reply type of the annotation (RT property per ISO 32000-2)
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @returns \`PdfAnnotationReplyType\`
   */
  getReplyType(annotationPtr) {
    return this.pdfiumModule.EPDFAnnot_GetReplyType(annotationPtr);
  }
  /**
   * Set the reply type of the annotation (RT property per ISO 32000-2)
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param replyType - \`PdfAnnotationReplyType\`
   * @returns \`true\` on success
   */
  setReplyType(annotationPtr, replyType) {
    return this.pdfiumModule.EPDFAnnot_SetReplyType(
      annotationPtr,
      replyType ?? PdfAnnotationReplyType.Unknown
    );
  }
  /**
   * Border-effect (“cloudy”) helper
   *
   * Calls the new PDFium function \`EPDFAnnot_GetBorderEffect()\` (July 2025).
   *
   * @param  annotationPtr  pointer to an \`FPDF_ANNOTATION\`
   * @returns \`{ ok, intensity }\`
   *          • \`ok\`        – \`true\` when the annotation *does* have a
   *                          valid cloudy-border effect
   *          • \`intensity\` – radius/intensity value (0 when \`ok\` is false)
   */
  getBorderEffect(annotationPtr) {
    const intensityPtr = this.memoryManager.malloc(4);
    const ok = !!this.pdfiumModule.EPDFAnnot_GetBorderEffect(annotationPtr, intensityPtr);
    const intensity = ok ? this.pdfiumModule.pdfium.getValue(intensityPtr, "float") : 0;
    this.memoryManager.free(intensityPtr);
    return { ok, intensity };
  }
  /**
   * Rectangle-differences helper ( /RD array on Square / Circle annots )
   *
   * Calls \`EPDFAnnot_GetRectangleDifferences()\` introduced in July 2025.
   *
   * @param  annotationPtr  pointer to an \`FPDF_ANNOTATION\`
   * @returns \`{ ok, left, top, right, bottom }\`
   *          • \`ok\`     – \`true\` when the annotation *has* an /RD entry
   *          • the four floats are 0 when \`ok\` is false
   *
   * Native PDFium exposes /RD as [left, bottom, right, top]. We remap it here
   * to the model's stable { left, top, right, bottom } shape.
   */
  getRectangleDifferences(annotationPtr) {
    const lPtr = this.memoryManager.malloc(4);
    const bPtr = this.memoryManager.malloc(4);
    const rPtr = this.memoryManager.malloc(4);
    const tPtr = this.memoryManager.malloc(4);
    const ok = !!this.pdfiumModule.EPDFAnnot_GetRectangleDifferences(
      annotationPtr,
      lPtr,
      bPtr,
      rPtr,
      tPtr
    );
    const pdf = this.pdfiumModule.pdfium;
    const left = pdf.getValue(lPtr, "float");
    const bottom = pdf.getValue(bPtr, "float");
    const right = pdf.getValue(rPtr, "float");
    const top = pdf.getValue(tPtr, "float");
    this.memoryManager.free(lPtr);
    this.memoryManager.free(bPtr);
    this.memoryManager.free(rPtr);
    this.memoryManager.free(tPtr);
    return { ok, left, top, right, bottom };
  }
  /**
   * Sets the /RD array on an annotation.
   *
   * @param annotationPtr  pointer to an \`FPDF_ANNOTATION\`
   * @param rd  the four inset values, or \`undefined\` to clear
   * @returns \`true\` on success
   */
  setRectangleDifferences(annotationPtr, rd) {
    if (!rd) {
      return this.pdfiumModule.EPDFAnnot_ClearRectangleDifferences(annotationPtr);
    }
    return this.pdfiumModule.EPDFAnnot_SetRectangleDifferences(
      annotationPtr,
      rd.left,
      rd.bottom,
      rd.right,
      rd.top
    );
  }
  /**
   * Sets or clears the /BE (border effect) dictionary on an annotation.
   *
   * @param annotationPtr  pointer to an \`FPDF_ANNOTATION\`
   * @param intensity  cloudy border intensity, or \`undefined\` to clear
   * @returns \`true\` on success
   */
  setBorderEffect(annotationPtr, intensity) {
    if (intensity === void 0 || intensity <= 0) {
      return this.pdfiumModule.EPDFAnnot_ClearBorderEffect(annotationPtr);
    }
    return this.pdfiumModule.EPDFAnnot_SetBorderEffect(annotationPtr, intensity);
  }
  /**
   * Get the date of the annotation
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param key - 'M' for modified date, 'CreationDate' for creation date
   * @returns \`Date\` or \`undefined\` when PDFium can't read the date
   */
  getAnnotationDate(annotationPtr, key) {
    const raw = this.getAnnotString(annotationPtr, key);
    return raw ? pdfDateToDate(raw) : void 0;
  }
  /**
   * Set the date of the annotation
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param key - 'M' for modified date, 'CreationDate' for creation date
   * @param date - \`Date\` to set
   * @returns \`true\` on success
   */
  setAnnotationDate(annotationPtr, key, date) {
    const raw = dateToPdfDate(date);
    return this.setAnnotString(annotationPtr, key, raw);
  }
  /**
   * Get the date of the attachment
   *
   * @param attachmentPtr - pointer to an \`FPDF_ATTACHMENT\`
   * @param key - 'ModDate' for modified date, 'CreationDate' for creation date
   * @returns \`Date\` or \`undefined\` when PDFium can't read the date
   */
  getAttachmentDate(attachmentPtr, key) {
    const raw = this.getAttachmentString(attachmentPtr, key);
    return raw ? pdfDateToDate(raw) : void 0;
  }
  /**
   * Set the date of the attachment
   *
   * @param attachmentPtr - pointer to an \`FPDF_ATTACHMENT\`
   * @param key - 'ModDate' for modified date, 'CreationDate' for creation date
   * @param date - \`Date\` to set
   * @returns \`true\` on success
   */
  setAttachmentDate(attachmentPtr, key, date) {
    const raw = dateToPdfDate(date);
    return this.setAttachmentString(attachmentPtr, key, raw);
  }
  /**
   * Dash-pattern helper ( /BS → /D array, dashed borders only )
   *
   * Uses the two new PDFium helpers:
   *   • \`EPDFAnnot_GetBorderDashPatternCount\`
   *   • \`EPDFAnnot_GetBorderDashPattern\`
   *
   * @param  annotationPtr  pointer to an \`FPDF_ANNOTATION\`
   * @returns \`{ ok, pattern }\`
   *          • \`ok\`       – \`true\` when the annot is dashed *and* the array
   *                          was retrieved successfully
   *          • \`pattern\`  – numeric array of dash/space lengths (empty when \`ok\` is false)
   */
  getBorderDashPattern(annotationPtr) {
    const count = this.pdfiumModule.EPDFAnnot_GetBorderDashPatternCount(annotationPtr);
    if (count === 0) {
      return { ok: false, pattern: [] };
    }
    const arrPtr = this.memoryManager.malloc(4 * count);
    const okNative = !!this.pdfiumModule.EPDFAnnot_GetBorderDashPattern(
      annotationPtr,
      arrPtr,
      count
    );
    const pattern = [];
    if (okNative) {
      const pdf = this.pdfiumModule.pdfium;
      for (let i = 0; i < count; i++) {
        pattern.push(pdf.getValue(arrPtr + 4 * i, "float"));
      }
    }
    this.memoryManager.free(arrPtr);
    return { ok: okNative, pattern };
  }
  /**
   * Write the /BS /D dash pattern array for an annotation border.
   *
   * @param annotationPtr Pointer to FPDF_ANNOTATION
   * @param pattern       Array of dash/space lengths in *points* (e.g. [3, 2])
   *                      Empty array clears the pattern (solid line).
   * @returns true on success
   *
   * @private
   */
  setBorderDashPattern(annotationPtr, pattern) {
    if (!pattern || pattern.length === 0) {
      return this.pdfiumModule.EPDFAnnot_SetBorderDashPattern(annotationPtr, 0, 0);
    }
    const clean = pattern.map((n) => Number.isFinite(n) && n > 0 ? n : 0).filter((n) => n > 0);
    if (clean.length === 0) {
      return this.pdfiumModule.EPDFAnnot_SetBorderDashPattern(annotationPtr, 0, 0);
    }
    const bytes = 4 * clean.length;
    const bufPtr = this.memoryManager.malloc(bytes);
    for (let i = 0; i < clean.length; i++) {
      this.pdfiumModule.pdfium.setValue(bufPtr + 4 * i, clean[i], "float");
    }
    const ok = !!this.pdfiumModule.EPDFAnnot_SetBorderDashPattern(
      annotationPtr,
      bufPtr,
      clean.length
    );
    this.memoryManager.free(bufPtr);
    return ok;
  }
  /**
   * Return the \`/LE\` array (start/end line-ending styles) for a LINE / POLYLINE annot.
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @returns \`{ start, end }\` or \`undefined\` when PDFium can't read them
   *
   * @private
   */
  getLineEndings(annotationPtr) {
    const startPtr = this.memoryManager.malloc(4);
    const endPtr = this.memoryManager.malloc(4);
    const ok = !!this.pdfiumModule.EPDFAnnot_GetLineEndings(annotationPtr, startPtr, endPtr);
    if (!ok) {
      this.memoryManager.free(startPtr);
      this.memoryManager.free(endPtr);
      return void 0;
    }
    const start = this.pdfiumModule.pdfium.getValue(startPtr, "i32");
    const end = this.pdfiumModule.pdfium.getValue(endPtr, "i32");
    this.memoryManager.free(startPtr);
    this.memoryManager.free(endPtr);
    return { start, end };
  }
  /**
   * Write the \`/LE\` array (start/end line-ending styles) for a LINE / POLYLINE annot.
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param start - start line ending style
   * @param end - end line ending style
   * @returns \`true\` on success
   */
  setLineEndings(annotationPtr, start, end) {
    return !!this.pdfiumModule.EPDFAnnot_SetLineEndings(annotationPtr, start, end);
  }
  /**
   * Get the start and end points of a LINE / POLYLINE annot.
   * @param doc - pdf document object
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param page - logical page info object (\`PdfPageObject\`)
   * @returns \`{ start, end }\` or \`undefined\` when PDFium can't read them
   */
  getLinePoints(doc, page, annotationPtr) {
    const startPtr = this.memoryManager.malloc(8);
    const endPtr = this.memoryManager.malloc(8);
    const ok = this.pdfiumModule.FPDFAnnot_GetLine(annotationPtr, startPtr, endPtr);
    if (!ok) {
      this.memoryManager.free(startPtr);
      this.memoryManager.free(endPtr);
      return void 0;
    }
    const pdf = this.pdfiumModule.pdfium;
    const sx = pdf.getValue(startPtr + 0, "float");
    const sy = pdf.getValue(startPtr + 4, "float");
    const ex = pdf.getValue(endPtr + 0, "float");
    const ey = pdf.getValue(endPtr + 4, "float");
    this.memoryManager.free(startPtr);
    this.memoryManager.free(endPtr);
    const start = this.convertPagePointToDevicePoint(doc, page, { x: sx, y: sy });
    const end = this.convertPagePointToDevicePoint(doc, page, { x: ex, y: ey });
    return { start, end };
  }
  /**
   * Set the two end‑points of a **Line** annotation
   * by writing a new /L array \`[ x1 y1 x2 y2 ]\`.
   * @param doc - pdf document object
   * @param page - logical page info object (\`PdfPageObject\`)
   * @param annotPtr - pointer to the annotation whose line points are needed
   * @param start - start point
   * @param end - end point
   * @returns true on success
   */
  setLinePoints(doc, page, annotPtr, start, end) {
    const p1 = this.convertDevicePointToPagePoint(doc, page, start);
    const p2 = this.convertDevicePointToPagePoint(doc, page, end);
    if (!p1 || !p2) return false;
    const buf = this.memoryManager.malloc(16);
    const pdf = this.pdfiumModule.pdfium;
    pdf.setValue(buf + 0, p1.x, "float");
    pdf.setValue(buf + 4, p1.y, "float");
    pdf.setValue(buf + 8, p2.x, "float");
    pdf.setValue(buf + 12, p2.y, "float");
    const ok = this.pdfiumModule.EPDFAnnot_SetLine(annotPtr, buf, buf + 8);
    this.memoryManager.free(buf);
    return !!ok;
  }
  /**
   * Read \`/QuadPoints\` from any annotation and convert each quadrilateral to
   * device-space coordinates.
   *
   * The four points are returned in natural reading order:
   *   \`p1 → p2\` (top edge) and \`p4 → p3\` (bottom edge).
   * This preserves the true shape for rotated / skewed text, whereas callers
   * that only need axis-aligned boxes can collapse each quad themselves.
   *
   * @param doc           - pdf document object
   * @param page          - logical page info object (\`PdfPageObject\`)
   * @param annotationPtr - pointer to the annotation whose quads are needed
   * @returns Array of \`Rect\` objects (\`[]\` if the annotation has no quads)
   *
   * @private
   */
  getQuadPointsAnno(doc, page, annotationPtr) {
    const quadCount = this.pdfiumModule.FPDFAnnot_CountAttachmentPoints(annotationPtr);
    if (quadCount === 0) return [];
    const FS_QUADPOINTSF_SIZE = 8 * 4;
    const quads = [];
    for (let qi = 0; qi < quadCount; qi++) {
      const quadPtr = this.memoryManager.malloc(FS_QUADPOINTSF_SIZE);
      const ok = this.pdfiumModule.FPDFAnnot_GetAttachmentPoints(annotationPtr, qi, quadPtr);
      if (ok) {
        const xs = [];
        const ys = [];
        for (let i = 0; i < 4; i++) {
          const base = quadPtr + i * 8;
          xs.push(this.pdfiumModule.pdfium.getValue(base, "float"));
          ys.push(this.pdfiumModule.pdfium.getValue(base + 4, "float"));
        }
        const p1 = this.convertPagePointToDevicePoint(doc, page, { x: xs[0], y: ys[0] });
        const p2 = this.convertPagePointToDevicePoint(doc, page, { x: xs[1], y: ys[1] });
        const p3 = this.convertPagePointToDevicePoint(doc, page, { x: xs[2], y: ys[2] });
        const p4 = this.convertPagePointToDevicePoint(doc, page, { x: xs[3], y: ys[3] });
        quads.push({ p1, p2, p3, p4 });
      }
      this.memoryManager.free(quadPtr);
    }
    return quads.map(quadToRect);
  }
  /**
   * Set the quadrilaterals for a **Highlight / Underline / StrikeOut / Squiggly** markup annotation.
   *
   * @param doc           - pdf document object
   * @param page          - logical page info object (\`PdfPageObject\`)
   * @param annotationPtr - pointer to the annotation whose quads are needed
   * @param rects         - array of \`Rect\` objects (\`[]\` if the annotation has no quads)
   * @returns \`true\` if the operation was successful
   *
   * @private
   */
  syncQuadPointsAnno(doc, page, annotPtr, rects) {
    const FS_QUADPOINTSF_SIZE = 8 * 4;
    const pdf = this.pdfiumModule.pdfium;
    const count = this.pdfiumModule.FPDFAnnot_CountAttachmentPoints(annotPtr);
    const buf = this.memoryManager.malloc(FS_QUADPOINTSF_SIZE);
    const writeQuad = (r) => {
      const q = rectToQuad(r);
      const p1 = this.convertDevicePointToPagePoint(doc, page, q.p1);
      const p2 = this.convertDevicePointToPagePoint(doc, page, q.p2);
      const p3 = this.convertDevicePointToPagePoint(doc, page, q.p3);
      const p4 = this.convertDevicePointToPagePoint(doc, page, q.p4);
      pdf.setValue(buf + 0, p1.x, "float");
      pdf.setValue(buf + 4, p1.y, "float");
      pdf.setValue(buf + 8, p2.x, "float");
      pdf.setValue(buf + 12, p2.y, "float");
      pdf.setValue(buf + 16, p4.x, "float");
      pdf.setValue(buf + 20, p4.y, "float");
      pdf.setValue(buf + 24, p3.x, "float");
      pdf.setValue(buf + 28, p3.y, "float");
    };
    const min = Math.min(count, rects.length);
    for (let i = 0; i < min; i++) {
      writeQuad(rects[i]);
      if (!this.pdfiumModule.FPDFAnnot_SetAttachmentPoints(annotPtr, i, buf)) {
        this.memoryManager.free(buf);
        return false;
      }
    }
    for (let i = count; i < rects.length; i++) {
      writeQuad(rects[i]);
      if (!this.pdfiumModule.FPDFAnnot_AppendAttachmentPoints(annotPtr, buf)) {
        this.memoryManager.free(buf);
        return false;
      }
    }
    this.memoryManager.free(buf);
    return true;
  }
  /**
   * Redact text that intersects ANY of the provided **quads** (device-space).
   * Returns \`true\` if the page changed. Always regenerates the page stream.
   */
  redactTextInRects(doc, page, rects, options) {
    const { recurseForms = true, drawBlackBoxes = false } = options ?? {};
    this.logger.debug(
      "PDFiumEngine",
      "Engine",
      "redactTextInQuads",
      doc.id,
      page.index,
      rects.length
    );
    const label = "RedactTextInQuads";
    this.logger.perf("PDFiumEngine", "Engine", label, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf("PDFiumEngine", "Engine", label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const clean = (rects ?? []).filter(
      (r) => {
        var _a, _b, _c, _d;
        return r && Number.isFinite((_a = r.origin) == null ? void 0 : _a.x) && Number.isFinite((_b = r.origin) == null ? void 0 : _b.y) && Number.isFinite((_c = r.size) == null ? void 0 : _c.width) && Number.isFinite((_d = r.size) == null ? void 0 : _d.height) && r.size.width > 0 && r.size.height > 0;
      }
    );
    if (clean.length === 0) {
      this.logger.perf("PDFiumEngine", "Engine", label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.resolve(false);
    }
    const pageCtx = ctx.acquirePage(page.index);
    const { ptr, count } = this.allocFSQuadsBufferFromRects(doc, page, clean);
    let ok = false;
    try {
      ok = !!this.pdfiumModule.EPDFText_RedactInQuads(
        pageCtx.pagePtr,
        ptr,
        count,
        recurseForms ? true : false,
        false
      );
    } finally {
      this.memoryManager.free(ptr);
    }
    if (ok) {
      ok = !!this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
    }
    pageCtx.disposeImmediate();
    this.logger.perf("PDFiumEngine", "Engine", label, "End", \`\${doc.id}-\${page.index}\`);
    return PdfTaskHelper.resolve(!!ok);
  }
  /**
   * Apply a single redaction annotation, permanently removing content underneath
   * and flattening the RO (Redact Overlay) appearance stream if present.
   * The annotation is removed after successful application.
   *
   * @param doc - document object
   * @param page - page object
   * @param annotation - the redact annotation to apply
   * @returns true if successful
   */
  applyRedaction(doc, page, annotation) {
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "applyRedaction",
      doc.id,
      page.index,
      annotation.id
    );
    const label = "ApplyRedaction";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const annotPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
    if (!annotPtr) {
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.NotFound,
        message: "annotation not found"
      });
    }
    const ok = this.pdfiumModule.EPDFAnnot_ApplyRedaction(pageCtx.pagePtr, annotPtr);
    this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
    if (ok) {
      this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
    }
    pageCtx.disposeImmediate();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
    return PdfTaskHelper.resolve(!!ok);
  }
  /**
   * Apply all redaction annotations on a page, permanently removing content
   * underneath each one and flattening RO streams if present.
   * All redact annotations are removed after successful application.
   *
   * @param doc - document object
   * @param page - page object
   * @returns true if any redactions were applied
   */
  applyAllRedactions(doc, page) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "applyAllRedactions", doc.id, page.index);
    const label = "ApplyAllRedactions";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const ok = this.pdfiumModule.EPDFPage_ApplyRedactions(pageCtx.pagePtr);
    if (ok) {
      this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
    }
    pageCtx.disposeImmediate();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
    return PdfTaskHelper.resolve(!!ok);
  }
  /**
   * Flatten an annotation's appearance (AP/N) to page content.
   * The annotation's visual appearance becomes part of the page itself.
   * The annotation is automatically removed after flattening.
   *
   * @param doc - document object
   * @param page - page object
   * @param annotation - the annotation to flatten
   * @returns true if successful
   */
  flattenAnnotation(doc, page, annotation) {
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "flattenAnnotation",
      doc.id,
      page.index,
      annotation.id
    );
    const label = "FlattenAnnotation";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const annotPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
    if (!annotPtr) {
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.NotFound,
        message: "annotation not found"
      });
    }
    const ok = this.pdfiumModule.EPDFAnnot_Flatten(pageCtx.pagePtr, annotPtr);
    this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
    if (ok) {
      this.pdfiumModule.FPDFPage_GenerateContent(pageCtx.pagePtr);
    }
    pageCtx.disposeImmediate();
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
    return PdfTaskHelper.resolve(!!ok);
  }
  /**
   * Export an annotation's appearance as a standalone single-page PDF.
   *
   * @param doc - document object
   * @param page - page object
   * @param annotation - the annotation to export
   * @returns a PDF buffer containing the annotation appearance
   */
  exportAnnotationAppearanceAsPdf(doc, page, annotation) {
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "exportAnnotationAppearanceAsPdf",
      doc.id,
      page.index,
      annotation.id
    );
    const label = "ExportAnnotationAppearanceAsPdf";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const annotPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
    if (!annotPtr) {
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.NotFound,
        message: "annotation not found"
      });
    }
    const exportedDocPtr = this.pdfiumModule.EPDFAnnot_ExportAppearanceAsDocument(annotPtr);
    this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
    if (!exportedDocPtr) {
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "can not export annotation as pdf"
      });
    }
    try {
      return PdfTaskHelper.resolve(this.saveDocument(exportedDocPtr));
    } finally {
      this.pdfiumModule.FPDF_CloseDocument(exportedDocPtr);
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
    }
  }
  /**
   * Export multiple annotations' appearances as a standalone single-page PDF.
   * All annotations must be on the same page. The resulting page is sized to
   * the union of all annotation rects, with each appearance positioned correctly.
   *
   * @param doc - document object
   * @param page - page object
   * @param annotations - the annotations to export
   * @returns a PDF buffer containing the combined appearances
   */
  exportAnnotationsAppearanceAsPdf(doc, page, annotations) {
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "exportAnnotationsAppearanceAsPdf",
      doc.id,
      page.index,
      annotations.map((a) => a.id)
    );
    const label = "ExportAnnotationsAppearanceAsPdf";
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    if (annotations.length === 0) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.NotFound,
        message: "no annotations provided"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const annotPtrs = [];
    for (const annotation of annotations) {
      const annotPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
      if (!annotPtr) {
        for (const ptr of annotPtrs) {
          this.pdfiumModule.FPDFPage_CloseAnnot(ptr);
        }
        pageCtx.release();
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
        return PdfTaskHelper.reject({
          code: PdfErrorCode.NotFound,
          message: \`annotation not found: \${annotation.id}\`
        });
      }
      annotPtrs.push(annotPtr);
    }
    const ptrArraySize = annotPtrs.length * 4;
    const ptrArrayPtr = this.memoryManager.malloc(ptrArraySize);
    for (let i = 0; i < annotPtrs.length; i++) {
      this.pdfiumModule.pdfium.setValue(ptrArrayPtr + i * 4, annotPtrs[i], "i32");
    }
    const exportedDocPtr = this.pdfiumModule.EPDFAnnot_ExportMultipleAppearancesAsDocument(
      ptrArrayPtr,
      annotPtrs.length
    );
    this.memoryManager.free(ptrArrayPtr);
    for (const ptr of annotPtrs) {
      this.pdfiumModule.FPDFPage_CloseAnnot(ptr);
    }
    if (!exportedDocPtr) {
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "can not export annotations as pdf"
      });
    }
    try {
      return PdfTaskHelper.resolve(this.saveDocument(exportedDocPtr));
    } finally {
      this.pdfiumModule.FPDF_CloseDocument(exportedDocPtr);
      pageCtx.release();
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, label, "End", \`\${doc.id}-\${page.index}\`);
    }
  }
  /** Pack device-space Rects into an FS_QUADPOINTSF[] buffer (page space). */
  allocFSQuadsBufferFromRects(doc, page, rects) {
    const STRIDE = 32;
    const count = rects.length;
    const ptr = this.memoryManager.malloc(STRIDE * count);
    const pdf = this.pdfiumModule.pdfium;
    for (let i = 0; i < count; i++) {
      const r = rects[i];
      const q = rectToQuad(r);
      const p1 = this.convertDevicePointToPagePoint(doc, page, q.p1);
      const p2 = this.convertDevicePointToPagePoint(doc, page, q.p2);
      const p3 = this.convertDevicePointToPagePoint(doc, page, q.p3);
      const p4 = this.convertDevicePointToPagePoint(doc, page, q.p4);
      const base = ptr + i * STRIDE;
      pdf.setValue(base + 0, p1.x, "float");
      pdf.setValue(base + 4, p1.y, "float");
      pdf.setValue(base + 8, p2.x, "float");
      pdf.setValue(base + 12, p2.y, "float");
      pdf.setValue(base + 16, p4.x, "float");
      pdf.setValue(base + 20, p4.y, "float");
      pdf.setValue(base + 24, p3.x, "float");
      pdf.setValue(base + 28, p3.y, "float");
    }
    return { ptr, count };
  }
  /**
   * Read ink list from annotation
   * @param doc - pdf document object
   * @param page  - logical page info object (\`PdfPageObject\`)
   * @param pagePtr - pointer to the page
   * @param annotationPtr - pointer to the annotation whose ink list is needed
   * @returns ink list
   */
  getInkList(doc, page, annotationPtr) {
    const inkList = [];
    const pathCount = this.pdfiumModule.FPDFAnnot_GetInkListCount(annotationPtr);
    if (pathCount <= 0) return inkList;
    const pdf = this.pdfiumModule.pdfium;
    const POINT_STRIDE = 8;
    for (let i = 0; i < pathCount; i++) {
      const points = [];
      const n = this.pdfiumModule.FPDFAnnot_GetInkListPath(annotationPtr, i, 0, 0);
      if (n > 0) {
        const buf = this.memoryManager.malloc(n * POINT_STRIDE);
        this.pdfiumModule.FPDFAnnot_GetInkListPath(annotationPtr, i, buf, n);
        for (let j = 0; j < n; j++) {
          const base = buf + j * POINT_STRIDE;
          const px = pdf.getValue(base + 0, "float");
          const py = pdf.getValue(base + 4, "float");
          const d = this.convertPagePointToDevicePoint(doc, page, { x: px, y: py });
          points.push({ x: d.x, y: d.y });
        }
        this.memoryManager.free(buf);
      }
      inkList.push({ points });
    }
    return inkList;
  }
  /**
   * Add ink list to annotation
   * @param doc - pdf document object
   * @param page  - logical page info object (\`PdfPageObject\`)
   * @param pagePtr - pointer to the page
   * @param annotationPtr - pointer to the annotation whose ink list is needed
   * @param inkList - ink list array of \`PdfInkListObject\`
   * @returns \`true\` if the operation was successful
   */
  setInkList(doc, page, annotationPtr, inkList) {
    const pdf = this.pdfiumModule.pdfium;
    const POINT_STRIDE = 8;
    for (const stroke of inkList) {
      const n = stroke.points.length;
      if (n === 0) continue;
      const buf = this.memoryManager.malloc(n * POINT_STRIDE);
      for (let i = 0; i < n; i++) {
        const pDev = stroke.points[i];
        const pPage = this.convertDevicePointToPagePoint(doc, page, pDev);
        pdf.setValue(buf + i * POINT_STRIDE + 0, pPage.x, "float");
        pdf.setValue(buf + i * POINT_STRIDE + 4, pPage.y, "float");
      }
      const idx = this.pdfiumModule.FPDFAnnot_AddInkStroke(annotationPtr, buf, n);
      this.memoryManager.free(buf);
      if (idx === -1) {
        return false;
      }
    }
    return true;
  }
  /**
   * Read pdf text annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf text annotation
   *
   * @private
   */
  readPdfTextAnno(doc, page, annotationPtr, index) {
    const annoRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, annoRect);
    const state = this.getAnnotString(annotationPtr, "State");
    const stateModel = this.getAnnotString(annotationPtr, "StateModel");
    const color = this.getAnnotationColor(annotationPtr);
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const name = this.getAnnotationName(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.TEXT,
      rect,
      strokeColor: color ?? "#FFFF00",
      color: color ?? "#FFFF00",
      opacity,
      state,
      stateModel,
      name,
      icon: name,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf freetext annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf freetext annotation
   *
   * @private
   */
  readPdfFreeTextAnno(doc, page, annotationPtr, index) {
    const annoRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, annoRect);
    const defaultStyle = this.getAnnotString(annotationPtr, "DS");
    const da = this.getAnnotationDefaultAppearance(annotationPtr);
    const bgColor = this.getAnnotationColor(annotationPtr);
    const textColor = this.getAnnotationColor(annotationPtr, PdfAnnotationColorType.TextColor);
    const borderStyle = this.getBorderStyle(annotationPtr);
    const textAlign = this.getAnnotationTextAlignment(annotationPtr);
    const verticalAlign = this.getAnnotationVerticalAlignment(annotationPtr);
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const richContent = this.getAnnotRichContent(annotationPtr);
    const rd = this.getRectangleDifferences(annotationPtr);
    const intent = this.getAnnotIntent(annotationPtr);
    const calloutLine = this.getCalloutLine(doc, page, annotationPtr);
    const lineEndings = this.getLineEndings(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.FREETEXT,
      rect,
      fontFamily: (da == null ? void 0 : da.fontFamily) ?? PdfStandardFont.Unknown,
      fontSize: (da == null ? void 0 : da.fontSize) ?? 12,
      fontColor: textColor ?? (da == null ? void 0 : da.fontColor) ?? "#000000",
      verticalAlign,
      color: bgColor,
      backgroundColor: bgColor,
      opacity,
      textAlign,
      defaultStyle,
      richContent,
      ...rd.ok && {
        rectangleDifferences: {
          left: rd.left,
          top: rd.top,
          right: rd.right,
          bottom: rd.bottom
        }
      },
      ...intent && { intent },
      ...calloutLine && { calloutLine },
      ...lineEndings && { lineEnding: lineEndings.end },
      ...borderStyle.width > 0 ? { strokeWidth: borderStyle.width, strokeColor: (da == null ? void 0 : da.fontColor) ?? "#000000" } : intent === "FreeTextCallout" ? { strokeWidth: 1, strokeColor: (da == null ? void 0 : da.fontColor) ?? "#000000" } : {},
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf link annotation from pdf document
   * @param page  - pdf page infor
   * @param docPtr - pointer to pdf document object
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf link annotation
   *
   * @private
   */
  readPdfLinkAnno(doc, page, docPtr, annotationPtr, index) {
    const linkPtr = this.pdfiumModule.FPDFAnnot_GetLink(annotationPtr);
    if (!linkPtr) {
      return;
    }
    const annoRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, annoRect);
    const { style: strokeStyle, width: strokeWidth } = this.getBorderStyle(annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr, PdfAnnotationColorType.Color);
    let strokeDashArray;
    if (strokeStyle === PdfAnnotationBorderStyle.DASHED) {
      const { ok, pattern } = this.getBorderDashPattern(annotationPtr);
      if (ok) {
        strokeDashArray = pattern;
      }
    }
    const target = this.readPdfLinkAnnoTarget(
      docPtr,
      () => {
        return this.pdfiumModule.FPDFLink_GetAction(linkPtr);
      },
      () => {
        return this.pdfiumModule.FPDFLink_GetDest(docPtr, linkPtr);
      }
    );
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.LINK,
      rect,
      target,
      strokeColor,
      strokeWidth,
      strokeStyle,
      strokeDashArray,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf widget annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param formHandle - form handle
   * @param index  - index of annotation in the pdf page
   * @returns pdf widget annotation
   *
   * @private
   */
  readPdfWidgetAnno(doc, page, annotationPtr, formHandle, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    this.getAnnotationFlags(annotationPtr);
    const da = this.getAnnotationDefaultAppearance(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const field = this.readPdfWidgetAnnoField(formHandle, annotationPtr);
    const exportValue = this.readButtonExportValue(annotationPtr);
    const strokeColor = this.getMKColor(annotationPtr, 0);
    const color = this.getMKColor(annotationPtr, 1);
    const { width: strokeWidth } = this.getBorderStyle(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.WIDGET,
      fontFamily: (da == null ? void 0 : da.fontFamily) ?? PdfStandardFont.Unknown,
      fontSize: (da == null ? void 0 : da.fontSize) ?? 12,
      fontColor: (da == null ? void 0 : da.fontColor) ?? "#000000",
      rect,
      field,
      ...exportValue !== void 0 && { exportValue },
      strokeWidth,
      strokeColor: strokeColor ?? "transparent",
      color: color ?? "transparent",
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf file attachment annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf file attachment annotation
   *
   * @private
   */
  readPdfFileAttachmentAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.FILEATTACHMENT,
      rect,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf ink annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf ink annotation
   *
   * @private
   */
  readPdfInkAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const strokeColor = this.getAnnotationColor(annotationPtr) ?? "#FF0000";
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const { width: strokeWidth } = this.getBorderStyle(annotationPtr);
    const inkList = this.getInkList(doc, page, annotationPtr);
    const intent = this.getAnnotIntent(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.INK,
      rect,
      ...intent && { intent },
      strokeColor,
      color: strokeColor,
      // deprecated alias
      opacity,
      strokeWidth: strokeWidth === 0 ? 1 : strokeWidth,
      inkList,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf polygon annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf polygon annotation
   *
   * @private
   */
  readPdfPolygonAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const vertices = this.readPdfAnnoVertices(doc, page, annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr);
    const interiorColor = this.getAnnotationColor(
      annotationPtr,
      PdfAnnotationColorType.InteriorColor
    );
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const { style: strokeStyle, width: strokeWidth } = this.getBorderStyle(annotationPtr);
    let strokeDashArray;
    if (strokeStyle === PdfAnnotationBorderStyle.DASHED) {
      const { ok, pattern } = this.getBorderDashPattern(annotationPtr);
      if (ok) {
        strokeDashArray = pattern;
      }
    }
    if (vertices.length > 1) {
      const first = vertices[0];
      const last = vertices[vertices.length - 1];
      if (first.x === last.x && first.y === last.y) {
        vertices.pop();
      }
    }
    const rd = this.getRectangleDifferences(annotationPtr);
    const be = this.getBorderEffect(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.POLYGON,
      rect,
      strokeColor: strokeColor ?? "#FF0000",
      color: interiorColor ?? "transparent",
      opacity,
      strokeWidth: strokeWidth === 0 ? 1 : strokeWidth,
      strokeStyle,
      strokeDashArray,
      vertices,
      ...be.ok && { cloudyBorderIntensity: be.intensity },
      ...rd.ok && {
        rectangleDifferences: {
          left: rd.left,
          top: rd.top,
          right: rd.right,
          bottom: rd.bottom
        }
      },
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf polyline annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf polyline annotation
   *
   * @private
   */
  readPdfPolylineAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const vertices = this.readPdfAnnoVertices(doc, page, annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr);
    const interiorColor = this.getAnnotationColor(
      annotationPtr,
      PdfAnnotationColorType.InteriorColor
    );
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const { style: strokeStyle, width: strokeWidth } = this.getBorderStyle(annotationPtr);
    let strokeDashArray;
    if (strokeStyle === PdfAnnotationBorderStyle.DASHED) {
      const { ok, pattern } = this.getBorderDashPattern(annotationPtr);
      if (ok) {
        strokeDashArray = pattern;
      }
    }
    const lineEndings = this.getLineEndings(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.POLYLINE,
      rect,
      strokeColor: strokeColor ?? "#FF0000",
      color: interiorColor ?? "transparent",
      opacity,
      strokeWidth: strokeWidth === 0 ? 1 : strokeWidth,
      strokeStyle,
      strokeDashArray,
      lineEndings,
      vertices,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf line annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf line annotation
   *
   * @private
   */
  readPdfLineAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const linePoints = this.getLinePoints(doc, page, annotationPtr);
    const lineEndings = this.getLineEndings(annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr);
    const interiorColor = this.getAnnotationColor(
      annotationPtr,
      PdfAnnotationColorType.InteriorColor
    );
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const { style: strokeStyle, width: strokeWidth } = this.getBorderStyle(annotationPtr);
    let strokeDashArray;
    if (strokeStyle === PdfAnnotationBorderStyle.DASHED) {
      const { ok, pattern } = this.getBorderDashPattern(annotationPtr);
      if (ok) {
        strokeDashArray = pattern;
      }
    }
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.LINE,
      rect,
      strokeWidth: strokeWidth === 0 ? 1 : strokeWidth,
      strokeStyle,
      strokeDashArray,
      strokeColor: strokeColor ?? "#FF0000",
      color: interiorColor ?? "transparent",
      opacity,
      linePoints: linePoints || { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } },
      lineEndings: lineEndings || {
        start: PdfAnnotationLineEnding.None,
        end: PdfAnnotationLineEnding.None
      },
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf highlight annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf highlight annotation
   *
   * @private
   */
  readPdfHighlightAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const segmentRects = this.getQuadPointsAnno(doc, page, annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr) ?? "#FFFF00";
    const opacity = this.getAnnotationOpacity(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.HIGHLIGHT,
      rect,
      segmentRects,
      strokeColor,
      color: strokeColor,
      // deprecated alias
      opacity,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf underline annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf underline annotation
   *
   * @private
   */
  readPdfUnderlineAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const segmentRects = this.getQuadPointsAnno(doc, page, annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr) ?? "#FF0000";
    const opacity = this.getAnnotationOpacity(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.UNDERLINE,
      rect,
      segmentRects,
      strokeColor,
      color: strokeColor,
      // deprecated alias
      opacity,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read strikeout annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf strikeout annotation
   *
   * @private
   */
  readPdfStrikeOutAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const segmentRects = this.getQuadPointsAnno(doc, page, annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr) ?? "#FF0000";
    const opacity = this.getAnnotationOpacity(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.STRIKEOUT,
      rect,
      segmentRects,
      strokeColor,
      color: strokeColor,
      // deprecated alias
      opacity,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf squiggly annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf squiggly annotation
   *
   * @private
   */
  readPdfSquigglyAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const segmentRects = this.getQuadPointsAnno(doc, page, annotationPtr);
    const strokeColor = this.getAnnotationColor(annotationPtr) ?? "#FF0000";
    const opacity = this.getAnnotationOpacity(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.SQUIGGLY,
      rect,
      segmentRects,
      strokeColor,
      color: strokeColor,
      // deprecated alias
      opacity,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf caret annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf caret annotation
   *
   * @private
   */
  readPdfCaretAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const strokeColor = this.getAnnotationColor(annotationPtr);
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const intent = this.getAnnotIntent(annotationPtr);
    const rd = this.getRectangleDifferences(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.CARET,
      rect,
      strokeColor,
      opacity,
      intent,
      ...rd.ok && {
        rectangleDifferences: {
          left: rd.left,
          top: rd.top,
          right: rd.right,
          bottom: rd.bottom
        }
      },
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf redact annotation
   * @param page  - pdf page info
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf redact annotation
   *
   * @private
   */
  readPdfRedactAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const segmentRects = this.getQuadPointsAnno(doc, page, annotationPtr);
    const color = this.getAnnotationColor(annotationPtr, PdfAnnotationColorType.InteriorColor);
    const overlayColor = this.getAnnotationColor(
      annotationPtr,
      PdfAnnotationColorType.OverlayColor
    );
    const strokeColor = this.getAnnotationColor(annotationPtr, PdfAnnotationColorType.Color);
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const overlayText = this.getOverlayText(annotationPtr);
    const overlayTextRepeat = this.getOverlayTextRepeat(annotationPtr);
    const da = this.getAnnotationDefaultAppearance(annotationPtr);
    const textAlign = this.getAnnotationTextAlignment(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.REDACT,
      rect,
      segmentRects,
      color,
      overlayColor,
      strokeColor,
      opacity,
      overlayText,
      overlayTextRepeat,
      fontFamily: da == null ? void 0 : da.fontFamily,
      fontSize: da == null ? void 0 : da.fontSize,
      fontColor: da == null ? void 0 : da.fontColor,
      textAlign,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf stamp annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf stamp annotation
   *
   * @private
   */
  readPdfStampAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const name = this.getAnnotationName(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.STAMP,
      rect,
      name,
      icon: name,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read pdf object in pdf page
   * @param pageObjectPtr  - pointer to pdf object in page
   * @returns pdf object in page
   *
   * @private
   */
  readPdfPageObject(pageObjectPtr) {
    const type = this.pdfiumModule.FPDFPageObj_GetType(pageObjectPtr);
    switch (type) {
      case PdfPageObjectType.PATH:
        return this.readPathObject(pageObjectPtr);
      case PdfPageObjectType.IMAGE:
        return this.readImageObject(pageObjectPtr);
      case PdfPageObjectType.FORM:
        return this.readFormObject(pageObjectPtr);
    }
  }
  /**
   * Read pdf path object
   * @param pathObjectPtr  - pointer to pdf path object in page
   * @returns pdf path object
   *
   * @private
   */
  readPathObject(pathObjectPtr) {
    const segmentCount = this.pdfiumModule.FPDFPath_CountSegments(pathObjectPtr);
    const leftPtr = this.memoryManager.malloc(4);
    const bottomPtr = this.memoryManager.malloc(4);
    const rightPtr = this.memoryManager.malloc(4);
    const topPtr = this.memoryManager.malloc(4);
    this.pdfiumModule.FPDFPageObj_GetBounds(pathObjectPtr, leftPtr, bottomPtr, rightPtr, topPtr);
    const left = this.pdfiumModule.pdfium.getValue(leftPtr, "float");
    const bottom = this.pdfiumModule.pdfium.getValue(bottomPtr, "float");
    const right = this.pdfiumModule.pdfium.getValue(rightPtr, "float");
    const top = this.pdfiumModule.pdfium.getValue(topPtr, "float");
    const bounds = { left, bottom, right, top };
    this.memoryManager.free(leftPtr);
    this.memoryManager.free(bottomPtr);
    this.memoryManager.free(rightPtr);
    this.memoryManager.free(topPtr);
    const segments = [];
    for (let i = 0; i < segmentCount; i++) {
      const segment = this.readPdfSegment(pathObjectPtr, i);
      segments.push(segment);
    }
    const matrix = this.readPdfPageObjectTransformMatrix(pathObjectPtr);
    return {
      type: PdfPageObjectType.PATH,
      bounds,
      segments,
      matrix
    };
  }
  /**
   * Read segment of pdf path object
   * @param annotationObjectPtr - pointer to pdf path object
   * @param segmentIndex - index of segment
   * @returns pdf segment in pdf path
   *
   * @private
   */
  readPdfSegment(annotationObjectPtr, segmentIndex) {
    const segmentPtr = this.pdfiumModule.FPDFPath_GetPathSegment(annotationObjectPtr, segmentIndex);
    const segmentType = this.pdfiumModule.FPDFPathSegment_GetType(segmentPtr);
    const isClosed = this.pdfiumModule.FPDFPathSegment_GetClose(segmentPtr);
    const pointXPtr = this.memoryManager.malloc(4);
    const pointYPtr = this.memoryManager.malloc(4);
    this.pdfiumModule.FPDFPathSegment_GetPoint(segmentPtr, pointXPtr, pointYPtr);
    const pointX = this.pdfiumModule.pdfium.getValue(pointXPtr, "float");
    const pointY = this.pdfiumModule.pdfium.getValue(pointYPtr, "float");
    this.memoryManager.free(pointXPtr);
    this.memoryManager.free(pointYPtr);
    return {
      type: segmentType,
      point: { x: pointX, y: pointY },
      isClosed
    };
  }
  /**
   * Read pdf image object from pdf document
   * @param pageObjectPtr  - pointer to pdf image object in page
   * @returns pdf image object
   *
   * @private
   */
  readImageObject(imageObjectPtr) {
    const bitmapPtr = this.pdfiumModule.FPDFImageObj_GetBitmap(imageObjectPtr);
    const bitmapBufferPtr = this.pdfiumModule.FPDFBitmap_GetBuffer(bitmapPtr);
    const bitmapWidth = this.pdfiumModule.FPDFBitmap_GetWidth(bitmapPtr);
    const bitmapHeight = this.pdfiumModule.FPDFBitmap_GetHeight(bitmapPtr);
    const format = this.pdfiumModule.FPDFBitmap_GetFormat(bitmapPtr);
    const pixelCount = bitmapWidth * bitmapHeight;
    const bytesPerPixel = 4;
    const array = new Uint8ClampedArray(pixelCount * bytesPerPixel);
    for (let i = 0; i < pixelCount; i++) {
      switch (format) {
        case 2:
          {
            const blue = this.pdfiumModule.pdfium.getValue(bitmapBufferPtr + i * 3, "i8");
            const green = this.pdfiumModule.pdfium.getValue(bitmapBufferPtr + i * 3 + 1, "i8");
            const red = this.pdfiumModule.pdfium.getValue(bitmapBufferPtr + i * 3 + 2, "i8");
            array[i * bytesPerPixel] = red;
            array[i * bytesPerPixel + 1] = green;
            array[i * bytesPerPixel + 2] = blue;
            array[i * bytesPerPixel + 3] = 100;
          }
          break;
      }
    }
    const imageDataLike = {
      data: array,
      width: bitmapWidth,
      height: bitmapHeight
    };
    const matrix = this.readPdfPageObjectTransformMatrix(imageObjectPtr);
    return {
      type: PdfPageObjectType.IMAGE,
      imageData: imageDataLike,
      matrix
    };
  }
  /**
   * Read form object from pdf document
   * @param formObjectPtr  - pointer to pdf form object in page
   * @returns pdf form object
   *
   * @private
   */
  readFormObject(formObjectPtr) {
    const objectCount = this.pdfiumModule.FPDFFormObj_CountObjects(formObjectPtr);
    const objects = [];
    for (let i = 0; i < objectCount; i++) {
      const pageObjectPtr = this.pdfiumModule.FPDFFormObj_GetObject(formObjectPtr, i);
      const pageObj = this.readPdfPageObject(pageObjectPtr);
      if (pageObj) {
        objects.push(pageObj);
      }
    }
    const matrix = this.readPdfPageObjectTransformMatrix(formObjectPtr);
    return {
      type: PdfPageObjectType.FORM,
      objects,
      matrix
    };
  }
  /**
   * Read pdf object in pdf page
   * @param pageObjectPtr  - pointer to pdf object in page
   * @returns pdf object in page
   *
   * @private
   */
  readPdfPageObjectTransformMatrix(pageObjectPtr) {
    const matrixPtr = this.memoryManager.malloc(4 * 6);
    if (this.pdfiumModule.FPDFPageObj_GetMatrix(pageObjectPtr, matrixPtr)) {
      const a = this.pdfiumModule.pdfium.getValue(matrixPtr, "float");
      const b = this.pdfiumModule.pdfium.getValue(matrixPtr + 4, "float");
      const c = this.pdfiumModule.pdfium.getValue(matrixPtr + 8, "float");
      const d = this.pdfiumModule.pdfium.getValue(matrixPtr + 12, "float");
      const e = this.pdfiumModule.pdfium.getValue(matrixPtr + 16, "float");
      const f = this.pdfiumModule.pdfium.getValue(matrixPtr + 20, "float");
      this.memoryManager.free(matrixPtr);
      return { a, b, c, d, e, f };
    }
    this.memoryManager.free(matrixPtr);
    return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  }
  /**
   * Read contents of a stamp annotation
   * @param annotationPtr - pointer to pdf annotation
   * @returns contents of the stamp annotation
   *
   * @private
   */
  readStampAnnotationContents(annotationPtr) {
    const contents = [];
    const objectCount = this.pdfiumModule.FPDFAnnot_GetObjectCount(annotationPtr);
    for (let i = 0; i < objectCount; i++) {
      const annotationObjectPtr = this.pdfiumModule.FPDFAnnot_GetObject(annotationPtr, i);
      const pageObj = this.readPdfPageObject(annotationObjectPtr);
      if (pageObj) {
        contents.push(pageObj);
      }
    }
    return contents;
  }
  /**
   * Return the stroke-width declared in the annotation’s /Border or /BS entry.
   * Falls back to 1 pt when nothing is defined.
   *
   * @param annotationPtr - pointer to pdf annotation
   * @returns stroke-width
   *
   * @private
   */
  getStrokeWidth(annotationPtr) {
    const hPtr = this.memoryManager.malloc(4);
    const vPtr = this.memoryManager.malloc(4);
    const wPtr = this.memoryManager.malloc(4);
    const ok = this.pdfiumModule.FPDFAnnot_GetBorder(annotationPtr, hPtr, vPtr, wPtr);
    const width = ok ? this.pdfiumModule.pdfium.getValue(wPtr, "float") : 1;
    this.memoryManager.free(hPtr);
    this.memoryManager.free(vPtr);
    this.memoryManager.free(wPtr);
    return width;
  }
  /**
   * Fetches the \`/F\` flag bit-field from an annotation.
   *
   * @param annotationPtr pointer to an \`FPDF_ANNOTATION\`
   * @returns \`{ raw, flags }\`
   *          • \`raw\`   – the 32-bit integer returned by PDFium
   *          • \`flags\` – object with individual booleans
   */
  getAnnotationFlags(annotationPtr) {
    const rawFlags = this.pdfiumModule.FPDFAnnot_GetFlags(annotationPtr);
    return flagsToNames(rawFlags);
  }
  setAnnotationFlags(annotationPtr, flags) {
    const rawFlags = namesToFlags(flags);
    return this.pdfiumModule.FPDFAnnot_SetFlags(annotationPtr, rawFlags);
  }
  /**
   * Read circle annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf circle annotation
   *
   * @private
   */
  readPdfCircleAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const interiorColor = this.getAnnotationColor(
      annotationPtr,
      PdfAnnotationColorType.InteriorColor
    );
    const strokeColor = this.getAnnotationColor(annotationPtr);
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const { style: strokeStyle, width: strokeWidth } = this.getBorderStyle(annotationPtr);
    let strokeDashArray;
    if (strokeStyle === PdfAnnotationBorderStyle.DASHED) {
      const { ok, pattern } = this.getBorderDashPattern(annotationPtr);
      if (ok) {
        strokeDashArray = pattern;
      }
    }
    const rd = this.getRectangleDifferences(annotationPtr);
    const be = this.getBorderEffect(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.CIRCLE,
      rect,
      color: interiorColor ?? "transparent",
      opacity,
      strokeWidth,
      strokeColor: strokeColor ?? "#FF0000",
      strokeStyle,
      ...strokeDashArray !== void 0 && { strokeDashArray },
      ...be.ok && { cloudyBorderIntensity: be.intensity },
      ...rd.ok && {
        rectangleDifferences: {
          left: rd.left,
          top: rd.top,
          right: rd.right,
          bottom: rd.bottom
        }
      },
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read square annotation
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf square annotation
   *
   * @private
   */
  readPdfSquareAnno(doc, page, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const interiorColor = this.getAnnotationColor(
      annotationPtr,
      PdfAnnotationColorType.InteriorColor
    );
    const strokeColor = this.getAnnotationColor(annotationPtr);
    const opacity = this.getAnnotationOpacity(annotationPtr);
    const { style: strokeStyle, width: strokeWidth } = this.getBorderStyle(annotationPtr);
    let strokeDashArray;
    if (strokeStyle === PdfAnnotationBorderStyle.DASHED) {
      const { ok, pattern } = this.getBorderDashPattern(annotationPtr);
      if (ok) {
        strokeDashArray = pattern;
      }
    }
    const rd = this.getRectangleDifferences(annotationPtr);
    const be = this.getBorderEffect(annotationPtr);
    return {
      pageIndex: page.index,
      id: index,
      type: PdfAnnotationSubtype.SQUARE,
      rect,
      color: interiorColor ?? "transparent",
      opacity,
      strokeColor: strokeColor ?? "#FF0000",
      strokeWidth,
      strokeStyle,
      ...strokeDashArray !== void 0 && { strokeDashArray },
      ...be.ok && { cloudyBorderIntensity: be.intensity },
      ...rd.ok && {
        rectangleDifferences: {
          left: rd.left,
          top: rd.top,
          right: rd.right,
          bottom: rd.bottom
        }
      },
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Read basic info of unsupported pdf annotation
   * @param page  - pdf page infor
   * @param type - type of annotation
   * @param annotationPtr - pointer to pdf annotation
   * @param index  - index of annotation in the pdf page
   * @returns pdf annotation
   *
   * @private
   */
  readPdfAnno(doc, page, type, annotationPtr, index) {
    const pageRect = this.readPageAnnoRect(annotationPtr);
    const rect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    return {
      pageIndex: page.index,
      id: index,
      type,
      rect,
      ...this.readBaseAnnotationProperties(doc, page, annotationPtr)
    };
  }
  /**
   * Resolve \`/IRT\` → parent-annotation index on the same page.
   *
   * @param pagePtr        - pointer to FPDF_PAGE
   * @param annotationPtr  - pointer to FPDF_ANNOTATION
   * @returns index (\`0…count-1\`) or \`undefined\` when the annotation is *not* a reply
   *
   * @private
   */
  getInReplyToId(annotationPtr) {
    const parentPtr = this.pdfiumModule.FPDFAnnot_GetLinkedAnnot(annotationPtr, "IRT");
    if (!parentPtr) return;
    let nm = this.getAnnotString(parentPtr, "NM");
    if (!nm) {
      nm = uuidV4();
      this.setAnnotString(parentPtr, "NM", nm);
    }
    this.pdfiumModule.FPDFPage_CloseAnnot(parentPtr);
    return nm;
  }
  /**
   * Set the in reply to id of the annotation
   *
   * @param annotationPtr - pointer to an \`FPDF_ANNOTATION\`
   * @param id - the id of the parent annotation
   * @returns \`true\` on success
   */
  setInReplyToId(pagePtr, annotationPtr, id) {
    if (!id) {
      return this.pdfiumModule.EPDFAnnot_SetLinkedAnnot(annotationPtr, "IRT", 0);
    }
    const parentPtr = this.getAnnotationByName(pagePtr, id);
    if (!parentPtr) return false;
    return this.pdfiumModule.EPDFAnnot_SetLinkedAnnot(annotationPtr, "IRT", parentPtr);
  }
  /**
   * Rotate a point around a center by the given angle in degrees.
   * Used to rotate vertices for PDF storage.
   */
  rotatePointForSave(point, center, angleDegrees) {
    const rad = angleDegrees * Math.PI / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const dx = point.x - center.x;
    const dy = point.y - center.y;
    return {
      x: center.x + dx * cos - dy * sin,
      y: center.y + dx * sin + dy * cos
    };
  }
  /**
   * Prepare an annotation for saving to PDF.
   * For vertex types (ink, line, polygon, polyline) with rotation,
   * physically rotates the vertices by +rotation so that other PDF viewers
   * see the correct visual result. Our viewer reverse-rotates on load.
   */
  prepareAnnotationForSave(annotation) {
    const rotation = annotation.rotation;
    const unrotatedRect = annotation.unrotatedRect;
    if (!rotation || rotation === 0 || !unrotatedRect) {
      return annotation;
    }
    const center = {
      x: unrotatedRect.origin.x + unrotatedRect.size.width / 2,
      y: unrotatedRect.origin.y + unrotatedRect.size.height / 2
    };
    switch (annotation.type) {
      case PdfAnnotationSubtype.INK: {
        const ink = annotation;
        const rotatedInkList = ink.inkList.map((stroke) => ({
          points: stroke.points.map((p) => this.rotatePointForSave(p, center, rotation))
        }));
        return { ...ink, inkList: rotatedInkList };
      }
      case PdfAnnotationSubtype.LINE: {
        const line = annotation;
        return {
          ...line,
          linePoints: {
            start: this.rotatePointForSave(line.linePoints.start, center, rotation),
            end: this.rotatePointForSave(line.linePoints.end, center, rotation)
          }
        };
      }
      case PdfAnnotationSubtype.POLYGON: {
        const poly = annotation;
        return {
          ...poly,
          vertices: poly.vertices.map((v) => this.rotatePointForSave(v, center, rotation))
        };
      }
      case PdfAnnotationSubtype.POLYLINE: {
        const polyline = annotation;
        return {
          ...polyline,
          vertices: polyline.vertices.map((v) => this.rotatePointForSave(v, center, rotation))
        };
      }
      default:
        return annotation;
    }
  }
  /**
   * Apply all base annotation properties from PdfAnnotationObjectBase.
   * The setInReplyToId and setReplyType functions handle clearing when undefined.
   *
   * @param pagePtr - pointer to page object
   * @param annotationPtr - pointer to annotation object
   * @param annotation - the annotation object containing properties to apply
   * @returns \`true\` on success
   */
  applyBaseAnnotationProperties(doc, page, pagePtr, annotationPtr, annotation) {
    if (!this.setAnnotString(annotationPtr, "T", annotation.author || "")) {
      return false;
    }
    if (!this.setAnnotString(annotationPtr, "Contents", annotation.contents ?? "")) {
      return false;
    }
    if (annotation.subject && !this.setAnnotString(annotationPtr, "Subj", annotation.subject)) {
      return false;
    }
    if (annotation.modified) {
      if (!this.setAnnotationDate(annotationPtr, "M", annotation.modified)) {
        return false;
      }
    }
    if (annotation.created) {
      if (!this.setAnnotationDate(annotationPtr, "CreationDate", annotation.created)) {
        return false;
      }
    }
    if (annotation.flags) {
      if (!this.setAnnotationFlags(annotationPtr, annotation.flags)) {
        return false;
      }
    }
    const existingCustom = this.getAnnotCustom(annotationPtr) ?? {};
    const customData = {
      ...existingCustom,
      ...annotation.custom ?? {}
    };
    delete customData.unrotatedRect;
    delete customData.rotation;
    const hasCustomData = Object.keys(customData).length > 0;
    if (hasCustomData) {
      if (!this.setAnnotCustom(annotationPtr, customData)) {
        return false;
      }
    } else if (Object.keys(existingCustom).length > 0) {
      if (!this.setAnnotCustom(annotationPtr, null)) {
        return false;
      }
    }
    if (annotation.rotation !== void 0) {
      const pdfRotation = annotation.rotation ? (360 - annotation.rotation) % 360 : 0;
      this.setAnnotExtendedRotation(annotationPtr, pdfRotation);
    }
    if (annotation.unrotatedRect) {
      this.setAnnotUnrotatedRect(doc, page, annotationPtr, annotation.unrotatedRect);
    } else if (annotation.rotation && annotation.rotation !== 0) {
      this.setAnnotUnrotatedRect(doc, page, annotationPtr, annotation.rect);
    }
    if (!this.setInReplyToId(pagePtr, annotationPtr, annotation.inReplyToId)) {
      return false;
    }
    if (!this.setReplyType(annotationPtr, annotation.replyType)) {
      return false;
    }
    return true;
  }
  /**
   * Read all base annotation properties from PdfAnnotationObjectBase.
   * Returns an object that can be spread into the annotation return value.
   *
   * @param doc - pdf document object
   * @param page - pdf page object
   * @param annotationPtr - pointer to annotation object
   * @returns object with base annotation properties
   */
  readBaseAnnotationProperties(doc, page, annotationPtr) {
    const author = this.getAnnotString(annotationPtr, "T");
    const contents = this.getAnnotString(annotationPtr, "Contents") || "";
    const modified = this.getAnnotationDate(annotationPtr, "M");
    const created = this.getAnnotationDate(annotationPtr, "CreationDate");
    const subject = this.getAnnotString(annotationPtr, "Subj");
    const flags = this.getAnnotationFlags(annotationPtr);
    const custom = this.getAnnotCustom(annotationPtr);
    const inReplyToId = this.getInReplyToId(annotationPtr);
    const replyType = this.getReplyType(annotationPtr);
    const blendMode = this.pdfiumModule.EPDFAnnot_GetBlendMode(annotationPtr);
    const pdfRotation = this.getAnnotExtendedRotation(annotationPtr);
    const rotation = pdfRotation !== 0 ? (360 - pdfRotation) % 360 : 0;
    const rawUnrotatedRect = this.readAnnotUnrotatedRect(annotationPtr);
    const unrotatedRect = rawUnrotatedRect ? this.convertPageRectToDeviceRect(doc, page, rawUnrotatedRect) : void 0;
    return {
      author,
      contents,
      modified,
      created,
      flags,
      custom,
      blendMode,
      ...subject && { subject },
      // Only include IRT if present
      ...inReplyToId && { inReplyToId },
      // Only include RT if present and not the default (Reply)
      ...replyType && replyType !== PdfAnnotationReplyType.Reply && { replyType },
      ...rotation !== 0 && { rotation },
      ...unrotatedRect !== void 0 && { unrotatedRect }
    };
  }
  /**
   * Fetch a string value (\`/T\`, \`/M\`, \`/State\`, …) from an annotation.
   *
   * @returns decoded UTF-8 string or \`undefined\` when the key is absent
   *
   * @private
   */
  getAnnotString(annotationPtr, key) {
    const len = this.pdfiumModule.FPDFAnnot_GetStringValue(annotationPtr, key, 0, 0);
    if (len === 0) return;
    const bytes = (len + 1) * 2;
    const ptr = this.memoryManager.malloc(bytes);
    this.pdfiumModule.FPDFAnnot_GetStringValue(annotationPtr, key, ptr, bytes);
    const value = this.pdfiumModule.pdfium.UTF16ToString(ptr);
    this.memoryManager.free(ptr);
    return value || void 0;
  }
  readButtonExportValue(annotationPtr) {
    const len = this.pdfiumModule.EPDFAnnot_GetButtonExportValue(annotationPtr, 0, 0);
    if (len === 0) return;
    const bytes = (len + 1) * 2;
    const ptr = this.memoryManager.malloc(bytes);
    this.pdfiumModule.EPDFAnnot_GetButtonExportValue(annotationPtr, ptr, bytes);
    const value = this.pdfiumModule.pdfium.UTF16ToString(ptr);
    this.memoryManager.free(ptr);
    return value || void 0;
  }
  /**
   * Get a string value (\`/T\`, \`/M\`, \`/State\`, …) from an attachment.
   *
   * @returns decoded UTF-8 string or \`undefined\` when the key is absent
   *
   * @private
   */
  getAttachmentString(attachmentPtr, key) {
    const len = this.pdfiumModule.FPDFAttachment_GetStringValue(attachmentPtr, key, 0, 0);
    if (len === 0) return;
    const bytes = (len + 1) * 2;
    const ptr = this.memoryManager.malloc(bytes);
    this.pdfiumModule.FPDFAttachment_GetStringValue(attachmentPtr, key, ptr, bytes);
    const value = this.pdfiumModule.pdfium.UTF16ToString(ptr);
    this.memoryManager.free(ptr);
    return value || void 0;
  }
  /**
   * Get a number value (\`/Size\`) from an attachment.
   *
   * @returns number or \`null\` when the key is absent
   *
   * @private
   */
  getAttachmentNumber(attachmentPtr, key) {
    const outPtr = this.memoryManager.malloc(4);
    try {
      const ok = this.pdfiumModule.EPDFAttachment_GetIntegerValue(
        attachmentPtr,
        key,
        // FPDF_BYTESTRING → ASCII JS string is fine in your glue
        outPtr
      );
      if (!ok) return void 0;
      return this.pdfiumModule.pdfium.getValue(outPtr, "i32") >>> 0;
    } finally {
      this.memoryManager.free(outPtr);
    }
  }
  /**
   * Get custom data of the annotation
   * @param annotationPtr - pointer to pdf annotation
   * @returns custom data of the annotation
   *
   * @private
   */
  getAnnotCustom(annotationPtr) {
    const custom = this.getAnnotString(annotationPtr, "EPDFCustom");
    if (!custom) return;
    try {
      return JSON.parse(custom);
    } catch (error) {
      console.warn("Failed to parse annotation custom data as JSON:", error);
      console.warn("Invalid JSON string:", custom);
      return void 0;
    }
  }
  /**
   * Sets custom data for an annotation by safely stringifying and storing JSON
   * @private
   */
  setAnnotCustom(annotationPtr, data) {
    if (data === void 0 || data === null) {
      return this.setAnnotString(annotationPtr, "EPDFCustom", "");
    }
    try {
      const jsonString = JSON.stringify(data);
      return this.setAnnotString(annotationPtr, "EPDFCustom", jsonString);
    } catch (error) {
      console.warn("Failed to stringify annotation custom data as JSON:", error);
      console.warn("Invalid data object:", data);
      return false;
    }
  }
  /**
   * Fetches the /IT (Intent) name from an annotation as a UTF-8 JS string.
   *
   * Mirrors getAnnotString(): calls EPDFAnnot_GetIntent twice (length probe + copy).
   * Returns \`undefined\` if no intent present.
   */
  getAnnotIntent(annotationPtr) {
    const len = this.pdfiumModule.EPDFAnnot_GetIntent(annotationPtr, 0, 0);
    if (len === 0) return;
    const codeUnits = len + 1;
    const bytes = codeUnits * 2;
    const ptr = this.memoryManager.malloc(bytes);
    this.pdfiumModule.EPDFAnnot_GetIntent(annotationPtr, ptr, bytes);
    const value = this.pdfiumModule.pdfium.UTF16ToString(ptr);
    this.memoryManager.free(ptr);
    return value && value !== "undefined" ? value : void 0;
  }
  /**
   * Write the \`/IT\` (Intent) name into an annotation dictionary.
   *
   * Mirrors EPDFAnnot_SetIntent in PDFium (expects a UTF‑8 FPDF_BYTESTRING).
   *
   * @param annotationPtr Pointer returned by FPDFPage_GetAnnot
   * @param intent        Name without leading slash, e.g. \`"PolygonCloud"\`
   *                      A leading “/” will be stripped for convenience.
   * @returns             true on success, false otherwise
   */
  setAnnotIntent(annotationPtr, intent) {
    return this.pdfiumModule.EPDFAnnot_SetIntent(annotationPtr, intent);
  }
  /**
   * Returns the rich‑content string stored in the annotation’s \`/RC\` entry.
   *
   * Works like \`getAnnotIntent()\`: first probe for length, then copy.
   * \`undefined\` when the annotation has no rich content.
   */
  getAnnotRichContent(annotationPtr) {
    const len = this.pdfiumModule.EPDFAnnot_GetRichContent(annotationPtr, 0, 0);
    if (len === 0) return;
    const codeUnits = len + 1;
    const bytes = codeUnits * 2;
    const ptr = this.memoryManager.malloc(bytes);
    this.pdfiumModule.EPDFAnnot_GetRichContent(annotationPtr, ptr, bytes);
    const value = this.pdfiumModule.pdfium.UTF16ToString(ptr);
    this.memoryManager.free(ptr);
    return value || void 0;
  }
  /**
   * Get annotation by name
   * @param pagePtr - pointer to pdf page object
   * @param name - name of annotation
   * @returns pointer to pdf annotation
   *
   * @private
   */
  getAnnotationByName(pagePtr, name) {
    return this.withWString(name, (wNamePtr) => {
      return this.pdfiumModule.EPDFPage_GetAnnotByName(pagePtr, wNamePtr);
    });
  }
  /**
   * Remove annotation by name
   * @param pagePtr - pointer to pdf page object
   * @param name - name of annotation
   * @returns true on success
   *
   * @private
   */
  removeAnnotationByName(pagePtr, name) {
    return this.withWString(name, (wNamePtr) => {
      return this.pdfiumModule.EPDFPage_RemoveAnnotByName(pagePtr, wNamePtr);
    });
  }
  /**
   * Set a string value (\`/T\`, \`/M\`, \`/State\`, …) to an annotation.
   *
   * @returns \`true\` if the operation was successful
   *
   * @private
   */
  setAnnotString(annotationPtr, key, value) {
    return this.withWString(value, (wValPtr) => {
      return this.pdfiumModule.FPDFAnnot_SetStringValue(annotationPtr, key, wValPtr);
    });
  }
  /**
   * Set a string value (\`/T\`, \`/M\`, \`/State\`, …) to an attachment.
   *
   * @returns \`true\` if the operation was successful
   *
   * @private
   */
  setAttachmentString(attachmentPtr, key, value) {
    return this.withWString(value, (wValPtr) => {
      return this.pdfiumModule.FPDFAttachment_SetStringValue(attachmentPtr, key, wValPtr);
    });
  }
  /**
   * Read vertices of pdf annotation
   * @param doc - pdf document object
   * @param page  - pdf page infor
   * @param annotationPtr - pointer to pdf annotation
   * @returns vertices of pdf annotation
   *
   * @private
   */
  readPdfAnnoVertices(doc, page, annotationPtr) {
    const vertices = [];
    const count = this.pdfiumModule.FPDFAnnot_GetVertices(annotationPtr, 0, 0);
    const pointMemorySize = 8;
    const pointsPtr = this.memoryManager.malloc(count * pointMemorySize);
    this.pdfiumModule.FPDFAnnot_GetVertices(annotationPtr, pointsPtr, count);
    for (let i = 0; i < count; i++) {
      const pointX = this.pdfiumModule.pdfium.getValue(pointsPtr + i * pointMemorySize, "float");
      const pointY = this.pdfiumModule.pdfium.getValue(
        pointsPtr + i * pointMemorySize + 4,
        "float"
      );
      const { x, y } = this.convertPagePointToDevicePoint(doc, page, {
        x: pointX,
        y: pointY
      });
      const last = vertices[vertices.length - 1];
      if (!last || last.x !== x || last.y !== y) {
        vertices.push({ x, y });
      }
    }
    this.memoryManager.free(pointsPtr);
    return vertices;
  }
  /**
   * Sync the vertices of a polygon or polyline annotation.
   *
   * @param doc - pdf document object
   * @param page  - pdf page infor
   * @param annotPtr - pointer to pdf annotation
   * @param vertices - the vertices to be set
   * @returns true on success
   *
   * @private
   */
  setPdfAnnoVertices(doc, page, annotPtr, vertices) {
    const pdf = this.pdfiumModule.pdfium;
    const FS_POINTF_SIZE = 8;
    const buf = this.memoryManager.malloc(FS_POINTF_SIZE * vertices.length);
    vertices.forEach((v, i) => {
      const pagePt = this.convertDevicePointToPagePoint(doc, page, v);
      pdf.setValue(buf + i * FS_POINTF_SIZE + 0, pagePt.x, "float");
      pdf.setValue(buf + i * FS_POINTF_SIZE + 4, pagePt.y, "float");
    });
    const ok = this.pdfiumModule.EPDFAnnot_SetVertices(annotPtr, buf, vertices.length);
    this.memoryManager.free(buf);
    return ok;
  }
  /**
   * Read the callout line points (/CL) from a FreeText annotation.
   * Returns an array of 2 or 3 Position points in device coords, or undefined.
   *
   * @private
   */
  getCalloutLine(doc, page, annotationPtr) {
    const count = this.pdfiumModule.EPDFAnnot_GetCalloutLineCount(annotationPtr);
    if (count === 0) {
      return void 0;
    }
    const FS_POINTF_SIZE = 8;
    const pointsPtr = this.memoryManager.malloc(count * FS_POINTF_SIZE);
    const result = this.pdfiumModule.EPDFAnnot_GetCalloutLine(annotationPtr, pointsPtr, count);
    if (result === 0) {
      this.memoryManager.free(pointsPtr);
      return void 0;
    }
    const points = [];
    for (let i = 0; i < count; i++) {
      const px = this.pdfiumModule.pdfium.getValue(pointsPtr + i * FS_POINTF_SIZE, "float");
      const py = this.pdfiumModule.pdfium.getValue(pointsPtr + i * FS_POINTF_SIZE + 4, "float");
      points.push(this.convertPagePointToDevicePoint(doc, page, { x: px, y: py }));
    }
    this.memoryManager.free(pointsPtr);
    return points;
  }
  /**
   * Set the callout line points (/CL) on a FreeText annotation.
   * Converts from device coords to page coords before writing.
   *
   * @private
   */
  setCalloutLine(doc, page, annotPtr, points) {
    const pdf = this.pdfiumModule.pdfium;
    const FS_POINTF_SIZE = 8;
    const buf = this.memoryManager.malloc(FS_POINTF_SIZE * points.length);
    points.forEach((v, i) => {
      const pagePt = this.convertDevicePointToPagePoint(doc, page, v);
      pdf.setValue(buf + i * FS_POINTF_SIZE + 0, pagePt.x, "float");
      pdf.setValue(buf + i * FS_POINTF_SIZE + 4, pagePt.y, "float");
    });
    const ok = this.pdfiumModule.EPDFAnnot_SetCalloutLine(annotPtr, buf, points.length);
    this.memoryManager.free(buf);
    return ok;
  }
  /**
   * Read the target of pdf bookmark
   * @param docPtr - pointer to pdf document object
   * @param getActionPtr - callback function to retrive the pointer of action
   * @param getDestinationPtr - callback function to retrive the pointer of destination
   * @returns target of pdf bookmark
   *
   * @private
   */
  readPdfBookmarkTarget(docPtr, getActionPtr, getDestinationPtr) {
    const actionPtr = getActionPtr();
    if (actionPtr) {
      const action = this.readPdfAction(docPtr, actionPtr);
      return {
        type: "action",
        action
      };
    } else {
      const destinationPtr = getDestinationPtr();
      if (destinationPtr) {
        const destination = this.readPdfDestination(docPtr, destinationPtr);
        return {
          type: "destination",
          destination
        };
      }
    }
  }
  /**
   * Read field of pdf widget annotation
   * @param formHandle - form handle
   * @param annotationPtr - pointer to pdf annotation
   * @returns field of pdf widget annotation
   *
   * @private
   */
  readPdfWidgetAnnoField(formHandle, annotationPtr) {
    const flag = this.pdfiumModule.FPDFAnnot_GetFormFieldFlags(
      formHandle,
      annotationPtr
    );
    const type = this.pdfiumModule.FPDFAnnot_GetFormFieldType(
      formHandle,
      annotationPtr
    );
    const name = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.FPDFAnnot_GetFormFieldName(
          formHandle,
          annotationPtr,
          buffer,
          bufferLength
        );
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const alternateName = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.FPDFAnnot_GetFormFieldAlternateName(
          formHandle,
          annotationPtr,
          buffer,
          bufferLength
        );
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const value = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.EPDFAnnot_GetFormFieldRawValue(
          formHandle,
          annotationPtr,
          buffer,
          bufferLength
        );
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const fieldObjectId = this.pdfiumModule.EPDFAnnot_GetFormFieldObjectNumber(
      formHandle,
      annotationPtr
    );
    const base = {
      flag,
      name,
      alternateName,
      value,
      fieldObjectId: fieldObjectId > 0 ? fieldObjectId : void 0
    };
    switch (type) {
      case PDF_FORM_FIELD_TYPE.TEXTFIELD: {
        let maxLen;
        const floatPtr = this.memoryManager.malloc(4);
        const ok = this.pdfiumModule.FPDFAnnot_GetNumberValue(annotationPtr, "MaxLen", floatPtr);
        if (ok) {
          maxLen = this.pdfiumModule.pdfium.getValue(floatPtr, "float");
        }
        this.memoryManager.free(floatPtr);
        return { ...base, type, maxLen };
      }
      case PDF_FORM_FIELD_TYPE.CHECKBOX:
        return { ...base, type };
      case PDF_FORM_FIELD_TYPE.RADIOBUTTON:
        return {
          ...base,
          type,
          options: this.readWidgetOptions(formHandle, annotationPtr)
        };
      case PDF_FORM_FIELD_TYPE.COMBOBOX:
        return { ...base, type, options: this.readWidgetOptions(formHandle, annotationPtr) };
      case PDF_FORM_FIELD_TYPE.LISTBOX:
        return { ...base, type, options: this.readWidgetOptions(formHandle, annotationPtr) };
      case PDF_FORM_FIELD_TYPE.PUSHBUTTON:
        return { ...base, type };
      case PDF_FORM_FIELD_TYPE.SIGNATURE:
        return { ...base, type };
      default:
        return { ...base, type };
    }
  }
  readWidgetOptions(formHandle, annotationPtr) {
    const options = [];
    const count = this.pdfiumModule.FPDFAnnot_GetOptionCount(formHandle, annotationPtr);
    for (let i = 0; i < count; i++) {
      const label = readString(
        this.pdfiumModule.pdfium,
        (buffer, bufferLength) => {
          return this.pdfiumModule.FPDFAnnot_GetOptionLabel(
            formHandle,
            annotationPtr,
            i,
            buffer,
            bufferLength
          );
        },
        this.pdfiumModule.pdfium.UTF16ToString
      );
      const isSelected = this.pdfiumModule.FPDFAnnot_IsOptionSelected(formHandle, annotationPtr, i);
      options.push({ label, isSelected });
    }
    return options;
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.renderAnnotation}
   *
   * @public
   */
  renderPageAnnotationRaw(doc, page, annotation, options) {
    const {
      scaleFactor = 1,
      rotation = Rotation.Degree0,
      dpr = 1,
      mode = AppearanceMode.Normal
    } = options ?? {};
    this.logger.debug(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "renderPageAnnotation",
      doc,
      page,
      annotation,
      options
    );
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderPageAnnotation\`,
      "Begin",
      \`\${doc.id}-\${page.index}-\${annotation.id}\`
    );
    const task = new Task();
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RenderPageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}-\${annotation.id}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const annotPtr = this.getAnnotationByName(pageCtx.pagePtr, annotation.id);
    if (!annotPtr) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RenderPageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}-\${annotation.id}\`
      );
      pageCtx.release();
      return PdfTaskHelper.reject({ code: PdfErrorCode.NotFound, message: "annotation not found" });
    }
    let hasAP = !!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(annotPtr, mode);
    if (!hasAP && annotation.type === PdfAnnotationSubtype.WIDGET) {
      if (!this.pdfiumModule.FPDFAnnot_HasKey(annotPtr, "AP")) {
        this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotPtr);
        hasAP = !!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(annotPtr, mode);
      }
    }
    if (!hasAP) {
      this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
      pageCtx.release();
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RenderPageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}-\${annotation.id}\`
      );
      task.resolve({ data: new Uint8ClampedArray(4), width: 1, height: 1 });
      return task;
    }
    const finalScale = Math.max(0.01, scaleFactor * dpr);
    const unrotated = !!(options == null ? void 0 : options.unrotated) && !!annotation.unrotatedRect;
    const renderRect = unrotated ? annotation.unrotatedRect : annotation.rect;
    const devRect = toIntRect(transformRect(page.size, renderRect, rotation, finalScale));
    const wDev = Math.max(1, devRect.size.width);
    const hDev = Math.max(1, devRect.size.height);
    const stride = wDev * 4;
    const bytes = stride * hDev;
    const heapPtr = this.memoryManager.malloc(bytes);
    const bitmapPtr = this.pdfiumModule.FPDFBitmap_CreateEx(
      wDev,
      hDev,
      4,
      heapPtr,
      stride
    );
    this.pdfiumModule.FPDFBitmap_FillRect(bitmapPtr, 0, 0, wDev, hDev, 0);
    const M = buildUserToDeviceMatrix(renderRect, rotation, wDev, hDev);
    const mPtr = this.memoryManager.malloc(6 * 4);
    const mView = new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer, mPtr, 6);
    mView.set([M.a, M.b, M.c, M.d, M.e, M.f]);
    const FLAGS = 16;
    let ok = false;
    try {
      if (unrotated) {
        ok = !!this.pdfiumModule.EPDF_RenderAnnotBitmapUnrotated(
          bitmapPtr,
          pageCtx.pagePtr,
          annotPtr,
          mode,
          mPtr,
          FLAGS
        );
      } else {
        ok = !!this.pdfiumModule.EPDF_RenderAnnotBitmap(
          bitmapPtr,
          pageCtx.pagePtr,
          annotPtr,
          mode,
          mPtr,
          FLAGS
        );
      }
    } finally {
      this.memoryManager.free(mPtr);
      this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
      this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
      pageCtx.release();
    }
    if (!ok) {
      this.memoryManager.free(heapPtr);
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`RenderPageAnnotation\`,
        "End",
        \`\${doc.id}-\${page.index}-\${annotation.id}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: "EPDF_RenderAnnotBitmap failed"
      });
    }
    const data = this.pdfiumModule.pdfium.HEAPU8.subarray(heapPtr, heapPtr + bytes);
    const imageDataLike = {
      data: new Uint8ClampedArray(data),
      width: wDev,
      height: hDev
    };
    task.resolve(imageDataLike);
    this.memoryManager.free(heapPtr);
    return task;
  }
  /**
   * Batch-render all annotation appearance streams for a page in one call.
   * Returns a map of annotation ID -> rendered appearances (Normal/Rollover/Down).
   * Skips annotations that have rotation + unrotatedRect (EmbedPDF-rotated)
   * and annotations without any appearance stream.
   *
   * @public
   */
  renderPageAnnotationsRaw(doc, page, options) {
    const { scaleFactor = 1, rotation = Rotation.Degree0, dpr = 1 } = options ?? {};
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "renderPageAnnotationsRaw", doc, page, options);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "RenderPageAnnotationsRaw",
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        "RenderPageAnnotationsRaw",
        "End",
        \`\${doc.id}-\${page.index}\`
      );
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const pageCtx = ctx.acquirePage(page.index);
    const result = {};
    const finalScale = Math.max(0.01, scaleFactor * dpr);
    const annotCount = this.pdfiumModule.FPDFPage_GetAnnotCount(pageCtx.pagePtr);
    for (let i = 0; i < annotCount; i++) {
      const annotPtr = this.pdfiumModule.FPDFPage_GetAnnot(pageCtx.pagePtr, i);
      if (!annotPtr) continue;
      try {
        const nm = this.getAnnotString(annotPtr, "NM");
        if (!nm) continue;
        const extRotation = this.getAnnotExtendedRotation(annotPtr);
        if (extRotation !== 0) {
          const unrotatedRaw = this.readAnnotUnrotatedRect(annotPtr);
          if (unrotatedRaw) continue;
        }
        const apModes = this.pdfiumModule.EPDFAnnot_GetAvailableAppearanceModes(annotPtr);
        if (!apModes) continue;
        const appearances = {};
        const modesToRender = [
          { bit: AP_MODE_NORMAL, mode: AppearanceMode.Normal, key: "normal" },
          { bit: AP_MODE_ROLLOVER, mode: AppearanceMode.Rollover, key: "rollover" },
          { bit: AP_MODE_DOWN, mode: AppearanceMode.Down, key: "down" }
        ];
        for (const { bit, mode, key } of modesToRender) {
          if (!(apModes & bit)) continue;
          const rendered = this.renderSingleAnnotAppearance(
            doc,
            page,
            pageCtx,
            annotPtr,
            mode,
            rotation,
            finalScale
          );
          if (rendered) {
            appearances[key] = rendered;
          }
        }
        if (appearances.normal || appearances.rollover || appearances.down) {
          result[nm] = appearances;
        }
      } finally {
        this.pdfiumModule.FPDFPage_CloseAnnot(annotPtr);
      }
    }
    pageCtx.release();
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      "RenderPageAnnotationsRaw",
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    const task = new Task();
    task.resolve(result);
    return task;
  }
  /**
   * Render a single annotation's appearance for a given mode.
   * Returns the image data and rect, or null on failure.
   * @private
   */
  renderSingleAnnotAppearance(doc, page, pageCtx, annotPtr, mode, rotation, finalScale) {
    if (!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(annotPtr, mode)) {
      const subtype = this.pdfiumModule.FPDFAnnot_GetSubtype(annotPtr);
      if (subtype === PdfAnnotationSubtype.WIDGET && !this.pdfiumModule.FPDFAnnot_HasKey(annotPtr, "AP")) {
        this.pdfiumModule.EPDFAnnot_GenerateFormFieldAP(annotPtr);
        if (!this.pdfiumModule.EPDFAnnot_HasAppearanceStream(annotPtr, mode)) {
          return null;
        }
      } else {
        return null;
      }
    }
    const pageRect = this.readPageAnnoRect(annotPtr);
    const annotRect = this.convertPageRectToDeviceRect(doc, page, pageRect);
    const devRect = toIntRect(transformRect(page.size, annotRect, rotation, finalScale));
    const wDev = Math.max(1, devRect.size.width);
    const hDev = Math.max(1, devRect.size.height);
    const stride = wDev * 4;
    const bytes = stride * hDev;
    const heapPtr = this.memoryManager.malloc(bytes);
    const bitmapPtr = this.pdfiumModule.FPDFBitmap_CreateEx(
      wDev,
      hDev,
      4,
      heapPtr,
      stride
    );
    this.pdfiumModule.FPDFBitmap_FillRect(bitmapPtr, 0, 0, wDev, hDev, 0);
    const M = buildUserToDeviceMatrix(annotRect, rotation, wDev, hDev);
    const mPtr = this.memoryManager.malloc(6 * 4);
    const mView = new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer, mPtr, 6);
    mView.set([M.a, M.b, M.c, M.d, M.e, M.f]);
    const FLAGS = 16;
    let ok = false;
    try {
      ok = !!this.pdfiumModule.EPDF_RenderAnnotBitmap(
        bitmapPtr,
        pageCtx.pagePtr,
        annotPtr,
        mode,
        mPtr,
        FLAGS
      );
    } finally {
      this.memoryManager.free(mPtr);
      this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
    }
    if (!ok) {
      this.memoryManager.free(heapPtr);
      return null;
    }
    const data = this.pdfiumModule.pdfium.HEAPU8.subarray(heapPtr, heapPtr + bytes);
    const imageData = {
      data: new Uint8ClampedArray(data),
      width: wDev,
      height: hDev
    };
    this.memoryManager.free(heapPtr);
    return { data: imageData, rect: annotRect };
  }
  renderRectEncoded(doc, page, rect, options) {
    const task = new Task();
    const rotation = (options == null ? void 0 : options.rotation) ?? Rotation.Degree0;
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "document does not open"
      });
    }
    const scale = Math.max(0.01, (options == null ? void 0 : options.scaleFactor) ?? 1);
    const dpr = Math.max(1, (options == null ? void 0 : options.dpr) ?? 1);
    const finalScale = scale * dpr;
    const baseW = rect.size.width;
    const baseH = rect.size.height;
    const swap2 = (rotation & 1) === 1;
    const wDev = Math.max(1, Math.round((swap2 ? baseH : baseW) * finalScale));
    const hDev = Math.max(1, Math.round((swap2 ? baseW : baseH) * finalScale));
    const stride = wDev * 4;
    const bytes = stride * hDev;
    const pageCtx = ctx.acquirePage(page.index);
    const shouldRenderForms = (options == null ? void 0 : options.withForms) ?? false;
    const heapPtr = this.memoryManager.malloc(bytes);
    const bitmapPtr = this.pdfiumModule.FPDFBitmap_CreateEx(
      wDev,
      hDev,
      4,
      heapPtr,
      stride
    );
    const bgColor = (options == null ? void 0 : options.transparentBackground) ? 0 : 4294967295;
    this.pdfiumModule.FPDFBitmap_FillRect(bitmapPtr, 0, 0, wDev, hDev, bgColor);
    const M = buildUserToDeviceMatrix(rect, rotation, wDev, hDev);
    const mPtr = this.memoryManager.malloc(6 * 4);
    const mView = new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer, mPtr, 6);
    mView.set([M.a, M.b, M.c, M.d, M.e, M.f]);
    const clipPtr = this.memoryManager.malloc(4 * 4);
    const clipView = new Float32Array(this.pdfiumModule.pdfium.HEAPF32.buffer, clipPtr, 4);
    clipView.set([0, 0, wDev, hDev]);
    let flags = 16;
    if ((options == null ? void 0 : options.withAnnotations) ?? false) flags |= 1;
    try {
      this.pdfiumModule.FPDF_RenderPageBitmapWithMatrix(
        bitmapPtr,
        pageCtx.pagePtr,
        mPtr,
        clipPtr,
        flags
      );
      if (shouldRenderForms) {
        pageCtx.withFormHandle((formHandle) => {
          const formParams = computeFormDrawParams(M, rect, page.size, rotation);
          const { startX, startY, formsWidth, formsHeight } = formParams;
          this.pdfiumModule.FPDF_FFLDraw(
            formHandle,
            bitmapPtr,
            pageCtx.pagePtr,
            startX,
            startY,
            formsWidth,
            formsHeight,
            rotation,
            flags
          );
        });
      }
    } finally {
      pageCtx.release();
      this.memoryManager.free(mPtr);
      this.memoryManager.free(clipPtr);
    }
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderRectEncodedData\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const data = this.pdfiumModule.pdfium.HEAPU8.subarray(heapPtr, heapPtr + bytes);
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderRectEncodedData\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderRectEncodedImageData\`,
      "Begin",
      \`\${doc.id}-\${page.index}\`
    );
    const imageDataLike = {
      data: new Uint8ClampedArray(data),
      width: wDev,
      height: hDev
    };
    this.logger.perf(
      LOG_SOURCE$1,
      LOG_CATEGORY$1,
      \`RenderRectEncodedImageData\`,
      "End",
      \`\${doc.id}-\${page.index}\`
    );
    task.resolve(imageDataLike);
    this.pdfiumModule.FPDFBitmap_Destroy(bitmapPtr);
    this.memoryManager.free(heapPtr);
    return task;
  }
  /**
   * Read the target of pdf link annotation
   * @param docPtr - pointer to pdf document object
   * @param getActionPtr - callback function to retrive the pointer of action
   * @param getDestinationPtr - callback function to retrive the pointer of destination
   * @returns target of link
   *
   * @private
   */
  readPdfLinkAnnoTarget(docPtr, getActionPtr, getDestinationPtr) {
    const destinationPtr = getDestinationPtr();
    if (destinationPtr) {
      const destination = this.readPdfDestination(docPtr, destinationPtr);
      return {
        type: "destination",
        destination
      };
    } else {
      const actionPtr = getActionPtr();
      if (actionPtr) {
        const action = this.readPdfAction(docPtr, actionPtr);
        return {
          type: "action",
          action
        };
      }
    }
  }
  createLocalDestPtr(docPtr, dest) {
    var _a, _b;
    const pagePtr = this.pdfiumModule.FPDF_LoadPage(docPtr, dest.pageIndex);
    if (!pagePtr) return 0;
    try {
      if (dest.zoom.mode === PdfZoomMode.XYZ) {
        const { x, y, zoom } = dest.zoom.params;
        return this.pdfiumModule.EPDFDest_CreateXYZ(
          pagePtr,
          /*has_left*/
          true,
          x,
          /*has_top*/
          true,
          y,
          /*has_zoom*/
          true,
          zoom
        );
      }
      let viewEnum;
      let params = [];
      switch (dest.zoom.mode) {
        case PdfZoomMode.FitPage:
          viewEnum = PdfZoomMode.FitPage;
          break;
        case PdfZoomMode.FitHorizontal:
          viewEnum = PdfZoomMode.FitHorizontal;
          params = [((_a = dest.view) == null ? void 0 : _a[0]) ?? 0];
          break;
        case PdfZoomMode.FitVertical:
          viewEnum = PdfZoomMode.FitVertical;
          params = [((_b = dest.view) == null ? void 0 : _b[0]) ?? 0];
          break;
        case PdfZoomMode.FitRectangle:
          {
            const v = dest.view ?? [];
            params = [v[0] ?? 0, v[1] ?? 0, v[2] ?? 0, v[3] ?? 0];
            viewEnum = PdfZoomMode.FitRectangle;
          }
          break;
        case PdfZoomMode.Unknown:
        default:
          return 0;
      }
      return this.withFloatArray(
        params,
        (ptr, count) => this.pdfiumModule.EPDFDest_CreateView(pagePtr, viewEnum, ptr, count)
      );
    } finally {
      this.pdfiumModule.FPDF_ClosePage(pagePtr);
    }
  }
  applyBookmarkTarget(docPtr, bmPtr, target) {
    if (target.type === "destination") {
      const destPtr = this.createLocalDestPtr(docPtr, target.destination);
      if (!destPtr) return false;
      const ok = this.pdfiumModule.EPDFBookmark_SetDest(docPtr, bmPtr, destPtr);
      return !!ok;
    }
    const action = target.action;
    switch (action.type) {
      case PdfActionType.Goto: {
        const destPtr = this.createLocalDestPtr(docPtr, action.destination);
        if (!destPtr) return false;
        const actPtr = this.pdfiumModule.EPDFAction_CreateGoTo(docPtr, destPtr);
        if (!actPtr) return false;
        return !!this.pdfiumModule.EPDFBookmark_SetAction(docPtr, bmPtr, actPtr);
      }
      case PdfActionType.URI: {
        const actPtr = this.pdfiumModule.EPDFAction_CreateURI(docPtr, action.uri);
        if (!actPtr) return false;
        return !!this.pdfiumModule.EPDFBookmark_SetAction(docPtr, bmPtr, actPtr);
      }
      case PdfActionType.LaunchAppOrOpenFile: {
        const actPtr = this.withWString(
          action.path,
          (wptr) => this.pdfiumModule.EPDFAction_CreateLaunch(docPtr, wptr)
        );
        if (!actPtr) return false;
        return !!this.pdfiumModule.EPDFBookmark_SetAction(docPtr, bmPtr, actPtr);
      }
      case PdfActionType.RemoteGoto:
        return false;
      case PdfActionType.Unsupported:
      default:
        return false;
    }
  }
  /**
   * Apply a link target (action or destination) to a link annotation
   * @param docPtr - pointer to pdf document
   * @param annotationPtr - pointer to the link annotation
   * @param target - the link target to apply
   * @returns true if successful
   *
   * @private
   */
  applyLinkTarget(docPtr, annotationPtr, target) {
    if (target.type === "destination") {
      const destPtr = this.createLocalDestPtr(docPtr, target.destination);
      if (!destPtr) return false;
      const actPtr = this.pdfiumModule.EPDFAction_CreateGoTo(docPtr, destPtr);
      if (!actPtr) return false;
      return !!this.pdfiumModule.EPDFAnnot_SetAction(annotationPtr, actPtr);
    }
    const action = target.action;
    switch (action.type) {
      case PdfActionType.Goto: {
        const destPtr = this.createLocalDestPtr(docPtr, action.destination);
        if (!destPtr) return false;
        const actPtr = this.pdfiumModule.EPDFAction_CreateGoTo(docPtr, destPtr);
        if (!actPtr) return false;
        return !!this.pdfiumModule.EPDFAnnot_SetAction(annotationPtr, actPtr);
      }
      case PdfActionType.URI: {
        const actPtr = this.pdfiumModule.EPDFAction_CreateURI(docPtr, action.uri);
        if (!actPtr) return false;
        return !!this.pdfiumModule.EPDFAnnot_SetAction(annotationPtr, actPtr);
      }
      case PdfActionType.LaunchAppOrOpenFile: {
        const actPtr = this.withWString(
          action.path,
          (wptr) => this.pdfiumModule.EPDFAction_CreateLaunch(docPtr, wptr)
        );
        if (!actPtr) return false;
        return !!this.pdfiumModule.EPDFAnnot_SetAction(annotationPtr, actPtr);
      }
      case PdfActionType.RemoteGoto:
      case PdfActionType.Unsupported:
      default:
        return false;
    }
  }
  /**
   * Read pdf action from pdf document
   * @param docPtr - pointer to pdf document object
   * @param actionPtr - pointer to pdf action object
   * @returns pdf action object
   *
   * @private
   */
  readPdfAction(docPtr, actionPtr) {
    const actionType = this.pdfiumModule.FPDFAction_GetType(actionPtr);
    let action;
    switch (actionType) {
      case PdfActionType.Unsupported:
        action = {
          type: PdfActionType.Unsupported
        };
        break;
      case PdfActionType.Goto:
        {
          const destinationPtr = this.pdfiumModule.FPDFAction_GetDest(docPtr, actionPtr);
          if (destinationPtr) {
            const destination = this.readPdfDestination(docPtr, destinationPtr);
            action = {
              type: PdfActionType.Goto,
              destination
            };
          } else {
            action = {
              type: PdfActionType.Unsupported
            };
          }
        }
        break;
      case PdfActionType.RemoteGoto:
        {
          action = {
            type: PdfActionType.Unsupported
          };
        }
        break;
      case PdfActionType.URI:
        {
          const uri = readString(
            this.pdfiumModule.pdfium,
            (buffer, bufferLength) => {
              return this.pdfiumModule.FPDFAction_GetURIPath(
                docPtr,
                actionPtr,
                buffer,
                bufferLength
              );
            },
            this.pdfiumModule.pdfium.UTF8ToString
          );
          action = {
            type: PdfActionType.URI,
            uri
          };
        }
        break;
      case PdfActionType.LaunchAppOrOpenFile:
        {
          const path = readString(
            this.pdfiumModule.pdfium,
            (buffer, bufferLength) => {
              return this.pdfiumModule.FPDFAction_GetFilePath(actionPtr, buffer, bufferLength);
            },
            this.pdfiumModule.pdfium.UTF8ToString
          );
          action = {
            type: PdfActionType.LaunchAppOrOpenFile,
            path
          };
        }
        break;
    }
    return action;
  }
  /**
   * Read pdf destination object
   * @param docPtr - pointer to pdf document object
   * @param destinationPtr - pointer to pdf destination
   * @returns pdf destination object
   *
   * @private
   */
  readPdfDestination(docPtr, destinationPtr) {
    const pageIndex = this.pdfiumModule.FPDFDest_GetDestPageIndex(docPtr, destinationPtr);
    const maxParmamsCount = 4;
    const paramsCountPtr = this.memoryManager.malloc(maxParmamsCount);
    const paramsPtr = this.memoryManager.malloc(maxParmamsCount * 4);
    const zoomMode = this.pdfiumModule.FPDFDest_GetView(
      destinationPtr,
      paramsCountPtr,
      paramsPtr
    );
    const paramsCount = this.pdfiumModule.pdfium.getValue(paramsCountPtr, "i32");
    const view = [];
    for (let i = 0; i < paramsCount; i++) {
      const paramPtr = paramsPtr + i * 4;
      view.push(this.pdfiumModule.pdfium.getValue(paramPtr, "float"));
    }
    this.memoryManager.free(paramsCountPtr);
    this.memoryManager.free(paramsPtr);
    if (zoomMode === PdfZoomMode.XYZ) {
      const hasXPtr = this.memoryManager.malloc(1);
      const hasYPtr = this.memoryManager.malloc(1);
      const hasZPtr = this.memoryManager.malloc(1);
      const xPtr = this.memoryManager.malloc(4);
      const yPtr = this.memoryManager.malloc(4);
      const zPtr = this.memoryManager.malloc(4);
      const isSucceed = this.pdfiumModule.FPDFDest_GetLocationInPage(
        destinationPtr,
        hasXPtr,
        hasYPtr,
        hasZPtr,
        xPtr,
        yPtr,
        zPtr
      );
      if (isSucceed) {
        const hasX = this.pdfiumModule.pdfium.getValue(hasXPtr, "i8");
        const hasY = this.pdfiumModule.pdfium.getValue(hasYPtr, "i8");
        const hasZ = this.pdfiumModule.pdfium.getValue(hasZPtr, "i8");
        const x = hasX ? this.pdfiumModule.pdfium.getValue(xPtr, "float") : 0;
        const y = hasY ? this.pdfiumModule.pdfium.getValue(yPtr, "float") : 0;
        const zoom = hasZ ? this.pdfiumModule.pdfium.getValue(zPtr, "float") : 0;
        this.memoryManager.free(hasXPtr);
        this.memoryManager.free(hasYPtr);
        this.memoryManager.free(hasZPtr);
        this.memoryManager.free(xPtr);
        this.memoryManager.free(yPtr);
        this.memoryManager.free(zPtr);
        return {
          pageIndex,
          zoom: {
            mode: zoomMode,
            params: {
              x,
              y,
              zoom
            }
          },
          view
        };
      }
      this.memoryManager.free(hasXPtr);
      this.memoryManager.free(hasYPtr);
      this.memoryManager.free(hasZPtr);
      this.memoryManager.free(xPtr);
      this.memoryManager.free(yPtr);
      this.memoryManager.free(zPtr);
      return {
        pageIndex,
        zoom: {
          mode: zoomMode,
          params: {
            x: 0,
            y: 0,
            zoom: 0
          }
        },
        view
      };
    }
    return {
      pageIndex,
      zoom: {
        mode: zoomMode
      },
      view
    };
  }
  /**
   * Read attachmet from pdf document
   * @param docPtr - pointer to pdf document object
   * @param index - index of attachment
   * @returns attachment content
   *
   * @private
   */
  readPdfAttachment(docPtr, index) {
    const attachmentPtr = this.pdfiumModule.FPDFDoc_GetAttachment(docPtr, index);
    const name = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.FPDFAttachment_GetName(attachmentPtr, buffer, bufferLength);
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const description = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.EPDFAttachment_GetDescription(attachmentPtr, buffer, bufferLength);
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const mimeType = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.FPDFAttachment_GetSubtype(attachmentPtr, buffer, bufferLength);
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const creationDate = this.getAttachmentDate(attachmentPtr, "CreationDate");
    const checksum = readString(
      this.pdfiumModule.pdfium,
      (buffer, bufferLength) => {
        return this.pdfiumModule.FPDFAttachment_GetStringValue(
          attachmentPtr,
          "Checksum",
          buffer,
          bufferLength
        );
      },
      this.pdfiumModule.pdfium.UTF16ToString
    );
    const size = this.getAttachmentNumber(attachmentPtr, "Size");
    return {
      index,
      name,
      description,
      mimeType,
      size,
      creationDate,
      checksum
    };
  }
  /**
   * Read the page boundary boxes (Media/Crop/Bleed/Trim/Art) for a page without
   * loading it. Reuses a caller-owned 16-byte FS_RECTF scratch buffer.
   * @param docPtr - pointer to the pdf document
   * @param index - page index
   * @param boxPtr - pointer to a 16-byte FS_RECTF scratch buffer
   * @returns the page boxes, or undefined when Media/Crop cannot be resolved
   *
   * @private
   */
  readPageBoxes(docPtr, index, boxPtr) {
    const readBox = (boxType) => {
      const ok = this.pdfiumModule.EPDF_GetPageBoxByIndex(docPtr, index, boxType, boxPtr);
      if (!ok) {
        return void 0;
      }
      return {
        left: this.pdfiumModule.pdfium.getValue(boxPtr, "float"),
        top: this.pdfiumModule.pdfium.getValue(boxPtr + 4, "float"),
        right: this.pdfiumModule.pdfium.getValue(boxPtr + 8, "float"),
        bottom: this.pdfiumModule.pdfium.getValue(boxPtr + 12, "float")
      };
    };
    const media = readBox(0);
    const crop = readBox(1);
    if (!media || !crop) {
      return void 0;
    }
    const boxes = { media, crop };
    const bleed = readBox(2);
    if (bleed) {
      boxes.bleed = bleed;
    }
    const trim = readBox(3);
    if (trim) {
      boxes.trim = trim;
    }
    const art = readBox(4);
    if (art) {
      boxes.art = art;
    }
    return boxes;
  }
  /**
   * The effective page origin in PDF user space: the lower-left corner of the
   * crop box (which PDFium also uses for the page size). Used to offset
   * coordinates for PDFs whose MediaBox/CropBox origin is not \`(0, 0)\`.
   * Returns \`(0, 0)\` when the page has no box information.
   * @param page - pdf page info
   * @returns the page origin
   *
   * @private
   */
  getPageOrigin(page) {
    var _a;
    const crop = (_a = page.boxes) == null ? void 0 : _a.crop;
    if (!crop) {
      return { x: 0, y: 0 };
    }
    return { x: crop.left, y: crop.bottom };
  }
  /**
   * Convert coordinate of point from device coordinate to page coordinate
   * @param doc - pdf document object
   * @param page  - pdf page infor
   * @param position - position of point
   * @returns converted position
   *
   * @private
   */
  convertDevicePointToPagePoint(doc, page, position) {
    const DW = page.size.width;
    const DH = page.size.height;
    const r = doc.normalizedRotation ? 0 : page.rotation & 3;
    const origin = this.getPageOrigin(page);
    let point;
    if (r === 0) {
      point = { x: position.x, y: DH - position.y };
    } else if (r === 1) {
      point = { x: position.y, y: position.x };
    } else if (r === 2) {
      point = { x: DW - position.x, y: position.y };
    } else {
      point = { x: DH - position.y, y: DW - position.x };
    }
    return { x: point.x + origin.x, y: point.y + origin.y };
  }
  /**
   * Convert coordinate of point from page coordinate to device coordinate
   * @param doc - pdf document object
   * @param page  - pdf page infor
   * @param position - position of point
   * @returns converted position
   *
   * @private
   */
  convertPagePointToDevicePoint(doc, page, position) {
    const DW = page.size.width;
    const DH = page.size.height;
    const r = doc.normalizedRotation ? 0 : page.rotation & 3;
    const origin = this.getPageOrigin(page);
    const px = position.x - origin.x;
    const py = position.y - origin.y;
    if (r === 0) {
      return { x: px, y: DH - py };
    }
    if (r === 1) {
      return { x: py, y: px };
    }
    if (r === 2) {
      return { x: DW - px, y: py };
    }
    {
      return { x: DW - py, y: DH - px };
    }
  }
  /**
   * Convert coordinate of rectangle from page coordinate to device coordinate
   * @param doc - pdf document object
   * @param page  - pdf page infor
   * @param pagePtr - pointer to pdf page object
   * @param pageRect - rectangle that needs to be converted
   * @returns converted rectangle
   *
   * @private
   */
  convertPageRectToDeviceRect(doc, page, pageRect) {
    const { x, y } = this.convertPagePointToDevicePoint(doc, page, {
      x: pageRect.left,
      y: pageRect.top
    });
    const rect = {
      origin: {
        x,
        y
      },
      size: {
        width: Math.abs(pageRect.right - pageRect.left),
        height: Math.abs(pageRect.top - pageRect.bottom)
      }
    };
    return rect;
  }
  /**
   * Read the appearance stream of annotation
   * @param annotationPtr - pointer to pdf annotation
   * @param mode - appearance mode
   * @returns appearance stream
   *
   * @private
   */
  readPageAnnoAppearanceStreams(annotationPtr) {
    return {
      normal: this.readPageAnnoAppearanceStream(annotationPtr, AppearanceMode.Normal),
      rollover: this.readPageAnnoAppearanceStream(annotationPtr, AppearanceMode.Rollover),
      down: this.readPageAnnoAppearanceStream(annotationPtr, AppearanceMode.Down)
    };
  }
  /**
   * Read the appearance stream of annotation
   * @param annotationPtr - pointer to pdf annotation
   * @param mode - appearance mode
   * @returns appearance stream
   *
   * @private
   */
  readPageAnnoAppearanceStream(annotationPtr, mode = AppearanceMode.Normal) {
    const utf16Length = this.pdfiumModule.FPDFAnnot_GetAP(annotationPtr, mode, 0, 0);
    const bytesCount = (utf16Length + 1) * 2;
    const bufferPtr = this.memoryManager.malloc(bytesCount);
    this.pdfiumModule.FPDFAnnot_GetAP(annotationPtr, mode, bufferPtr, bytesCount);
    const ap = this.pdfiumModule.pdfium.UTF16ToString(bufferPtr);
    this.memoryManager.free(bufferPtr);
    return ap;
  }
  /**
   * Set the appearance stream of annotation
   * @param annotationPtr - pointer to pdf annotation
   * @param mode - appearance mode
   * @param apContent - appearance stream content (null to remove)
   * @returns whether the appearance stream was set successfully
   *
   * @private
   */
  setPageAnnoAppearanceStream(annotationPtr, mode = AppearanceMode.Normal, apContent) {
    const bytes = 2 * (apContent.length + 1);
    const ptr = this.memoryManager.malloc(bytes);
    try {
      this.pdfiumModule.pdfium.stringToUTF16(apContent, ptr, bytes);
      const ok = this.pdfiumModule.FPDFAnnot_SetAP(annotationPtr, mode, ptr);
      return !!ok;
    } finally {
      this.memoryManager.free(ptr);
    }
  }
  /**
   * Set the rect of specified annotation
   * @param doc - pdf document object
   * @param page - page info that the annotation is belonged to
   * @param annotationPtr - pointer to annotation object
   * @param rect - target rectangle
   * @returns whether the rect is setted
   *
   * @private
   */
  setPageAnnoRect(doc, page, annotPtr, rect) {
    const x0d = rect.origin.x;
    const y0d = rect.origin.y;
    const x1d = rect.origin.x + rect.size.width;
    const y1d = rect.origin.y + rect.size.height;
    const TL = this.convertDevicePointToPagePoint(doc, page, { x: x0d, y: y0d });
    const TR = this.convertDevicePointToPagePoint(doc, page, { x: x1d, y: y0d });
    const BR = this.convertDevicePointToPagePoint(doc, page, { x: x1d, y: y1d });
    const BL = this.convertDevicePointToPagePoint(doc, page, { x: x0d, y: y1d });
    let left = Math.min(TL.x, TR.x, BR.x, BL.x);
    let right = Math.max(TL.x, TR.x, BR.x, BL.x);
    let bottom = Math.min(TL.y, TR.y, BR.y, BL.y);
    let top = Math.max(TL.y, TR.y, BR.y, BL.y);
    if (left > right) [left, right] = [right, left];
    if (bottom > top) [bottom, top] = [top, bottom];
    const ptr = this.memoryManager.malloc(16);
    const pdf = this.pdfiumModule.pdfium;
    pdf.setValue(ptr + 0, left, "float");
    pdf.setValue(ptr + 4, top, "float");
    pdf.setValue(ptr + 8, right, "float");
    pdf.setValue(ptr + 12, bottom, "float");
    const ok = this.pdfiumModule.FPDFAnnot_SetRect(annotPtr, ptr);
    this.memoryManager.free(ptr);
    return !!ok;
  }
  /**
   * Read the rectangle of annotation
   * @param annotationPtr - pointer to pdf annotation
   * @returns rectangle of annotation
   *
   * @private
   */
  readPageAnnoRect(annotationPtr) {
    const pageRectPtr = this.memoryManager.malloc(4 * 4);
    const pageRect = {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0
    };
    if (this.pdfiumModule.EPDFAnnot_GetRect(annotationPtr, pageRectPtr)) {
      pageRect.left = this.pdfiumModule.pdfium.getValue(pageRectPtr, "float");
      pageRect.top = this.pdfiumModule.pdfium.getValue(pageRectPtr + 4, "float");
      pageRect.right = this.pdfiumModule.pdfium.getValue(pageRectPtr + 8, "float");
      pageRect.bottom = this.pdfiumModule.pdfium.getValue(pageRectPtr + 12, "float");
    }
    this.memoryManager.free(pageRectPtr);
    return pageRect;
  }
  /**
   * Get highlight rects for a specific character range (for search highlighting)
   * @param doc - pdf document object
   * @param page - pdf page info
   * @param pagePtr - pointer to pdf page
   * @param textPagePtr - pointer to pdf text page
   * @param startIndex - starting character index
   * @param charCount - number of characters in the range
   * @returns array of rectangles for highlighting the specified character range
   *
   * @private
   */
  getHighlightRects(doc, page, textPagePtr, startIndex, charCount) {
    const rectsCount = this.pdfiumModule.FPDFText_CountRects(textPagePtr, startIndex, charCount);
    const highlightRects = [];
    const l = this.memoryManager.malloc(8);
    const t = this.memoryManager.malloc(8);
    const r = this.memoryManager.malloc(8);
    const b = this.memoryManager.malloc(8);
    for (let i = 0; i < rectsCount; i++) {
      const ok = this.pdfiumModule.FPDFText_GetRect(textPagePtr, i, l, t, r, b);
      if (!ok) continue;
      const left = this.pdfiumModule.pdfium.getValue(l, "double");
      const top = this.pdfiumModule.pdfium.getValue(t, "double");
      const right = this.pdfiumModule.pdfium.getValue(r, "double");
      const bottom = this.pdfiumModule.pdfium.getValue(b, "double");
      const p1 = this.convertPagePointToDevicePoint(doc, page, { x: left, y: top });
      const p2 = this.convertPagePointToDevicePoint(doc, page, { x: right, y: top });
      const p3 = this.convertPagePointToDevicePoint(doc, page, { x: right, y: bottom });
      const p4 = this.convertPagePointToDevicePoint(doc, page, { x: left, y: bottom });
      const xs = [p1.x, p2.x, p3.x, p4.x];
      const ys = [p1.y, p2.y, p3.y, p4.y];
      const x = Math.min(...xs);
      const y = Math.min(...ys);
      const width = Math.max(...xs) - x;
      const height = Math.max(...ys) - y;
      highlightRects.push({
        origin: { x, y },
        size: { width: Math.ceil(width), height: Math.ceil(height) }
      });
    }
    this.memoryManager.free(l);
    this.memoryManager.free(t);
    this.memoryManager.free(r);
    this.memoryManager.free(b);
    return highlightRects;
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.searchAllPages}
   *
   * Runs inside the worker.
   * Emits per-page progress: { page, results }
   *
   * @public
   */
  searchInPage(doc, page, keyword, flags) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "searchInPage", doc, page, keyword, flags);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`SearchInPage\`, "Begin", \`\${doc.id}-\${page.index}\`);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "Document is not open"
      });
    }
    const length = 2 * (keyword.length + 1);
    const keywordPtr = this.memoryManager.malloc(length);
    this.pdfiumModule.pdfium.stringToUTF16(keyword, keywordPtr, length);
    try {
      const results = this.searchAllInPage(doc, ctx, page, keywordPtr, flags);
      return PdfTaskHelper.resolve(results);
    } finally {
      this.memoryManager.free(keywordPtr);
    }
  }
  /**
   * Get annotations for multiple pages in a single batch.
   * Emits progress per page for streaming updates.
   *
   * @param doc - PDF document
   * @param pages - Array of pages to process
   * @returns Task with results keyed by page index, with per-page progress
   *
   * @public
   */
  getAnnotationsBatch(doc, pages) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "getAnnotationsBatch", doc.id, pages.length);
    const task = new Task();
    queueMicrotask(() => {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetAnnotationsBatch", "Begin", doc.id);
      const ctx = this.cache.getContext(doc.id);
      if (!ctx) {
        task.reject({ code: PdfErrorCode.DocNotOpen, message: "Document is not open" });
        return;
      }
      const results = {};
      const total = pages.length;
      const formInfoPtr = this.pdfiumModule.PDFiumExt_OpenFormFillInfo();
      const formHandle = this.pdfiumModule.PDFiumExt_InitFormFillEnvironment(
        ctx.docPtr,
        formInfoPtr
      );
      try {
        for (let i = 0; i < pages.length; i++) {
          const page = pages[i];
          const annotations = this.readPageAnnotationsRaw(doc, ctx, page, formHandle);
          results[page.index] = annotations;
          task.progress({
            pageIndex: page.index,
            result: annotations,
            completed: i + 1,
            total
          });
        }
      } finally {
        this.pdfiumModule.PDFiumExt_ExitFormFillEnvironment(formHandle);
        this.pdfiumModule.PDFiumExt_CloseFormFillInfo(formInfoPtr);
      }
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "GetAnnotationsBatch", "End", doc.id);
      task.resolve(results);
    });
    return task;
  }
  /**
   * Search across multiple pages in a single batch.
   * Emits progress per page for streaming updates.
   *
   * @param doc - PDF document
   * @param pages - Array of pages to search
   * @param keyword - Search keyword
   * @param flags - Search flags
   * @returns Task with results keyed by page index, with per-page progress
   *
   * @public
   */
  searchBatch(doc, pages, keyword, flags) {
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "searchBatch", doc.id, pages.length, keyword);
    const task = new Task();
    queueMicrotask(() => {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "SearchBatch", "Begin", doc.id);
      const ctx = this.cache.getContext(doc.id);
      if (!ctx) {
        task.reject({ code: PdfErrorCode.DocNotOpen, message: "Document is not open" });
        return;
      }
      const length = 2 * (keyword.length + 1);
      const keywordPtr = this.memoryManager.malloc(length);
      this.pdfiumModule.pdfium.stringToUTF16(keyword, keywordPtr, length);
      try {
        const results = {};
        const total = pages.length;
        for (let i = 0; i < pages.length; i++) {
          const page = pages[i];
          const pageResults = this.searchAllInPage(doc, ctx, page, keywordPtr, flags);
          results[page.index] = pageResults;
          task.progress({
            pageIndex: page.index,
            result: pageResults,
            completed: i + 1,
            total
          });
        }
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, "SearchBatch", "End", doc.id);
        task.resolve(results);
      } finally {
        this.memoryManager.free(keywordPtr);
      }
    });
    return task;
  }
  /**
   * Extract word-aligned context for a search hit.
   *
   * @param fullText      full UTF-16 page text (fetch this once per page!)
   * @param start         index of 1st char that matched
   * @param count         number of chars in the match
   * @param windowChars   minimum context chars to keep left & right
   */
  buildContext(fullText, start, count, windowChars = 30) {
    const WORD_BREAK = /[\\s\\u00A0.,;:!?()\\[\\]{}<>/\\\\\\-"'\`"”\\u2013\\u2014]/;
    const findWordStart = (index) => {
      while (index > 0 && !WORD_BREAK.test(fullText[index - 1])) index--;
      return index;
    };
    const findWordEnd = (index) => {
      while (index < fullText.length && !WORD_BREAK.test(fullText[index])) index++;
      return index;
    };
    let left = start;
    while (left > 0 && WORD_BREAK.test(fullText[left - 1])) left--;
    let collected = 0;
    while (left > 0 && collected < windowChars) {
      left--;
      if (!WORD_BREAK.test(fullText[left])) collected++;
    }
    left = findWordStart(left);
    let right = start + count;
    while (right < fullText.length && WORD_BREAK.test(fullText[right])) right++;
    collected = 0;
    while (right < fullText.length && collected < windowChars) {
      if (!WORD_BREAK.test(fullText[right])) collected++;
      right++;
    }
    right = findWordEnd(right);
    const before = fullText.slice(left, start).replace(/\\s+/g, " ").trimStart();
    const match = fullText.slice(start, start + count);
    const after = fullText.slice(start + count, right).replace(/\\s+/g, " ").trimEnd();
    return {
      before: this.tidy(before),
      match: this.tidy(match),
      after: this.tidy(after),
      truncatedLeft: left > 0,
      truncatedRight: right < fullText.length
    };
  }
  /**
   * Tidy the text to remove any non-printable characters and whitespace
   * @param s - text to tidy
   * @returns tidied text
   *
   * @private
   */
  tidy(s) {
    return s.replace(/-\\uFFFE\\s*/g, "").replace(/[\\uFFFE\\u00AD\\u200B\\u2060\\uFEFF]/g, "").replace(/\\s+/g, " ");
  }
  /**
   * Search for all occurrences of a keyword on a single page
   * This method efficiently loads the page only once and finds all matches
   *
   * @param docPtr - pointer to pdf document
   * @param page - pdf page object
   * @param pageIndex - index of the page
   * @param keywordPtr - pointer to the search keyword
   * @param flag - search flags
   * @returns array of search results on this page
   *
   * @private
   */
  searchAllInPage(doc, ctx, page, keywordPtr, flag) {
    return ctx.borrowPage(page.index, (pageCtx) => {
      const textPagePtr = pageCtx.getTextPage();
      const total = this.pdfiumModule.FPDFText_CountChars(textPagePtr);
      const bufPtr = this.memoryManager.malloc(2 * (total + 1));
      this.pdfiumModule.FPDFText_GetText(textPagePtr, 0, total, bufPtr);
      const fullText = this.pdfiumModule.pdfium.UTF16ToString(bufPtr);
      this.memoryManager.free(bufPtr);
      const pageResults = [];
      const searchHandle = this.pdfiumModule.FPDFText_FindStart(
        textPagePtr,
        keywordPtr,
        flag,
        0
        // Start from the beginning of the page
      );
      while (this.pdfiumModule.FPDFText_FindNext(searchHandle)) {
        const charIndex = this.pdfiumModule.FPDFText_GetSchResultIndex(searchHandle);
        const charCount = this.pdfiumModule.FPDFText_GetSchCount(searchHandle);
        const rects = this.getHighlightRects(doc, page, textPagePtr, charIndex, charCount);
        const context = this.buildContext(fullText, charIndex, charCount);
        pageResults.push({
          pageIndex: page.index,
          charIndex,
          charCount,
          rects,
          context
        });
      }
      this.pdfiumModule.FPDFText_FindClose(searchHandle);
      return pageResults;
    });
  }
  /**
   * {@inheritDoc @embedpdf/models!PdfEngine.preparePrintDocument}
   *
   * Prepares a PDF document for printing with specified options.
   * Creates a new document with selected pages and optionally removes annotations
   * for optimal printing performance.
   *
   * @public
   */
  preparePrintDocument(doc, options) {
    const { includeAnnotations = true, pageRange = null } = options ?? {};
    this.logger.debug(LOG_SOURCE$1, LOG_CATEGORY$1, "preparePrintDocument", doc, options);
    this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "Begin", doc.id);
    const ctx = this.cache.getContext(doc.id);
    if (!ctx) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.DocNotOpen,
        message: "Document is not open"
      });
    }
    const printDocPtr = this.pdfiumModule.FPDF_CreateNewDocument();
    if (!printDocPtr) {
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.CantCreateNewDoc,
        message: "Cannot create print document"
      });
    }
    try {
      const sanitizedPageRange = this.sanitizePageRange(pageRange, doc.pageCount);
      if (!this.pdfiumModule.FPDF_ImportPages(
        printDocPtr,
        ctx.docPtr,
        sanitizedPageRange ?? "",
        0
        // Insert at beginning
      )) {
        this.pdfiumModule.FPDF_CloseDocument(printDocPtr);
        this.logger.error(LOG_SOURCE$1, LOG_CATEGORY$1, "Failed to import pages for printing");
        this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
        return PdfTaskHelper.reject({
          code: PdfErrorCode.CantImportPages,
          message: "Failed to import pages for printing"
        });
      }
      if (!includeAnnotations) {
        const removalResult = this.removeAnnotationsFromPrintDocument(printDocPtr);
        if (!removalResult.success) {
          this.pdfiumModule.FPDF_CloseDocument(printDocPtr);
          this.logger.error(
            LOG_SOURCE$1,
            LOG_CATEGORY$1,
            \`Failed to remove annotations: \${removalResult.error}\`
          );
          this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
          return PdfTaskHelper.reject({
            code: PdfErrorCode.Unknown,
            message: \`Failed to prepare print document: \${removalResult.error}\`
          });
        }
        this.logger.debug(
          LOG_SOURCE$1,
          LOG_CATEGORY$1,
          \`Removed \${removalResult.annotationsRemoved} annotations from \${removalResult.pagesProcessed} pages\`
        );
      }
      const buffer = this.saveDocument(printDocPtr);
      this.pdfiumModule.FPDF_CloseDocument(printDocPtr);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
      return PdfTaskHelper.resolve(buffer);
    } catch (error) {
      if (printDocPtr) {
        this.pdfiumModule.FPDF_CloseDocument(printDocPtr);
      }
      this.logger.error(LOG_SOURCE$1, LOG_CATEGORY$1, "preparePrintDocument failed", error);
      this.logger.perf(LOG_SOURCE$1, LOG_CATEGORY$1, \`PreparePrintDocument\`, "End", doc.id);
      return PdfTaskHelper.reject({
        code: PdfErrorCode.Unknown,
        message: error instanceof Error ? error.message : "Failed to prepare print document"
      });
    }
  }
  /**
   * Removes all annotations from a print document using fast raw annotation functions.
   * This method is optimized for performance by avoiding full page loading.
   *
   * @param printDocPtr - Pointer to the print document
   * @returns Result object with success status and statistics
   *
   * @private
   */
  removeAnnotationsFromPrintDocument(printDocPtr) {
    let totalAnnotationsRemoved = 0;
    let pagesProcessed = 0;
    try {
      const pageCount = this.pdfiumModule.FPDF_GetPageCount(printDocPtr);
      for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
        const annotCount = this.pdfiumModule.EPDFPage_GetAnnotCountRaw(printDocPtr, pageIndex);
        if (annotCount <= 0) {
          pagesProcessed++;
          continue;
        }
        let annotationsRemovedFromPage = 0;
        for (let annotIndex = annotCount - 1; annotIndex >= 0; annotIndex--) {
          const removed = this.pdfiumModule.EPDFPage_RemoveAnnotRaw(
            printDocPtr,
            pageIndex,
            annotIndex
          );
          if (removed) {
            annotationsRemovedFromPage++;
            totalAnnotationsRemoved++;
          } else {
            this.logger.warn(
              LOG_SOURCE$1,
              LOG_CATEGORY$1,
              \`Failed to remove annotation \${annotIndex} from page \${pageIndex}\`
            );
          }
        }
        if (annotationsRemovedFromPage > 0) {
          const pagePtr = this.pdfiumModule.FPDF_LoadPage(printDocPtr, pageIndex);
          if (pagePtr) {
            this.pdfiumModule.FPDFPage_GenerateContent(pagePtr);
            this.pdfiumModule.FPDF_ClosePage(pagePtr);
          }
        }
        pagesProcessed++;
      }
      return {
        success: true,
        annotationsRemoved: totalAnnotationsRemoved,
        pagesProcessed
      };
    } catch (error) {
      return {
        success: false,
        annotationsRemoved: totalAnnotationsRemoved,
        pagesProcessed,
        error: error instanceof Error ? error.message : "Unknown error during annotation removal"
      };
    }
  }
  /**
   * Sanitizes and validates a page range string.
   * Ensures page numbers are within valid bounds and properly formatted.
   *
   * @param pageRange - Page range string (e.g., "1,3,5-7") or null for all pages
   * @param totalPages - Total number of pages in the document
   * @returns Sanitized page range string or null for all pages
   *
   * @private
   */
  sanitizePageRange(pageRange, totalPages) {
    if (!pageRange || pageRange.trim() === "") {
      return null;
    }
    try {
      const sanitized = [];
      const parts = pageRange.split(",");
      for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.includes("-")) {
          const [startStr, endStr] = trimmed.split("-").map((s) => s.trim());
          const start = parseInt(startStr, 10);
          const end = parseInt(endStr, 10);
          if (isNaN(start) || isNaN(end)) {
            this.logger.warn(LOG_SOURCE$1, LOG_CATEGORY$1, \`Invalid range: \${trimmed}\`);
            continue;
          }
          const validStart = Math.max(1, Math.min(start, totalPages));
          const validEnd = Math.max(1, Math.min(end, totalPages));
          for (let i = validStart; i <= validEnd; i++) {
            if (!sanitized.includes(i)) {
              sanitized.push(i);
            }
          }
        } else {
          const pageNum = parseInt(trimmed, 10);
          if (isNaN(pageNum)) {
            this.logger.warn(LOG_SOURCE$1, LOG_CATEGORY$1, \`Invalid page number: \${trimmed}\`);
            continue;
          }
          const validPageNum = Math.max(1, Math.min(pageNum, totalPages));
          if (!sanitized.includes(validPageNum)) {
            sanitized.push(validPageNum);
          }
        }
      }
      if (sanitized.length === 0) {
        this.logger.warn(LOG_SOURCE$1, LOG_CATEGORY$1, "No valid pages in range, using all pages");
        return null;
      }
      sanitized.sort((a, b) => a - b);
      const optimized = [];
      let rangeStart = sanitized[0];
      let rangeEnd = sanitized[0];
      for (let i = 1; i < sanitized.length; i++) {
        if (sanitized[i] === rangeEnd + 1) {
          rangeEnd = sanitized[i];
        } else {
          if (rangeStart === rangeEnd) {
            optimized.push(rangeStart.toString());
          } else if (rangeEnd - rangeStart === 1) {
            optimized.push(rangeStart.toString());
            optimized.push(rangeEnd.toString());
          } else {
            optimized.push(\`\${rangeStart}-\${rangeEnd}\`);
          }
          rangeStart = sanitized[i];
          rangeEnd = sanitized[i];
        }
      }
      if (rangeStart === rangeEnd) {
        optimized.push(rangeStart.toString());
      } else if (rangeEnd - rangeStart === 1) {
        optimized.push(rangeStart.toString());
        optimized.push(rangeEnd.toString());
      } else {
        optimized.push(\`\${rangeStart}-\${rangeEnd}\`);
      }
      const result = optimized.join(",");
      this.logger.debug(
        LOG_SOURCE$1,
        LOG_CATEGORY$1,
        \`Sanitized page range: "\${pageRange}" -> "\${result}"\`
      );
      return result;
    } catch (error) {
      this.logger.error(LOG_SOURCE$1, LOG_CATEGORY$1, \`Error sanitizing page range: \${error}\`);
      return null;
    }
  }
}
const LOG_SOURCE = "PdfiumNativeRunner";
const LOG_CATEGORY = "Worker";
class PdfiumNativeRunner {
  constructor(logger) {
    this.native = null;
    this.activeTasks = /* @__PURE__ */ new Map();
    this.logger = logger ?? new NoopLogger();
    this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "PdfiumNativeRunner created");
  }
  /**
   * Initialize PDFium with WASM binary
   */
  async prepare(wasmBinary, logger) {
    this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "Preparing PDFium...");
    try {
      const module = await init({ wasmBinary });
      this.native = new PdfiumNative(module, { logger: logger ?? this.logger });
      this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "PDFium initialized successfully");
    } catch (error) {
      this.logger.error(LOG_SOURCE, LOG_CATEGORY, "Failed to initialize PDFium:", error);
      throw error;
    }
  }
  /**
   * Start listening for messages
   */
  listen() {
    self.onmessage = (evt) => {
      this.handle(evt);
    };
    this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "Listening for messages");
  }
  /**
   * Handle incoming messages
   */
  handle(evt) {
    const request = evt.data;
    this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "Received message:", request.type);
    try {
      switch (request.type) {
        case "init":
          this.handleInit(request);
          break;
        case "execute":
          this.handleExecute(request);
          break;
        default:
          this.logger.warn(LOG_SOURCE, LOG_CATEGORY, "Unknown message type:", request.type);
      }
    } catch (error) {
      this.logger.error(LOG_SOURCE, LOG_CATEGORY, "Error handling message:", error);
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.Unknown, message: String(error) }
        }
      });
    }
  }
  /**
   * Handle initialization request
   */
  async handleInit(request) {
    if (!request.wasmUrl) {
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.Unknown, message: "Missing wasmUrl" }
        }
      });
      return;
    }
    try {
      const response = await fetch(request.wasmUrl);
      const wasmBinary = await response.arrayBuffer();
      await this.prepare(wasmBinary);
      this.respond({
        id: request.id,
        type: "ready"
      });
    } catch (error) {
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.Unknown, message: String(error) }
        }
      });
    }
  }
  /**
   * Handle method execution request
   */
  async handleExecute(request) {
    if (!this.native) {
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.NotReady, message: "PDFium not initialized" }
        }
      });
      return;
    }
    if (!request.method) {
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.Unknown, message: "Missing method name" }
        }
      });
      return;
    }
    const method = request.method;
    const args = request.args ?? [];
    if (!(method in this.native) || typeof this.native[method] !== "function") {
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.NotSupport, message: \`Method \${method} not supported\` }
        }
      });
      return;
    }
    try {
      this.logger.debug(LOG_SOURCE, LOG_CATEGORY, \`Executing method: \${method}\`);
      const result = this.native[method](...args);
      if (result && typeof result === "object" && "wait" in result) {
        const task = result;
        this.activeTasks.set(request.id, task);
        task.onProgress((progress) => {
          this.respond({
            id: request.id,
            type: "progress",
            progress
          });
        });
        task.wait(
          (data) => {
            this.logger.debug(LOG_SOURCE, LOG_CATEGORY, \`Method \${method} resolved\`);
            this.respond({
              id: request.id,
              type: "result",
              data
            });
            this.activeTasks.delete(request.id);
          },
          (error) => {
            this.logger.debug(LOG_SOURCE, LOG_CATEGORY, \`Method \${method} failed:\`, error);
            this.respond({
              id: request.id,
              type: "error",
              error
            });
            this.activeTasks.delete(request.id);
          }
        );
      } else {
        this.respond({
          id: request.id,
          type: "result",
          data: result
        });
      }
    } catch (error) {
      this.logger.error(LOG_SOURCE, LOG_CATEGORY, \`Error executing \${method}:\`, error);
      this.respond({
        id: request.id,
        type: "error",
        error: {
          type: "reject",
          reason: { code: PdfErrorCode.Unknown, message: String(error) }
        }
      });
    }
  }
  /**
   * Send response back to main thread
   */
  respond(response) {
    this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "Sending response:", response.type);
    self.postMessage(response);
  }
  /**
   * Ready notification
   */
  ready() {
    this.listen();
    this.respond({
      id: "0",
      type: "ready"
    });
    this.logger.debug(LOG_SOURCE, LOG_CATEGORY, "Runner is ready");
  }
}
class PdfiumEngineRunner extends PdfiumNativeRunner {
  /**
   * Create an instance of PdfiumEngineRunner
   * @param wasmBinary - wasm binary that contains the pdfium wasm file
   * @param logger - optional logger instance
   * @param fontFallback - optional font fallback configuration
   */
  constructor(wasmBinary, logger, fontFallback) {
    super(logger);
    this.wasmBinary = wasmBinary;
    this.fontFallback = fontFallback;
  }
  /**
   * Initialize runner
   */
  async prepare() {
    const wasmBinary = this.wasmBinary;
    const wasmModule = await init({ wasmBinary });
    this.native = new PdfiumNative(wasmModule, {
      logger: this.logger,
      fontFallback: this.fontFallback
    });
    this.ready();
  }
}
const fonts$6 = [
  { file: "NotoSansJP-Thin.otf", weight: 100 },
  { file: "NotoSansJP-Light.otf", weight: 300 },
  { file: "NotoSansJP-DemiLight.otf", weight: 350 },
  { file: "NotoSansJP-Regular.otf", weight: 400 },
  { file: "NotoSansJP-Medium.otf", weight: 500 },
  { file: "NotoSansJP-Bold.otf", weight: 700 },
  { file: "NotoSansJP-Black.otf", weight: 900 }
];
const fonts$5 = [
  { file: "NotoSansKR-Thin.otf", weight: 100 },
  { file: "NotoSansKR-Light.otf", weight: 300 },
  { file: "NotoSansKR-DemiLight.otf", weight: 350 },
  { file: "NotoSansKR-Regular.otf", weight: 400 },
  { file: "NotoSansKR-Medium.otf", weight: 500 },
  { file: "NotoSansKR-Bold.otf", weight: 700 },
  { file: "NotoSansKR-Black.otf", weight: 900 }
];
const fonts$4 = [
  { file: "NotoSansHans-Light.otf", weight: 300 },
  { file: "NotoSansHans-DemiLight.otf", weight: 350 },
  { file: "NotoSansHans-Regular.otf", weight: 400 },
  { file: "NotoSansHans-Medium.otf", weight: 500 },
  { file: "NotoSansHans-Bold.otf", weight: 700 }
];
const fonts$3 = [
  { file: "NotoSansHant-Thin.otf", weight: 100 },
  { file: "NotoSansHant-Light.otf", weight: 300 },
  { file: "NotoSansHant-DemiLight.otf", weight: 350 },
  { file: "NotoSansHant-Regular.otf", weight: 400 },
  { file: "NotoSansHant-Medium.otf", weight: 500 },
  { file: "NotoSansHant-Bold.otf", weight: 700 },
  { file: "NotoSansHant-Black.otf", weight: 900 }
];
const fonts$2 = [
  { file: "NotoNaskhArabic-Regular.ttf", weight: 400 },
  { file: "NotoNaskhArabic-Bold.ttf", weight: 700 }
];
const fonts$1 = [
  { file: "NotoSansHebrew-Regular.ttf", weight: 400 },
  { file: "NotoSansHebrew-Bold.ttf", weight: 700 }
];
const fonts = [
  // Thin (100)
  { file: "NotoSans-Thin.ttf", weight: 100 },
  { file: "NotoSans-ThinItalic.ttf", weight: 100, italic: true },
  // ExtraLight (200)
  { file: "NotoSans-ExtraLight.ttf", weight: 200 },
  { file: "NotoSans-ExtraLightItalic.ttf", weight: 200, italic: true },
  // Light (300)
  { file: "NotoSans-Light.ttf", weight: 300 },
  { file: "NotoSans-LightItalic.ttf", weight: 300, italic: true },
  // Regular (400)
  { file: "NotoSans-Regular.ttf", weight: 400 },
  { file: "NotoSans-Italic.ttf", weight: 400, italic: true },
  // Medium (500)
  { file: "NotoSans-Medium.ttf", weight: 500 },
  { file: "NotoSans-MediumItalic.ttf", weight: 500, italic: true },
  // SemiBold (600)
  { file: "NotoSans-SemiBold.ttf", weight: 600 },
  { file: "NotoSans-SemiBoldItalic.ttf", weight: 600, italic: true },
  // Bold (700)
  { file: "NotoSans-Bold.ttf", weight: 700 },
  { file: "NotoSans-BoldItalic.ttf", weight: 700, italic: true },
  // ExtraBold (800)
  { file: "NotoSans-ExtraBold.ttf", weight: 800 },
  { file: "NotoSans-ExtraBoldItalic.ttf", weight: 800, italic: true },
  // Black (900)
  { file: "NotoSans-Black.ttf", weight: 900 },
  { file: "NotoSans-BlackItalic.ttf", weight: 900, italic: true }
];
function buildCdnUrls(version = "latest") {
  return {
    jp: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-jp@\${version}/fonts\`,
    kr: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-kr@\${version}/fonts\`,
    sc: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-sc@\${version}/fonts\`,
    tc: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-tc@\${version}/fonts\`,
    arabic: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-arabic@\${version}/fonts\`,
    hebrew: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-hebrew@\${version}/fonts\`,
    latin: \`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-latin@\${version}/fonts\`
  };
}
function toFontVariants(fonts2, baseUrl) {
  return fonts2.map((f) => ({
    url: \`\${baseUrl}/\${f.file}\`,
    weight: f.weight,
    italic: f.italic
  }));
}
function buildCdnFontConfig(urls) {
  return {
    fonts: {
      [FontCharset.SHIFTJIS]: toFontVariants(fonts$6, urls.jp),
      [FontCharset.HANGEUL]: toFontVariants(fonts$5, urls.kr),
      [FontCharset.GB2312]: toFontVariants(fonts$4, urls.sc),
      [FontCharset.CHINESEBIG5]: toFontVariants(fonts$3, urls.tc),
      [FontCharset.ARABIC]: toFontVariants(fonts$2, urls.arabic),
      [FontCharset.HEBREW]: toFontVariants(fonts$1, urls.hebrew),
      [FontCharset.CYRILLIC]: toFontVariants(fonts, urls.latin),
      [FontCharset.GREEK]: toFontVariants(fonts, urls.latin),
      [FontCharset.VIETNAMESE]: toFontVariants(fonts, urls.latin)
    }
  };
}
const FONT_CDN_URLS = buildCdnUrls("latest");
const cdnFontConfig = buildCdnFontConfig(FONT_CDN_URLS);
let runner = null;
self.onmessage = async (event) => {
  const { type, wasmUrl, logger: serializedLogger, fontFallback } = event.data;
  if (type === "wasmInit" && wasmUrl && !runner) {
    try {
      const response = await fetch(wasmUrl);
      const wasmBinary = await response.arrayBuffer();
      const logger = serializedLogger ? deserializeLogger(serializedLogger) : void 0;
      const effectiveFontFallback = fontFallback === null ? void 0 : fontFallback ?? cdnFontConfig;
      runner = new PdfiumEngineRunner(wasmBinary, logger, effectiveFontFallback);
      await runner.prepare();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      self.postMessage({ type: "wasmError", error: message });
    }
  }
};
`],{type:"application/javascript"})),{type:"module"}),s=new Nt(i,{wasmUrl:a,logger:t,fontFallback:o}),d=URL.createObjectURL(new Blob([`function rgbaToBmpBlob(rgba, width, height) {
  const pixels = width * height * 4;
  const headerLength = 66;
  const le32 = (v) => [v & 255, v >>> 8 & 255, v >>> 16 & 255, v >>> 24 & 255];
  const header = new Uint8Array([
    66,
    77,
    // 'BM' signature
    ...le32(headerLength + pixels),
    // file size
    0,
    0,
    0,
    0,
    // reserved
    headerLength,
    0,
    0,
    0,
    // pixel data offset
    40,
    0,
    0,
    0,
    // DIB header size
    ...le32(width),
    // width
    ...le32(-height),
    // height (negative = top-down)
    1,
    0,
    // color planes
    32,
    0,
    // bits per pixel
    3,
    0,
    0,
    0,
    // compression = BI_BITFIELDS
    ...le32(pixels),
    // image data size
    0,
    0,
    0,
    0,
    // h resolution
    0,
    0,
    0,
    0,
    // v resolution
    0,
    0,
    0,
    0,
    // colors in palette
    0,
    0,
    0,
    0,
    // important colors
    255,
    0,
    0,
    0,
    // R channel mask
    0,
    255,
    0,
    0,
    // G channel mask
    0,
    0,
    255,
    0
    // B channel mask
  ]);
  return new Blob(
    [header, new Uint8Array(rgba.buffer, rgba.byteOffset, rgba.byteLength)],
    { type: "image/bmp" }
  );
}
async function encodeImage(imageData, imageType, quality) {
  if (imageType === "image/bmp") {
    return rgbaToBmpBlob(imageData.data, imageData.width, imageData.height);
  }
  if (typeof OffscreenCanvas === "undefined") {
    throw new Error("OffscreenCanvas is not available in this worker environment");
  }
  const { data, width, height } = imageData;
  const imgData = new ImageData(new Uint8ClampedArray(data), width, height);
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to get 2D context from OffscreenCanvas");
  }
  ctx.putImageData(imgData, 0, 0);
  return canvas.convertToBlob({ type: imageType, quality });
}
self.onmessage = async (event) => {
  const request = event.data;
  if (request.type !== "encode") {
    return;
  }
  try {
    const { imageData, imageType, quality } = request.data;
    const blob = await encodeImage(imageData, imageType, quality);
    const response = {
      id: request.id,
      type: "result",
      data: blob
    };
    self.postMessage(response);
  } catch (error) {
    const response = {
      id: request.id,
      type: "error",
      data: {
        message: error instanceof Error ? error.message : String(error)
      }
    };
    self.postMessage(response);
  }
};
`],{type:"application/javascript"})),l=new Bt(r??2,d,t);return new bn(s,{imageConverter:st(l),logger:t})}function yn(a="latest"){return{jp:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-jp@${a}/fonts`,kr:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-kr@${a}/fonts`,sc:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-sc@${a}/fonts`,tc:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-tc@${a}/fonts`,arabic:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-arabic@${a}/fonts`,hebrew:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-hebrew@${a}/fonts`,latin:`https://cdn.jsdelivr.net/npm/@embedpdf/fonts-latin@${a}/fonts`}}function ie(a,e){return a.map(n=>({url:`${e}/${n.file}`,weight:n.weight,italic:n.italic}))}function An(a){return{fonts:{[re.SHIFTJIS]:ie(kt,a.jp),[re.HANGEUL]:ie(vt,a.kr),[re.GB2312]:ie(Gt,a.sc),[re.CHINESEBIG5]:ie(wt,a.tc),[re.ARABIC]:ie(It,a.arabic),[re.HEBREW]:ie(Lt,a.hebrew),[re.CYRILLIC]:ie(Ve,a.latin),[re.GREEK]:ie(Ve,a.latin),[re.VIETNAMESE]:ie(Ve,a.latin)}}}const Ut=yn("latest"),Vt=An(Ut);function Yt(a="latest"){return An(yn(a))}const qt="https://cdn.jsdelivr.net/npm/@embedpdf/pdfium@2.15.1/dist/pdfium.wasm",y="WebWorkerEngine",A="Engine";function M(a,e,n){return{id:a,type:"ExecuteRequest",data:{name:e,args:n}}}class x extends N{constructor(e,n){super(),this.worker=e,this.messageId=n}abort(e){super.abort(e),this.worker.postMessage({id:this.messageId,type:"AbortRequest"})}progress(e){super.progress(e)}}const xn=class Ke{constructor(e,n=new se){this.worker=e,this.logger=n,this.tasks=new Map,this.handle=t=>{this.logger.debug(y,A,"webworker engine start handling message: ",t.data);try{const r=t.data,o=this.tasks.get(r.id);if(!o)return;switch(r.type){case"ReadyResponse":this.readyTask.resolve(!0);break;case"ExecuteProgress":o.progress(r.data);break;case"ExecuteResponse":{switch(r.data.type){case"result":o.resolve(r.data.value);break;case"error":o.reject(r.data.value.reason);break}this.tasks.delete(r.id)}break}}catch(r){this.logger.error(y,A,"webworker met error when handling message: ",r)}},this.worker.addEventListener("message",this.handle),this.readyTask=new x(this.worker,Ke.readyTaskId),this.tasks.set(Ke.readyTaskId,this.readyTask)}generateRequestId(e){return`${e}.${Date.now()}.${Math.random()}`}destroy(){this.logger.debug(y,A,"destroy");const e=this.generateRequestId("General"),n=new x(this.worker,e),t=()=>{this.worker.removeEventListener("message",this.handle),this.worker.terminate()};n.wait(t,t);const r=M(e,"destroy",[]);return this.proxy(n,r),n}openDocumentUrl(e,n){this.logger.debug(y,A,"openDocumentUrl",e.url,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"openDocumentUrl",[e,n]);return this.proxy(r,o),r}openDocumentBuffer(e,n){this.logger.debug(y,A,"openDocumentBuffer",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"openDocumentBuffer",[e,n]);return this.proxy(r,o),r}getMetadata(e){this.logger.debug(y,A,"getMetadata",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getMetadata",[e]);return this.proxy(t,r),t}setMetadata(e,n){this.logger.debug(y,A,"setMetadata",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"setMetadata",[e,n]);return this.proxy(r,o),r}getDocPermissions(e){this.logger.debug(y,A,"getDocPermissions",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getDocPermissions",[e]);return this.proxy(t,r),t}getDocUserPermissions(e){this.logger.debug(y,A,"getDocUserPermissions",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getDocUserPermissions",[e]);return this.proxy(t,r),t}getBookmarks(e){this.logger.debug(y,A,"getBookmarks",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getBookmarks",[e]);return this.proxy(t,r),t}setBookmarks(e,n){this.logger.debug(y,A,"setBookmarks",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"setBookmarks",[e,n]);return this.proxy(r,o),r}deleteBookmarks(e){this.logger.debug(y,A,"deleteBookmarks",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"deleteBookmarks",[e]);return this.proxy(t,r),t}getSignatures(e){this.logger.debug(y,A,"getSignatures",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getSignatures",[e]);return this.proxy(t,r),t}renderPage(e,n,t){this.logger.debug(y,A,"renderPage",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"renderPage",[e,n,t]);return this.proxy(o,i),o}renderPageRect(e,n,t,r){this.logger.debug(y,A,"renderPageRect",e,n,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"renderPageRect",[e,n,t,r]);return this.proxy(i,s),i}renderPageRaw(e,n,t){this.logger.debug(y,A,"renderPageRaw",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"renderPageRaw",[e,n,t]);return this.proxy(o,i),o}renderPageRectRaw(e,n,t,r){this.logger.debug(y,A,"renderPageRectRaw",e,n,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"renderPageRectRaw",[e,n,t,r]);return this.proxy(i,s),i}renderPageAnnotation(e,n,t,r){this.logger.debug(y,A,"renderAnnotation",e,n,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"renderPageAnnotation",[e,n,t,r]);return this.proxy(i,s),i}renderPageAnnotations(e,n,t){this.logger.debug(y,A,"renderPageAnnotations",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"renderPageAnnotations",[e,n,t]);return this.proxy(o,i),o}renderPageAnnotationsRaw(e,n,t){this.logger.debug(y,A,"renderPageAnnotationsRaw",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"renderPageAnnotationsRaw",[e,n,t]);return this.proxy(o,i),o}getAllAnnotations(e){this.logger.debug(y,A,"getAllAnnotations",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getAllAnnotations",[e]);return this.proxy(t,r),t}getPageAnnotations(e,n){this.logger.debug(y,A,"getPageAnnotations",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageAnnotations",[e,n]);return this.proxy(r,o),r}getPageAnnoWidgets(e,n){this.logger.debug(y,A,"getPageAnnoWidgets",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageAnnoWidgets",[e,n]);return this.proxy(r,o),r}getDocumentJavaScriptActions(e){this.logger.debug(y,A,"getDocumentJavaScriptActions",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getDocumentJavaScriptActions",[e]);return this.proxy(t,r),t}getPageWidgetJavaScriptActions(e,n){this.logger.debug(y,A,"getPageWidgetJavaScriptActions",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageWidgetJavaScriptActions",[e,n]);return this.proxy(r,o),r}createPageAnnotation(e,n,t,r){this.logger.debug(y,A,"createPageAnnotations",e,n,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"createPageAnnotation",[e,n,t,r]);return this.proxy(i,s),i}updatePageAnnotation(e,n,t,r){this.logger.debug(y,A,"updatePageAnnotation",e,n,t);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"updatePageAnnotation",[e,n,t,r]);return this.proxy(i,s),i}removePageAnnotation(e,n,t){this.logger.debug(y,A,"removePageAnnotations",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"removePageAnnotation",[e,n,t]);return this.proxy(o,i),o}getPageTextRects(e,n){this.logger.debug(y,A,"getPageTextRects",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageTextRects",[e,n]);return this.proxy(r,o),r}renderThumbnail(e,n,t){this.logger.debug(y,A,"renderThumbnail",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"renderThumbnail",[e,n,t]);return this.proxy(o,i),o}searchAllPages(e,n,t){this.logger.debug(y,A,"searchAllPages",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"searchAllPages",[e,n,t]);return this.proxy(o,i),o}saveAsCopy(e){this.logger.debug(y,A,"saveAsCopy",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"saveAsCopy",[e]);return this.proxy(t,r),t}getAttachments(e){this.logger.debug(y,A,"getAttachments",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"getAttachments",[e]);return this.proxy(t,r),t}addAttachment(e,n){this.logger.debug(y,A,"addAttachment",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"addAttachment",[e,n]);return this.proxy(r,o),r}removeAttachment(e,n){this.logger.debug(y,A,"removeAttachment",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"removeAttachment",[e,n]);return this.proxy(r,o),r}readAttachmentContent(e,n){this.logger.debug(y,A,"readAttachmentContent",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"readAttachmentContent",[e,n]);return this.proxy(r,o),r}setFormFieldValue(e,n,t,r){this.logger.debug(y,A,"setFormFieldValue",e,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"setFormFieldValue",[e,n,t,r]);return this.proxy(i,s),i}setFormFieldState(e,n,t,r){this.logger.debug(y,A,"setFormFieldState",e,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"setFormFieldState",[e,n,t,r]);return this.proxy(i,s),i}renameWidgetField(e,n,t,r){this.logger.debug(y,A,"renameWidgetField",e,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"renameWidgetField",[e,n,t,r]);return this.proxy(i,s),i}shareWidgetField(e,n,t,r,o){this.logger.debug(y,A,"shareWidgetField",e,t,o);const i=this.generateRequestId(e.id),s=new x(this.worker,i),d=M(i,"shareWidgetField",[e,n,t,r,o]);return this.proxy(s,d),s}regenerateWidgetAppearances(e,n,t){this.logger.debug(y,A,"regenerateWidgetAppearances",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"regenerateWidgetAppearances",[e,n,t]);return this.proxy(o,i),o}flattenPage(e,n,t){this.logger.debug(y,A,"flattenPage",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"flattenPage",[e,n,t]);return this.proxy(o,i),o}extractPages(e,n){this.logger.debug(y,A,"extractPages",e);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"extractPages",[e,n]);return this.proxy(r,o),r}createDocument(e){this.logger.debug(y,A,"createDocument",e);const n=this.generateRequestId(e),t=new x(this.worker,n),r=M(n,"createDocument",[e]);return this.proxy(t,r),t}importPages(e,n,t,r){this.logger.debug(y,A,"importPages",e.id,n.id,t);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"importPages",[e,n,t,r]);return this.proxy(i,s),i}deletePage(e,n){this.logger.debug(y,A,"deletePage",e.id,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"deletePage",[e,n]);return this.proxy(r,o),r}redactTextInRects(e,n,t,r){this.logger.debug(y,A,"redactTextInRects",e,n,t,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"redactTextInRects",[e,n,t,r]);return this.proxy(i,s),i}applyRedaction(e,n,t){this.logger.debug(y,A,"applyRedaction",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"applyRedaction",[e,n,t]);return this.proxy(o,i),o}applyAllRedactions(e,n){this.logger.debug(y,A,"applyAllRedactions",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"applyAllRedactions",[e,n]);return this.proxy(r,o),r}flattenAnnotation(e,n,t){this.logger.debug(y,A,"flattenAnnotation",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"flattenAnnotation",[e,n,t]);return this.proxy(o,i),o}exportAnnotationAppearanceAsPdf(e,n,t){this.logger.debug(y,A,"exportAnnotationAppearanceAsPdf",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"exportAnnotationAppearanceAsPdf",[e,n,t]);return this.proxy(o,i),o}exportAnnotationsAppearanceAsPdf(e,n,t){this.logger.debug(y,A,"exportAnnotationsAppearanceAsPdf",e,n,t);const r=this.generateRequestId(e.id),o=new x(this.worker,r),i=M(r,"exportAnnotationsAppearanceAsPdf",[e,n,t]);return this.proxy(o,i),o}extractText(e,n){this.logger.debug(y,A,"extractText",e);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"extractText",[e,n]);return this.proxy(r,o),r}getTextSlices(e,n){this.logger.debug(y,A,"getTextSlices",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getTextSlices",[e,n]);return this.proxy(r,o),r}getPageGlyphs(e,n){this.logger.debug(y,A,"getPageGlyphs",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageGlyphs",[e,n]);return this.proxy(r,o),r}getPageGeometry(e,n){this.logger.debug(y,A,"getPageGeometry",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageGeometry",[e,n]);return this.proxy(r,o),r}getPageTextRuns(e,n){this.logger.debug(y,A,"getPageTextRuns",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"getPageTextRuns",[e,n]);return this.proxy(r,o),r}merge(e){this.logger.debug(y,A,"merge",e);const n=e.map(i=>i.id).join("."),t=this.generateRequestId(n),r=new x(this.worker,t),o=M(t,"merge",[e]);return this.proxy(r,o),r}mergePages(e){this.logger.debug(y,A,"mergePages",e);const n=this.generateRequestId(e.map(o=>o.docId).join(".")),t=new x(this.worker,n),r=M(n,"mergePages",[e]);return this.proxy(t,r),t}preparePrintDocument(e,n){this.logger.debug(y,A,"preparePrintDocument",e,n);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"preparePrintDocument",[e,n]);return this.proxy(r,o),r}closeDocument(e){this.logger.debug(y,A,"closeDocument",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"closeDocument",[e]);return this.proxy(t,r),t}closeAllDocuments(){this.logger.debug(y,A,"closeAllDocuments");const e=this.generateRequestId("closeAllDocuments"),n=new x(this.worker,e),t=M(e,"closeAllDocuments",[]);return this.proxy(n,t),n}setDocumentEncryption(e,n,t,r){this.logger.debug(y,A,"setDocumentEncryption",e,r);const o=this.generateRequestId(e.id),i=new x(this.worker,o),s=M(o,"setDocumentEncryption",[e,n,t,r]);return this.proxy(i,s),i}removeEncryption(e){this.logger.debug(y,A,"removeEncryption",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"removeEncryption",[e]);return this.proxy(t,r),t}unlockOwnerPermissions(e,n){this.logger.debug(y,A,"unlockOwnerPermissions",e);const t=this.generateRequestId(e.id),r=new x(this.worker,t),o=M(t,"unlockOwnerPermissions",[e,n]);return this.proxy(r,o),r}isEncrypted(e){this.logger.debug(y,A,"isEncrypted",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"isEncrypted",[e]);return this.proxy(t,r),t}isOwnerUnlocked(e){this.logger.debug(y,A,"isOwnerUnlocked",e);const n=this.generateRequestId(e.id),t=new x(this.worker,n),r=M(n,"isOwnerUnlocked",[e]);return this.proxy(t,r),t}proxy(e,n,t=[]){this.logger.debug(y,A,"send request to worker",e,n,t),this.logger.perf(y,A,`${n.data.name}`,"Begin",n.id),this.readyTask.wait(()=>{this.worker.postMessage(n,t),e.wait(()=>{this.logger.perf(y,A,`${n.data.name}`,"End",n.id)},()=>{this.logger.perf(y,A,`${n.data.name}`,"End",n.id)}),this.tasks.set(n.id,e)},()=>{this.logger.perf(y,A,`${n.data.name}`,"End",n.id),e.reject({code:F.Initialization,message:"worker initialization failed"})})}};xn.readyTaskId="0";let Xt=xn;const Ae="WebWorkerEngineRunner",xe="Engine";class Kt{constructor(e=new se){this.logger=e,this.execute=async n=>{if(this.logger.debug(Ae,xe,"runner start exeucte request"),!this.engine){const i={type:"reject",reason:{code:F.NotReady,message:"engine has not started yet"}},s={id:n.id,type:"ExecuteResponse",data:{type:"error",value:i}};this.respond(s);return}const t=this.engine,{name:r,args:o}=n.data;if(!t[r]){const i={type:"reject",reason:{code:F.NotSupport,message:`engine method ${r} is not supported yet`}},s={id:n.id,type:"ExecuteResponse",data:{type:"error",value:i}};this.respond(s);return}switch(r){case"isSupport":this.handleTask(n.id,t.isSupport(...o));return;case"destroy":this.handleTask(n.id,t.destroy(...o));return;case"openDocumentUrl":this.handleTask(n.id,t.openDocumentUrl(...o));return;case"openDocumentBuffer":this.handleTask(n.id,t.openDocumentBuffer(...o));return;case"getDocPermissions":this.handleTask(n.id,t.getDocPermissions(...o));return;case"getDocUserPermissions":this.handleTask(n.id,t.getDocUserPermissions(...o));return;case"getMetadata":this.handleTask(n.id,t.getMetadata(...o));return;case"setMetadata":this.handleTask(n.id,t.setMetadata(...o));return;case"getBookmarks":this.handleTask(n.id,t.getBookmarks(...o));return;case"setBookmarks":this.handleTask(n.id,t.setBookmarks(...o));return;case"deleteBookmarks":this.handleTask(n.id,t.deleteBookmarks(...o));return;case"getSignatures":this.handleTask(n.id,t.getSignatures(...o));return;case"renderPage":this.handleTask(n.id,t.renderPage(...o));return;case"renderPageRect":this.handleTask(n.id,t.renderPageRect(...o));return;case"renderPageRaw":this.handleTask(n.id,t.renderPageRaw(...o));return;case"renderPageRectRaw":this.handleTask(n.id,t.renderPageRectRaw(...o));return;case"renderPageAnnotation":this.handleTask(n.id,t.renderPageAnnotation(...o));return;case"renderPageAnnotations":this.handleTask(n.id,t.renderPageAnnotations(...o));return;case"renderPageAnnotationsRaw":this.handleTask(n.id,t.renderPageAnnotationsRaw(...o));return;case"renderThumbnail":this.handleTask(n.id,t.renderThumbnail(...o));return;case"getAllAnnotations":this.handleTask(n.id,t.getAllAnnotations(...o));return;case"getPageAnnotations":this.handleTask(n.id,t.getPageAnnotations(...o));return;case"getDocumentJavaScriptActions":this.handleTask(n.id,t.getDocumentJavaScriptActions(...o));return;case"getPageAnnoWidgets":this.handleTask(n.id,t.getPageAnnoWidgets(...o));return;case"getPageWidgetJavaScriptActions":this.handleTask(n.id,t.getPageWidgetJavaScriptActions(...o));return;case"createPageAnnotation":this.handleTask(n.id,t.createPageAnnotation(...o));return;case"updatePageAnnotation":this.handleTask(n.id,t.updatePageAnnotation(...o));return;case"removePageAnnotation":this.handleTask(n.id,t.removePageAnnotation(...o));return;case"getPageTextRects":this.handleTask(n.id,t.getPageTextRects(...o));return;case"searchAllPages":this.handleTask(n.id,t.searchAllPages(...o));return;case"closeDocument":this.handleTask(n.id,t.closeDocument(...o));return;case"closeAllDocuments":this.handleTask(n.id,t.closeAllDocuments(...o));return;case"saveAsCopy":this.handleTask(n.id,t.saveAsCopy(...o));return;case"getAttachments":this.handleTask(n.id,t.getAttachments(...o));return;case"addAttachment":this.handleTask(n.id,t.addAttachment(...o));return;case"removeAttachment":this.handleTask(n.id,t.removeAttachment(...o));return;case"readAttachmentContent":this.handleTask(n.id,t.readAttachmentContent(...o));return;case"setFormFieldValue":this.handleTask(n.id,t.setFormFieldValue(...o));return;case"setFormFieldState":this.handleTask(n.id,t.setFormFieldState(...o));return;case"renameWidgetField":this.handleTask(n.id,t.renameWidgetField(...o));return;case"shareWidgetField":this.handleTask(n.id,t.shareWidgetField(...o));return;case"flattenPage":this.handleTask(n.id,t.flattenPage(...o));return;case"extractPages":this.handleTask(n.id,t.extractPages(...o));return;case"createDocument":this.handleTask(n.id,t.createDocument(...o));return;case"importPages":this.handleTask(n.id,t.importPages(...o));return;case"deletePage":this.handleTask(n.id,t.deletePage(...o));return;case"extractText":this.handleTask(n.id,t.extractText(...o));return;case"redactTextInRects":this.handleTask(n.id,t.redactTextInRects(...o));return;case"applyRedaction":this.handleTask(n.id,t.applyRedaction(...o));return;case"applyAllRedactions":this.handleTask(n.id,t.applyAllRedactions(...o));return;case"flattenAnnotation":this.handleTask(n.id,t.flattenAnnotation(...o));return;case"exportAnnotationAppearanceAsPdf":this.handleTask(n.id,t.exportAnnotationAppearanceAsPdf(...o));return;case"exportAnnotationsAppearanceAsPdf":this.handleTask(n.id,t.exportAnnotationsAppearanceAsPdf(...o));return;case"getTextSlices":this.handleTask(n.id,t.getTextSlices(...o));return;case"getPageGlyphs":this.handleTask(n.id,t.getPageGlyphs(...o));return;case"getPageGeometry":this.handleTask(n.id,t.getPageGeometry(...o));return;case"getPageTextRuns":this.handleTask(n.id,t.getPageTextRuns(...o));return;case"merge":this.handleTask(n.id,t.merge(...o));return;case"mergePages":this.handleTask(n.id,t.mergePages(...o));return;case"preparePrintDocument":this.handleTask(n.id,t.preparePrintDocument(...o));return;case"setDocumentEncryption":this.handleTask(n.id,t.setDocumentEncryption(...o));return;case"removeEncryption":this.handleTask(n.id,t.removeEncryption(...o));return;case"unlockOwnerPermissions":this.handleTask(n.id,t.unlockOwnerPermissions(...o));return;case"isEncrypted":this.handleTask(n.id,t.isEncrypted(...o));return;case"isOwnerUnlocked":this.handleTask(n.id,t.isOwnerUnlocked(...o));return;default:const i={type:"reject",reason:{code:F.NotSupport,message:`engine method ${r} is not supported`}},s={id:n.id,type:"ExecuteResponse",data:{type:"error",value:i}};this.respond(s);return}}}listen(){self.onmessage=e=>this.handle(e)}handle(e){this.logger.debug(Ae,xe,"webworker receive message event: ",e.data);try{const n=e.data;switch(n.type){case"ExecuteRequest":this.execute(n);break}}catch(n){this.logger.info(Ae,xe,"webworker met error when processing message event:",n)}}ready(){this.listen(),this.respond({id:"0",type:"ReadyResponse"}),this.logger.debug(Ae,xe,"runner is ready")}handleTask(e,n){n.onProgress(t=>{const r={id:e,type:"ExecuteProgress",data:t};this.respond(r)}),n.wait(t=>{const r={id:e,type:"ExecuteResponse",data:{type:"result",value:t}};this.respond(r)},t=>{const r={id:e,type:"ExecuteResponse",data:{type:"error",value:t}};this.respond(r)})}respond(e){this.logger.debug(Ae,xe,"runner respond: ",e),self.postMessage(e)}}export{St as BitmapFormat,qt as DEFAULT_PDFIUM_WASM_URL,Kt as EngineRunner,Ut as FONT_CDN_URLS,re as FontCharset,Ct as FontFallbackManager,mn as ImageConverterError,bn as PdfEngine,Ot as PdfiumErrorCode,Rt as PdfiumNative,Tt as RenderFlag,Xt as WebWorkerEngine,x as WorkerTask,Dn as browserImageDataToBlobConverter,Vt as cdnFontConfig,ut as computeFormDrawParams,Yt as createCdnFontConfig,st as createHybridImageConverter,Wt as createNodeFontLoader,Ht as createPdfiumDirectEngine,zt as createPdfiumWorkerEngine,$t as createWorkerPoolImageConverter,lt as isValidCustomKey,We as readArrayBuffer,H as readString};

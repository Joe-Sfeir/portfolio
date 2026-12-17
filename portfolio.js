const notebookRoutes={"home": "/", "eaton": "/eaton", "omron": "/omron", "fyp": "/fyp", "papers": "/projects", "copter": "/copter", "faqra": "/faqra", "control": "/microgrid-control", "laes": "/laes", "basketball": "/basketball", "collection": "/more", "contact": "/contact", "about": "/about"};
const notebookFiles={"/eaton": "/eaton-internship.html", "/omron": "/omron-internship.html", "/fyp": "/neutral-atom-rf-electronics.html", "/projects": "/engineering-projects-and-papers.html", "/copter": "/one-dof-copter-control.html", "/faqra": "/faqra-club-microgrid.html", "/microgrid-control": "/microgrid-communication-and-control.html", "/laes": "/liquid-air-energy-storage-lebanon.html", "/basketball": "/tadamon-zouk-basketball.html", "/more": "/engineering-experience-and-software.html", "/contact": "/contact.html", "/about": "/about-joe-sfeir.html", "/": "/index.html"};
(function(){var e=`1.3.27`;function t(e,t,n){return Math.max(e,Math.min(t,n))}function n(e,t,n){return(1-n)*e+n*t}function r(e,t,r,i){return n(e,t,1-Math.exp(-r*i))}function i(e,t){return(e%t+t)%t}var a=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=e;let r=t(0,this.currentTime/this.duration,1);n=r>=1;let i=n?1:this.easing(r);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=r(this.value,this.to,this.lerp*60,e),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),this.onUpdate?.(this.value,n)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function o(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var s=class{width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=o(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},c=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}};let l={passive:!1};function u(e,t){return e===1?16.666666666666668:e===2?t:1}var d=class{touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new c;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,l),this.element.addEventListener(`touchstart`,this.onTouchStart,l),this.element.addEventListener(`touchmove`,this.onTouchMove,l),this.element.addEventListener(`touchend`,this.onTouchEnd,l)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,l),this.element.removeEventListener(`touchstart`,this.onTouchStart,l),this.element.removeEventListener(`touchmove`,this.onTouchMove,l),this.element.removeEventListener(`touchend`,this.onTouchEnd,l)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaX:t,deltaY:n,deltaMode:r}=e,i=u(r,this.window.width),a=u(r,this.window.height);t*=i,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:t,deltaY:n,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};let f=e=>Math.min(1,1.001-2**(-10*e));var p=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new a;emitter=new c;dimensions;virtualScroll;constructor({wrapper:t=window,content:n=document.documentElement,eventsTarget:r=t,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:c=1.7,duration:l,easing:u,lerp:p=.1,infinite:m=!1,orientation:h=`vertical`,gestureOrientation:g=h===`horizontal`?`both`:`vertical`,touchMultiplier:_=1,wheelMultiplier:v=1,autoResize:y=!0,prevent:b,virtualScroll:x,overscroll:S=!0,autoRaf:C=!1,anchors:w=!1,autoToggle:T=!1,allowNestedScroll:E=!1,__experimental__naiveDimensions:D=!1,naiveDimensions:O=D,stopInertiaOnNavigate:k=!1,respectReducedMotion:A=!0}={}){window.lenisVersion=e,window.lenis||(window.lenis={}),window.lenis.version=e,h===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l==`number`&&typeof u!=`function`?u=f:typeof u==`function`&&typeof l!=`number`&&(l=1),this.options={wrapper:t,content:n,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:c,duration:l,easing:u,lerp:p,infinite:m,gestureOrientation:g,orientation:h,touchMultiplier:_,wheelMultiplier:v,autoResize:y,prevent:b,virtualScroll:x,overscroll:S,autoRaf:C,anchors:w,autoToggle:T,allowNestedScroll:E,naiveDimensions:O,stopInertiaOnNavigate:k,respectReducedMotion:A},this.dimensions=new s(t,n,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new d(r,{touchMultiplier:_,wheelMultiplier:v}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().filter(e=>e instanceof HTMLAnchorElement&&e.href).map(e=>new URL(e.href)),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,n=decodeURIComponent(e.hash);this.scrollTo(n,t);return}}if(this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)){this.reset();return}};onPointerDown=e=>{e.button===1&&this.reset()};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=e=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:r}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:t,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let i=r.type.includes(`touch`),a=r.type.includes(`wheel`);if(i&&this.isIos&&(r.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=r.type===`touchstart`||r.type===`touchmove`;let o=t===0&&n===0;if(this.options.syncTouch&&i&&r.type===`touchstart`&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let s=this.options.gestureOrientation===`vertical`&&n===0||this.options.gestureOrientation===`horizontal`&&t===0;if(o||s)return;let c=r.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let l=this.options.prevent,u=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`;if(c.find(e=>e instanceof HTMLElement&&(typeof l==`function`&&l?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||u===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||u===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||i&&e.hasAttribute?.(`data-lenis-prevent-touch`)||a&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||this.options.allowNestedScroll&&this.hasNestedScroll(e,{deltaX:t,deltaY:n}))))return;if(this.isStopped||this.isLocked){r.cancelable&&r.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&a)){this.isScrolling=`native`,this.animate.stop(),r.lenisStopPropagation=!0;return}let d=n;this.options.gestureOrientation===`both`?d=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation===`horizontal`&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&n>0||this.animatedScroll===this.limit&&n<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let f=i&&this.options.syncTouch,p=i&&r.type===`touchend`;p&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:p?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty(`overflow`);return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty(`overflow`,`clip`);return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=e=>{let t=e-(this.time||e);this.time=e,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(e,{offset:n=0,immediate:r=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:p}={}){if(this.prefersReducedMotion&&(a?r=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this.isLocked)&&!d)return;let m=e,h=n;if(typeof m==`string`&&[`top`,`left`,`start`,`#`].includes(m))m=0;else if(typeof m==`string`&&[`bottom`,`right`,`end`].includes(m))m=this.limit;else{let e=null;if(typeof m==`string`?(e=m.startsWith(`#`)?document.getElementById(m.slice(1)):document.querySelector(m),e||(m===`#top`?m=0:console.warn(`Lenis: Target not found`,m))):m instanceof Element&&(e=m),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();h-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);m=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof m==`number`){if(m+=h,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=m-this.animatedScroll;e>this.limit/2?m-=this.limit:e<-this.limit/2&&(m+=this.limit)}}else m=t(0,m,this.limit);if(m===this.targetScroll){l?.(this),u?.(this);return}if(this.userData=p??{},r){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=m),typeof s==`number`&&typeof c!=`function`?c=f:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,m,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.reset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)?!0:(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};globalThis.Lenis=p,globalThis.Lenis.prototype=p.prototype})();

;
const mapChapters = [
 {id:'eaton', title:'Eaton', image:'joe-sfeir-eaton-internship.jpg', logo:'eaton-logo.svg', wide:[122,40,198], small:[27,16,106]},
 {id:'omron', title:'Omron', image:'joe-sfeir-omron-team-dubai.jpg', logo:'omron-logo.png', wide:[850,56,273], small:[210,32,163]},
 {id:'papers', title:'Projects & papers', image:'faqra-diagram.png', wide:[52,457,308], small:[12,411,170]},
 {id:'fyp', title:'Final year project', image:'pages/fyp-final/1.webp', wide:[923,402,192], small:[243,374,133]},
 {id:'basketball', title:'Basketball', image:'joe-sfeir-tadamon-zouk-rebound.jpg', wide:[465,531,286], small:[55,554,160]},
 {id:'collection', title:'A few more things', wide:[479,794,270], small:[113,728,177]}
];
const wirePaths = {
 wide:['M430 330 Q380 325 268 243','M813 324 Q862 321 972 232',
       'M440 386 Q412 454 286 510','M813 380 Q885 386 983 470',
       'M615 461 Q588 482 600 553','M680 461 C815 547 826 766 676 808'],
 small:['M100 236 Q96 212 87 153','M298 228 Q304 207 298 152',
        'M89 348 Q52 373 84 426','M305 344 Q338 357 320 395',
        'M183 359 C208 430 214 518 164 572','M222 360 C184 430 253 549 273 628 Q300 702 227 743']
};
function mapMarkup(){
 const connectors=Object.entries(wirePaths).map(([layout,curves])=>{
  const viewBox=layout==='wide'?'0 0 1240 860':'0 0 402 774';
  return `<svg class="wires-${layout}" aria-hidden="true" viewBox="${viewBox}"><g fill="none" stroke="var(--blue)" stroke-width="1.4">${curves.map(d=>`<path d="${d}"/>`).join('')}</g></svg>`;
 }).join('');
 const photoLabels={eaton:'Joe Sfeir with the Eaton internship team',omron:'Joe Sfeir with the Omron team in Dubai',basketball:'Joe Sfeir reaching for a rebound for Tadamon Zouk'};
 const nodes=mapChapters.map(({id,title,image,logo,wide,small})=>{
  const coordinates=[...wide,...small].map((v,i)=>['--x','--y','--w','--sx','--sy','--sw'][i]+':'+v+'px').join(';');
  const print=image?`<img class="node-art" src="media/${image}" alt="${photoLabels[id]||''}" style="view-transition-name:${id}">`:'';
  const caption=logo?`<img class="wordmark" src="media/${logo}" alt="${title}">`:title;
  return `<a aria-label="${title}" class="mapnode node-${id}" style="${coordinates}" href="#${id}">${print}${caption}</a>`;
 }).join('');
 return `<div class="viewport" data-lenis-prevent tabindex="0" aria-label="Connected notebook. Drag or use arrow keys to explore."><div class="plane">${connectors}<section class="mapintro"><h1 tabindex="-1">Engineer <span class="skipword">in progress.</span></h1><svg class="handwriting" aria-hidden="true" viewBox="0 0 544 132"><path class="ink-stroke" pathLength="1" d="M1 66C12 60 20 42 21 35C18 30 12 42 10 54C7 71 19 74 31 58" transform="translate(10 0)" style="--delay:0.12s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M24 17l1-2" transform="translate(10 0)" style="--delay:0.44s;--duration:0.12s"/><path class="ink-stroke" pathLength="1" d="M0 65C10 57 16 42 20 34L10 69C22 47 30 30 40 35C51 40 27 69 42 69C49 69 55 62 61 55" transform="translate(39 0)" style="--delay:0.59s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 65C8 58 18 40 22 29C21 52 14 87 8 103C2 112-1 105 4 96C12 82 23 74 31 65" transform="translate(131 0)" style="--delay:0.91s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M16 61C23 37 37 29 44 39C54 54 31 79 21 64C29 75 43 68 58 55" transform="translate(131 0)" style="--delay:1.22s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 65C11 54 20 33 21 28C22 46 39 34 37 43C35 52 27 67 34 69C40 70 45 62 49 57" transform="translate(188 0)" style="--delay:1.54s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 65C12 62 14 39 28 35C47 29 42 58 28 68C11 80 9 54 23 41C31 34 33 46 42 47L53 42" transform="translate(231 0)" style="--delay:1.85s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 65C8 60 15 39 28 35C44 31 40 52 28 64C13 78 10 55 24 42C34 31 44 35 43 39L29 91C19 117-1 120 4 104C10 92 34 84 58 59" transform="translate(281 0)" style="--delay:2.17s;--duration:0.46s"/><path class="ink-stroke" pathLength="1" d="M0 65C11 54 20 33 21 28C22 46 39 34 37 43C35 52 27 67 34 69C40 70 45 62 49 57" transform="translate(338 0)" style="--delay:2.66s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 64C17 60 35 47 33 39C26 25 9 45 12 61C15 81 38 66 49 54" transform="translate(381 0)" style="--delay:2.98s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 65C13 54 25 41 29 31C21 48 46 51 30 67C19 78 10 68 14 65C23 71 39 67 47 57" transform="translate(426 0)" style="--delay:3.29s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M0 65C13 54 25 41 29 31C21 48 46 51 30 67C19 78 10 68 14 65C23 71 39 67 47 57" transform="translate(470 0)" style="--delay:3.60s;--duration:0.28s"/><path class="ink-stroke" pathLength="1" d="M519 68l1-1" style="--delay:3.92s;--duration:.1s"/><path class="ink-stroke" pathLength="1" d="M8 122C140 111 333 121 529 112" style="--delay:4.12s;--duration:.4s;stroke-width:1.6;opacity:.65"/></svg><p><a class="bio-link" href="#about">Joe Sfeir</a> · Electrical &amp; Computer Engineering at <abbr style="text-decoration:none" title="American University of Beirut">AUB</abbr></p><button id="ink-replay">Replay handwriting</button></section>${nodes}</div></div><nav class="mapbar" aria-label="Notebook controls"><button id="less" aria-label="Zoom out">−</button><button id="more" aria-label="Zoom in">+</button><button id="fit">Show all</button></nav>`;
}

;
const mapBreakpoint = matchMedia('(max-width:700px)');
const touchInput = matchMedia('(pointer: coarse)');
let touchMapState;
let mapCamera={x:0,y:0,z:1},mapOpened=false;
function showMap(){
 const narrow=mapBreakpoint.matches;
 const width=narrow?402:1240,height=narrow?774:860;
 const existing=main.querySelector('.viewport');
 if(!existing || existing.dataset.interactive || location.protocol==='file:')mount(mapMarkup());
 main.querySelector('.viewport').dataset.interactive='true';
 document.querySelector('#ink-replay').onclick=()=>{const svg=main.querySelector('.handwriting');svg.replaceWith(svg.cloneNode(true))};
 const vp=main.querySelector('.viewport'),plane=vp.firstChild;
 if(touchInput.matches){
  mapOpened=width;
  bindTouchMap(vp,plane,width,height);
  attachWireMotion(vp,plane);
  return;
 }
 function paint(){const {x,y,z}=mapCamera;plane.style.transform='translate('+vp.clientWidth/2+'px,'+vp.clientHeight/2+'px) scale('+z+') translate('+(-x)+'px,'+(-y)+'px)'}
 let wheelFrame=0,targetX,targetY,previousTime=0;
 function stopPan(){cancelAnimationFrame(wheelFrame);wheelFrame=0;previousTime=0}
 function fit(){stopPan();mapCamera={x:width/2,y:height/2,z:Math.min(vp.clientWidth/width,vp.clientHeight/height,1.2)};paint()}
 function zoom(f){stopPan();mapCamera.z=Math.max(.18,Math.min(1.65,mapCamera.z*f));paint()}
 const clamp=(v,max)=>Math.max(0,Math.min(max,v));
 function pan(x,y){stopPan();mapCamera.x=clamp(mapCamera.x+x,width);mapCamera.y=clamp(mapCamera.y+y,height);paint()}
 function glide(time){
  if(!vp.isConnected){stopPan();return}
  const step=paused||preference.matches?1:1-Math.exp(-(previousTime?time-previousTime:16)/90);
  previousTime=time;
  mapCamera.x+=(targetX-mapCamera.x)*step;mapCamera.y+=(targetY-mapCamera.y)*step;
  if(Math.hypot(targetX-mapCamera.x,targetY-mapCamera.y)<.25){
   mapCamera.x=targetX;mapCamera.y=targetY;stopPan();
  }else wheelFrame=requestAnimationFrame(glide);
  paint();
 }
 if(hostedRoutes && !mapOpened && document.referrer.startsWith(location.origin+'/')){
  try{
   const saved=JSON.parse(sessionStorage.getItem('notebook-camera')||'null');
   if(saved?.width===width && [saved.x,saved.y,saved.z].every(Number.isFinite)){
    mapCamera={x:saved.x,y:saved.y,z:saved.z};mapOpened=width;
   }
  }catch{}
 }
 if(!mapOpened||mapOpened!==width){fit();mapOpened=width}else paint();
 if(hostedRoutes)window.addEventListener('pagehide',()=>{
  try{sessionStorage.setItem('notebook-camera',JSON.stringify({...mapCamera,width:mapOpened}))}catch{}
 },{once:true});
 let drag=null,swallowClick=false;
 vp.ondragstart=e=>e.preventDefault();
 vp.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
  stopPan();swallowClick=false;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,active:false};
 };
 vp.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
  if(!drag.active && Math.hypot(dx,dy)<5)return;
  drag.active=true;vp.classList.add('dragging');vp.setPointerCapture(e.pointerId);
  pan(dx/mapCamera.z,dy/mapCamera.z);drag.x=e.clientX;drag.y=e.clientY;
 };
 function finishDrag(e){
  if(drag?.id!==e.pointerId)return;
  swallowClick=drag.active;drag=null;vp.classList.remove('dragging');
 }
 vp.onpointerup=vp.onpointercancel=vp.onlostpointercapture=finishDrag;
 vp.onpointerleave=e=>{if(!vp.hasPointerCapture(e.pointerId))finishDrag(e)};
 vp.onclick=e=>{if(swallowClick && e.detail){e.preventDefault();swallowClick=false}};
 vp.onwheel=e=>{
  e.preventDefault();
  if(e.ctrlKey){zoom(Math.exp(-e.deltaY*.01));return}
  const unit=e.deltaMode===1?16:e.deltaMode===2?vp.clientHeight:1;
  const dx=(e.shiftKey?(e.deltaX||e.deltaY):e.deltaX)*unit/mapCamera.z;
  const dy=(e.shiftKey?0:e.deltaY)*unit/mapCamera.z;
  if(paused||preference.matches){pan(dx,dy);return}
  targetX=clamp((wheelFrame?targetX:mapCamera.x)+dx,width);
  targetY=clamp((wheelFrame?targetY:mapCamera.y)+dy,height);
  if(!wheelFrame)wheelFrame=requestAnimationFrame(glide);
 };
 attachInkTrail(vp);
 attachWireMotion(vp,plane);
 vp.onkeydown=e=>{const delta={ArrowLeft:[-70,0],ArrowRight:[70,0],ArrowUp:[0,-70],ArrowDown:[0,70]}[e.key];if(delta){e.preventDefault();pan(...delta)}};
 function fullyVisible(a){const box=a.getBoundingClientRect(),view=vp.getBoundingClientRect();return box.left>=view.left && box.right<=view.right && box.top>=view.top && box.bottom<=view.bottom}
 vp.onfocusin=e=>{const a=e.target.closest('.mapnode');if(a && a.matches(":focus-visible") && !fullyVisible(a)){mapCamera.x=a.offsetLeft+a.offsetWidth/2;mapCamera.y=a.offsetTop+a.offsetHeight/2;paint()}};
 document.querySelector('#less').onclick=()=>zoom(.8);document.querySelector('#more').onclick=()=>zoom(1.25);document.querySelector('#fit').onclick=fit;
}


// On touchscreens the browser owns panning, momentum, link activation and pinch zoom.
function bindTouchMap(view,plane,width,height){
 const surface=document.createElement('div');
 surface.className='map-surface';
 view.dataset.touchMap='true';
 view.setAttribute('aria-label','Connected notebook. Tap a chapter or zoom in to explore.');
 view.append(surface);
 surface.append(plane);
 const less=main.querySelector('#less'),more=main.querySelector('#more');
 const maximum=1.8;
 let scale=1,minimum=1,vw=0,vh=0;
 function remember(){
  touchMapState={width,scale,fit:scale===minimum,
   x:(view.scrollLeft+vw/2)/surface.offsetWidth,
   y:(view.scrollTop+vh/2)/surface.offsetHeight};
 }
 function layout(next,x=.5,y=.5){
  vw=view.clientWidth;vh=view.clientHeight;
  minimum=Math.min(vw/width,vh/height,1.2);
  scale=Math.max(minimum,Math.min(next||minimum,maximum));
  const w=Math.max(vw,Math.ceil(width*scale)),h=Math.max(vh,Math.ceil(height*scale));
  surface.style.width=w+'px';surface.style.height=h+'px';
  plane.style.transform='translate('+((w-width*scale)/2)+'px,'+((h-height*scale)/2)+'px) scale('+scale+')';
  view.scrollLeft=w*x-vw/2;view.scrollTop=h*y-vh/2;
  less.disabled=scale===minimum;more.disabled=scale===maximum;
  remember();
 }
 function zoom(factor){remember();layout(scale*factor,touchMapState.x,touchMapState.y)}
 if(hostedRoutes && !touchMapState && document.referrer.startsWith(location.origin+'/')){
  try{touchMapState=JSON.parse(sessionStorage.getItem('touch-map-position'))}catch{}
 }
 const saved=touchMapState;
 if(saved?.width===width && [saved.scale,saved.x,saved.y].every(Number.isFinite)){
  layout(saved.fit?0:saved.scale,saved.x,saved.y);
 }else layout(0);
 view.addEventListener('scroll',remember,{passive:true});
 view.addEventListener('map-resize',()=>{
  if(view.clientWidth===vw && view.clientHeight===vh)return;
  layout(touchMapState.fit?0:scale,touchMapState.x,touchMapState.y);
 });
 less.onclick=()=>zoom(.8);more.onclick=()=>zoom(1.25);
 main.querySelector('#fit').onclick=()=>layout(0);
}
window.addEventListener('pagehide',()=>{
 if(hostedRoutes && main.querySelector('[data-touch-map]')){
  try{sessionStorage.setItem('touch-map-position',JSON.stringify(touchMapState))}catch{}
 }
});
window.addEventListener('resize',()=>{
 const view=main.querySelector('.viewport');
 if(!view)return;
 if(mapOpened!==(mapBreakpoint.matches?402:1240))showMap();
 else if(view.dataset.touchMap)view.dispatchEvent(new Event('map-resize'));
 else main.querySelector('#fit').click();
});
touchInput.addEventListener('change',()=>{if(main.querySelector('.viewport'))showMap();motion()});

function attachInkTrail(viewport){
 const ns='http://www.w3.org/2000/svg';
 const ink=document.createElementNS(ns,'svg'),stroke=document.createElementNS(ns,'path');
 ink.classList.add('cursor-ink');
 ink.setAttribute('aria-hidden','true');
 ink.append(stroke);
 viewport.prepend(ink);

 const lifetime=225, smoothing=12;
 let points=[],frame=0;
 function clear(){
  points=[];cancelAnimationFrame(frame);frame=0;stroke.removeAttribute('d');
 }
 function draw(now){
  if(!viewport.isConnected||paused||preference.matches||!points.length){clear();return}
  const cutoff=now-lifetime,last=points[points.length-1];
  if(last.time<=cutoff){clear();return}
  // Interpolate the disappearing end between samples so it recedes continuously.
  while(points.length>1 && points[1].time<=cutoff)points.shift();
  let start=points[0];
  if(start.time<cutoff && points.length>1){
   const next=points[1],k=(cutoff-start.time)/(next.time-start.time);
   start={x:start.x+(next.x-start.x)*k,y:start.y+(next.y-start.y)*k};
  }
  let d='M'+start.x+' '+start.y;
  for(let i=1;i<points.length-1;i++){
   const a=points[i],b=points[i+1];
   d+=' Q'+a.x+' '+a.y+' '+(a.x+b.x)/2+' '+(a.y+b.y)/2;
  }
  d+=' Q'+last.x+' '+last.y+' '+last.x+' '+last.y;
  stroke.setAttribute('d',d);
  stroke.style.opacity=String(Math.min(1,(last.time-cutoff)/85));
  frame=requestAnimationFrame(draw);
 }
 viewport.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||paused||preference.matches)return;
  const box=viewport.getBoundingClientRect();
  const samples=event.getCoalescedEvents?.();
  for(const sample of samples?.length?samples:[event]){
   const x=sample.clientX-box.left,y=sample.clientY-box.top,time=sample.timeStamp;
   const prev=points[points.length-1];
   if(prev && time<=prev.time)continue;
   if(!prev||time-prev.time>=lifetime){points=[{x,y,time}];continue}
   const k=1-Math.exp(-(time-prev.time)/smoothing);
   points.push({x:prev.x+(x-prev.x)*k,y:prev.y+(y-prev.y)*k,time});
  }
  if(!frame)frame=requestAnimationFrame(draw);
 });
 viewport.addEventListener('pointerleave',clear);
 viewport.addEventListener('pointercancel',clear);
}

// Sample the resting curves once. A broad, slow wave moves each interior
// point along its normal. The envelope keeps the two ends pinned to the paper.
function attachWireMotion(viewport,plane){
 const paths=Array.from(plane.querySelector(mapBreakpoint.matches?'.wires-small':'.wires-wide').querySelectorAll('path'));
 const wires=paths.map((path,index)=>{
  const rest=path.getAttribute('d'), length=path.getTotalLength();
  const count=Math.max(12,Math.ceil(length/12));
  const points=Array.from({length:count+1},(_,i)=>path.getPointAtLength(length*i/count));
  const samples=points.map((p,i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(count,i+1)];
   const dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy),u=i/count;
   const envelope=Math.min(6,length*.038)*Math.sin(Math.PI*u)**2;
   return {x:p.x,y:p.y,nx:-dy/n*envelope,ny:dx/n*envelope,phase:2*Math.PI*u};
  });
  const id=mapChapters[index].id;
  // A fixed, wider hit area keeps a resting pointer from flickering between states.
  const hit=path.cloneNode(false);
  hit.setAttribute('stroke','transparent');hit.setAttribute('stroke-width','24');
  hit.setAttribute('pointer-events','stroke');hit.setAttribute('vector-effect','non-scaling-stroke');
  hit.dataset.wire=id;path.after(hit);path.setAttribute('pointer-events','none');
  plane.querySelector('.node-'+id).dataset.wire=id;
  return {id,path,rest,samples,amount:0,phase:index*1.7,rate:2*Math.PI/(6.8+index*.34)};
 });
 let frame=0,previous=0,clock=0,pointed=null,focused=null;
 const wireAt=el=>el?.closest?.('[data-wire]')?.dataset.wire||null;
 function point(e){pointed=wireAt(e.target)}
 viewport.addEventListener('pointerover',point);
 viewport.addEventListener('pointerdown',point);
 viewport.addEventListener('pointerout',e=>{pointed=wireAt(e.relatedTarget)});
 viewport.addEventListener('pointerup',e=>{if(e.pointerType==='touch')pointed=null});
 viewport.addEventListener('pointercancel',()=>{pointed=null});
 viewport.addEventListener('focusin',e=>{focused=e.target.matches(':focus-visible')?wireAt(e.target):null});
 viewport.addEventListener('focusout',()=>{focused=null});
 function draw(now){
  frame=0;
  if(!viewport.isConnected)return;
  const dt=previous?Math.min(.05,(now-previous)/1000):0;
  previous=now;clock+=dt;
  for(const w of wires){
   const held=w.id===pointed||w.id===focused;
   const target=held?0:1;
   w.amount+=(target-w.amount)*(1-Math.exp(-dt/(held?.10:.52)));
   if(held && w.amount<.015){
    if(w.amount!==0)w.path.setAttribute('d',w.rest);
    w.amount=0;continue;
   }
   const coords=w.samples.map(p=>{
    const v=Math.sin(p.phase-clock*w.rate+w.phase)*w.amount;
    return [p.x+p.nx*v,p.y+p.ny*v];
   });
   let d='M'+coords[0].join(' ');
   for(let i=1;i<coords.length-1;i++){
    const [x,y]=coords[i],[nextX,nextY]=coords[i+1];
    d+=' Q'+x+' '+y+' '+(x+nextX)/2+' '+(y+nextY)/2;
   }
   w.path.setAttribute('d',d+' L'+coords.at(-1).join(' '));
  }
  frame=requestAnimationFrame(draw);
 }
 function sync(){
  cancelAnimationFrame(frame);previous=0;
  if(paused||preference.matches){
   for(const w of wires){w.path.setAttribute('d',w.rest);w.amount=0}
  }else frame=requestAnimationFrame(draw);
 }
 viewport.addEventListener('notebook-motion',sync);
 sync();
}

;
const documentPages = {"control": [[1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683]], "eaton": [[1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839]], "faqra": [[1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683], [1300, 1683]], "laes": [[1300, 1839]], "omron": [[1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839], [1300, 1839]], "fyp-final": [[1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754], [1240, 1754]], "copter": [[1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743], [1347, 1743]]};

;
const socialProfiles = {
 LinkedIn: 'https://www.linkedin.com/in/joe-sfeir/',
 GitHub: 'https://github.com/Joe-Sfeir'
};
const whatsapp = 'https://wa.me/96176300011';
const reports = {
 copter: {title:'EECE 460 Project Report', authors:['Joe Sfeir','Elie Jbeily','Nadim Matta'], file:'projects/aero_pendulum_control_eece460/final_report.pdf', label:'EECE 460 · Course project'},
 faqra: {title:'Feasibility Study of a Photovoltaic and Battery Energy Storage Micro-Grid for Faqra Club, Lebanon', authors:['Joe Sfeir','Elie Jbeily'], file:'media/faqra.pdf', label:'EECE 675 · Feasibility study'},
 control: {title:'Communication and Control in a Grid-Connected PV–Wind–Battery Microgrid', authors:['Joe Sfeir','Elie Jbeily'], file:'media/control.pdf', label:'EECE 675 · Technical paper'},
 laes: {title:'Modeling and Techno-Economic Assessment of Liquid Air Energy Storage for Renewable Energy Integration in Lebanon', authors:['Joe Sfeir','Elie Jbeily'], file:'media/laes.pdf', label:'EECE 499 · Research proposal'},
 fyp: {title:'Acousto-Optic Deflector RF Electronics and Control for Neutral-Atom Quantum Computers', authors:['Fouad John Michael','Joe Sfeir','Elie Jbiely','Hadi Shabani'], file:'media/fyp-final.pdf', label:'Project 89 · Fall 2026 report'}
};
function reportCredit(id) {
 const report=reports[id];
 return '<section class="report-credit"><h2>'+report.title+'</h2><p>'+report.authors.join(', ')+' · American University of Beirut</p></section>';
}

;
const chapters = {eaton:'Eaton',omron:'Omron',papers:'Projects & papers',fyp:'Final year project',basketball:'Basketball',collection:'A few more things'};
const main = document.querySelector('main');
const hostedRoutes = typeof notebookRoutes === 'undefined' ? null : notebookRoutes;
function routeURL(id) {
 if(!hostedRoutes)return '#'+id;
 let path=hostedRoutes[id]||'/';
 if(id.startsWith('request-'))path=hostedRoutes.contact+'#'+id;
 if(location.protocol==='file:')return path.replace(/^([^#]+)/,route=>notebookFiles[route]||route).replace(/^\/(?=#|$)/,'index.html').replace(/^\//,'');
 return path;
}
function rewriteLinks(markup) {
 return markup.replace(/href="#([a-z-]+)"/g, (attr,id)=>id==='main'?attr:'href="'+routeURL(id)+'"');
}
function mount(markup){if(hostedRoutes)markup=rewriteLinks(markup);main.innerHTML=markup}
function documentPreview(file, title, original = `media/${file}.pdf`) {
 const pages = documentPages[file];
 const images = pages.map(([width, height], i) =>
  `<img loading="${i === 0 ? 'eager' : 'lazy'}" width="${width}" height="${height}" src="media/pages/${file}/${i+1}.webp" alt="${title}, page ${i+1} of ${pages.length}">`
 ).join('');
 const reader = `<div class="paper-reader" data-lenis-prevent tabindex="0" role="region" aria-label="${title}, scrollable document"><div class="reader-pages">${images}</div></div>`;
 return `<section class="document"><h3>${title}</h3>${reader}<div class="doc-tools"><span>${pages.length} ${pages.length === 1 ? 'page' : 'pages'}</span><button type="button" data-zoom aria-pressed="false">Enlarge text</button><a href="${original}" target="_blank" rel="noopener">Open original PDF <span class="ink-arrow arrow-out" aria-hidden="true"></span></a></div></section>`;
}
const photo = (file,caption,portal='') => '<figure><img '+(portal?'style="view-transition-name:'+portal+'" ':'')+'src="media/'+file+'" alt="'+caption+'"><figcaption>'+caption+'</figcaption></figure>';
const back = '<a class="back" href="#home"><span class="ink-arrow arrow-back" aria-hidden="true"></span> Back to the notebook</a>';
const row = (id,label) => '<a class="row" href="#'+id+'">'+label+'</a>';
const lead=(place,title,description,media='')=>back+'<div class="hero"><section><small>'+place+'</small><h1 tabindex="-1">'+title+'</h1><p>'+description+'</p></section>'+media+'</div>';
const story=(title,content)=>'<section class="story"><h2>'+title+'</h2>'+content+'</section>';
function eaton(){
 return lead('December 2025 – January 2026','Eaton','I designed and simulated an automatic transfer and load-management system for the Eaton XC-204 PLC.',photo('joe-sfeir-eaton-internship.jpg','Joe Sfeir with the Eaton internship team.','eaton'))+story('One utility feed. Two generators.','<p>When the utility supply fails, the controller has to choose a backup generator. I used a power meter over Modbus RTU to inform that decision, then programmed the transfer sequence in CODESYS. The two generators were rated at 100 and 200 kVA.</p>'+photo('hmi.png','CODESYS simulation from my final project report, showing a utility failure.')+'<p>In this test, the controller selected Generator 1 based on the load, synchronized it, and closed the breaker. The visualization let me inspect the sequence and the resulting source state.</p><div class="links">'+documentPreview('eaton','Eaton project report')+'</div>')+requestLink('eaton')+row('omron','Next field note · Omron');
}
function omron(){
 return lead('Dubai · 18 May – 31 July 2026','Omron','During ten weeks with Omron Industrial Automation, I worked on SCARA robotics, PLC and sensor integration, and vision-guided tracking.',photo('joe-sfeir-omron-scara-robot.jpg','Joe Sfeir with the SCARA robot in the Omron automation lab in Dubai.','omron'))+story('Following a moving part','<p>I moved from simulated robot motion to physical sensors and pick-and-place work. Vision-guided tracking introduced another constraint: the robot had to coordinate its movement with the part it was following. A separate inspection exercise combined a variable-frequency drive with a fast-spinning object.</p><video controls preload="none" poster="media/joe-sfeir-omron-scara-robot.jpg" aria-label="Omron final internship presentation"><source src="media/omron.mp4" type="video/mp4"></video><figcaption>My narrated final internship presentation.</figcaption><div class="links">'+documentPreview('omron','Omron internship report')+requestLink('omron')+'</div>');
}
const papers={
 copter:['1-DOF copter','Control systems · EECE 460','How do you hold a propeller-driven arm at a chosen angle? Elie Jbeily, Nadim Matta and I modeled the arm, identified its response and tested two controllers on the hardware.','Our lag–lead compensator looked promising in simulation. On the rig, sensor noise made it slower to recover from disturbances. We selected a filtered PID controller for the final design.'],
 faqra:['Faqra Club microgrid','Feasibility study · EECE 675','How much solar and battery storage would a Lebanese ski resort need to carry it through a busy winter week? Elie Jbeily and I modeled a year at Faqra Club, where the public feeder averaged 8.1 hours of supply per day.'],
 control:['Communication & control','Technical paper · EECE 675','How current does a battery measurement need to be before a supervisory controller can trust it? Our paper examines a published grid-connected PV–wind–battery system.','We compared communication options and used a measurement-age model to bound changes in state of charge between updates.'],
 laes:['Liquid air energy storage','Research proposal · Spring 2027','Elie Jbeily and I proposed studying liquid air energy storage for renewable integration in Lebanon under Prof. Sami Karaki.','The proposed work asks how system design and operating conditions affect the technology’s performance and cost.']
};
function faqraStudy(){
 const [title,label,intro]=papers.faqra;
 return lead(label,title,intro)+
  story('Estimating demand without meter readings','<p>We had hourly records for the Faqra feeder, but no meter readings from the club itself. We built the demand profile from 12 groups of loads, including chalets, ski lifts, road lighting and water pumps. We varied occupancy and equipment use across low, base and high demand scenarios, then matched demand and supply for each of the year’s 8,760 hours.</p>')+
  story('Why keep the diesel generators?','<p>December through March accounted for 46% of annual demand and only 22% of the available solar energy. In our summer simulation, solar charged the battery by midday and the battery carried the load overnight. On busy ski days, the generators supplied much of the load during grid outages.</p>'+
   '<figure class="dispatch-figure"><img src="media/faqra-winter-summer-dispatch.png" width="1036" height="964" loading="lazy" alt="Two hourly dispatch charts. Diesel fills gaps in the January ski week. In August, daytime solar charges the battery for overnight demand."><figcaption>Figure 7 from our report. Shading marks grid outages. Battery charging appears below zero. Joe Sfeir and Elie Jbeily.</figcaption></figure>')+
  story('What the model predicts','<p>The base case paired 976 kWp of solar with a 2,623 kWh battery and kept the existing generators as backup. It served every modeled hour and cut annualized cost from $498,890 to $299,859, a 39.9% saving against grid and diesel alone.</p><p>Fuel price changed what we would build. At $0.60 per litre of diesel, the least-cost design shrank to 491 kWp of solar and 726 kWh of storage. Metered demand and the actual generators’ operating limits would be important checks before an investment decision.</p>')+
  reportCredit('faqra')+documentPreview('faqra',title)+row('papers','All projects & papers');
}
function paper(id){
 if(id==='faqra')return faqraStudy();
 if(id==='copter')return lead(papers.copter[1],papers.copter[0],papers.copter[2],photo('copter-diagram.webp','The arm, counterweight and thrust force from our free-body diagram.'))+
 story('From simulation to the rig','<p>'+papers.copter[3]+'</p>')+reportCredit(id)+documentPreview('copter','EECE 460 final report','projects/aero_pendulum_control_eece460/final_report.pdf')+row('papers','All projects & papers');
 const [title,label,intro,body]=papers[id];return lead(label,title,intro)+story(id==='laes'?'Research question':'Inside the report','<p>'+body+'</p>'+reportCredit(id)+documentPreview(id,title))+row('papers','All projects & papers')}
function finalYearProject(){
 const clip='<figure class="bench-loop"><video muted loop playsinline preload="metadata" poster="media/fyp-demo-cover.png" aria-label="Final year project demonstration"><source src="media/fyp-demo.mp4" type="video/mp4"></video><figcaption><button type="button" data-loop>Play clip</button><button type="button" data-expand>Enlarge demo</button></figcaption></figure><dialog class="demo-dialog" aria-label="Enlarged project demonstration"></dialog>';
 return back+'<section class="fyp-lead"><small>Project 89 · AUB</small><h1 tabindex="-1">RF electronics for neutral-atom quantum computers</h1>'+clip+'<p>How do you move an optical tweezer with a radio signal? Our team is designing the electronics that drive an acousto-optic deflector. Unwanted frequencies in that signal can create unwanted traps.</p></section>'
  + reportCredit('fyp')+documentPreview('fyp-final','Fall 2026 final report');
}
function projectsPage(){
 const feature=(id,figure,desc)=>`<a class="work-print" href="#${id}"><div class="work-figure"><img src="media/${figure}" alt=""></div><small>${papers[id][1]}</small><h2>${papers[id][0]}</h2><p>${desc}</p></a>`;
 return back+'<section class="workbench"><h1 tabindex="-1">Projects &amp; papers</h1><div class="work-pair">'+
 feature('copter','copter-diagram.webp','Modeling a propeller-driven arm and tuning its pitch controller on the rig.')+
 feature('faqra','faqra-diagram.png','Sizing solar generation and battery storage for a club with intermittent grid power.')+
 '</div><h2 class="shelf-title">Papers &amp; proposals</h2>'+['control','laes'].map(id=>`<a class="shelf-row" href="#${id}"><span>${papers[id][0]}</span><small>${papers[id][1]}</small></a>`).join('')+'</section>';
}
function collection(){
 return back+`<section class="workbench"><h1 tabindex="-1">A few more things</h1><div class="extras">
 <section class="placement"><img class="placement-photo" src="media/pdp.jpg" alt="Joe with the team at Pierre Dammous &amp; Partners"><small>Electrical design internship · Four weeks</small><h2><img class="placement-logo" src="media/pdp-logo.png" alt="Pierre Dammous &amp; Partners, Engineering Consultants"></h2><p>I used CIBSE lighting guidance for DIALux studies and helped prepare small-power, low-current and earthing drawings, plus submissions to local authorities.</p>${requestLink('pdp','Request certificate')}</section>
 <section class="tool-shelf"><h2 class="shelf-title">Software &amp; web</h2>${[
 ['Spline','Web design for gyms, shops, Pilates studios and dental practices. <a href="https://spline.e19company.com/">Visit Spline <span class="ink-arrow arrow-out" aria-hidden="true"></span></a>'],
 ['TechniFLOW','Extract components from electrical drawings, review matches and prices, and prepare an offer.'],
 ['TechniDAQ','View and monitor industrial signals with a data acquisition tool.']
 ].map(([name,desc])=>'<details><summary>'+name+'</summary><p>'+desc+'</p></details>').join('')}
 <h2 class="shelf-title">Project archive</h2><p>Earlier work in power electronics, building systems and VLSI.</p>${hostedRoutes ? '<ul><li><a href="projects/power_electronics_eece473/assignment_converter_design.pdf">Power converter design · EECE 473</a></li><li><a href="projects/building_management_systems_eece475/world_bank_project.pdf">Building management systems · EECE 475</a></li><li><a href="projects/vlsi_design_eece412/project_report.pdf">VLSI design report · EECE 412</a></li><li><a href="projects/grand_decoder/321_Project_Report_Final.pdf">GRAND decoder project report · EECE 321</a></li></ul>' : ''}<a href="https://github.com/Joe-Sfeir/portfolio/tree/main/projects">Browse the archive <span class="ink-arrow arrow-out" aria-hidden="true"></span></a>
 <h2 class="shelf-title">Documents by request</h2><div class="doc-requests">${requestLink('cv')}${requestLink('certificates')}${requestLink('sop','Request my statement of purpose')}</div></section></div></section>`;
}
const courtPhotos = [
 ['joe-sfeir-tadamon-zouk-rebound','Joe Sfeir reaching for a rebound in Tadamon Zouk’s white number 73 jersey.'],
 ['court-jersey','Joe Sfeir in his red number 73 jersey alongside Tadamon Zouk teammates.'],
 ['court-overhead','Joe Sfeir holding the ball overhead against a defender in red.'],
 ['team-huddle','Tadamon Zouk players gathered shoulder to shoulder on court.'],
 ['court-sideline','Joe Sfeir on the sideline in Tadamon Zouk’s white jersey.'],
 ['court-white','Tadamon Zouk players lined up in white in front of the blue stands.'],
 ['joe-sfeir-tadamon-zouk-court-portrait','Joe Sfeir courtside in his red Tadamon Zouk jersey.'],
 ['court-timeout','Tadamon Zouk players bringing hands together around Joe Sfeir, number 73.']
];
let frame=0;
const printNumber=n=>String(n+1).padStart(2,'0');
function court(){
 const photos=courtPhotos.map(([file,description],i)=>
  `<img ${i===frame?'id="court-image"':'loading="lazy"'} src="media/${file}.jpg" alt="${description}">`
 ).join('');
 return back+`<section class="season" aria-label="Basketball season album">
 <div class="season-intro"><p class="season-tag">Basketball · Summer 2025</p><h1 tabindex="-1">Number <span>73</span></h1><p class="season-note">One season with Tadamon Zouk in Lebanon’s second division, alongside my engineering studies at AUB.</p><p class="season-sign">Joe Sfeir</p></div>
 <section class="season-album" aria-label="Basketball photographs"><div class="court-lines" aria-hidden="true"></div>
 <div class="album-head"><span>Tadamon Zouk</span><span>Season album</span></div>
 <div class="album-stage"><button class="court-print" data-step="1" type="button" aria-label="Show next basketball photo">${photos}</button></div>
 <div class="album-nav"><button data-step="-1" type="button" aria-label="Previous photo"><span class="ink-arrow arrow-back" aria-hidden="true"></span></button><div aria-live="polite"><small id="court-count">${printNumber(frame)} / ${printNumber(courtPhotos.length-1)}</small></div><button data-step="1" type="button" aria-label="Next photo"><span class="ink-arrow arrow-forward" aria-hidden="true"></span></button></div></section>
 </section>`;
}
function selectCourtPhoto(index){
 frame=(index+courtPhotos.length)%courtPhotos.length;
 const photos=main.querySelectorAll('.court-print img');
 main.querySelector('#court-image').removeAttribute('id');
 const image=photos[frame];
 image.id='court-image';
 main.querySelector('#court-count').textContent=printNumber(frame)+' / '+printNumber(courtPhotos.length-1);
 if(!paused&&!preference.matches)image.animate([{opacity:.65},{opacity:1}],{duration:180});
}
let photoTouch=null,skipPhotoClick=false;
main.addEventListener('pointerdown',event=>{
 if(event.pointerType!=='touch')return;
 skipPhotoClick=false;
 photoTouch=event.isPrimary && event.target.closest('.court-print')
  ? {id:event.pointerId,x:event.clientX,y:event.clientY}:null;
});
main.addEventListener('pointercancel',()=>{photoTouch=null});
main.addEventListener('pointerup',event=>{
 if(photoTouch?.id!==event.pointerId)return;
 const dx=event.clientX-photoTouch.x,dy=event.clientY-photoTouch.y;
 photoTouch=null;
 if(Math.abs(dx)<35 || Math.abs(dx)<Math.abs(dy)*1.4)return;
 selectCourtPhoto(frame+(dx<0?1:-1));
 skipPhotoClick=true;
});
main.addEventListener('click',event=>{
 if(skipPhotoClick && event.detail && event.target.closest('.court-print')){
  event.stopPropagation();skipPhotoClick=false;
 }
});
main.addEventListener('keydown',e=>{
 if(!e.target.closest('.season-album')||!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();selectCourtPhoto(frame+(e.key==='ArrowRight'?1:-1));
});
const contactTopics = {
 contact:'General message', sop:'Statement of purpose', cv:'CV', certificates:'Certificates', eaton:'Eaton experience letter', omron:'Omron internship certificate', pdp:'Pierre Dammous & Partners internship certificate'
};
const inbox='joesfeir007@gmail.com';
function requestLink(topic, linkText){
 const label = topic==='certificates'?'Request certificates':topic==='cv'?'Request my CV':'Request the '+contactTopics[topic];
 return '<a class="request-link" href="#request-'+topic+'">'+(linkText||label)+'</a>';
}
function aboutPage(){
 return back+`<section class="workbench about-spread"><h1 tabindex="-1">About Joe Sfeir</h1><div class="about-copy"><p>I learned to draw schematics and assemble distribution boards in my father’s workshop in Lebanon. At the American University of Beirut (AUB), I study electrical and computer engineering. Working on generator controls and a hospital panel made me curious about what happens beyond the panel, across the grid.</p><p>That question led me to <a href="#faqra">model solar and battery storage for Faqra Club</a> and <a href="#laes">propose studying liquid air energy storage in Lebanon</a>. I want to understand how to make electricity more reliable at home.</p>${requestLink('sop','Request my statement of purpose')}</div>
 <div class="about-keepsake"><a href="#basketball" class="portrait-print"><img src="media/joe-sfeir-tadamon-zouk-court-portrait.jpg" width="1280" height="853" alt="Joe Sfeir courtside in his red Tadamon Zouk jersey."><span>Tadamon Zouk · #73</span></a><figure class="team-print">
  <img src="media/joe-sfeir-fyp-team-aub.webp" width="960" height="1280" alt="Joe Sfeir and his final-year project team outside AUB’s Ray R. Irani Oxy Engineering Complex.">
  <figcaption>Our final-year project team</figcaption>
 </figure><img class="aub-card" src="media/american-university-of-beirut.png" width="600" height="445" alt="American University of Beirut"></div></section>`;
}
function contactPage(initial='contact'){
 return back+`<section class="correspondence">
 <div><h1 tabindex="-1">Contact me</h1><p><a href="#about">About Joe Sfeir</a></p><p>Have a project or an opportunity in mind? Send me a note here, or email <a href="mailto:${inbox}">${inbox}</a>.</p><p><a href="${whatsapp}">WhatsApp · +961 76 300 011</a></p><nav class="social-profiles" aria-label="Joe Sfeir’s profiles">${Object.entries(socialProfiles).map(([name,url])=>'<a rel="me" href="'+url+'">'+name+'</a>').join('')}</nav></div>
 <form id="contact-form">
 <label>What’s this about?<select name="topic">${Object.entries(contactTopics).map(([key,label])=>`<option value="${key}" ${initial===key?'selected':''}>${label}</option>`).join('')}</select></label>
 <label>Your email<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
 <fieldset id="request-fields" ${initial==='contact'?'hidden disabled':''}><label>Phone number<input name="phone" type="tel" autocomplete="tel" required maxlength="40"></label>
 <label>Where do you work?<input name="workplace" autocomplete="organization" placeholder="Company, school or self-employed" required maxlength="140"></label></fieldset>
 <label><span data-message-label>Message${initial==='contact'?'':' (optional)'}</span><textarea name="message" rows="3" maxlength="1500" ${initial==='contact'?'required':''}></textarea></label>
 <button type="submit">${location.protocol==='file:'?'Prepare email':'Send message'}</button><p class="send-status" role="status"></p>
 <div id="email-draft" hidden role="region" aria-label="Prepared email"><p>Send this draft to <strong>${inbox}</strong> using your email app, or copy it into webmail.</p><textarea readonly rows="6" aria-label="Prepared email text"></textarea><a class="request-link" data-compose>Open email app</a></div>
 </form>
 <section class="sent-note" aria-labelledby="sent-heading" hidden>
 <span class="sent-check" aria-hidden="true">✓</span>
 <h2 id="sent-heading" tabindex="-1">Message sent</h2>
 <p>Thanks for reaching out. I can reply to <strong data-reply-address></strong>.</p>
 <button type="button" data-write-again>Write another message</button>
 </section></section>`;
}
main.addEventListener('input',event=>{
 const form=event.target.closest('#contact-form');
 if(!form||event.target.readOnly)return;
 form.querySelector('#email-draft').hidden=true;
 form.querySelector('.send-status').textContent='';
 delete form.dataset.requestId;
 event.target.setCustomValidity('');
 if(event.target.name==='topic'){
  const general=event.target.value==='contact',fields=form.querySelector('fieldset');
  fields.hidden=fields.disabled=general;
  form.elements.message.required=general;
  form.querySelector('[data-message-label]').textContent=general?'Message':'Message (optional)';
 }
});
main.addEventListener('submit',async event=>{
 const form=event.target;
 if(form.id!=='contact-form')return;
 event.preventDefault();
 const {topic,email,phone,workplace,message}=form.elements;
 const request=topic.value!=='contact';
 for(const field of request?[phone,workplace]:[message]){
  if(!field.value.trim()||(field===phone&&!/\d/.test(field.value))){
   field.setCustomValidity(field===phone?'Enter your phone number.':'Please fill in this field.');
   field.reportValidity();return;
  }
 }
 const subject='[Joe Sfeir Portfolio] '+(request?contactTopics[topic.value]+' request':'New message');
 const body=[request?'Hi Joe, I’d like to request your '+contactTopics[topic.value]+'.':'Hi Joe,',
  message.value.trim(),'Reply email: '+email.value.trim(),
  ...(request?['Phone: '+phone.value.trim(),'Workplace: '+workplace.value.trim()]:[])].filter(Boolean).join('\r\n\r\n');
 const draft=form.querySelector('#email-draft');
 draft.querySelector('textarea').value='Subject: '+subject+'\n\n'+body;
 const compose=draft.querySelector('[data-compose]');
 compose.href='mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 if(location.protocol==='file:'){draft.hidden=false;compose.focus();return}
 const button=form.querySelector('[type=submit]'),status=form.querySelector('.send-status');
 if(button.disabled)return;
 const payload={topic:topic.value,email:email.value.trim(),message:message.value.trim(),
  phone:request?phone.value.trim():'',workplace:request?workplace.value.trim():'',
  requestId:form.dataset.requestId ||= crypto.randomUUID()};
 const controls=Array.from(form.elements).filter(el=>!el.disabled);
 controls.forEach(el=>el.disabled=true);button.textContent='Sending…';
 try{
  const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(18000)});
  if(!response.ok||!(await response.json()).sent)throw Error('Delivery unavailable');
  if(!form.isConnected)return;
  const note=form.parentElement.querySelector('.sent-note');
  const heading=note.querySelector('h2');
  heading.textContent=request?'Request sent':'Message sent';
  note.querySelector('[data-reply-address]').textContent=payload.email;
  draft.hidden=true;form.reset();delete form.dataset.requestId;
  form.hidden=true;note.hidden=false;heading.focus();
  note.querySelector('[data-write-again]').onclick=()=>{
   note.hidden=true;form.hidden=false;status.textContent='';
   topic.focus();
  };
 }catch{
  status.textContent='Delivery could not be confirmed. Try again or send the draft below.';
  draft.hidden=false;
 }finally{
  controls.forEach(el=>el.disabled=false);
  const general=topic.value==='contact',fields=form.querySelector('fieldset');
  fields.hidden=fields.disabled=general;message.required=general;
  form.querySelector('[data-message-label]').textContent=general?'Message':'Message (optional)';
  button.textContent='Send message';
 }
});
const pages={about:aboutPage,contact:contactPage,...Object.fromEntries(Object.keys(contactTopics).filter(key=>key!=='contact').map(key=>['request-'+key,()=>contactPage(key)])),map:()=>'',home:mapMarkup,fyp:finalYearProject,eaton,omron,collection,basketball:court,papers:projectsPage};

;
let route='',smooth,paused=localStorage.getItem('notes-motion')==='off',homeScroll=0,origin='',epoch=0;
const preference=matchMedia('(prefers-reduced-motion: reduce)');
function syncBenchLoop(off){
 const clip=main.querySelector('.bench-loop video');
 if(!clip)return;
 const button=main.querySelector('[data-loop]');
 const update=()=>{button.textContent=clip.paused?'Play clip':'Pause clip'};
 const figure=clip.closest('figure'), dialog=main.querySelector('.demo-dialog');
 const expand=figure.querySelector('[data-expand]');
 if(!expand.onclick){
  const holder=figure.parentNode, next=figure.nextSibling;
  const move=(parent,before=null)=>{
   const playing=!clip.paused;
   parent.insertBefore(figure,before);
   if(playing)clip.play().catch(update);
  };
  expand.onclick=()=>{
   if(dialog.open){dialog.close();return}
   dialog.showModal();move(dialog);expand.textContent='Close demo';expand.focus();
  };
  dialog.onclose=()=>{move(holder,next);expand.textContent='Enlarge demo';expand.focus()};
 }
 clip.onplay=clip.onpause=update;
 const play=()=>{clip.muted=true;clip.play().catch(update)};
 button.onclick=()=>{if(clip.paused)play();else clip.pause()};
 if(off)clip.pause();else play();
 update();
}
let readerScrolls=[];
function stopScrolling(){
 smooth?.destroy();smooth=null;
 readerScrolls.forEach(reader=>reader.destroy());readerScrolls=[];
}
// At phone sizes a report reads in the same scroll as the rest of the chapter.
function configureTouchReaders(){
 for(const reader of main.querySelectorAll('.paper-reader')){
  const tools=reader.parentElement.querySelector('.doc-tools');
  const zoom=tools.querySelector('[data-zoom]');
  let toggle=tools.querySelector('.reader-toggle');
  if(!touchInput.matches){
   reader.classList.remove('inline-report','report-open');
   toggle?.remove();zoom.hidden=false;
   continue;
  }
  if(reader.classList.contains('inline-report'))continue;
  reader.classList.add('inline-report');
  reader.classList.remove('enlarged');
  zoom.hidden=true;zoom.textContent='Enlarge text';zoom.setAttribute('aria-pressed','false');
  const count=reader.querySelectorAll('img').length;
  if(count<2)continue;
  toggle=document.createElement('button');
  toggle.type='button';toggle.className='reader-toggle';
  toggle.textContent='Read all '+count+' pages';
  toggle.setAttribute('aria-expanded','false');
  toggle.onclick=()=>{
   const open=reader.classList.toggle('report-open');
   toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'Back to first page':'Read all '+count+' pages';
   const dest=open?reader.querySelector('img:nth-child(2)'):reader;
   dest.scrollIntoView({block:'start',behavior:'instant'});
  };
  tools.prepend(toggle);
 }
}
function motion(){
 stopScrolling();
 configureTouchReaders();
 const off=paused||preference.matches;
 main.querySelector('.viewport')?.dispatchEvent(new Event('notebook-motion'));
 syncBenchLoop(off);document.documentElement.classList.toggle('paused',off);
 const button=document.querySelector('#motion');
 button.disabled=preference.matches;button.textContent=preference.matches?'Reduced motion':paused?'Resume motion':'Pause motion';
 if(off||touchInput.matches||!window.Lenis)return;
 const options={autoRaf:true,smoothWheel:true,syncTouch:false,lerp:.1};
 smooth=new Lenis({...options,prevent:node=>node.tagName==='DIALOG'});
 for(const wrapper of main.querySelectorAll('.paper-reader')){
  readerScrolls.push(new Lenis({...options,wrapper,content:wrapper.firstElementChild}));
 }
}
document.querySelector('#motion').onclick=()=>{paused=!paused;localStorage.setItem('notes-motion',paused?'off':'on');motion()};preference.onchange=motion;
document.addEventListener('click', event => {
 const link = event.target.closest('a');
 if((route==='home'||route==='map') && link) origin=link.getAttribute('href');
 const step=event.target.closest('[data-step]');
 if(step)selectCourtPhoto(frame+Number(step.dataset.step));
 const zoom=event.target.closest('[data-zoom]');
 if(zoom) {
  const reader=zoom.closest('.document').querySelector('.paper-reader');
  const enlarged=reader.classList.toggle('enlarged');
  zoom.textContent=enlarged?'Fit to width':'Enlarge text';
  zoom.setAttribute('aria-pressed',String(enlarged));
 }
});
function render(){
 const fragment=location.hash.slice(1);
 const published=document.body.dataset.chapter||'home';
 const legacy=hostedRoutes && (Object.hasOwn(hostedRoutes,fragment)||fragment==='map'||fragment.startsWith('request-')&&published!=='contact');
 if(legacy){location.replace(routeURL(fragment));return}
 const formVariant=published==='contact' && fragment.startsWith('request-') && Object.hasOwn(pages,fragment);
 let id=fragment||'home';
 if(hostedRoutes && !formVariant)id=published;
 const next=Object.hasOwn(pages,id)||Object.hasOwn(papers,id)?id:'home';
 if(next===route)return;
 const prev=route,serial=++epoch;if(prev==='home')homeScroll=scrollY;
 stopScrolling();
 function paint(){if(serial!==epoch)return;route=next;document.body.classList.toggle('on-court',next==='basketball');if(next==='map'||next==='home')showMap();else if(!hostedRoutes||prev||next!==published||location.protocol==='file:')mount(Object.hasOwn(pages,next)?pages[next]():paper(next));if(!hostedRoutes)document.title=['home','map'].includes(next)?'Joe Sfeir · Portfolio':(chapters[next]||papers[next]?.[0]||(next==='contact'||next.startsWith('request-')?'Contact me':'Portfolio'))+' · Joe Sfeir · Portfolio';scrollTo(0,next==='home'?homeScroll:0);motion();if(prev==='map'&&next!=='home'&&main.querySelector('.back')){main.querySelector('.back').href='#map'}if(prev){const focus=next==='home'?[...main.querySelectorAll('a')].find(a=>a.getAttribute('href')===origin):main.querySelector('h1');(focus||main).focus({preventScroll:true})}}
 if(prev&&document.startViewTransition&&!paused&&!preference.matches)document.startViewTransition(paint);else paint();
}
if(hostedRoutes && location.protocol==='file:'){
 document.querySelector('.brand').href=routeURL('home');
 document.querySelector('.contact-link').href=routeURL('contact');
}
window.addEventListener('hashchange',render);
render();
if(hostedRoutes && route==='home' && document.referrer.startsWith(location.origin+'/')){
 const fromPath=new URL(document.referrer).pathname;
 for(const a of main.querySelectorAll('.mapnode,.bio-link')){
  if(a.pathname===fromPath){a.focus({preventScroll:true});break}
 }
}

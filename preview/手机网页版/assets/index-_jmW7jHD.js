var Ji=Object.defineProperty;var to=(s,t,e)=>t in s?Ji(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var pe=(s,t,e)=>to(s,typeof t!="symbol"?t+"":t,e);import{C as eo,V as A,M as ie,T as ee,Q as _s,S as Hs,a as G,R as so,P as Ri,b as Ae,c as ft,O as io,B as ut,F as Et,d as K,U as Ye,W as Ge,H as Ne,N as oo,e as ao,f as q,A as ht,g as Jt,h as ro,i as no,j as fo,L as lo,k as ho,l as co,m as ki,n as uo,o as po,D as ys,p as Y,q as Pe,r as mo,s as Lt,G as xt,t as qe,u as Pt,I as wt,v as Rs,w as ne,x as Ys,y as ke,z as go,E as ws,J as qs,K as Re,X as Ms,Y as vo,Z as Tt,_ as bo,$ as _o,a0 as yo,a1 as wo,a2 as Ve,a3 as Mo,a4 as xo,a5 as Ei,a6 as Co,a7 as Po,a8 as zi,a9 as So,aa as To,ab as Ao,ac as Ro,ad as Ws,ae as ko}from"./three-Bml2fj4e.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const h of a.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&i(h)}).observe(document,{childList:!0,subtree:!0});function e(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(o){if(o.ep)return;o.ep=!0;const a=e(o);fetch(o.href,a)}})();class Eo{constructor(t){this.value=t.slice(),this.target=t,this.velocity=t.map(()=>0),this.moving=!1}select(t){this.target=t,this.moving=!0}advance(t,e){if(!this.moving)return this.value;const i=22,o=e?0:Math.exp(-i*t);this.moving=!1;for(let a=0;a<this.value.length;a++){const h=this.value[a]-this.target[a],n=this.velocity[a],c=n+i*h,f=(h+c*t)*o;this.velocity[a]=(n-i*c*t)*o,this.value[a]=this.target[a]+f,(Math.abs(f)>.002||Math.abs(this.velocity[a])>.05)&&(this.moving=!0)}return this.moving||(this.value.splice(0,this.value.length,...this.target),this.velocity.fill(0)),this.value}}class zo{constructor(){pe(this,"next",0);pe(this,"fps",0)}due(t,e){const i=1e3/e;return(e!==this.fps||t-this.next>i)&&(this.next=t),this.fps=e,t+.6<this.next?!1:(this.next+=i,!0)}}const Xs={type:"change"},ks={type:"start"},Di={type:"end"},Ie=new so,Zs=new Ri,Do=Math.cos(70*Ae.DEG2RAD),J=new A,dt=2*Math.PI,V={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},os=1e-6;class Io extends eo{constructor(t,e=null){super(t,e),this.state=V.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ie.ROTATE,MIDDLE:ie.DOLLY,RIGHT:ie.PAN},this.touches={ONE:ee.ROTATE,TWO:ee.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new _s,this._lastTargetPosition=new A,this._quat=new _s().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hs,this._sphericalDelta=new Hs,this._scale=1,this._panOffset=new A,this._rotateStart=new G,this._rotateEnd=new G,this._rotateDelta=new G,this._panStart=new G,this._panEnd=new G,this._panDelta=new G,this._dollyStart=new G,this._dollyEnd=new G,this._dollyDelta=new G,this._dollyDirection=new A,this._mouse=new G,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lo.bind(this),this._onPointerDown=Uo.bind(this),this._onPointerUp=Fo.bind(this),this._onContextMenu=Ho.bind(this),this._onMouseWheel=Go.bind(this),this._onKeyDown=No.bind(this),this._onTouchStart=Vo.bind(this),this._onTouchMove=jo.bind(this),this._onMouseDown=Oo.bind(this),this._onMouseMove=Bo.bind(this),this._interceptControlDown=Yo.bind(this),this._interceptControlUp=qo.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xs),this.update(),this.state=V.NONE}update(t=null){const e=this.object.position;J.copy(e).sub(this.target),J.applyQuaternion(this._quat),this._spherical.setFromVector3(J),this.autoRotate&&this.state===V.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=dt:i>Math.PI&&(i-=dt),o<-Math.PI?o+=dt:o>Math.PI&&(o-=dt),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=h!=this._spherical.radius}if(J.setFromSpherical(this._spherical),J.applyQuaternion(this._quatInverse),e.copy(this.target).add(J),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const n=J.length();h=this._clampDistance(n*this._scale);const c=n-h;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const n=new A(this._mouse.x,this._mouse.y,0);n.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const f=new A(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(n),this.object.updateMatrixWorld(),h=J.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Ie.origin.copy(this.object.position),Ie.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ie.direction))<Do?this.object.lookAt(this.target):(Zs.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ie.intersectPlane(Zs,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>os||8*(1-this._lastQuaternion.dot(this.object.quaternion))>os||this._lastTargetPosition.distanceToSquared(this.target)>os?(this.dispatchEvent(Xs),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?dt/60*this.autoRotateSpeed*t:dt/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){J.setFromMatrixColumn(e,0),J.multiplyScalar(-t),this._panOffset.add(J)}_panUp(t,e){this.screenSpacePanning===!0?J.setFromMatrixColumn(e,1):(J.setFromMatrixColumn(e,0),J.crossVectors(this.object.up,J)),J.multiplyScalar(t),this._panOffset.add(J)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;J.copy(o).sub(this.target);let a=J.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),o=t-i.left,a=e-i.top,h=i.width,n=i.height;this._mouse.x=o/h*2-1,this._mouse.y=-(a/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dt*this._rotateDelta.x/e.clientHeight),this._rotateUp(dt*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(i,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(i*i+o*o);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),o=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(o,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(dt*this._rotateDelta.x/e.clientHeight),this._rotateUp(dt*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+e.x)*.5,n=(t.pageY+e.y)*.5;this._updateZoomParameters(h,n)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new G,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Uo(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Lo(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Fo(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Di),this.state=V.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Oo(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=V.DOLLY;break;case ie.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=V.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=V.ROTATE}break;case ie.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=V.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=V.PAN}break;default:this.state=V.NONE}this.state!==V.NONE&&this.dispatchEvent(ks)}function Bo(s){switch(this.state){case V.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case V.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case V.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Go(s){this.enabled===!1||this.enableZoom===!1||this.state!==V.NONE||(s.preventDefault(),this.dispatchEvent(ks),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Di))}function No(s){this.enabled!==!1&&this._handleKeyDown(s)}function Vo(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=V.TOUCH_ROTATE;break;case ee.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=V.TOUCH_PAN;break;default:this.state=V.NONE}break;case 2:switch(this.touches.TWO){case ee.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=V.TOUCH_DOLLY_PAN;break;case ee.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=V.TOUCH_DOLLY_ROTATE;break;default:this.state=V.NONE}break;default:this.state=V.NONE}this.state!==V.NONE&&this.dispatchEvent(ks)}function jo(s){switch(this._trackPointer(s),this.state){case V.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case V.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case V.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case V.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=V.NONE}}function Ho(s){this.enabled!==!1&&s.preventDefault()}function Yo(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qo(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ii={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class fe{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Wo=new io(-1,1,1,-1,0,1);class Xo extends ut{constructor(){super(),this.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Et([0,2,0,0,2,0],2))}}const Zo=new Xo;class Es{constructor(t){this._mesh=new ft(Zo,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Wo)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ko extends fe{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof K?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ye.clone(t.uniforms),this.material=new K({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Es(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ks extends fe{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const o=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let h,n;this.inverse?(h=0,n=1):(h=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),a.buffers.stencil.setFunc(o.ALWAYS,h,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(o.EQUAL,1,4294967295),a.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),a.buffers.stencil.setLocked(!0)}}class Qo extends fe{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class $o{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new G);this._width=i.width,this._height=i.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ne}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ko(Ii),this.copyPass.material.blending=oo,this.clock=new ao}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let o=0,a=this.passes.length;o<a;o++){const h=this.passes[o];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),h.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),h.needsSwap){if(i){const n=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ks!==void 0&&(h instanceof Ks?i=!0:h instanceof Qo&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(i,o),this.renderTarget2.setSize(i,o);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jo extends fe{constructor(t,e,i=null,o=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=o,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new q}render(t,e,i){const o=t.autoClear;t.autoClear=!1;let a,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),t.autoClear=o}}const ta={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class re extends fe{constructor(t,e,i,o){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=o,this.resolution=t!==void 0?new G(t.x,t.y):new G(256,256),this.clearColor=new q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(a,h,{type:Ne}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const d=new Ge(a,h,{type:Ne});d.texture.name="UnrealBloomPass.h"+l,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new Ge(a,h,{type:Ne});p.texture.name="UnrealBloomPass.v"+l,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),a=Math.round(a/2),h=Math.round(h/2)}const n=ta;this.highPassUniforms=Ye.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new K({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new G(1/a,1/h),a=Math.round(a/2),h=Math.round(h/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const r=Ii;this.copyUniforms=Ye.clone(r.uniforms),this.blendMaterial=new K({uniforms:this.copyUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,blending:ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new q,this.oldClearAlpha=1,this.basic=new Jt,this.fsQuad=new Es(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(i,o);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,o),this.renderTargetsVertical[a].setSize(i,o),this.separableBlurMaterials[a].uniforms.invSize.value=new G(1/i,1/o),i=Math.round(i/2),o=Math.round(o/2)}render(t,e,i,o,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const h=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let n=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[c].uniforms.direction.value=re.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=re.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),n=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=h}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new K({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new K({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}re.BlurDirectionX=new G(1,0);re.BlurDirectionY=new G(0,1);const ea={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class sa extends fe{constructor(){super();const t=ea;this.uniforms=Ye.clone(t.uniforms),this.material=new ro({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},no.getTransfer(this._outputColorSpace)===fo&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===lo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ho?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===co?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ki?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===po&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function $e(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var as,Qs;function Ui(){return Qs||(Qs=1,as={playbackRate:2,particleCount:11200,themes:{gold:[1,.72,.38],blue:[.29,.62,1],pink:[1,.32,.67],green:[.36,1,.58],red:[1,.24,.31]},title:"星光落肩，温暖朝夕",message:"圣诞快乐",captions:[{start:8.2,end:12.2,text:"星光落肩，温暖朝夕"},{start:12.8,end:16,text:"粒子圣诞树"}],shots:[[0,"tree","gold"],[16,"tree","gold"],[20.5,"cloud","gold"],[30,"cloud","gold"],[35,"cloud","blue"],[44,"cloud","blue"],[49,"cloud","pink"],[58,"cloud","pink"],[63,"tree","pink"],[69,"tree","pink"],[71,"cloud","gold"],[74.2,"title","gold"],[81.5,"title","gold"],[83.8,"cloud","gold"],[86.8,"message","green"],[90.4,"message","green"],[92.8,"cloud","green"],[95.8,"flag","red"],[99.4,"flag","red"],[101.8,"cloud","red"],[104.8,"heart","red"],[111.8,"heart","red"],[113.8,"cloud","gold"],[118.8,"tree","gold"],[124,"tree","gold"]],photos:[{path:"/assets/panda.jpg",width:720,height:540,peek:{path:"/assets/panda-peek.png",width:400,height:330},reveal:[21,24,28.5,32]},{path:"/assets/winter.jpg",width:720,height:540,reveal:[46,49,53,57.5]},{path:"/assets/night.jpg",width:720,height:540,reveal:[35,38,42.5,46]}],hidePhotos:[67,70.7],showPhotos:[114.3,118.8]}),as}var ia=Ui();const mt=$e(ia);var rs,$s;function oa(){return $s||($s=1,rs={圣诞快乐:["000000000600000fe07803e000000003e0","3ffffffe0f3fefffe07803e000001fffe0","3ffffffe0fbfefffe07803e0003ffffff0","3ffffffe0fbfefffe07803e0003ffffff0","3ffffffe07dfeffe007803e0003ffffff0","07f001fc07c3e01e0078ffffe03ffff800","03f803f80303c01e007affffe03e000000","01fc07f00007c01e07feffffe03e000000","00fe1fe00007801e07ffffffe07e07c000","007fffc03f8f8f1e07ff83e3e07e07c000","003fff003f8f0f1e077f83e3e07c07c000","001ffe003f9f0f1fe77bc3e3e07c07c000","01fffff83f9fef1fe77bc3e3e07c07c000","3fffffff8f9fef1fe77b03e3e07ffffffc","7fff3fff879fef1fef7803e3e0fffffffc","7ff807ff079fef1e0e7803c3e0fffffffc","3fc1e07f0781ef1e0e7bfffff8fffffffc","3c01e0000789ef1e007bfffff80007e000","0001e00007bdef1e007bfffff80607c180","0001e00007bdef1e007bfffff80787c3c0","0ffffffe079fef1e007807f0000fc7c7c0","0ffffffe07bfcfffe07807f8001f87c7e0","0ffffffe07efcfffe0780ff8001f87c3f0","0ffffffe07efcfffe0780ffc003f07c1f0","0003f00007e7cfffe0781f3e007e07c1f8","0001e00007efc00000783f3f00fe07c0fc","0001e0000feff00000787e1f80fc07c0fc","0001e0000fdffc000078fc1fc1f80fc07e","7fffffff8fbffffff07bfc0ff9f1ffc03e","7fffffff877e7fffe07bf807f8f1ffc038","7fffffff867c1fffe07bf003f021ff8010","7fffffff803807ffe079c000f000ff8000","0000000000180000007880006000fe0000"],"星光落肩，温暖朝夕":["000000000000000000000000000000000000000001f00000","00000000000000000fe000000007e007e00000000ff80000","00000000000000000fe000000007e007e000000007f80000","03ffffffffe000000fe000000007e007e000000007f80000","03ffffffffe000800fe002003ffffffffffc07fffffffff8","03ffffffffe001c00fe007803ffffffffffc07fffffffff8","03ffffffffe007e00fe007c03ffffffffffc07fffffffff8","03ffffffffe00ff00fe00ff03ffffffffffc07fffffffff8","03f000000fe00ff80fe01ff03ffffffffffc07fffffffff8","03f000000fe007fc0fe03ff00007e007e00007f0000003f8","03ffffffffe003fe0fe07fe00207e7c7e00007f0000003f8","03ffffffffe001ff0fe0ffc00707e7e7e00007f0000003f8","03ffffffffe000ff8fe1ff800fc7efc0000007fffffffff8","03ffffffffe000ff8fe3ff001fe00fffffe007fffffffff8","03f000000fe0007f8fe1fe000ff01fffffe007fffffffff8","03f000000fe0003e0fe0fc0007f83fffffe007fffffffff8","03ffffffffe0001c0fe0780003f87fffffe007fffffffff8","03ffffffffe000080fe0100001f0ffffffe007f000000000","03ffffffffe000000fe0000000e0ff801fc007f000000000","03ffffffffe07ffffffffffe0841ffc07f8007f000000000","03ffffffffe07ffffffffffe1c03ffe0ff0007f7fffffff0","00f803f800007ffffffffffe3f07fffbfe0007f7fffffff0","01fc03f800007ffffffffffe7f87e7fffc0007f7fffffff0","01fc03f800007ffffffffffe7fc381fff80007f7fffffff0","03fc03f800007ffffffffffe1fe100fff00007f7fffffff0","03fffffffff83ffffffffffc0fe007fffc0007f7f00007f0","07fffffffff80007f03f800007c03fffffc007f7f00007f0","07fffffffff80007f03f80000383fffffffe07f7f00007f0","0ffffffffff80007f03f8000010ffff1fffe07e7fffffff0","1ffffffffff80007f03f80c0000fff803ffe07e7fffffff0","1fc003f80000000ff03f80f80107fe0007fc0fe7fffffff0","3f8003f80000000ff03f80fe03c7fffffffc0fe7fffffff0","7f8003f80000000fe03f80fe03f3ffffffec0fe7f00007f0","7ffffffffff0001fe03f80fe07f0ffffffc00fe7f00007f0","1efffffffff0003fe03f80fe07f0ffffffc00fe7f00007f0","0cfffffffff0003fc03f80fe07e0ffffffc01fe7fffffff0","00fffffffff0007fc03f81fc0fe0fc0007c01fc7fffffff0","00ffffffffe000ffc03f81fc0fc0fc0007c01fc7fffffff0","000003f8000001ff803f81fc1fc0fc0007c03fc7fffffff0","000003f8000007ff003fc3fc1fc0fc0007c03f87f00007f0","000003f800001ffe003ffffc3f80ffffffc03f87f00007f0","3ffffffffffe7ffe003ffff83f80ffffffc07f87f0000ff0","3ffffffffffe3ffc001ffff87f00ffffffc07f07f007fff0","3ffffffffffe1ff0001ffff07f00ffffffc03f07f003ffe0","3ffffffffffe0fe0000ffff07f00ffffffc01e07f003ffe0","3ffffffffffe0f800003ffc01e00fc0007c00e07f003ffc0","0000000000000600000000000600fc0007c00407f001ff00","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","0000000000000000000000f8003f0000000000001c000000","0600000000000000000ffff8003f0000000000003fc00000","0f00ffffffe000007ffffff8003f003ffff800003fc00000","1f80ffffffe01fff3ffffffc7fffff3ffff800007f800000","3fe0ffffffe01fff3ffffffc7fffff3ffff800007f800000","1ff0ffffffe01fff3fffff807fffff3ffff80000ff000000","0ff8ffffffe01fff3ff001807fffff3ffff80001ff000000","07f8f80007e01fff010181f07fffff3ffff80001fe000000","03f0f80007e01fff0f8fc3f03fffff3f81f80003fffffff8","01e0f80007e01f1f0f87c3f0003f003f81f80007fffffff8","0040ffffffe01f1f0fc7c7e0003f003f81f8000ffffffff8","0000ffffffe01f1f07c7e7e01ffffe3f81f8000ffffffff8","0000ffffffe01f1f3ffffffc1ffffe3f81f8001ffffffff8","0800ffffffe01f1f3ffffffc1ffffe3ffff8003ffffffff8","1c00ffffffe01f1f3ffffffc1ffffe3ffff8007ffffffff0","3f00f80007e01f1f3ffffffc1ffffe3ffff800ff80000ff0","7f80f80007e01f1f3ffffffc1f003e3ffff801ff00001ff0","7fc0ffffffe01f1f01f800001f003e3ffff803ff00001fe0","3fe0ffffffe01fff01f800001f003e3f81f80ffe10003fe0","1ff0ffffffe01fff7ffffffe1ffffe3f81f81ffc38003fc0","0fe0ffffffe01fff7ffffffe1ffffe3f81f83ff87c007fc0","07c0ffffffe01fff7ffffffe1ffffe3f81f83ff0ff007f80","0380000000001fff7ffffffe1ffffe3f81f81fe1ff80ff80","0100000000001fff7ffffffe1f803e3f81f80f81ffc1ff00","0000000000001f1f03f000001f003e3f81f80700ffe3fe00","0003fffffff81f1f03f000001f003e3f81f802003ff7fe00","0603fffffff81f1f03f000001ffffe3ffff800001ffffc00","0783fffffff81f1f07fffff01ffffe3ffff800000ffff800","07e3fffffff81f1f07fffff01ffffe3ffff8000007fff000","07e3fffffff81f1f07fffff01ffffe3ffff8000003ffe000","0fe3e1e1e1f81f1f0ffffff01ffffe3ffff8000001ffc000","0fc3e1e1e1f81f1f0ffffff0003f003ffff8000003ff8000","0fc3e1e1e1f81f1f1ff803f0003f003f01f8000007ff0000","0fc3e1e1e1f81f1f1ffc07e03fffff3f01f800001ffe0000","1fc3e1e1e1f81f1f3ffe0fe03fffff7f01f800007ffc0000","1fc3e1e1e1f81fff7f7f1fc03fffff7f01f80001fff80000","1f83e1e1e1f81fffff3fbf803fffff7f01f80007ffe00000","1f83e1e1e1f81ffffe1fff803fffff7e01f8003fffc00000","1f83e1e1e1f81ffffe0fff003ffffffe01f800ffff800000","3fbffffffffe1ffffc0ffe00003f01fe03f807fffe000000","3fbffffffffe1ffff87fffc0003f03fc7ff807fff8000000","3f3ffffffffe1f03fbfffffe003f03fc7ff807ffe0000000","3f3ffffffffe1f01fffffffe003f03f87ff803ff80000000","7f3ffffffffe0001e7ff1ffc003f01f87ff801fe00000000","3f00000000000001c7fc07fc003f00f07ff000f800000000","020000000000000083f001f8003f00703f80004000000000","000000000000000083800038003f00200000000000000000","000000000000000000000000000000000000000000000000"]}),rs}var aa=oa();const ra=$e(aa);var ns,Js;function na(){if(Js)return ns;Js=1;const s=Ui(),t=s.shots[s.shots.length-1][0],e=s.playbackRate/1e3,i=(u,v=0,x=1)=>Math.min(x,Math.max(v,u)),o=(u,v,x)=>u+(v-u)*x,a=u=>{const v=i(u);return v*v*(3-2*v)},h=(u,v,x)=>a((u-v)/(x-v));function n(u){const v=i(u,0,t),x=s.shots.findIndex(H=>H[0]>v),M=x<0?s.shots.length-1:x-1,T=s.shots[M],R=s.shots[M+1]||T,z=T===R?0:h(v,T[0],R[0]),j=s.themes[T[2]].map((H,at)=>o(H,s.themes[R[2]][at],z)),I=s.captions.find(H=>v>=H.start&&v<H.end);let ot=0;if(I){const H=Math.min(.6,(I.end-I.start)/2);ot=h(v,I.start,I.start+H)*(1-h(v,I.end-H,I.end))}return{from:T[1],to:R[1],amount:z,color:j,caption:I?I.text:"",captionOpacity:ot,photoVisibility:1-h(v,...s.hidePhotos)+h(v,...s.showPhotos)}}function c(u,v){if(!v)return 0;const[x,M,T,R]=v;return h(u,x,M)*(1-h(u,T,R))}class f{constructor(){this.state="idle",this.time=0,this.anchor=0}tick(v){return this.state==="playing"&&(this.time=i((v-this.anchor)*e,0,t),this.time===t&&(this.state="finished")),this.time}pause(v){this.tick(v),this.state==="playing"&&(this.state="paused")}seek(v,x){this.time=i(v,0,t),this.anchor=x-this.time/e,this.time===t?this.state="finished":this.state==="finished"&&(this.state="paused")}toggle(v){if(this.state==="playing"){this.pause(v);return}this.state==="finished"&&(this.time=0),this.anchor=v-this.time/e,this.state="playing"}}const r=3.4;function l(u,v,x){return v?x?{reveal:1,lighting:1,flash:0}:{reveal:i(u/2),lighting:i((u-2)/(r-2)),flash:h(u,r-.05,r+.03)*(1-h(u,r+.03,r+.5))}:{reveal:0,lighting:0,flash:0}}function d(u,v=.7,x=1.6){if(u<v){const M=v-u;return v-M/(2.6+M*3.2)}if(u>x){const M=u-x;return x+M/(2.6+M*3.2)}return u}function p(u){return Math.atan2(Math.sin(u),Math.cos(u))}function m(u,v,x=!1){if(v<=0)return!!(u.resetting||Math.abs(u.orbitVelocity||0)>.015||u.zoom<.7||u.zoom>1.6||Math.abs(u.zoomVelocity||0)>.005);if(x)return u.resetting&&(u.orbitAngle=0,u.zoom=1,u.resetting=!1),u.orbitVelocity=0,u.zoomVelocity=0,u.zoom=i(u.zoom,.7,1.6),!1;const M=Math.min(v,.05);let T=!1;if(u.resetting){const R=-56*u.orbitAngle-15*(u.orbitVelocity||0);u.orbitVelocity=(u.orbitVelocity||0)+R*M,u.orbitAngle=p(u.orbitAngle+u.orbitVelocity*M);const j=-64*(u.zoom-1)-16*(u.zoomVelocity||0);return u.zoomVelocity=(u.zoomVelocity||0)+j*M,u.zoom+=u.zoomVelocity*M,Math.abs(u.orbitAngle)<.0015&&Math.abs(u.orbitVelocity)<.008&&Math.abs(u.zoom-1)<.0015&&Math.abs(u.zoomVelocity)<.008?(u.orbitAngle=0,u.orbitVelocity=0,u.zoom=1,u.zoomVelocity=0,u.resetting=!1):T=!0,T}if(!u.draggingOrbit&&Math.abs(u.orbitVelocity||0)>.015&&(u.orbitAngle=p(u.orbitAngle+u.orbitVelocity*M),u.orbitVelocity*=Math.exp(-M*5.2),Math.abs(u.orbitVelocity)<=.015?u.orbitVelocity=0:T=!0),!u.pinching){const R=i(u.zoom,.7,1.6),z=u.zoom-R;if(Math.abs(z)>.001||Math.abs(u.zoomVelocity||0)>.005){const j=-90*z-18*(u.zoomVelocity||0);u.zoomVelocity=(u.zoomVelocity||0)+j*M,u.zoom+=u.zoomVelocity*M,Math.abs(u.zoom-R)<.0015&&Math.abs(u.zoomVelocity)<.008?(u.zoom=R,u.zoomVelocity=0):T=!0}}return T}class y{constructor(){this.frameMs=16.7,this.badFrames=0,this.goodFrames=0,this.slow=!1,this.lockedUntil=0}sample(v,x){return v<=0||v>=400?this.slow:(this.frameMs=this.frameMs*.94+v*.06,this.slow?x>=this.lockedUntil&&(this.goodFrames=this.frameMs<18.5?this.goodFrames+1:0,this.goodFrames>=90&&(this.slow=!1,this.goodFrames=0,this.badFrames=0)):(this.badFrames=this.frameMs>24?this.badFrames+1:0,this.badFrames>=30&&(this.slow=!0,this.badFrames=0,this.goodFrames=0,this.lockedUntil=x+6e3)),this.slow)}}function _(u){const v=Math.round(i(u,0,t)/s.playbackRate),x=String(Math.floor(v/60)).padStart(2,"0"),M=String(v%60).padStart(2,"0"),T=u/t;let R="";return T>=.59&&T<=.67?R="金色祝福":T>=.82&&T<=.91&&(R="片尾心跳"),R?`${x}:${M} · ${R}`:`${x}:${M}`}function w(u,v,x){var R;const M=u.pendingTap;if(M){if(clearTimeout(M.timer),u.pendingTap=null,Math.hypot(M.x-v,M.y-x)<32){u.reduced||(R=u.data)!=null&&R.reduced?(u.orbitAngle=0,u.orbitVelocity=0,u.renderer.zoom=1,u.zoomVelocity=0,u.viewResetting=!1):u.viewResetting=!0,u.render();return}M.fire()}const T=()=>{u.pendingTap=null,!(!u.renderer||u.hidden||u.reduced||u.data.reduced)&&(u.renderer.launch(v,x,u.frameMs>20),u.effectUntil=Date.now()+4e3,u.render())};u.pendingTap={x:v,y:x,fire:T,timer:setTimeout(T,250)}}function C(u){var v;clearTimeout((v=u.pendingTap)==null?void 0:v.timer),u.pendingTap=null,u.effectUntil=0}return ns={openingAt:l,starTime:r,tapScene:w,cancelTap:C,duration:t,clamp:i,mix:o,ramp:h,sample:n,photoFocus:c,Playback:f,rubberZoom:d,wrapAngle:p,stepViewMotion:m,QualityGuard:y,seekLabel:_},ns}var fa=na();const la=$e(fa);var fs,ti;function ha(){if(ti)return fs;ti=1;const s={gate:.085,attack:[.025,.065,.04],release:[.32,.24,.18],bassSize:.22,midHue:.22,trebleSnow:.65};class t{constructor(){this.level=[0,0,0],this.phase=0}update(n,c){for(let f=0;f<3;f++){const r=Math.max(0,(n[f]-s.gate)/(1-s.gate)),l=r>this.level[f]?s.attack[f]:s.release[f];this.level[f]+=(r-this.level[f])*(1-Math.exp(-c/l))}this.phase=(this.phase+c*this.level[2]*9)%(Math.PI*2)}}function e(h){return[Math.exp(-6*(h*1.6%1)),.4+.22*Math.sin(h*2.1),Math.exp(-7*((h*3.2+.5)%1))*.72]}class i{constructor(n){var c;this.ctx=n,this.analyser=(c=n.createAnalyser)==null?void 0:c.call(n),this.bands=[0,0,0],this.analyser&&(this.analyser.fftSize=1024,this.analyser.smoothingTimeConstant=.55,this.bins=new Uint8Array(this.analyser.frequencyBinCount))}sample(n){if(!this.analyser){if(!this.clip)return[0,0,0];const r=this.pcm||(this.pcm=this.clip.getChannelData(0)),l=Math.floor(n*this.clip.sampleRate)%r.length,d=1-Math.exp(-2*Math.PI*220/this.clip.sampleRate),p=1-Math.exp(-2*Math.PI*2e3/this.clip.sampleRate);let m=0,y=0;this.bands.fill(0);for(let _=0;_<1024;_++){const w=r[(l+_)%r.length];m+=d*(w-m),y+=p*(w-y),this.bands[0]+=m*m,this.bands[1]+=(y-m)**2,this.bands[2]+=(w-y)**2}for(let _=0;_<3;_++)this.bands[_]=Math.min(1,4*Math.sqrt(this.bands[_]/1024));return this.bands}this.analyser.getByteFrequencyData(this.bins);const c=this.ctx.sampleRate/this.analyser.fftSize,f=[40,220,2e3,9500];for(let r=0;r<3;r++){const l=Math.max(1,Math.ceil(f[r]/c)),d=Math.min(this.bins.length,Math.ceil(f[r+1]/c));let p=0;for(let m=l;m<d;m++)p+=(this.bins[m]/255)**2;this.bands[r]=Math.sqrt(p/Math.max(1,d-l))}return this.bands}sync(n,c,f=!1){var l;if(this.output&&(this.output.gain.value=f?0:1),!this.clip)return;if(!n){this.stopSource();return}if(this.source)return;const r=this.ctx.createBufferSource();r.buffer=this.clip,r.loop=!0,this.output||(this.output=this.ctx.createGain(),this.output.gain.value=f?0:1,this.output.connect(this.ctx.destination),(l=this.analyser)==null||l.connect(this.output)),r.connect(this.analyser||this.output),r.start(0,c%this.clip.duration),this.source=r}stopSource(){this.source&&(this.source.stop(),this.source.disconnect(),this.source=null)}close(){var n;this.stopSource(),this.stream&&this.stream.getTracks().forEach(c=>c.stop()),this.mic&&this.mic.disconnect(),(n=this.analyser)==null||n.disconnect(),this.ctx.close&&this.ctx.close()}}function o(h,n){var c,f,r;if(!h.data.muted)try{const l=h.bell||(h.bell=n());(r=(f=(c=l.resume)==null?void 0:c.call(l))==null?void 0:f.catch)==null||r.call(f,()=>{}),[523.25,659.25,783.99,1046.5].forEach((d,p)=>{const m=l.currentTime+.24*p,y=l.createOscillator(),_=l.createGain();y.frequency.value=d,_.gain.setValueAtTime(0,m),_.gain.linearRampToValueAtTime(.054,m+.022),_.gain.exponentialRampToValueAtTime(1e-4,m+1.65),y.connect(_),_.connect(l.destination),y.start(m),y.stop(m+1.7)})}catch{a(h)}}function a(h){var n,c,f,r;(r=(f=(c=(n=h.bell)==null?void 0:n.close)==null?void 0:c.call(n))==null?void 0:f.catch)==null||r.call(f,()=>{}),h.bell=null}return fs={ring:o,stopBell:a,tuning:s,Rhythm:t,demoBands:e,AudioInput:i},fs}var ca=ha();const ua=$e(ca),{openingAt:da,starTime:oe,duration:gt,clamp:nt,mix:it,ramp:lt,sample:Li,photoFocus:pa,Playback:ma,QualityGuard:ga,seekLabel:va,wrapAngle:Dr}=la,{ring:ba,stopBell:le,tuning:ls,Rhythm:zs,demoBands:_a,AudioInput:ya}=ua,Fi=2*Math.PI,Se=[[-2.51,2.4,29],[-1.86,2.16,26],[-1.24,1.91,25],[-.64,1.64,22],[-.08,1.4,21],[.46,1.17,18],[.96,.94,16],[1.42,.71,14],[1.85,.51,11],[2.24,.32,9]],te=s=>Ae.clamp((s+2.78)/5.74,0,1);function Ds(s){const t=Math.PI/2+Fi*6.2*s,e=2.67*Math.pow(1-s,.94);return[e*Math.cos(t),-2.78+5.74*s,e*Math.sin(t)]}function xe(s,t,e,i){const[o,a,h]=Se[s],n=t*17.21+s*9.32,c=1-s*.053,f=(t+i*(.83-.36*e)+.24*e*Math.sin(n)+.08*Math.sin(n+7*e))*Fi/h+s*2.4,r=Math.abs(i),l=Math.sin(n+41*i),p=a*(.97+.048*Math.sin(n)+.026*Math.cos(n*2.4))*(1-(1-e)*Math.min(1,1.16/a))*(1-e*(.129*r+.035*l)),m=(s===9?.63:.96-s*.025)*Math.pow(1-e,1.42),y=c*e*(.13*Math.sin(n*3)-.19*r+.034*l+.086*e**5);return[p*Math.cos(f),o+m+y,p*Math.sin(f)]}function wa(s){const t=Math.min(Se.length-1,Math.floor(Se.length*(1-Math.pow(s(),.65)))),e=Math.floor(s()*Se[t][2]),i=.18+.82*Math.sqrt(s()),o=s()*2-1,[a,h,n]=xe(t,e,i,o),c=i>.72&&Math.abs(o)<.44;return[a,h+s()*.085,n,c?7:s()<.018?8:6]}function Ma(){const s=[],t=[],e=[],i=[0,.25,.48,.66,.79,.9,1],o=16;Se.forEach(([,,n],c)=>{for(let f=0;f<n;f++){for(let r=0;r<i.length;r++)for(let l=0;l<=o;l++){const d=2*l/o-1,p=.5+.5*Math.sin(218.4*l+f*42.61+c*9.3),m=i[r]*(1-l%2*.095*p),y=s.length/3;s.push(...xe(c,f,m,d));const w=(.16+.84*(1-Math.abs(d)))*(.38+.62*p)*m*m,C=Math.max(0,1-Math.abs(d)*4)*Math.max(0,(m-.48)*2)*(.36+p);if(t.push(w,C),r&&l){const u=y-o-1;e.push(u-1,u,y,u-1,y,y-1)}}for(let r=0;r<36;r++){const l=r%2===0?1:-1,d=.5+.5*Math.sin(r*15.84+f*91.1+c*1.7),p=.44+r*.014,m=l*(.14+.47*d),y=xe(c,f,p,m),_=xe(c,f,p+.035,m+l*.13),w=xe(c,f,Math.min(1,p+.14),m+l*(.27+d*.26));y[1]+=.045,_[1]+=.044,w[1]-=.04+.065*d;const C=s.length/3;s.push(...y,..._,...w);const u=.28+d*.55;t.push(u,.09,.16,0,u*.48,0),e.push(C,C+1,C+2)}}});const a=new ut;a.setAttribute("position",new Et(s,3)),a.setAttribute("shade",new Et(t,2)),a.setIndex(e);const h=new K({side:ys,uniforms:{u_grow:{value:0},u_visibility:{value:0},u_theme:{value:new A}},vertexShader:`
      attribute vec2 shade;
      varying vec2 vShade;
      varying float vLevel;
      void main() {
        vShade = shade;
        vLevel = (position.y + 2.78) / 5.74;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      uniform float u_grow, u_visibility;
      uniform vec3 u_theme;
      varying vec2 vShade;
      varying float vLevel;
      void main() {
        float alpha = u_visibility * smoothstep(vLevel, vLevel + 0.055, u_grow);
        float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
        if (grain >= alpha) discard;
        vec3 needles = u_theme.x * vec3(0.018, 0.26, 0.13)
                     + u_theme.y * vec3(0.29, 0.055, 0.54)
                     + u_theme.z * vec3(0.018, 0.40, 0.65);
        vec3 col = vec3(0.003, 0.009, 0.032) + needles * vShade.x;
        vec3 snow = mix(vec3(0.45, 0.81, 1.25), vec3(1.0, 0.62, 1.35), u_theme.y);
        col += snow * vShade.y * vShade.y;
        gl_FragColor = vec4(col, 1.);
      }`});return new ft(a,h)}const We=Math.PI*2,St=22e3;function Oi(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function xa(s,t=Math.PI/2){return Array.from({length:10},(e,i)=>{const o=t+We*i/10,a=s*(i%2===0?1:.382);return[a*Math.cos(o),a*Math.sin(o)]})}function Bi(s,t,e){let i=!1;for(let o=0,a=e.length-1;o<e.length;a=o++){const[h,n]=e[o],[c,f]=e[a];n>t!=f>t&&s<(c-h)*(t-n)/(f-n)+h&&(i=!i)}return i}function Ca(s,t,e){let i,o;do i=(s()*2-1)*e,o=(s()*2-1)*e;while(!Bi(i,o,t));return[i,o]}function Je(s,t){const e=Oi(s),i=new Float32Array(St*4);for(let o=0;o<St;o++){const a=t(e,o);i[o*4]=a[0],i[o*4+1]=a[1],i[o*4+2]=a[2],i[o*4+3]=a[3]}return i}function Pa(){return Je(614,(s,t)=>{const e=t/St;if(e<.032){const i=.21*Math.sqrt(s()),o=s()*We;return[i*Math.cos(o),-2.73-s()*.52,i*Math.sin(o),6]}if(e<.084){const i=s()*We,o=3.35*Math.pow(s(),.58);return[o*Math.cos(i),-3.02-.18*s(),o*Math.sin(i),13]}if(e<.143){const i=s(),[o,a,h]=Ds(i),n=s()<.18?.16:.055;return[o+(s()-.5)*n,a+(s()-.5)*n,h+(s()-.5)*n,10]}return wa(s)})}function Sa(){return Je(771,s=>{const t=s()*We,e=2*s()-1,i=Math.pow(s(),.34),o=i*Math.sqrt(1-e*e),a=s()>.9?1.35:1;return[3.6*o*Math.cos(t)*a,e*i*3.1*a,3.2*o*Math.sin(t)*a,s()>.88?1:0]})}function Ta(){const t=[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]].map(([e,i,o],a)=>({x:e,y:i,radius:o,outline:xa(o,a===0?Math.PI/2:Math.atan2(i-5,5-e))}));return Je(1437,(e,i)=>{const o=i<St*.14,a=o?t[e()<.69?0:1+Math.floor(e()*4)]:null,h=a?Ca(e,a.outline,a.radius):null,n=a?a.x+h[0]:e()*30,c=a?a.y-h[1]:e()*20,f=o||t.some(l=>Math.abs(n-l.x)<=l.radius&&Math.abs(c-l.y)<=l.radius&&Bi(n-l.x,l.y-c,l.outline)),r=.18*Math.sin(n*.33)*(n/30);return[(n-15)*.18,(10-c)*.18+r,.12*Math.sin(n*.34),f?3:4]})}function Aa(s){const t=[];return s.forEach((e,i)=>{for(let o=0;o<e.length;o++){const a=parseInt(e[o],16);for(let h=0;h<4;h++)a&8>>h&&t.push([o*4+h,i])}}),t}function ei(s,t,e){const i=Aa(ra[s]);let o=1/0,a=-1/0,h=1/0,n=-1/0;i.forEach(([l,d])=>{o=Math.min(l,o),a=Math.max(l,a),h=Math.min(d,h),n=Math.max(d,n)});const c=Math.min(4.9/Math.max(1,a-o),t/Math.max(1,n-h)),f=(a+o)/2,r=(n+h)/2;return Je(e,l=>{const[d,p]=i[Math.floor(l()*i.length)];return[(d-f)*c+(l()-.5)*.024,(r-p)*c+(l()-.5)*.024,(l()-.5)*.07,5]})}const Ra=`
  attribute vec4 a_from;
  attribute vec4 a_to;
  attribute vec4 a_cloud;
  attribute vec2 a_seed;

  uniform vec2 u_turn;
  uniform vec3 u_color;
  uniform float u_mix;
  uniform float u_scatter;
  uniform float u_phase;
  uniform float u_pixel;
  uniform float u_festive;
  uniform float u_purple;
  uniform float u_cyber;
  uniform float u_grow;
  uniform float u_visibility;
  uniform float u_bloom;
  uniform float u_focusDist;
  uniform vec4 u_audio;
  uniform vec3 u_burst; // xy=world point, z=age

  varying vec3 v_color;
  varying float v_star;
  varying float v_bokeh;

  vec3 spinY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  vec3 roleColor(float role, bool isPurple) {
    if (isPurple) {
      if (role > 12.5) return vec3(0.62, 0.72, 1.0);
      if (role > 9.5) return mix(vec3(0.76, 0.84, 1.0), vec3(1.0, 0.99, 1.0), pow(a_seed.x, 0.5));
      if (role > 7.5) return vec3(1.0, 0.44, 0.88);
      if (role > 6.5) return vec3(0.87, 0.54, 1.0);
      if (role > 5.5) return vec3(0.26, 0.08, 0.62);
    }
    if (role < 0.5) return u_color * mix(0.72, 1.08, a_seed.x);
    if (role < 1.5) return mix(u_color, vec3(1.0, 0.95, 0.80), 0.48);
    if (role < 3.5) return vec3(1.0, 0.82, 0.24);
    if (role < 4.5) return vec3(1.0, 0.16, 0.20);
    if (role < 5.5) return mix(u_color, vec3(1.0), 0.10);
    if (role < 6.5) return mix(u_color * 0.82, vec3(0.08, 0.62, 0.34), u_festive);
    if (role < 7.5) return mix(u_color, vec3(1.0, 0.95, 0.76), u_festive);
    if (role < 8.5) return mix(u_color, vec3(1.0, 0.18, 0.14), u_festive);
    if (role < 9.5) return mix(u_color, vec3(0.18, 0.74, 1.0), u_festive);
    return vec3(1.0, 0.86, 0.62);
  }

  float roleSparkle(float role) {
    if (role < 0.5) return 0.72;
    if (role < 1.5) return 1.18;
    if (role < 4.5) return 0.95;
    if (role < 5.5) return 1.15; // 单独提亮粒子文字，避免在深空极光背景下偏暗
    if (role < 6.5) return 0.56;
    if (role < 7.5) return 1.08;
    if (role < 9.5) return mix(1.12, 1.38, u_festive);
    if (role < 10.5) return mix(1.20, 1.42, u_purple);
    return 0.65;
  }

  float inRange(vec2 roles, float low, float high) {
    vec2 mask = step(vec2(low), roles) - step(vec2(high), roles);
    return mix(mask.x, mask.y, u_mix);
  }

  void main() {
    vec3 p = mix(spinY(a_from.xyz, u_turn.x), spinY(a_to.xyz, u_turn.y), u_mix);

    // 自由赏树模式：聚树 <-> 散开星海的旋涡弹性爆发过渡
    if (u_scatter > 0.0001) {
      float localDelay = a_seed.x * 0.28;
      float s = smoothstep(localDelay, 1.0, u_scatter * 1.28);
      float swirl = sin(s * 3.1415926) * (1.8 + a_seed.y * 1.4);
      vec3 cloudPos = spinY(a_cloud.xyz, u_phase * 2.2 + a_seed.y * 0.8);
      p = mix(p, cloudPos, s);
      p = spinY(p, swirl);
    }

    // 对标参考视频：开场 0-3.4s 随领航星自底向上螺旋画树逐层绽放
    float hNorm = clamp((p.y + 2.78) / 5.74, 0.0, 0.94);
    float birthStart = hNorm + a_seed.x * 0.012;
    float settled = smoothstep(birthStart, birthStart + 0.048, u_grow);
    float unborn = 1.0 - settled;
    p = spinY(p, -1.6 * unborn);
    p.xz *= 1.0 + 0.24 * unborn;
    p.y -= 0.18 * unborn;

    // 轻微呼吸与星尘微颤
    float wave = u_phase * 24.0 + a_seed.y * 52.0;
    p.xy += vec2(sin(wave), cos(wave * 0.83)) * (0.02 + 0.028 * u_scatter);

    // 点击星光扩散冲击波
    if (u_burst.z < 1.0) {
      vec2 radial = p.xy - u_burst.xy;
      float dist = length(radial);
      float blast = (1.0 - smoothstep(0.0, 2.8, dist)) * sin(3.14159 * u_burst.z) * exp(-2.1 * u_burst.z);
      p.xy += (radial / max(dist, 0.08)) * blast * 2.1;
      p.z += blast * 0.72 * sin(a_seed.x * 6.2831);
    }

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float camDist = max(1.5, -mvPos.z);
    float dof = clamp(abs(camDist - u_focusDist) / 5.4, 0.0, 1.0);
    v_bokeh = dof;

    vec2 roles = vec2(a_from.w, a_to.w);
    float twinkle = 0.66 + 0.34 * pow(0.5 + 0.5 * cos(wave), 3.0);
    // 收光：压低单颗粒子叠加权重，呈现柔和星雾微光而不糊白
    float intensity = (0.24 + 0.38 * a_seed.x) * twinkle *
      mix(roleSparkle(roles.x), roleSparkle(roles.y), u_mix);

    vec3 baseTint = mix(roleColor(roles.x, false), roleColor(roles.y, false), u_mix);
    vec3 violetTint = mix(roleColor(roles.x, true), roleColor(roles.y, true), u_mix);
    v_color = mix(baseTint, violetTint, u_purple) * intensity;

    float foliage = inRange(roles, 5.5, 6.5);
    float light = inRange(roles, 6.5, 9.5);
    float ribbon = inRange(roles, 9.5, 10.5);
    float dust = inRange(roles, 12.5, 13.5);
    v_star = light;

    // 霓虹主题分层撞色：赛博青蓝树体 + 洋红/霓虹粉灯珠 + 冰青高光光带
    float cyberH = clamp((p.y + 2.79) / 5.38, 0.0, 1.0);
    vec3 cyberFoliage = mix(vec3(0.05, 0.34, 0.74), vec3(0.14, 0.88, 0.98), cyberH * 0.65 + a_seed.x * 0.35);
    vec3 cyberBulb = mix(vec3(0.23, 0.88, 1.0), vec3(0.85, 1.0, 1.0), a_seed.x);
    vec3 cyberRibbon = mix(vec3(0.35, 0.95, 1.0), vec3(0.95, 1.0, 1.0), pow(a_seed.x, 0.6));
    vec3 cyberCol = cyberFoliage * foliage + cyberBulb * light + cyberRibbon * ribbon;
    v_color = mix(v_color, cyberCol * intensity * 1.06, u_cyber * clamp(foliage + light + ribbon, 0.0, 1.0));

    // 音频中频与闪烁律动
    v_color *= mix(1.0, 0.84 + 0.32 * cos(wave + u_audio.z), light);
    v_color = mix(v_color, v_color.brg, light * u_audio.y * 0.78);

    // 刚诞生瞬间轻微提亮余辉
    float birthGlow = 1.0 + 0.45 * settled * unborn;
    v_color *= birthGlow * (1.0 - 0.78 * dust - 0.70 * ribbon - 0.37 * foliage - 0.32 * light);
    v_color *= settled * u_visibility * mix(1.0, 0.58, dof * 0.75);

    // 粒子尺寸：树身保留柔和星雾微光，灯珠略大形成星芒层次
    float glint = step(0.992, a_seed.y);
    float size = 1.85 + 1.15 * a_seed.x + 2.2 * glint + (0.8 + 0.85 * a_seed.x) * light;
    size *= 1.0 + u_audio.x * clamp(foliage + light, 0.0, 1.0);
    size = mix(size, 1.65 + 0.9 * a_seed.x, ribbon);
    size = mix(size, 1.5 + 1.8 * a_seed.x, dust);
    size *= 1.0 + dof * 1.35;
    size *= 1.0 + 0.18 * u_bloom * light;

    float perspective = 11.5 / camDist;
    gl_PointSize = min(size * perspective * u_pixel, 36.0 * u_pixel);
  }
`,ka=`
  varying vec3 v_color;
  varying float v_star;
  varying float v_bokeh;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;

    // 柔和星雾微光：核部克制不发白，外围带淡淡柔雾过渡
    float sharp = 0.56 * exp(-6.2 * r2) + 0.30 * exp(-2.2 * r2);
    float bokehDisc = (1.0 - smoothstep(0.22, 1.0, r2)) * (0.50 + 0.40 * smoothstep(0.28, 0.85, r2));
    float core = mix(sharp, bokehDisc * 0.62, v_bokeh * 0.82);

    // 灯珠星芒尖角
    vec2 arms = abs(p);
    float starShape = max(0.0, 1.0 - pow(pow(arms.x, 0.58) + pow(arms.y, 0.58), 1.72));
    core = mix(core, mix(starShape * 1.35, bokehDisc * 0.82, v_bokeh * 0.65), v_star);

    float edge = 1.0 - smoothstep(0.62, 1.0, r2);
    gl_FragColor = vec4(v_color * core * edge, 1.0);
  }
`,Ea=`
  attribute vec4 a_tree;
  attribute vec2 a_seed;

  uniform float u_turn;
  uniform float u_phase;
  uniform float u_pixel;
  uniform float u_purple;
  uniform float u_cyber;
  uniform float u_grow;
  uniform float u_opacity;

  varying vec3 v_color;
  varying float v_alpha;

  vec3 spinY(vec3 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  void main() {
    vec3 src = spinY(a_tree.xyz, u_turn);

    float hNorm = clamp((src.y + 2.78) / 5.74, 0.0, 0.94);
    float settled = smoothstep(hNorm, hNorm + 0.05, u_grow);

    // 沿雪地镜面 y = -3.14 镜像翻转并叠加柔和水平水波纹
    float distAbove = max(0.0, src.y + 3.14);
    float ripple = sin(distAbove * 5.5 + u_phase * 28.0 + a_seed.y * 12.0) * (0.03 + 0.025 * distAbove);
    vec3 p = vec3(src.x + ripple, -3.14 - distAbove * 0.72, src.z);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    vec3 cClassic = vec3(0.68, 0.88, 0.86);
    vec3 cPurple = vec3(0.78, 0.42, 1.0);
    vec3 cCyber = vec3(0.36, 0.92, 1.0);
    vec3 tint = mix(cClassic, cPurple, u_purple);
    tint = mix(tint, cCyber, u_cyber);
    v_color = tint * (0.62 + 0.38 * a_seed.x);
    v_alpha = settled * u_opacity * exp(-1.7 * distAbove) * 0.12;

    gl_PointSize = min((2.2 + 2.0 * a_seed.x) * (11.0 / max(1.5, -mvPos.z)) * u_pixel, 14.0 * u_pixel);
  }
`,za=`
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.004) discard;
    float glow = exp(-2.6 * r2) * (1.0 - smoothstep(0.55, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`;class Da{constructor(){this.crown=Ma(),this.figures={tree:Pa(),cloud:Sa(),title:ei("星光落肩，温暖朝夕",2.45,85),message:ei("圣诞快乐",1.45,107),flag:Ta()};const t=Oi(13921),e=new Float32Array(St*2),i=new Uint16Array(St);for(let f=0;f<St;f++)e[f*2]=t(),e[f*2+1]=t(),i[f]=f;for(let f=St-1;f>0;f--){const r=Math.floor(t()*(f+1)),l=i[f];i[f]=i[r],i[r]=l}this.buffers={};for(const[f,r]of Object.entries(this.figures))this.buffers[f]=new Y(r,4);const o=new ut;o.setAttribute("position",new Y(new Float32Array(St*3),3)),o.setAttribute("a_from",this.buffers.tree),o.setAttribute("a_to",this.buffers.tree),o.setAttribute("a_cloud",this.buffers.cloud),o.setAttribute("a_seed",new Y(e,2)),o.setIndex(new Y(i,1)),o.boundingSphere=new Pe(new A(0,0,0),20),this.uniforms={u_turn:{value:new G(0,0)},u_color:{value:new q(1,.72,.38)},u_mix:{value:0},u_scatter:{value:0},u_phase:{value:0},u_pixel:{value:1},u_festive:{value:0},u_purple:{value:1},u_cyber:{value:0},u_grow:{value:1},u_visibility:{value:1},u_bloom:{value:.8},u_focusDist:{value:10.5},u_audio:{value:new mo(0,0,0,0)},u_burst:{value:new A(0,0,1)}},this.material=new K({vertexShader:Ra,fragmentShader:ka,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:ht}),this.points=new Lt(o,this.material),this.points.frustumCulled=!1,this.currentFrom="tree",this.currentTo="tree";const a=2400,h=new Float32Array(a*4),n=new Float32Array(a*2);for(let f=0;f<a;f++){const r=i[f];h.set(this.figures.tree.subarray(r*4,r*4+4),f*4),n[f*2]=e[r*2],n[f*2+1]=e[r*2+1]}const c=new ut;c.setAttribute("position",new Y(new Float32Array(a*3),3)),c.setAttribute("a_tree",new Y(h,4)),c.setAttribute("a_seed",new Y(n,2)),c.boundingSphere=new Pe(new A(0,-5,0),16),this.reflectionUniforms={u_turn:{value:0},u_phase:{value:0},u_pixel:{value:1},u_purple:{value:1},u_cyber:{value:0},u_grow:{value:1},u_opacity:{value:1}},this.reflectionMaterial=new K({vertexShader:Ea,fragmentShader:za,uniforms:this.reflectionUniforms,transparent:!0,depthWrite:!1,blending:ht}),this.reflectionPoints=new Lt(c,this.reflectionMaterial),this.reflectionPoints.frustumCulled=!1}setShapes(t,e){const i=this.buffers[t]?t:"cloud",o=this.buffers[e]?e:"cloud";i!==this.currentFrom&&(this.points.geometry.setAttribute("a_from",this.buffers[i]),this.currentFrom=i),o!==this.currentTo&&(this.points.geometry.setAttribute("a_to",this.buffers[o]),this.currentTo=o)}setDensity(t){const e=Math.max(1e3,Math.round(St*t));this.points.geometry.setDrawRange(0,e)}dispose(){this.crown.geometry.dispose(),this.crown.material.dispose(),this.points.geometry.dispose(),this.material.dispose(),this.reflectionPoints.geometry.dispose(),this.reflectionMaterial.dispose()}}function Ee(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),o=new Set(Object.keys(s[0].morphAttributes)),a={},h={},n=s[0].morphTargetsRelative,c=new ut;let f=0;for(let r=0;r<s.length;++r){const l=s[r];let d=0;if(e!==(l.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in l.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(l.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". Make sure all geometries have the same number of attributes."),null;if(n!==l.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in l.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+".  .morphAttributes must be consistent throughout all geometries."),null;h[p]===void 0&&(h[p]=[]),h[p].push(l.morphAttributes[p])}if(t){let p;if(e)p=l.index.count;else if(l.attributes.position!==void 0)p=l.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+r+". The geometry must have either an index or a position attribute"),null;c.addGroup(f,p,r),f+=p}}if(e){let r=0;const l=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let m=0;m<p.count;++m)l.push(p.getX(m)+r);r+=s[d].attributes.position.count}c.setIndex(l)}for(const r in a){const l=si(a[r]);if(!l)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" attribute."),null;c.setAttribute(r,l)}for(const r in h){const l=h[r][0].length;if(l===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[r]=[];for(let d=0;d<l;++d){const p=[];for(let y=0;y<h[r].length;++y)p.push(h[r][y][d]);const m=si(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+r+" morphAttribute."),null;c.morphAttributes[r].push(m)}}return c}function si(s){let t,e,i,o=-1,a=0;for(let f=0;f<s.length;++f){const r=s[f];if(t===void 0&&(t=r.array.constructor),t!==r.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=r.itemSize),e!==r.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=r.normalized),i!==r.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=r.gpuType),o!==r.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=r.count*e}const h=new t(a),n=new Y(h,e,i);let c=0;for(let f=0;f<s.length;++f){const r=s[f];if(r.isInterleavedBufferAttribute){const l=c/e;for(let d=0,p=r.count;d<p;d++)for(let m=0;m<e;m++){const y=r.getComponent(d,m);n.setComponent(d+l,m,y)}}else h.set(r.array,c);c+=r.count*e}return o!==void 0&&(n.gpuType=o),n}const Ia=-3.14;function me(s){if(s<=0)return 0;if(s>=1)return 1;const t=1.42;return 1+(t+1)*Math.pow(s-1,3)+t*Math.pow(s-1,2)}function pt(s){const t=s.index?s.toNonIndexed():s.clone();return t.attributes.normal||t.computeVertexNormals(),t.attributes.uv&&t.deleteAttribute("uv"),s.dispose(),t}function Ua(){const e=document.createElement("canvas");e.width=128,e.height=128;const i=e.getContext("2d");i.fillStyle="#fff8f5",i.fillRect(0,0,128,128),i.strokeStyle="#df1f33",i.lineWidth=26;for(let a=-128;a<256;a+=52)i.beginPath(),i.moveTo(a,0),i.lineTo(a+128,128),i.stroke();i.strokeStyle="#f25866",i.lineWidth=5;for(let a=-104;a<256;a+=52)i.beginPath(),i.moveTo(a,0),i.lineTo(a+128,128),i.stroke();const o=new ne(e);return o.wrapS=Ys,o.wrapT=Ys,o.repeat.set(3,1),o.colorSpace=ke,o.needsUpdate=!0,o}function La(){const s=new go([new A(0,-.22,0),new A(0,-.02,0),new A(0,.13,0),new A(.032,.21,0),new A(.105,.225,0),new A(.155,.175,0),new A(.15,.1,0)]);return new ws(s,24,.028,9,!1)}function Fa(){const s=[new G(.001,.115),new G(.032,.108),new G(.048,.075),new G(.058,.015),new G(.088,-.068),new G(.108,-.095),new G(.096,-.102)],t=[],e=pt(new qs(s,14));e.rotateZ(-.26),e.translate(-.045,-.04,.01),t.push(e);const i=pt(new Re(.024,7,7));i.translate(-.072,-.125,.01),t.push(i);const o=pt(new qs(s,14));o.scale(.88,.88,.88),o.rotateZ(.28),o.translate(.048,-.055,-.01),t.push(o);const a=pt(new Re(.022,7,7));a.translate(.072,-.132,-.01),t.push(a);const h=Ee(t,!1);return t.forEach(n=>n.dispose()),h}function Oa(){const s=[],t=pt(new Ms(.055,.017,7,12));t.scale(1.15,.78,.65),t.rotateX(.2),t.rotateY(.3),t.rotateZ(.42),t.translate(-.042,.018,0),s.push(t);const e=pt(new Ms(.055,.017,7,12));e.scale(1.15,.78,.65),e.rotateX(.2),e.rotateY(-.3),e.rotateZ(-.42),e.translate(.042,.018,0),s.push(e),s.push(pt(new Re(.024,7,7)));const i=Ee(s,!1);return s.forEach(o=>o.dispose()),i}function Ba(){const s=[pt(new vo(.036,0))];for(let e=0;e<3;e++){const i=pt(new Tt(.016,.24,.012));i.rotateZ(Math.PI/3*e),s.push(i)}for(let e=0;e<6;e++){const i=Math.PI/3*e,o=.072;for(const a of[-1,1]){const h=pt(new Tt(.012,.085,.01));h.rotateZ(i+a*.72),h.translate(Math.cos(i)*o,Math.sin(i)*o,0),s.push(h)}}const t=Ee(s,!1);return s.forEach(e=>e.dispose()),t}function Ga(){const s=pt(new Tt(1,1,1));s.translate(0,.5,0);const t=pt(new Tt(1.04,.16,1.04));t.translate(0,.94,0);const e=Ee([s,t],!1);return s.dispose(),t.dispose(),e}function Na(){const s=pt(new Tt(1.055,1.03,.18));s.translate(0,.51,0);const t=pt(new Tt(.18,1.03,1.055));t.translate(0,.51,0);const e=Ee([s,t],!1);return s.dispose(),t.dispose(),e}const ii=`
  attribute float aLevel;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform vec3 u_theme;
  uniform float u_time;
  uniform float u_grow;
  uniform float u_vis;
  uniform float u_pixel;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float lit = smoothstep(aLevel, aLevel + 0.06, u_grow);
    float vis = lit * u_vis;
    float tw = 0.62 + 0.38 * sin(u_time * 3.4 + aPhase);
    float alternate = 0.5 + 0.5 * sin(aPhase * 3.6);
    vec3 lilac = mix(vec3(0.49, 0.11, 1.0), vec3(1.0, 0.48, 0.88), alternate);
    vec3 ice = mix(vec3(0.08, 0.64, 1.0), vec3(0.59, 1.0, 0.95), alternate);
    vColor = u_theme.x * aColor + u_theme.y * lilac + u_theme.z * ice;
    vAlpha = vis * (0.72 + 0.28 * tw);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((10.2 + 5.2 * tw) * vis * (10.5 / max(1.5, -mvPos.z)) * u_pixel, 0.0, 18.0 * u_pixel);
  }
`,Va=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float core = exp(-30.0 * r2);
    float halo = exp(-5.6 * r2);
    gl_FragColor = vec4(vColor * (2.6 * core + 0.42 * halo), vAlpha);
  }
`;function ge(s,t,e=.06){const i=2.26*(1-s)+.1+e,o=-2.68+5.25*s;return[i*Math.cos(t),o,i*Math.sin(t)]}const oi=[[.18,3.65],[.35,5.75],[.54,2.05]],Gt=[[.2,2.65],[.31,.55],[.5,4.28],[.7,3.25]],ai=[[.26,4.55],[.39,1.35],[.58,2.58],[.73,.35]],ve=[[.12,1.65,0],[.15,4.92,1],[.27,2.48,0]],Ue=[{x:-2.08,z:1.15,w:.54,h:.42,d:.52,rotY:.35,col:"#c82032",rib:"#f7cf54"},{x:-1.96,z:1.62,w:.38,h:.3,d:.38,rotY:-.22,col:"#1c6b48",rib:"#f5d262"},{x:-2.06,z:1.12,yOff:.42,w:.32,h:.26,d:.32,rotY:.85,col:"#f2e8dc",rib:"#d62638"},{x:2.08,z:1.18,w:.56,h:.44,d:.5,rotY:-.32,col:"#1c6b48",rib:"#f7cf54"},{x:1.96,z:1.64,w:.38,h:.3,d:.38,rotY:.28,col:"#c82032",rib:"#fff3d6"},{x:2.06,z:1.16,yOff:.44,w:.34,h:.26,d:.34,rotY:-.78,col:"#c82032",rib:"#f7cf54"},{x:-.85,z:-1.86,w:.56,h:.44,d:.52,rotY:.52,col:"#b81f30",rib:"#f7cf54"},{x:.92,z:-1.88,w:.52,h:.4,d:.5,rotY:-.45,col:"#e8dfd4",rib:"#cf2436"}];class ja{constructor(){this.treeGroup=new xt,this.baseGiftsGroup=new xt,this._disposables=[],this._dummy=new qe,this._subDummy=new qe,this.candyTex=Ua(),this._disposables.push(this.candyTex);const t=this._track(La()),e=this._track(Fa()),i=this._track(Oa()),o=this._track(Ba()),a=this._track(Ga()),h=this._track(Na()),n=this._track(new Pt({map:this.candyTex,roughness:.24,metalness:.08,emissive:"#421218",emissiveIntensity:.28}));this.caneIM=new wt(t,n,oi.length),this.caneIM.frustumCulled=!1,this.caneMeta=oi.map(([_,w],C)=>({pos:ge(_,w,.08),rotY:-w+Math.PI*.5,baseRotZ:(C%2===0?1:-1)*.22,phase:C*1.15})),this.treeGroup.add(this.caneIM);const c=this._track(new Pt({color:"#ffd666",roughness:.2,metalness:.85,emissive:"#b87614",emissiveIntensity:.34}));this.bellIM=new wt(e,c,Gt.length),this.bellIM.frustumCulled=!1,this.bellMeta=Gt.map(([_,w],C)=>({pos:ge(_,w,.09),rotY:-w+Math.PI*.5,phase:C*1.45+.5})),this.treeGroup.add(this.bellIM);const f=this._track(new Pt({color:"#ffffff",roughness:.3,metalness:.35,emissive:"#381018",emissiveIntensity:.25}));this.treeBowIM=new wt(i,f,Gt.length+ve.length),this.treeBowIM.frustumCulled=!1;const r=new q,l=[["#d62234","#f8d25a"],["#1b784d","#f8d25a"],["#e5a42c","#d62234"]];for(let _=0;_<Gt.length;_++)this.treeBowIM.setColorAt(_,r.set("#e01f32"));ve.forEach(([,,_],w)=>{this.treeBowIM.setColorAt(Gt.length+w,r.set(l[_][1]))}),this.treeBowIM.instanceColor&&(this.treeBowIM.instanceColor.needsUpdate=!0),this.treeGroup.add(this.treeBowIM);const d=this._track(new Pt({color:"#e6f6ff",roughness:.14,metalness:.35,emissive:"#8ad8ff",emissiveIntensity:.85}));this.flakeIM=new wt(o,d,ai.length),this.flakeIM.frustumCulled=!1,this.flakeMeta=ai.map(([_,w],C)=>({pos:ge(_,w,.1),baseRotY:-w+Math.PI*.5,phase:C*.9})),this.treeGroup.add(this.flakeIM);const p=this._track(new Pt({color:"#ffffff",roughness:.36,metalness:.14,emissive:"#1e1620",emissiveIntensity:.22})),m=this._track(new Pt({color:"#ffffff",roughness:.25,metalness:.55,emissive:"#281e12",emissiveIntensity:.24}));this.miniBodyIM=new wt(a,p,ve.length),this.miniRibIM=new wt(h,m,ve.length),this.miniBodyIM.frustumCulled=!1,this.miniRibIM.frustumCulled=!1,this.miniMeta=ve.map(([_,w,C],u)=>(this.miniBodyIM.setColorAt(u,r.set(l[C][0])),this.miniRibIM.setColorAt(u,r.set(l[C][1])),{pos:ge(_,w,.08),rotY:-w+.4,baseRotZ:(u%2===0?1:-1)*.12,phase:u*1.3})),this.miniBodyIM.instanceColor&&(this.miniBodyIM.instanceColor.needsUpdate=!0),this.miniRibIM.instanceColor&&(this.miniRibIM.instanceColor.needsUpdate=!0),this.treeGroup.add(this.miniBodyIM,this.miniRibIM),this._buildFairyLights();const y=Ue.length;this.baseBodyIM=new wt(a,p,y),this.baseRibIM=new wt(h,m,y),this.baseBowIM=new wt(i,f,y),this.baseBodyIM.frustumCulled=!1,this.baseRibIM.frustumCulled=!1,this.baseBowIM.frustumCulled=!1,Ue.forEach((_,w)=>{this.baseBodyIM.setColorAt(w,r.set(_.col)),this.baseRibIM.setColorAt(w,r.set(_.rib)),this.baseBowIM.setColorAt(w,r.set(_.rib))}),this.baseBodyIM.instanceColor&&(this.baseBodyIM.instanceColor.needsUpdate=!0),this.baseRibIM.instanceColor&&(this.baseRibIM.instanceColor.needsUpdate=!0),this.baseBowIM.instanceColor&&(this.baseBowIM.instanceColor.needsUpdate=!0),this.baseGiftsGroup.add(this.baseBodyIM,this.baseRibIM,this.baseBowIM)}_track(t){return this._disposables.push(t),t}_buildFairyLights(){const t=[],e=[],i=[],o=[],a=[],h=["#ffac42","#ffcb65","#ff8e2e","#ffc472"].map(l=>new q(l));for(const[l,d,p]of[[.115,76,6],[.335,57,5],[.55,40,4],[.765,24,3]]){const m=e.length;for(let y=0;y<d;y++){const _=2*Math.PI*y/d+l*5,w=Math.abs(Math.sin(p*_/2)),C=l+.026*Math.sin(_+l*7)-.049*w,u=ge(C,_,.12);t.push(...u),e.push(te(u[1])),i.push(y*2.17),o.push(...h[y%h.length].toArray()),a.push(m+y,m+(y+1)%d)}}const n=this._track(new ut);n.setAttribute("position",new Et(t,3)),n.setAttribute("aLevel",new Et(e,1)),n.setAttribute("aPhase",new Et(i,1)),n.setAttribute("aColor",new Et(o,3)),this.fairyUniforms={u_theme:{value:new A},u_time:{value:0},u_grow:{value:0},u_vis:{value:0},u_pixel:{value:1}};const c=this._track(new K({vertexShader:ii,fragmentShader:Va,uniforms:this.fairyUniforms,transparent:!0,depthWrite:!1,blending:ht}));this.fairyPoints=new Lt(n,c),this.fairyPoints.frustumCulled=!1;const f=this._track(new ut);for(const l of Object.keys(n.attributes))f.setAttribute(l,n.attributes[l]);f.setIndex(a);const r=this._track(new K({uniforms:this.fairyUniforms,vertexShader:ii,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() { gl_FragColor = vec4(vColor, 0.35 * vAlpha); }`,transparent:!0,depthWrite:!1,blending:ht}));this.treeGroup.add(new Rs(f,r),this.fairyPoints)}update({storySec:t,theme:e,grow:i,opened:o,treeWeight:a,visibility:h,pixelRatio:n=1}){const c=o?a*h:0,f=this._dummy;if(this.treeGroup.visible=c>.015&&i>.01,this.treeGroup.visible){for(let r=0;r<this.caneMeta.length;r++){const l=this.caneMeta[r],d=te(l.pos[1]),p=lt(i,d,d+.07),m=me(p)*c*.76;m<.01?f.scale.setScalar(0):(f.position.set(l.pos[0],l.pos[1],l.pos[2]),f.rotation.set(0,l.rotY,l.baseRotZ+Math.sin(t*1.85+l.phase)*.08),f.scale.setScalar(m)),f.updateMatrix(),this.caneIM.setMatrixAt(r,f.matrix)}this.caneIM.instanceMatrix.needsUpdate=!0;for(let r=0;r<this.bellMeta.length;r++){const l=this.bellMeta[r],d=te(l.pos[1]),p=lt(i,d,d+.07),m=me(p)*c*.76,y=Math.sin(t*1.85+l.phase)*.08;m<.01?(f.scale.setScalar(0),f.updateMatrix(),this.bellIM.setMatrixAt(r,f.matrix),this.treeBowIM.setMatrixAt(r,f.matrix)):(f.position.set(l.pos[0],l.pos[1],l.pos[2]),f.rotation.set(0,l.rotY,y),f.scale.setScalar(m),f.updateMatrix(),this.bellIM.setMatrixAt(r,f.matrix),this._subDummy.position.set(0,.07,.025),this._subDummy.rotation.set(0,0,0),this._subDummy.scale.setScalar(1.05),this._subDummy.updateMatrix(),this._subDummy.matrix.premultiply(f.matrix),this.treeBowIM.setMatrixAt(r,this._subDummy.matrix))}this.bellIM.instanceMatrix.needsUpdate=!0;for(let r=0;r<this.flakeMeta.length;r++){const l=this.flakeMeta[r],d=te(l.pos[1]),p=lt(i,d,d+.07),m=me(p)*c*.76;m<.01?f.scale.setScalar(0):(f.position.set(l.pos[0],l.pos[1],l.pos[2]),f.rotation.set(0,l.baseRotY+t*.75+l.phase,0),f.scale.setScalar(m)),f.updateMatrix(),this.flakeIM.setMatrixAt(r,f.matrix)}this.flakeIM.instanceMatrix.needsUpdate=!0;for(let r=0;r<this.miniMeta.length;r++){const l=this.miniMeta[r],d=te(l.pos[1]),p=lt(i,d,d+.07),m=me(p)*c*.76,y=l.baseRotZ+Math.sin(t*1.85+l.phase)*.08;m<.01?(f.scale.setScalar(0),f.updateMatrix(),this.miniBodyIM.setMatrixAt(r,f.matrix),this.miniRibIM.setMatrixAt(r,f.matrix),this.treeBowIM.setMatrixAt(Gt.length+r,f.matrix)):(f.position.set(l.pos[0],l.pos[1]-.075*m,l.pos[2]),f.rotation.set(0,l.rotY,y),f.scale.set(.16*m,.15*m,.16*m),f.updateMatrix(),this.miniBodyIM.setMatrixAt(r,f.matrix),this.miniRibIM.setMatrixAt(r,f.matrix),f.position.set(l.pos[0],l.pos[1]+.085*m,l.pos[2]),f.rotation.set(0,l.rotY,y),f.scale.setScalar(.65*m),f.updateMatrix(),this.treeBowIM.setMatrixAt(Gt.length+r,f.matrix))}this.miniBodyIM.instanceMatrix.needsUpdate=!0,this.miniRibIM.instanceMatrix.needsUpdate=!0,this.treeBowIM.instanceMatrix.needsUpdate=!0,this.fairyUniforms.u_theme.value.fromArray(e),this.fairyUniforms.u_time.value=t,this.fairyUniforms.u_grow.value=i,this.fairyUniforms.u_vis.value=c,this.fairyUniforms.u_pixel.value=n}if(this.baseGiftsGroup.visible=c>.015&&i>.04,this.baseGiftsGroup.visible){for(let r=0;r<Ue.length;r++){const l=Ue[r],d=lt(i,.06+r*.032,.24+r*.032),p=me(d)*c;if(p<.01)f.scale.setScalar(0),f.updateMatrix(),this.baseBodyIM.setMatrixAt(r,f.matrix),this.baseRibIM.setMatrixAt(r,f.matrix),this.baseBowIM.setMatrixAt(r,f.matrix);else{const m=Ia+(l.yOff||0);f.position.set(l.x,m,l.z),f.rotation.set(0,l.rotY,0),f.scale.set(l.w*p,l.h*p,l.d*p),f.updateMatrix(),this.baseBodyIM.setMatrixAt(r,f.matrix),this.baseRibIM.setMatrixAt(r,f.matrix),f.position.set(l.x,m+(l.h+.035)*p,l.z),f.rotation.set(0,l.rotY,0),f.scale.setScalar(Math.min(l.w,l.d)*2.15*p),f.updateMatrix(),this.baseBowIM.setMatrixAt(r,f.matrix)}}this.baseBodyIM.instanceMatrix.needsUpdate=!0,this.baseRibIM.instanceMatrix.needsUpdate=!0,this.baseBowIM.instanceMatrix.needsUpdate=!0}}dispose(){for(const t of this._disposables)t&&typeof t.dispose=="function"&&t.dispose()}}class ri extends Mo{constructor(t=!1){super(),this.reflected=t}getPoint(t,e=new A){const[i,o,a]=Ds(t);return e.set(i,this.reflected?-3.14-(o+3.14)*.62:o,a)}getPointAt(t,e){return this.getPoint(t,e)}getTangentAt(t,e){return this.getTangent(t,e)}}function Ha(s=.46,t=.18,e=.15,i=5){const o=[],a=[0,0,e],h=[0,0,-e],n=[],c=i*2;for(let r=0;r<c;r++){const l=Math.PI/2+Math.PI*2*r/c,d=r%2===0?s:t;n.push([d*Math.cos(l),d*Math.sin(l),0])}for(let r=0;r<c;r++){const l=n[r],d=n[(r+1)%c];o.push(...a,...l,...d),o.push(...h,...d,...l)}const f=new ut;return f.setAttribute("position",new Et(o,3)),f.computeVertexNormals(),f}function Ya(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),i=256/2,o=e.createRadialGradient(i,i,0,i,i,i);o.addColorStop(0,"rgba(255,255,255,0.95)"),o.addColorStop(.18,"rgba(235,244,255,0.55)"),o.addColorStop(.5,"rgba(180,210,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=o,e.fillRect(0,0,256,256);const a=(n,c,f)=>{e.save(),e.translate(i,i),e.rotate(n);const r=e.createLinearGradient(-c,0,c,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.92)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(-c,-f/2,c*2,f),e.restore()};a(0,i*.96,3.2),a(Math.PI/2,i*.96,3.2),a(Math.PI/4,i*.56,1.8),a(-Math.PI/4,i*.56,1.8);const h=new ne(t);return h.needsUpdate=!0,h}function qa(){const e=document.createElement("canvas");e.width=1024,e.height=192;const i=e.getContext("2d");i.clearRect(0,0,1024,192),i.font='italic 600 96px Georgia, "Times New Roman", "Songti SC", serif',i.textAlign="center",i.textBaseline="middle",i.shadowColor="rgba(200, 225, 255, 0.72)",i.shadowBlur=5,i.fillStyle="#ffffff",i.fillText("Merry Christmas",1024/2,192/2+4);const o=new ne(e);return o.colorSpace=ke,o.needsUpdate=!0,o}const Wa=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Xa=`
  uniform vec3 u_coreColor;
  uniform vec3 u_rimColor;
  uniform float u_opacity;
  uniform float u_flash;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndv, 2.0);
    float facet = 0.82 + 0.52 * dot(normalize(vNormal), normalize(vec3(-0.6, 0.8, 0.1)));
    vec3 col = mix(u_coreColor * facet, u_rimColor * 1.4, fresnel);
    gl_FragColor = vec4(col * (1.0 + u_flash * 0.6), u_opacity);
  }
`,ni=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fi=`
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform float u_time;
  uniform float u_lighting;
  uniform float u_opacity;
  varying vec2 vUv;
  void main() {
    float lit = 1.0 - smoothstep(u_lighting - 0.012, u_lighting, vUv.x);
    float pulse = 0.72 + 0.28 * sin(vUv.x * 32.0 - u_time * 4.5);
    float delta = (vUv.x - u_lighting) * 72.0;
    float head = exp(-delta * delta) * lit * (1.0 - smoothstep(0.94, 1.0, u_lighting));
    float edgeFade = smoothstep(0.0, 0.025, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
    vec3 col = mix(u_colorA, u_colorB, vUv.x * 0.55 + pulse * 0.45) * (0.68 + 0.32 * pulse) + vec3(1.0) * head * 1.4;
    float alpha = (lit * 0.62 * edgeFade + head * 0.92) * u_opacity;
    #ifdef REFLECTION
      alpha *= 1.0 - smoothstep(0.01, 0.24, vUv.x);
    #endif
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Za=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ka=`
  uniform sampler2D u_map;
  uniform vec3 u_ink;
  uniform float u_reveal;
  uniform float u_opacity;
  varying vec2 vUv;
  void main() {
    vec4 tex = texture2D(u_map, vUv);
    float mask = 1.0 - smoothstep(u_reveal - 0.08, u_reveal + 0.02, vUv.x);
    float alpha = tex.a * mask * u_opacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(tex.rgb * u_ink, alpha);
  }
`,hs=[[.075,.4,0],[.12,2.2,1],[.14,4.1,0],[.09,5.4,2],[.21,1.1,0],[.26,3,0],[.29,5.2,2],[.22,3.9,1],[.32,.3,2],[.39,2.4,0],[.43,4.4,0],[.49,1.4,0],[.54,3.5,1],[.58,5.5,2],[.63,.7,1],[.68,2.7,0],[.72,4.8,0],[.78,1.7,0],[.82,3.9,1],[.87,5.8,0]],Qa=[new q("#e62e3d"),new q("#f7c948"),new q("#38a8ff")];class $a{constructor(){this.group=new xt,this.flareTex=Ya(),this.merryTex=qa(),this.starGroup=new xt,this.starUniforms={u_coreColor:{value:new q("#f8fbff")},u_rimColor:{value:new q("#b8d6ff")},u_opacity:{value:1},u_flash:{value:0}};const t=Ha(.45,.17,.14,5),e=new K({vertexShader:Wa,fragmentShader:Xa,uniforms:this.starUniforms,transparent:!0,depthWrite:!1,side:bo});this.starMesh=new ft(t,e),this.starGroup.add(this.starMesh);const i=new _o({map:this.flareTex,color:new q("#eef6ff"),transparent:!0,opacity:.75,depthWrite:!1,blending:ht});this.flareSprite=new yo(i),this.flareSprite.scale.set(2.3,2.3,1),this.starGroup.add(this.flareSprite),this.group.add(this.starGroup),this.ribbonGroup=new xt,this.ribbonUniforms={u_colorA:{value:new q("#dceeff")},u_colorB:{value:new q("#ffffff")},u_time:{value:0},u_lighting:{value:1},u_opacity:{value:1}};const o=new K({vertexShader:ni,fragmentShader:fi,uniforms:this.ribbonUniforms,transparent:!0,depthWrite:!1,blending:ht,side:ys}),a={...this.ribbonUniforms,u_opacity:{value:.24}};this.reflRibbonUniforms=a;const h=new K({defines:{REFLECTION:1},vertexShader:ni,fragmentShader:fi,uniforms:a,transparent:!0,depthWrite:!1,blending:ht,side:ys});this.mainRibbon=new ft(new ws(new ri,320,.008,5),o),this.reflRibbon=new ft(new ws(new ri(!0),320,.008,4),h),this.ribbonGroup.add(this.mainRibbon,this.reflRibbon),this.baubleGeo=new Re(.109,12,10),this.baubleMat=new Pt({color:"#ffffff",roughness:.22,metalness:.28,emissive:"#3a2a38",emissiveIntensity:.26}),this.baubleCapGeo=new wo(.022,.026,.032,8),this.baubleCapMat=new Pt({color:"#f5d26a",roughness:.25,metalness:.85}),this.baubleIM=new wt(this.baubleGeo,this.baubleMat,hs.length),this.baubleCapIM=new wt(this.baubleCapGeo,this.baubleCapMat,hs.length),this.baubleIM.frustumCulled=!1,this.baubleCapIM.frustumCulled=!1,this._baubleDummy=new qe,this.baubles=hs.map(([n,c,f],r)=>{const l=2.32*(1-n)+.11,d=[l*Math.cos(c),-2.68+5.25*n,l*Math.sin(c)];return this.baubleIM.setColorAt(r,Qa[f]),{pos:d,level:te(d[1]),scale:1.13-n*.48}}),this.baubleIM.instanceColor&&(this.baubleIM.instanceColor.needsUpdate=!0),this.ribbonGroup.add(this.baubleIM,this.baubleCapIM),this.ornaments=new ja,this.ribbonGroup.add(this.ornaments.treeGroup),this.group.add(this.ornaments.baseGiftsGroup),this.group.add(this.ribbonGroup),this.merryUniforms={u_map:{value:this.merryTex},u_ink:{value:new q},u_reveal:{value:0},u_opacity:{value:0}},this.merryMesh=new ft(new Ve(3.02,.56),new K({vertexShader:Za,fragmentShader:Ka,uniforms:this.merryUniforms,transparent:!0,depthWrite:!1,blending:ht})),this.group.add(this.merryMesh)}update({storySec:t,ambientSec:e,seconds:i,spinAngle:o,theme:a,grow:h,opened:n,flash:c,treeWeight:f,visibility:r,bass:l,bloom:d,storyMode:p,camera:m,reduced:y,pixelRatio:_=1}){const[w,C,u]=a,v=this.starUniforms.u_coreColor.value,x=this.starUniforms.u_rimColor.value;v.setRGB(1.65*w+1.04*C+.29*u,.55*w+.34*C+1.15*u,.035*w+1.8*C+1.6*u),x.setRGB(1.45*w+1.15*C+.58*u,1.05-.38*C,.35*w+1.65*C+1.45*u),this.merryUniforms.u_ink.value.setRGB(1-.48*u,.81-.17*C+.16*u,.44+.7*(C+u)),this.starUniforms.u_flash.value=c;const[M,T,R]=Ds(h);this.starGroup.position.set(M,T,R).applyAxisAngle(qe.DEFAULT_UP,o);const z=f*r,j=n||y?1:.82+.16*Math.sin(e*2.5);this.starUniforms.u_opacity.value=z*j,this.starGroup.quaternion.copy(m.quaternion);const I=Math.max(0,i-oe),ot=p&&!y?Math.sin(I*14)*Math.exp(-I*6):0,H=lt(h,.88,1);this.starMesh.rotation.y=.32*Math.sin(h*4*Math.PI)+ot*.18,this.starMesh.rotation.z=-.12*Math.sin(h*2*Math.PI);const at=(.48+.27*H)*(1+.04*l+.12*ot);this.starMesh.scale.setScalar(at),this.flareSprite.material.color.copy(x),this.flareSprite.material.opacity=z*j*(.26+.33*c+.08*l)*Math.min(1.15,d*.55+.4);const ct=(1.34+.62*c+.16*l)*(.85+.16*d);this.flareSprite.scale.set(ct,ct,1),this.starGroup.visible=z>.01,this.ribbonGroup.rotation.y=o,this.ribbonUniforms.u_time.value=t,this.ribbonUniforms.u_lighting.value=n?h:0,this.ribbonUniforms.u_opacity.value=z*(.78-.74*H),this.ribbonUniforms.u_colorA.value.setRGB(1*w+.74*C+.24*u,.67*w+.32*C+.96*u,.66*w+1*C+1*u),this.ribbonUniforms.u_colorB.value.setRGB(1,.99,1),this.reflRibbonUniforms.u_opacity.value=z*(.12-.1*H);const L=this._baubleDummy,Ct=n?f*r:0;for(let F=0;F<this.baubles.length;F++){const U=this.baubles[F],O=n?lt(h,U.level,U.level+.065):0,B=1.42,k=(O<=0?0:O>=1?1:1+(B+1)*Math.pow(O-1,3)+B*Math.pow(O-1,2))*Ct*U.scale;k<.015?(L.scale.setScalar(0),L.updateMatrix(),this.baubleIM.setMatrixAt(F,L.matrix),this.baubleCapIM.setMatrixAt(F,L.matrix)):(L.position.set(U.pos[0],U.pos[1],U.pos[2]),L.rotation.set(0,0,0),L.scale.setScalar(k),L.updateMatrix(),this.baubleIM.setMatrixAt(F,L.matrix),L.position.set(U.pos[0],U.pos[1]+.112*k,U.pos[2]),L.updateMatrix(),this.baubleCapIM.setMatrixAt(F,L.matrix))}this.baubleIM.instanceMatrix.needsUpdate=!0,this.baubleCapIM.instanceMatrix.needsUpdate=!0,this.ornaments.update({storySec:t,theme:a,grow:h,opened:n,treeWeight:f,visibility:r,pixelRatio:_}),this.ribbonGroup.visible=n&&f*r>.01&&h>.002;const P=n?p?nt((i-3.5)/1.45,0,1):1:0,E=f*r*(n?.92:0);this.merryMesh.quaternion.copy(m.quaternion),this.merryMesh.position.set(0,-2.89,2.52).applyQuaternion(m.quaternion),this.merryUniforms.u_reveal.value=P,this.merryUniforms.u_opacity.value=E,this.merryMesh.visible=P>.01&&E>.01}dispose(){this.starMesh.geometry.dispose(),this.starMesh.material.dispose(),this.flareSprite.material.dispose(),this.flareTex.dispose(),this.merryTex.dispose(),this.merryMesh.geometry.dispose(),this.merryMesh.material.dispose(),this.mainRibbon.geometry.dispose(),this.mainRibbon.material.dispose(),this.reflRibbon.geometry.dispose(),this.reflRibbon.material.dispose(),this.baubleGeo.dispose(),this.baubleMat.dispose(),this.baubleCapGeo.dispose(),this.baubleCapMat.dispose(),this.ornaments.dispose()}}const xs=[0,1,0,1,0,2,0,1,0,1,0,0,1,0,1,0],Gi=s=>(s?44:80)*xs.length,Ja=s=>xs[s%xs.length];class tr{constructor(){pe(this,"speed",0);pe(this,"travel",0)}advance(t,e,i){const o=t*.56+.47*Math.sin(t*.22),a=(.5+.5*Math.sin(o-1.1))**5,n=.095*Math.sin(t*.23)+.062*Math.cos(t*.39)+(.31+.045*i)*a*Math.cos(t*.28);return this.speed+=(n-this.speed)*(1-Math.exp(-e*2.4)),this.travel+=this.speed*e,this.travel}}const Le=Gi(!1),cs=1600,us=1e3,er=`
  attribute vec4 a_seed;
  attribute float a_layer;
  uniform float u_time;
  uniform float u_travel;
  uniform float u_pixel;
  varying float v_alpha;
  varying float v_layer;
  varying vec2 v_spin;
  varying float v_tilt;

  void main() {
    float depth = a_layer * 0.5;
    float phase = a_seed.z * 6.283185;
    float rate = mix(0.028, 0.065, depth) * (0.76 + 0.51 * a_seed.w);
    float flutter = u_time * (0.64 + 0.81 * a_seed.y) + phase;
    // 纵向扰动的最大导数小于最小下落速度，保持持续下落。
    float life = a_seed.x + u_time * rate + 0.083 * rate * sin(flutter);
    float fall = fract(life);
    float cycle = floor(life);
    float zSpan = a_layer > 1.5 ? mix(1.9, 5.2, a_seed.z)
                : a_layer > 0.5 ? mix(-3.0, 1.8, a_seed.z)
                : mix(-8.8, -3.2, a_seed.z);
    float xSpan = mix(18.2, 10.6, depth);
    float y = (0.5 - fall) * 12.0;
    float wave = 0.24 * sin(u_time * 0.48 + y * 0.37 + zSpan * 0.41);
    float eddy = sin(flutter) * (0.04 + 0.14 * a_seed.x) + 0.06 * sin(flutter * 1.89);
    float dx = (u_travel + wave + eddy) * (0.58 + 0.55 * depth);
    float x = (fract(a_seed.y + cycle * 0.618034 + dx / xSpan) - 0.5) * xSpan;
    vec4 mvPos = modelViewMatrix * vec4(x, y, zSpan + 0.09 * cos(flutter), 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fade = smoothstep(0.0, 0.08, fall) * (1.0 - smoothstep(0.9, 1.0, fall));
    fade *= 1.0 - smoothstep(0.44, 0.50, abs(x) / xSpan);
    float turn = phase + u_time * (a_seed.x - 0.5) * 1.4 + 0.39 * sin(flutter);
    v_spin = vec2(cos(turn), sin(turn));
    v_tilt = 0.42 + 0.58 * abs(cos(flutter * 0.81 + turn));
    v_layer = a_layer;
    float alpha = a_layer > 1.5 ? 0.52 : a_layer > 0.5 ? 0.48 : 0.31;
    v_alpha = fade * alpha * (0.71 + 0.38 * a_seed.w) * (0.82 + 0.18 * v_tilt);
    float size = a_layer > 1.5 ? 6.0 + 4.2 * a_seed.w
               : a_layer > 0.5 ? 2.7 + 2.2 * a_seed.w : 1.5 + 1.35 * a_seed.w;
    gl_PointSize = clamp(size * 11.5 / max(1.8, -mvPos.z), 1.0, 15.0) * u_pixel;
  }
`,sr=`
  varying float v_alpha;
  varying float v_layer;
  varying vec2 v_spin;
  varying float v_tilt;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float shape;
    if (v_layer > 1.5) {
      vec2 q = vec2(dot(p, v_spin), dot(p, vec2(-v_spin.y, v_spin.x)) / v_tilt);
      float arm = abs(cos(3.0 * atan(q.y, q.x + 0.00001)));
      float edge = 0.37 + 0.58 * arm * arm;
      float crystal = 1.0 - smoothstep(edge * 0.24, edge, length(q));
      shape = 0.58 * crystal + 0.39 * exp(-3.4 * r2);
    } else {
      shape = exp(-3.5 * r2);
    }
    gl_FragColor = vec4(0.87, 0.94, 1.0, shape * v_alpha * (1.0 - smoothstep(0.68, 1.0, r2)));
  }
`,ir=`
  uniform float u_grow;
  attribute vec4 a_seed;
  uniform float u_time;
  uniform float u_wind;
  uniform float u_pixel;
  uniform float u_opacity;
  uniform vec3 u_theme;
  varying vec3 v_color;
  varying float v_alpha;

  void main() {
    float life = fract(a_seed.x + u_time * (0.14 + 0.14 * a_seed.w));
    // 从树冠与光轨各高度诞生
    float level = a_seed.y;
    float baseR = 2.38 * (1.0 - level) + 0.12;
    float angle = a_seed.z * 6.2831853 + life * 1.45;
    float driftOut = baseR + life * (0.55 + 0.85 * a_seed.w);
    float sway = sin(a_seed.z * 12.0 + u_time * 1.6 + life * 6.0) * (0.18 + 0.42 * u_wind);
    float startY = -2.65 + 5.45 * level;
    float y = startY - life * (1.85 + 1.45 * a_seed.w);
    vec3 p = vec3(driftOut * cos(angle) + sway, max(-3.16, y), driftOut * sin(angle));

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float env = smoothstep(0.0, 0.14, life) * (1.0 - smoothstep(0.65, 1.0, life));
    float sourceLevel = (startY + 2.78) / 5.74;
    v_alpha = env * u_opacity * (0.32 + 0.32 * a_seed.w) * smoothstep(sourceLevel, sourceLevel + 0.045, u_grow);

    vec3 cClassic = mix(vec3(1.0, 0.94, 0.78), vec3(0.85, 0.97, 1.0), a_seed.w);
    vec3 cPurple = mix(vec3(0.92, 0.84, 1.0), vec3(1.0, 0.72, 0.92), a_seed.w);
    vec3 cCyber = mix(vec3(0.62, 0.98, 1.0), vec3(1.0, 0.54, 0.88), a_seed.w);
    v_color = cClassic * u_theme.x + cPurple * u_theme.y + cCyber * u_theme.z;

    gl_PointSize = min((2.0 + 2.2 * a_seed.w) * (10.8 / max(1.6, -mvPos.z)) * u_pixel, 14.0 * u_pixel);
  }
`,or=`
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.005) discard;
    float glow = exp(-3.6 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`,ar=`
  attribute vec4 a_seed;
  uniform float u_pixel;
  varying float v_alpha;
  void main() {
    float angle = 6.2831853 * a_seed.x;
    float radius = sqrt(a_seed.y);
    vec3 p = vec3(5.6 * radius * cos(angle), -3.14 + 0.14 * a_seed.z, 5.6 * radius * sin(angle));
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    v_alpha = (0.05 + 0.12 * a_seed.z) * (1.0 - smoothstep(0.45, 1.0, radius));
    gl_PointSize = min((1.2 + 1.4 * a_seed.w) * (11.0 / max(1.5, -mvPos.z)) * u_pixel, 9.0 * u_pixel);
  }
`,rr=`
  uniform vec3 u_tint;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-3.2 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(u_tint * glow * v_alpha, 1.0);
  }
`,nr=`
  attribute float a_size;
  attribute vec3 a_color;
  uniform float u_pixel;
  varying vec3 v_color;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    v_color = a_color;
    gl_PointSize = min(a_size * (11.5 / max(1.5, -mvPos.z)) * u_pixel, 20.0 * u_pixel);
  }
`,fr=`
  varying vec3 v_color;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-12.0 * r2) + 0.28 * exp(-3.5 * r2);
    gl_FragColor = vec4(v_color * glow, 1.0);
  }
`,li=[[[[1,.28,.56],[.95,.72,.22]],[[.22,.96,.84],[.24,.52,1]],[[1,.84,.24],[1,.36,.26]],[[.68,.44,1],[1,.38,.82]],[[.36,.86,1],[.76,.98,.46]]],[[[.3,.98,.92],[.56,.38,1]],[[1,.52,.86],[.46,.62,1]],[[.78,.94,1],[.92,.36,.82]]],[[[1,.86,.36],[1,.34,.28]],[[1,.58,.32],[1,.26,.58]],[[1,.96,.74],[1,.68,.22]]],[[[.24,.98,.62],[.18,.68,1]],[[.46,.96,1],[.68,.38,1]],[[.84,1,.48],[.22,.88,.76]]],[[[1,.38,.72],[1,.78,.48]],[[1,.66,.86],[.72,.46,1]],[[1,.86,.62],[1,.34,.62]]],[[[1,.92,.56],[.96,.58,.16]],[[1,.8,.32],[.88,.38,.14]],[[1,.96,.78],[1,.64,.34]]]],hi=mt.shots.find(s=>s[1]==="title")[0]/mt.playbackRate,ci=mt.shots[mt.shots.length-2][0]/mt.playbackRate,lr=[[oe+.1,-4.1,3.1,-3.6,1.62,"chrysanthemum",0],[oe+.45,4.1,3.2,-3.6,1.62,"ring",1],[oe+.9,-4.5,2.7,-3.9,1.54,"vortex",3],[hi,-3.9,3,-3.6,1.68,"chrysanthemum",0],[hi+.3,3.9,3.1,-3.6,1.68,"heart",4],[ci-1.1,-4.7,3.55,-3.5,1.6,"willow",5],[ci-.42,4.7,3.35,-3.5,1.5,"willow",5]],ds=28e3,Fe=2600;class hr{constructor(){this.group=new xt,this.wind=new tr;const t=new Float32Array(Le*4),e=new Float32Array(Le);for(let r=0;r<Le;r++)t[r*4]=Math.random(),t[r*4+1]=Math.random(),t[r*4+2]=Math.random(),t[r*4+3]=Math.random(),e[r]=Ja(r);const i=new ut;i.setAttribute("position",new Y(new Float32Array(Le*3),3)),i.setAttribute("a_seed",new Y(t,4)),i.setAttribute("a_layer",new Y(e,1)),i.boundingSphere=new Pe(new A,30),this.snowUniforms={u_time:{value:0},u_travel:{value:0},u_pixel:{value:1}},this.snowPoints=new Lt(i,new K({vertexShader:er,fragmentShader:sr,uniforms:this.snowUniforms,transparent:!0,depthWrite:!1,blending:xo})),this.snowPoints.frustumCulled=!1,this.group.add(this.snowPoints);const o=new Float32Array(cs*4);for(let r=0;r<o.length;r++)o[r]=Math.random();const a=new ut;a.setAttribute("position",new Y(new Float32Array(cs*3),3)),a.setAttribute("a_seed",new Y(o,4)),a.boundingSphere=new Pe(new A,22),this.driftUniforms={u_grow:{value:0},u_time:{value:0},u_wind:{value:0},u_pixel:{value:1},u_opacity:{value:1},u_theme:{value:new A(0,1,0)}},this.driftPoints=new Lt(a,new K({vertexShader:ir,fragmentShader:or,uniforms:this.driftUniforms,transparent:!0,depthWrite:!1,blending:ht})),this.driftPoints.frustumCulled=!1,this.group.add(this.driftPoints);const h=new Float32Array(us*4);for(let r=0;r<h.length;r++)h[r]=Math.random();const n=new ut;n.setAttribute("position",new Y(new Float32Array(us*3),3)),n.setAttribute("a_seed",new Y(h,4)),n.boundingSphere=new Pe(new A,20),this.floorUniforms={u_pixel:{value:1},u_tint:{value:new q(.72,.7,.96)}},this.floorPoints=new Lt(n,new K({vertexShader:ar,fragmentShader:rr,uniforms:this.floorUniforms,transparent:!0,depthWrite:!1,blending:ht})),this.floorPoints.frustumCulled=!1,this.group.add(this.floorPoints),this.linePos=new Float32Array(ds*3),this.lineCol=new Float32Array(ds*3);const c=new ut;c.setAttribute("position",new Y(this.linePos,3)),c.setAttribute("color",new Y(this.lineCol,3)),c.setDrawRange(0,0),this.fireworkLines=new Rs(c,new Ei({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ht})),this.fireworkLines.frustumCulled=!1,this.group.add(this.fireworkLines),this.headPos=new Float32Array(Fe*3),this.headCol=new Float32Array(Fe*3),this.headSize=new Float32Array(Fe);const f=new ut;f.setAttribute("position",new Y(this.headPos,3)),f.setAttribute("a_color",new Y(this.headCol,3)),f.setAttribute("a_size",new Y(this.headSize,1)),f.setDrawRange(0,0),this.headUniforms={u_pixel:{value:1}},this.fireworkHeads=new Lt(f,new K({vertexShader:nr,fragmentShader:fr,uniforms:this.headUniforms,transparent:!0,depthWrite:!1,blending:ht})),this.fireworkHeads.frustumCulled=!1,this.group.add(this.fireworkHeads),this.taps=Array.from({length:10},()=>({x:0,y:0,z:0,age:6,kind:"chrysanthemum",size:.8,palette:0})),this.nextTap=0,this.autoTimer=0,this.autoCycle=0,this._prevLineVerts=0,this._prevHeadCount=0}launchFirework(t,e,i=0,o="chrysanthemum",a=1.32,h=null){const n=h??(o==="willow"?5:o==="heart"?4:Math.floor(Math.random()*5));Object.assign(this.taps[this.nextTap++%this.taps.length],{x:t,y:e,z:i,age:0,kind:o,size:a,palette:n})}clearFireworks(){this.taps.forEach(t=>{t.age=6}),this.autoTimer=0}update({seconds:t,ambientSec:e,storySec:i,storyDt:o,uiDt:a,storyFxFade:h=1,visibleHalfW:n=5.6,theme:c,wind:f,snow:r,low:l,reduced:d,pixelRatio:p,storyMode:m,opened:y,grow:_,treeDriftOpacity:w=1}){const[C,u,v]=c,x=new q(.68*C+.74*u+.54*v,.86*C+.7*u+.9*v,.98*C+.98*u+1*v);this.snowUniforms.u_time.value=e,this.snowUniforms.u_travel.value=this.wind.advance(e,a,f),this.snowUniforms.u_pixel.value=p,this.snowPoints.visible=r,this.snowPoints.geometry.setDrawRange(0,Gi(l)),this.driftUniforms.u_grow.value=_,this.driftUniforms.u_time.value=i,this.driftUniforms.u_wind.value=f,this.driftUniforms.u_pixel.value=p,this.driftUniforms.u_opacity.value=w,this.driftUniforms.u_theme.value.set(C,u,v),this.driftPoints.visible=!d&&w>.01,this.driftPoints.geometry.setDrawRange(0,l?700:cs),this.floorUniforms.u_pixel.value=p,this.floorUniforms.u_tint.value.copy(x),this.floorPoints.geometry.setDrawRange(0,l?420:us);const M=Math.max(2.1,n),T=nt(M/4.7,.72,1),R=P=>{const E=P<0?-1:1,F=Math.min(3.3,M*.52),U=Math.min(5.3,M*.84),O=nt((Math.abs(P)-3.3)/2,0,1);return E*it(F,U,O)};if(y&&!d&&o>0&&(!m||t>=oe+.6&&t<50.5)&&(this.autoTimer+=o,this.autoTimer>=1.8)){this.autoTimer=0;const P=["chrysanthemum","ring","vortex","heart","willow"],E=P[this.autoCycle%P.length],F=E==="willow"?5:E==="heart"?4:this.autoCycle%5,U=this.autoCycle%2===0?-1:1;this.autoCycle++;const O=U*(3.3+Math.random()*2),B=R(O),rt=2.2+Math.random()*1.8,k=-3.3-Math.random()*1.2;this.launchFirework(B,rt,k,E,(E==="willow"?1.88:1.62)*T,F)}if(this.headUniforms.u_pixel.value=p,d){this.fireworkLines.geometry.setDrawRange(0,0),this.fireworkHeads.geometry.setDrawRange(0,0);return}let j=0,I=0,ot=l?4:6;const H=l?5:7,at=l?.72:.82,ct=(P,E,F,U,O,B,rt,k,_t,At,vt,Ot)=>{if(j+2>ds)return;const et=j*3;this.linePos[et]=P,this.linePos[et+1]=E,this.linePos[et+2]=F,this.linePos[et+3]=U,this.linePos[et+4]=O,this.linePos[et+5]=B,this.lineCol[et]=rt,this.lineCol[et+1]=k,this.lineCol[et+2]=_t,this.lineCol[et+3]=At,this.lineCol[et+4]=vt,this.lineCol[et+5]=Ot,j+=2},L=(P,E,F,U,O,B,rt)=>{if(I>=Fe)return;const k=I*3;this.headPos[k]=P,this.headPos[k+1]=E,this.headPos[k+2]=F,this.headCol[k]=O,this.headCol[k+1]=B,this.headCol[k+2]=rt,this.headSize[I]=U,I++},Ct=(P,E,F,U,O,B,rt,k=1)=>{if(ot<=0||k<=.01)return;const _t=B==="willow"?2:2.85;if(P<-.5||P>=_t)return;if(ot--,P<0){const Z=nt(1+P/.5,0,1),ze=nt(Z-.18,0,1),yt=F-2.9*(1-Z),De=F-2.9*(1-ze);ct(E,yt,U,E,De,U,k,.92*k,.72*k,.25*k,.18*k,.08*k),L(E,yt,U,9.5,k,.94*k,.78*k);return}const At=li[rt%li.length],vt=B==="ring"?l?56:112:B==="vortex"?l?54:102:B==="heart"?l?52:100:B==="willow"?l?56:114:l?62:128,Ot=B==="willow"?1.05:1.48,et=B==="willow"?.78:.38,Q=E*.65%1.1,Bt=F*.45%.85;for(let Z=0;Z<vt;Z++){const ze=Math.sin(Z*78.233+E*42+F*13)*43758.5453,yt=ze-Math.floor(ze),De=B==="willow"?1.42+.58*yt:1.8+.95*yt;if(P>=De)continue;let zt,Dt,Yt;const Gs=B==="vortex";if(B==="ring"){const W=Z%2,st=Math.PI*2*Math.floor(Z/2)/(vt/2),$=(W===0?1.75:1.08)*O,bt=$*Math.cos(st),It=$*Math.sin(st),Wt=Math.cos(Q),Xt=Math.sin(Q),ue=Math.cos(Bt),Ut=Math.sin(Bt);zt=bt*ue,Dt=It*Wt-bt*Ut*Xt,Yt=It*Xt+bt*Ut*Wt}else if(Gs){const st=Z%6,$=Math.floor(Z/6)/Math.ceil(vt/6),bt=Math.PI*2*st/6+$*1.45,It=(.45+1.55*$)*O;zt=It*Math.cos(bt),Dt=It*Math.sin(bt),Yt=(yt-.5)*.45}else if(B==="heart"){const W=Math.PI*2*Z/vt,st=16*Math.sin(W)**3,$=13*Math.cos(W)-5*Math.cos(2*W)-2*Math.cos(3*W)-Math.cos(4*W),bt=.1*O*(.94+.14*yt);zt=st*bt,Dt=$*bt,Yt=(yt-.5)*.35}else if(B==="willow"){const W=Math.acos(1-2*((Z+.5)/vt)),st=Z*2.39996+E,$=O*(1.25+1.4*Math.sqrt(yt));zt=$*Math.sin(W)*Math.cos(st),Dt=$*Math.cos(W)*.85+.42,Yt=$*Math.sin(W)*Math.sin(st)}else{const W=Math.acos(1-2*((Z+.5)/vt)),st=Z*2.39996+E,$=O*(.95+1.75*Math.sqrt(yt));zt=$*Math.sin(W)*Math.cos(st),Dt=$*Math.cos(W),Yt=$*Math.sin(W)*Math.sin(st)}const[Rt,qt]=At[Z%At.length],ce=Math.min(1,(De-P)*1.4)*(.82+.18*Math.cos(P*16+Z))*it(.5,1,nt(P*14))*k,$i=B==="willow"?.062:.048;let Ns=0,Vs=0,js=0;for(let W=0;W<=H;W++){const st=Math.max(0,P-W*$i),$=(1-Math.exp(-Ot*st))/Ot;let bt=zt,It=Dt;if(Gs){const Ut=st*2.2,de=Math.cos(Ut),Zt=Math.sin(Ut);bt=zt*de-Dt*Zt,It=zt*Zt+Dt*de}const Wt=E+bt*$,Xt=F+It*$-et*st*st,ue=U+Yt*$;if(W===0)L(Wt,Xt,ue,(3.4+2.2*yt)*Math.min(O,1.75),Rt[0]*ce*at,Rt[1]*ce*at,Rt[2]*ce*at);else{const Ut=1-(W-1)/H,de=1-W/H,Zt=ce*Ut*Ut*at,es=ce*de*de*at,ss=(W-1)/H,is=W/H;ct(Ns,Vs,js,Wt,Xt,ue,it(Rt[0],qt[0],ss)*Zt,it(Rt[1],qt[1],ss)*Zt,it(Rt[2],qt[2],ss)*Zt,it(Rt[0],qt[0],is)*es,it(Rt[1],qt[1],is)*es,it(Rt[2],qt[2],is)*es)}if(Ns=Wt,Vs=Xt,js=ue,st<=0)break}}};for(const P of this.taps)P.age+=a,P.age<4.2&&Ct(P.age,P.x,P.y,P.z,P.size,P.kind,P.palette,1);if(m&&y&&h>.01)for(const[P,E,F,U,O,B,rt]of lr)Ct(t-P,R(E),F,U,O*T,B,rt,h);if(j>0){const P=this.fireworkLines.geometry.attributes.position,E=this.fireworkLines.geometry.attributes.color;P.clearUpdateRanges(),E.clearUpdateRanges(),P.addUpdateRange(0,j*3),E.addUpdateRange(0,j*3),P.needsUpdate=!0,E.needsUpdate=!0}if(j!==this._prevLineVerts&&(this.fireworkLines.geometry.setDrawRange(0,j),this._prevLineVerts=j),I>0){const P=this.fireworkHeads.geometry.attributes.position,E=this.fireworkHeads.geometry.attributes.a_color,F=this.fireworkHeads.geometry.attributes.a_size;P.clearUpdateRanges(),E.clearUpdateRanges(),F.clearUpdateRanges(),P.addUpdateRange(0,I*3),E.addUpdateRange(0,I*3),F.addUpdateRange(0,I),P.needsUpdate=!0,E.needsUpdate=!0,F.needsUpdate=!0}I!==this._prevHeadCount&&(this.fireworkHeads.geometry.setDrawRange(0,I),this._prevHeadCount=I)}dispose(){[this.snowPoints,this.driftPoints,this.floorPoints,this.fireworkLines,this.fireworkHeads].forEach(t=>{t.geometry.dispose(),t.material.dispose()})}}const cr=[{tree:[-1.05,-1.05,1.68],cloud:[-2.2,.75,1.6],tilt:-.11,photo:0,scale:.76,tag:"No.01 · 星光"},{tree:[1.18,.15,1.15],cloud:[2.45,1.15,1.2],tilt:.14,photo:1,scale:.64,tag:"No.02 · 冬日"},{tree:[1.88,-1.65,-.95],cloud:[2.15,-1.35,1.9],tilt:.08,photo:2,scale:.62,tag:"No.03 · 夜色"},{tree:[-.95,1.05,-.82],cloud:[-1.85,1.75,.7],tilt:-.13,photo:1,scale:.56,tag:"No.04 · 暖雪"},{tree:[-.55,-2.05,-2.1],cloud:[-2.1,-1.65,1],tilt:-.09,photo:2,scale:.58,tag:"No.05 · 朝夕"}],ui=["./assets/panda.jpg","./assets/winter.jpg","./assets/night.jpg"];function ur(s){const i=document.createElement("canvas");i.width=512,i.height=620;const o=i.getContext("2d"),a=o.createLinearGradient(0,0,512,620);a.addColorStop(0,"#fcf8f0"),a.addColorStop(1,"#ede4d5"),o.fillStyle=a,o.fillRect(0,0,512,620),o.fillStyle="#d7cbb8",o.fillRect(28,28,456,456),o.fillStyle="#554535",o.font='500 22px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="right",o.fillText(s,478,578),o.fillStyle="rgba(195, 168, 128, 0.45)",o.fillRect(34,542,92,2);const h=new ne(i);return h.colorSpace=ke,h.needsUpdate=!0,h}function di(s){const e=document.createElement("canvas");e.width=e.height=512;const i=e.getContext("2d"),o=s.naturalWidth||s.width,a=s.naturalHeight||s.height,h=Math.max(512/o,512/a),n=o*h,c=a*h;i.drawImage(s,(512-n)/2,(512-c)/2,n,c);const f=new ne(e);return f.colorSpace=ke,f.needsUpdate=!0,f}function dr(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);i.addColorStop(0,"rgba(255, 224, 175, 0.55)"),i.addColorStop(.55,"rgba(180, 145, 255, 0.18)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128);const o=new ne(t);return o.needsUpdate=!0,o}class pr{constructor(t){this.group=new xt,this.cards=[],this.pickables=[],this.selectedIndex=-1,this.customActive=!1,this.onReady=t,this.backGlowTex=dr(),this.defaultTextures=[null,null,null],this.customTextures=[],this.peekTexture=null,this._tmpPos=new A,this._tmpTarget=new A,this._tmpCamForward=new A,this._cardNormal=new A,this._tmpQuat=new _s,this._tmpEuler=new Co;const e=new Tt(1,1.22,.028),i=new Ve(.88,.88),o=new Ve(1.75,2),a=new Ve(.46,.38);this.sharedGeos=[e,i,o,a],cr.forEach((h,n)=>{var C;const c=new xt,f=ur(h.tag),r=new Jt({color:1386569,transparent:!0,opacity:1}),l=new Jt({map:f,transparent:!0,opacity:1}),d=new ft(e,[r,r,r,r,l,r]);d.userData.cardIndex=n,c.add(d);const p=new Jt({color:16777215,transparent:!0,opacity:1}),m=new ft(i,p);m.position.set(0,.095,.017),m.userData.cardIndex=n,c.add(m);const y=new Jt({map:this.backGlowTex,transparent:!0,opacity:.42,depthWrite:!1,blending:ht}),_=new ft(o,y);_.position.set(0,0,-.025),c.add(_);let w=null;if(n===0){const u=new Jt({transparent:!0,opacity:0,depthWrite:!1});w=new ft(a,u),w.position.set(.28,.52,.025),w.rotation.z=-.12,c.add(w)}this.group.add(c),this.pickables.push(d,m),this.cards.push({index:n,spot:h,root:c,frameMesh:d,faceMat:l,sideMat:r,photoMesh:m,photoMat:p,glowMat:y,peekMesh:w,frameTex:f,focusBlend:0,storyReveal:n<3?(C=mt.photos[h.photo])==null?void 0:C.reveal:null})}),this.loadDefaults()}loadDefaults(){let t=ui.length+1;const e=()=>{var o;--t===0&&((o=this.onReady)==null||o.call(this))};ui.forEach((o,a)=>{const h=new Image;h.onload=()=>{const n=di(h);this.defaultTextures[a]=n,this.customActive||this.applyDefaultTextures(),e()},h.onerror=e,h.src=o});const i=new Image;i.onload=()=>{var a;const o=new Po(i);o.colorSpace=ke,o.needsUpdate=!0,this.peekTexture=o,(a=this.cards[0])!=null&&a.peekMesh&&(this.cards[0].peekMesh.material.map=o,this.cards[0].peekMesh.material.needsUpdate=!0),e()},i.onerror=e,i.src="./assets/panda-peek.png"}applyDefaultTextures(){this.cards.forEach(t=>{const e=this.defaultTextures[t.spot.photo];e&&(t.photoMat.map=e,t.photoMat.needsUpdate=!0)})}async setCustomFiles(t){const e=Array.from(t||[]).slice(0,5);if(!e.length)return 0;const i=[];for(const o of e){const a=URL.createObjectURL(o);try{const h=await new Promise((n,c)=>{const f=new Image;f.onload=()=>n(f),f.onerror=c,f.src=a});i.push(di(h))}finally{URL.revokeObjectURL(a)}}return i.length?(this.customTextures.forEach(o=>o.dispose()),this.customTextures=i,this.customActive=!0,this.cards.forEach((o,a)=>{o.photoMat.map=i[a%i.length],o.photoMat.needsUpdate=!0}),i.length):0}resetDefaultImages(){this.customTextures.forEach(t=>t.dispose()),this.customTextures=[],this.customActive=!1,this.applyDefaultTextures()}pick(t,e,i){const o=new zi;o.setFromCamera({x:t,y:e},i);const a=o.intersectObjects(this.pickables,!1);for(const h of a){const n=this.cards[h.object.userData.cardIndex];if(n!=null&&n.root.visible&&n.faceMat.opacity>=.15)return n.index}return-1}select(t){return this.selectedIndex=this.selectedIndex===t?-1:t,this.selectedIndex}clearSelection(){this.selectedIndex=-1}update({time:t,storySec:e,dt:i,spinAngle:o,scatter:a,grow:h,snapFocus:n,photoVisibility:c,camera:f,storyMode:r}){const l=r?c:1,d=Math.min(i||.016,.05),p=n?1:1-Math.exp(-d*8.5);f.getWorldDirection(this._tmpCamForward);const m=Math.min(4.6,f.position.length()*.48),y=this._tmpTarget.copy(f.position).addScaledVector(this._tmpCamForward,m),_=2*m*Math.tan(Ae.degToRad(f.fov/2)),w=Math.min(2.15,_*.45,_*f.aspect*.83);let C=0;return this.cards.forEach(u=>{const{spot:v,root:x}=u,M=r&&this.selectedIndex<0&&u.storyReveal?pa(t,u.storyReveal):0,T=this.selectedIndex===u.index?1:0,R=Math.max(M,T);u.focusBlend+=(R-u.focusBlend)*p,Math.abs(u.focusBlend-R)<.002&&(u.focusBlend=R);const z=u.focusBlend;C=Math.max(C,z);const[j,I,ot]=v.tree,[H,at,ct]=v.cloud,L=Math.max(0,(I+2.78)/5.74),Ct=lt(h,L,L+.09),P=1-Ct,E=it(j,H,a)*(1+.24*P),F=it(I,at,a)-.25*P+Math.sin(e*1.15+u.index*1.7)*(.06+.12*a),U=it(ot,ct,a)*(1+.24*P),O=o-1.5*P+a*Math.sin(e*.4+u.index)*.55,B=Math.cos(O),rt=Math.sin(O),k=E*B+U*rt,_t=-E*rt+U*B;this._tmpPos.set(k,F,_t),x.position.lerpVectors(this._tmpPos,y,z);const At=v.scale*it(.72,1.08,a);x.scale.setScalar(it(At,w,z)),z>.005?(this._tmpEuler.set(0,O+Math.atan2(E,U),v.tilt),this._tmpQuat.setFromEuler(this._tmpEuler),x.quaternion.copy(this._tmpQuat).slerp(f.quaternion,z)):x.rotation.set(Math.sin(e*.9+u.index)*.06,O+Math.atan2(E,U),v.tilt+Math.cos(e*.8+u.index)*.04);const vt=this.selectedIndex>=0&&this.selectedIndex!==u.index?.32:1,Ot=this._tmpPos.subVectors(f.position,x.position).normalize(),et=this._cardNormal.set(0,0,1).applyQuaternion(x.quaternion).dot(Ot),Q=Ct*it(l*vt,1,z)*lt(et,.22,.58);if(x.visible=Q>.01,u.faceMat.opacity=Q,u.sideMat.opacity=Q,u.photoMat.opacity=Q,u.glowMat.opacity=Q*it(.11,.16,z),u.peekMesh)if(!this.customActive&&z>.15){const Z=r&&u.storyReveal&&this.selectedIndex<0?lt(t,u.storyReveal[1]+.15,u.storyReveal[1]+1.6)*(1-lt(t,u.storyReveal[2]-1,u.storyReveal[2])):Math.min(1,(z-.15)/.65);u.peekMesh.visible=Z>.01,u.peekMesh.material.opacity=Q*Z,u.peekMesh.position.y=it(.42,.72,Z)}else u.peekMesh.visible=!1}),C}dispose(){var t;this.sharedGeos.forEach(e=>e.dispose()),this.backGlowTex.dispose(),this.defaultTextures.forEach(e=>e==null?void 0:e.dispose()),this.customTextures.forEach(e=>e==null?void 0:e.dispose()),(t=this.peekTexture)==null||t.dispose(),this.cards.forEach(e=>{var i;e.frameTex.dispose(),e.faceMat.dispose(),e.sideMat.dispose(),e.photoMat.dispose(),e.glowMat.dispose(),(i=e.peekMesh)==null||i.material.dispose()})}}const pi=36,be=8.4,kt={festive:[[.76,.16,.2],[.14,.56,.36],[1,.84,.44]],purple:[[.52,.3,.84],[.84,.46,.78],[.96,.88,1]],cyber:[[.1,.64,.84],[.86,.18,.62],[.74,.98,1]]};class mr{constructor(){this.group=new xt,this.slots=[];const t=new Tt(1,.9,1),e=new Tt(1.04,.94,.18),i=new Tt(.18,.94,1.04),o=new Ms(.16,.045,6,12);this.sharedGeos=[t,e,i,o];for(let a=0;a<pi;a++){const h=new xt;h.visible=!1;const n=new Pt({color:16777215,roughness:.42,metalness:.15,transparent:!0,opacity:1}),c=new Pt({color:16768904,roughness:.28,metalness:.4,emissive:new q(2629136),emissiveIntensity:.35,transparent:!0,opacity:1}),f=new ft(t,n),r=new ft(e,c),l=new ft(i,c),d=new ft(o,c);d.position.set(-.14,.54,0),d.rotation.set(.3,.4,.55);const p=new ft(o,c);p.position.set(.14,.54,0),p.rotation.set(.3,-.4,-.55),h.add(f,r,l,d,p),this.group.add(h),this.slots.push({active:!1,root:h,boxMat:n,ribbonMat:c,variant:a%2,age:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,floor:-3.02,rotX:0,rotY:0,rotZ:0,size:.3})}}launch(t,e,i=0,o=!1){const a=this.slots.reduce((n,c)=>n+(c.active?1:0),0);let h=Math.min(o?4:7,(o?16:pi)-a);if(!(h<=0))for(const n of this.slots){if(n.active)continue;const c=-3.02+Math.random()*.22;if(n.active=!0,n.age=0,n.x=t+(Math.random()-.5)*.25,n.y=Math.max(c+.1,e),n.z=i+(Math.random()-.5)*.25,n.floor=c,n.vx=(Math.random()-.5)*4.2,n.vy=2.2+Math.random()*2.4,n.vz=(Math.random()-.5)*3.4,n.rotX=(Math.random()-.5)*6.5,n.rotY=(Math.random()-.5)*7.5,n.rotZ=(Math.random()-.5)*5.5,n.size=.24+Math.random()*.14,n.root.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),n.root.visible=!0,--h===0)break}}clear(){for(const t of this.slots)t.active=!1,t.root.visible=!1}update(t,e){const[i,o,a]=e,h=[0,1,2].map(r=>kt.festive[0][r]*i+kt.purple[0][r]*o+kt.cyber[0][r]*a),n=[0,1,2].map(r=>kt.festive[1][r]*i+kt.purple[1][r]*o+kt.cyber[1][r]*a),c=[0,1,2].map(r=>kt.festive[2][r]*i+kt.purple[2][r]*o+kt.cyber[2][r]*a);let f=0;for(const r of this.slots){if(!r.active)continue;r.age+=t;const l=Math.sqrt(r.vy*r.vy+2*be*Math.max(0,r.y-r.floor)),d=(r.vy+l)/be,p=l*.3,m=d+2*p/be,y=Math.max(0,r.age-m);if(y>1.15){r.active=!1,r.root.visible=!1;continue}f++;const _=Math.min(r.age,d),w=Math.max(0,Math.min(r.age,m)-d),C=r.x+r.vx*(_+w*.42),u=r.z+r.vz*(_+w*.42),v=r.age<d?r.y+r.vy*_-.5*be*_*_:r.floor+p*w-.5*be*w*w;r.root.position.set(C,v,u);const x=_+w*.55;r.root.rotation.set(r.rotX*x,r.rotY*x,r.rotZ*x);const M=Math.exp(-Math.abs(r.age-d)*24)*.18,T=Math.min(1,(1.15-y)/.42),R=r.size*(.7+.3*T);r.root.scale.set(R*(1+M*.6),R*(1-M),R*(1+M*.6));const z=r.variant===0?h:n;r.boxMat.color.setRGB(z[0],z[1],z[2]),r.boxMat.opacity=T,r.ribbonMat.color.setRGB(c[0],c[1],c[2]),r.ribbonMat.emissive.setRGB(c[0]*.25,c[1]*.25,c[2]*.25),r.ribbonMat.opacity=T}return f}dispose(){this.sharedGeos.forEach(t=>t.dispose());for(const t of this.slots)t.boxMat.dispose(),t.ribbonMat.dispose()}}const gr=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vr=`
  uniform float u_time;
  uniform float u_low;
  uniform vec3 u_theme; // x=festive, y=purple, z=cyber
  varying vec3 vDir;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 19.19);
    return fract((q.x + q.y) * q.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(11.3, 6.7);
      a *= 0.5;
    }
    return v;
  }

  // 清澈极夜寒星
  float starField(vec2 uv, float scale, float threshold, float t) {
    vec2 g = uv * scale;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float s = hash(id);
    if (s < threshold) return 0.0;
    vec2 pos = vec2(hash(id + 17.3), hash(id - 9.1)) * 0.68 + 0.16;
    float d = length(f - pos);
    float tw = 0.52 + 0.48 * sin(t * (1.9 + fract(s * 23.0) * 2.8) + s * 62.8);
    float size = mix(0.045, 0.095, fract(s * 41.7));
    float core = smoothstep(size, 0.0, d);
    return core * core * tw * (0.45 + 0.55 * fract(s * 89.3));
  }

  // 一等十字星芒亮星（冷白 / 冰蓝 / 暖金微光）
  vec3 heroStars(vec2 uv, float t) {
    vec2 g = uv * 7.2;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float s = hash(id + 5.7);
    if (s < 0.86) return vec3(0.0);
    vec2 pos = vec2(hash(id + 23.1), hash(id - 14.9)) * 0.56 + 0.22;
    vec2 d = f - pos;
    float r = length(d);
    float tw = 0.66 + 0.34 * sin(t * (2.2 + fract(s * 31.0) * 2.2) + s * 50.0);
    float core = exp(-r * 24.0);
    float spikeH = exp(-abs(d.y) * 62.0) * exp(-abs(d.x) * 8.8);
    float spikeV = exp(-abs(d.x) * 62.0) * exp(-abs(d.y) * 8.8);
    float glow = (core + (spikeH + spikeV) * 0.40) * tw;
    float hue = fract(s * 73.1);
    vec3 tint = hue < 0.48 ? vec3(0.76, 0.90, 1.0)
              : hue < 0.78 ? vec3(1.0, 0.92, 0.78)
              : vec3(0.90, 0.80, 1.0);
    return tint * glow * 0.72;
  }

  // 经典北极极光丝绸垂幕（带细密纵向脉冲光柱与底缘亮带）
  vec2 auroraCurtain(float x, float y, float ridgeY, float span, float rayFreq, float t, float seed) {
    float dy = y - ridgeY;
    float bottom = smoothstep(-0.025, 0.015, dy);
    float fade = exp(-max(0.0, dy) / max(0.05, span));
    float r1 = noise(vec2(x * rayFreq + t * 0.16 + seed, y * 1.3 - t * 0.06));
    float r2 = noise(vec2(x * rayFreq * 2.35 - t * 0.11 + seed * 2.0, y * 2.5));
    float r3 = 0.5 + 0.5 * sin(x * rayFreq * 1.8 + r1 * 3.8 + t * 0.75 + seed);
    float rays = 0.34 + 0.66 * pow(clamp(r1 * 0.52 + r2 * 0.30 + r3 * 0.28, 0.0, 1.0), 1.18);
    float curtain = bottom * fade * rays;
    float core = exp(-pow(dy / 0.022, 2.0)) * (0.48 + 0.52 * rays);
    return vec2(curtain, core);
  }

  // 经典极夜极光：翡翠薄荷绿 → 冰极光青 → 上缘淡紫微韵（随三套主题微妙呼应）
  vec3 evalPolarAurora(float az, float el, float t) {
    // 底部主色（经典翡翠薄荷绿，随主题微调）
    vec3 colEmerald = vec3(0.14, 0.94, 0.58) * u_theme.x
                    + vec3(0.62, 0.19, 0.94) * u_theme.y
                    + vec3(0.10, 0.94, 0.82) * u_theme.z;
    // 中段过渡色（冰极光青）
    vec3 colCyan    = vec3(0.16, 0.76, 0.88) * u_theme.x
                    + vec3(0.46, 0.27, 1.0) * u_theme.y
                    + vec3(0.14, 0.84, 1.00) * u_theme.z;
    // 顶部上缘色（淡紫微韵，霓虹主题略增强洋红紫）
    vec3 colViolet  = vec3(0.46, 0.34, 0.86) * u_theme.x
                    + vec3(0.62, 0.34, 0.94) * u_theme.y
                    + vec3(0.17, 0.62, 1.0) * u_theme.z;

    vec3 acc = vec3(0.0);

    // 1. 左侧至正中高空蜿蜒主幕（柔和 S 形舒展）
    float r1 = 0.10 + 0.11 * sin(az * 1.85 + t * 0.20 + 0.5) + 0.04 * cos(az * 3.8 - t * 0.15);
    vec2 c1 = auroraCurtain(sin(az) * 1.85 + cos(az) * 0.45, el, r1, 0.27, 10.5, t, 1.4);
    float g1 = clamp((el - r1) / 0.28, 0.0, 1.0);
    vec3 k1 = mix(colEmerald, colCyan, smoothstep(0.08, 0.46, g1));
    k1 = mix(k1, colViolet, smoothstep(0.44, 0.92, g1));
    acc += k1 * c1.x * 0.46 + mix(colEmerald, vec3(0.76, 1.0, 0.92), 0.35) * c1.y * 0.24;

    // 2. 右侧高空飘逸副幕（层次纵深）
    float r2 = 0.22 + 0.095 * cos(az * 2.35 - t * 0.18 + 1.3) + 0.035 * sin(az * 4.6 + t * 0.20);
    vec2 c2 = auroraCurtain(sin(az * 1.35) * 1.75, el, r2, 0.28, 12.0, t * 0.88, 6.2);
    float g2 = clamp((el - r2) / 0.28, 0.0, 1.0);
    vec3 k2 = mix(colCyan, colEmerald, 0.40 + 0.30 * sin(az * 2.0 + t * 0.16));
    k2 = mix(k2, colViolet, smoothstep(0.32, 0.88, g2));
    acc += k2 * c2.x * 0.36 + colCyan * c2.y * 0.16;

    // 3. 远空低幕轻柔极光丝带（低配时跳过第三层以省性能）
    if (u_low < 0.5) {
      float r3 = 0.03 + 0.06 * sin(az * 2.9 - t * 0.22 + 2.4);
      vec2 c3 = auroraCurtain(sin(az) * 2.1, el, r3, 0.18, 13.0, t * 1.04, 11.7);
      vec3 k3 = mix(colEmerald, colViolet, smoothstep(0.15, 0.85, clamp((el - r3) / 0.18, 0.0, 1.0)));
      acc += k3 * c3.x * 0.22 + colEmerald * c3.y * 0.10;
    }

    return acc * smoothstep(-0.10, 0.06, el);
  }

  void main() {
    vec3 dir = normalize(vDir);
    float az = atan(dir.x, -dir.z);
    float el = dir.y;
    float horizon = -0.15;

    // ==================== 1. 纯粹深邃的北极极夜夜空底色 ====================
    // 天顶墨蓝黑 → 中空午夜极夜蓝 → 地平线极冷寒靛蓝微光（三主题略带微妙底色呼吸）
    vec3 zenithCol = vec3(0.004, 0.008, 0.022);
    vec3 midCol    = vec3(0.008, 0.018, 0.048) * u_theme.x
                   + vec3(0.019, 0.008, 0.055) * u_theme.y
                   + vec3(0.007, 0.015, 0.050) * u_theme.z;
    vec3 horCol    = vec3(0.024, 0.058, 0.102) * u_theme.x
                   + vec3(0.037, 0.017, 0.105) * u_theme.y
                   + vec3(0.009, 0.082, 0.134) * u_theme.z;

    vec3 skyCol = mix(horCol, midCol, smoothstep(horizon, 0.18, el));
    skyCol = mix(skyCol, zenithCol, smoothstep(0.14, 0.62, el));

    // 极淡深空暗银河微带（增添极夜宇宙纵深，不抢戏不发灰）
    float mwCoord = (el - 0.18) * 1.15 - (az + 0.26) * 0.42;
    float mwBand = exp(-pow(mwCoord / 0.20, 2.0)) * smoothstep(horizon + 0.06, 0.22, el);
    if (u_low < 0.5 && mwBand > 0.01) {
      float mwTex = fbm(vec2(az * 3.2 + el * 2.0, el * 4.8 - az * 1.4));
      float mwDust = smoothstep(0.42, 0.70, fbm(vec2(az * 6.8 + 1.9, el * 8.4)));
      vec3 mwCol = mix(vec3(0.035, 0.062, 0.145), vec3(0.075, 0.055, 0.140), smoothstep(0.35, 0.72, mwTex));
      skyCol += mwCol * mwBand * (0.45 + 0.55 * mwTex) * (1.0 - 0.45 * mwDust) * 0.68;
    }

    // ==================== 2. 经典极夜极光（翡翠绿 → 冰青 → 上缘淡紫） ====================
    vec3 aurora = evalPolarAurora(az, el, u_time);
    skyCol += aurora * vec3(0.13, 0.18, 0.29);

    // ==================== 3. 锐利极夜繁星 + 十字星芒一等亮星 ====================
    vec2 starUv = vec2(az * 1.45, el * 2.15);
    float stars = starField(starUv, 20.0, 0.72, u_time) * 0.78
                + starField(starUv + 3.7, 38.0, 0.77, u_time * 1.15) * 0.52;
    if (u_low < 0.5) {
      stars += starField(starUv - 6.1, 66.0, 0.83, u_time * 0.90) * 0.34;
    }
    float starMask = smoothstep(horizon + 0.02, 0.14, el);
    skyCol += vec3(0.88, 0.94, 1.0) * stars * (1.0 + 0.65 * mwBand) * starMask * 0.78;
    skyCol += heroStars(starUv, u_time) * starMask * 0.78;

    // 在树后铺一层冷蓝逆光，托出深色枝叶的轮廓。
    vec2 back = vec2(az / 0.27, (el + 0.02) / 0.26);
    vec3 halo = vec3(0.002, 0.032, 0.16) * u_theme.x
              + vec3(0.044, 0.007, 0.151) * u_theme.y
              + vec3(0.003, 0.061, 0.145) * u_theme.z;
    skyCol += halo * exp(-dot(back, back));

    // ==================== 4. 宽柔过渡的深黑镜面夜地 ====================
    float groundMask = 1.0 - smoothstep(horizon - 0.075, horizon + 0.068, el);
    float gDepth = clamp((horizon - el) / 0.42, 0.0, 1.0);
    vec3 blackGround = mix(vec3(0.008, 0.014, 0.028), vec3(0.002, 0.003, 0.008), pow(gDepth, 0.62));
    if (u_low < 0.5) {
      float mirrorFade = exp(-gDepth * 5.6);
      float ripple = 0.65 + 0.35 * sin(gDepth * 90.0 - u_time * 1.0 + noise(vec2(az * 12.0, gDepth * 18.0)) * 3.0);
      vec3 reflAur = evalPolarAurora(az, horizon + gDepth * 0.55, u_time);
      blackGround += reflAur * mirrorFade * ripple * 0.035;
    }
    float horizonFog = exp(-pow((el - horizon) / 0.065, 2.0)) * 0.14;
    vec3 fogCol = vec3(0.020, 0.042, 0.088);

    vec3 col = mix(skyCol, blackGround, groundMask);
    col = mix(col, fogCol, horizonFog);

    // 严格控制在 Bloom 阈值 0.52 以下（峰值 ~0.44），保持极夜清澈通透不糊白
    col = col / (1.0 + col * 0.65);
    col = min(col, vec3(0.44));

    gl_FragColor = vec4(col, 1.0);
  }
`,br=`
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float u_time;
  uniform float u_pixel;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y += sin(u_time * 0.45 + aPhase) * 0.16;
    p.x += cos(u_time * 0.35 + aPhase * 1.3) * 0.12;
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float tw = 0.20 + 0.80 * pow(0.5 + 0.5 * sin(u_time * (2.0 + fract(aPhase) * 2.8) + aPhase * 6.28), 2.3);
    vColor = aColor;
    vAlpha = tw;
    gl_PointSize = clamp(aSize * (0.62 + 0.52 * tw) * u_pixel * (30.0 / max(8.0, -mvPos.z)), 1.8, 22.0);
  }
`,_r=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r = length(uv);
    if (r > 1.0) discard;
    float core = exp(-r * 6.0);
    float spikeH = exp(-abs(uv.y) * 16.0) * exp(-abs(uv.x) * 2.8);
    float spikeV = exp(-abs(uv.x) * 16.0) * exp(-abs(uv.y) * 2.8);
    float shape = clamp(core + (spikeH + spikeV) * 0.58, 0.0, 1.0);
    float alpha = shape * vAlpha * 0.72;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor * (0.78 + 0.32 * core), alpha);
  }
`,_e=6,Nt=960;class yr{constructor(){this.group=new xt,this.uniforms={u_time:{value:0},u_low:{value:0},u_theme:{value:new A(0,1,0)}};const t=new Re(48,48,32),e=new K({vertexShader:gr,fragmentShader:vr,uniforms:this.uniforms,side:So,depthWrite:!1,depthTest:!1});this.mesh=new ft(t,e),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this._buildPolarStars(),this._buildMeteors(),this._lastTime=0}_buildPolarStars(){const t=new Float32Array(Nt*3),e=new Float32Array(Nt),i=new Float32Array(Nt),o=new Float32Array(Nt*3),a=[new q("#eef6ff"),new q("#9cd8ff"),new q("#7cf5d0"),new q("#ffe8be"),new q("#cbb6ff")];let h=8841;const n=()=>(h=h*16807%2147483647,(h-1)/2147483646);for(let r=0;r<Nt;r++){const l=(n()-.5)*Math.PI*2,d=-.05+Math.pow(n(),.85)*.8,p=41.5+(n()-.5)*3.5;t[r*3]=Math.sin(l)*Math.cos(d)*p,t[r*3+1]=Math.sin(d)*p,t[r*3+2]=-Math.cos(l)*Math.cos(d)*p,e[r]=2.8+Math.pow(n(),2.6)*10.5,i[r]=n()*12;const m=a[Math.floor(n()*a.length)];o[r*3]=m.r,o[r*3+1]=m.g,o[r*3+2]=m.b}const c=new ut;c.setAttribute("position",new Y(t,3)),c.setAttribute("aSize",new Y(e,1)),c.setAttribute("aPhase",new Y(i,1)),c.setAttribute("aColor",new Y(o,3)),this.sparkleUniforms={u_time:{value:0},u_pixel:{value:1}};const f=new K({vertexShader:br,fragmentShader:_r,uniforms:this.sparkleUniforms,transparent:!0,depthWrite:!1,blending:ht});this.sparklePoints=new Lt(c,f),this.sparklePoints.renderOrder=-9,this.sparklePoints.frustumCulled=!1,this.group.add(this.sparklePoints)}_buildMeteors(){this.meteorPositions=new Float32Array(_e*2*3),this.meteorColors=new Float32Array(_e*2*3);const t=new ut;t.setAttribute("position",new Y(this.meteorPositions,3)),t.setAttribute("color",new Y(this.meteorColors,3));const e=new Ei({vertexColors:!0,transparent:!0,opacity:.9,blending:ht,depthWrite:!1});this.meteorsLine=new Rs(t,e),this.meteorsLine.renderOrder=-8,this.meteorsLine.frustumCulled=!1,this.group.add(this.meteorsLine),this.meteors=Array.from({length:_e},(i,o)=>({active:!1,age:0,life:1,nextAt:1.2+o*2.2,start:new A,vel:new A,tailLen:.2,tint:new q("#d8f6ff")}))}_spawnMeteor(t,e){t.active=!0,t.age=0,t.life=.72+Math.random()*.48,t.nextAt=e+t.life+1.8+Math.random()*3.4;const i=(Math.random()-.5)*2.1,o=.18+Math.random()*.44,a=40;t.start.set(Math.sin(i)*Math.cos(o)*a,Math.sin(o)*a,-Math.cos(i)*Math.cos(o)*a);const h=Math.random()<.5?1:-1;t.vel.set(h*(13+Math.random()*10),-(6.8+Math.random()*5.2),(Math.random()-.5)*4),t.tailLen=.16+Math.random()*.12;const n=["#e4f8ff","#a8ffdf","#d8ccff","#fff4d8","#ffffff"];t.tint.set(n[Math.floor(Math.random()*n.length)])}update(t,e,i,o=1,a=!1){const h=Math.min(.05,Math.max(0,t-this._lastTime));this._lastTime=t,this.uniforms.u_time.value=t,this.uniforms.u_low.value=a?1:0,this.uniforms.u_theme.value.set(e[0],e[1],e[2]),this.sparkleUniforms.u_time.value=t,this.sparkleUniforms.u_pixel.value=o,this.sparklePoints.geometry.setDrawRange(0,a?Math.floor(Nt*.45):Nt),this.group.position.copy(i.position);const n=a?3:_e,c=this.meteorPositions,f=this.meteorColors;for(let r=0;r<_e;r++){const l=this.meteors[r];r<n&&!l.active&&t>=l.nextAt&&this._spawnMeteor(l,t);const d=r*6;if(l.active&&(l.age+=h,l.age>=l.life&&(l.active=!1)),l.active&&r<n){const p=l.age/l.life,m=Math.sin(Math.min(1,p)*Math.PI),y=l.start.x+l.vel.x*l.age,_=l.start.y+l.vel.y*l.age,w=l.start.z+l.vel.z*l.age,C=Math.max(0,l.age-l.tailLen),u=l.start.x+l.vel.x*C,v=l.start.y+l.vel.y*C,x=l.start.z+l.vel.z*C;c[d]=y,c[d+1]=_,c[d+2]=w,c[d+3]=u,c[d+4]=v,c[d+5]=x;const M=m*1.2;f[d]=l.tint.r*M,f[d+1]=l.tint.g*M,f[d+2]=l.tint.b*M,f[d+3]=l.tint.r*m*.04,f[d+4]=l.tint.g*m*.05,f[d+5]=l.tint.b*m*.1}else c[d]=c[d+1]=c[d+2]=0,c[d+3]=c[d+4]=c[d+5]=0,f[d]=f[d+1]=f[d+2]=0,f[d+3]=f[d+4]=f[d+5]=0}this.meteorsLine.geometry.attributes.position.needsUpdate=!0,this.meteorsLine.geometry.attributes.color.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.sparklePoints.geometry.dispose(),this.sparklePoints.material.dispose(),this.meteorsLine.geometry.dispose(),this.meteorsLine.material.dispose()}}const mi=Math.PI*2;function ye(s,t){return s==="tree"?mi*2*t:s==="cloud"?mi*3*t:0}class wr{constructor(t,e){this.canvas=t,this.width=1,this.height=1,this.pixelRatio=1,this.low=!1,this.slow=!1,this.renderer=new To({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.info.autoReset=!1,this.renderer.toneMapping=ki,this.renderer.toneMappingExposure=.92,this.scene=new Ao,this.scene.background=new q("#090a1a"),this.scene.add(new Ro(14477055,.92));const i=new Ws(16774367,1.48);i.position.set(4,8,6),this.scene.add(i);const o=new Ws(10017023,.72);o.position.set(-5,6,-8),this.scene.add(o),this.camera=new ko(45,1,.1,100),this.defaultCamPos=new A(0,.55,10.6),this.camera.position.copy(this.defaultCamPos),this.controls=new Io(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=4.4,this.controls.maxDistance=18.8,this.controls.minPolarAngle=Math.PI*.18,this.controls.maxPolarAngle=Math.PI*.72,this.controls.target.set(0,-.1,0),this.controls.update(),this._softMinDist=5.4,this._softMaxDist=16.2,this._camOffset=new A,this.userOrbiting=!1,this.hasInteracted=!1,this.resettingCamera=!1,this._resetTarget=new A(0,-.1,0),this._upAxis=new A(0,1,0),this.controls.addEventListener("start",()=>{this.userOrbiting=!0,this.hasInteracted=!0,this.resettingCamera=!1}),this.controls.addEventListener("end",()=>{this.userOrbiting=!1}),this.composer=new $o(this.renderer),this.composer.addPass(new Jo(this.scene,this.camera)),this.bloomPass=new re(new G(1,1),.34,.62,.52),this.composer.addPass(this.bloomPass),this.composer.addPass(new sa),this.aurora=new yr,this.tree=new Da,this.starRibbon=new $a,this.atmosphere=new hr,this.gallery=new pr(e),this.gifts=new mr,this.scene.add(this.aurora.group),this.scene.add(this.tree.crown,this.tree.points),this.scene.add(this.tree.reflectionPoints),this.scene.add(this.starRibbon.group),this.scene.add(this.atmosphere.group),this.scene.add(this.gallery.group),this.scene.add(this.gifts.group),this.spinPhase=0,this.lastPhase=null,this.snapFocus=!1,this.scatterBlend=0,this.burst=new A(0,0,1),this._rayPlane=new Ri(new A(0,0,1),0),this._raycaster=new zi,this._hitVec=new A}resize(t,e,i=1){this.width=Math.max(1,t),this.height=Math.max(1,e),this.deviceRatio=i||1,this.pixelRatio=Math.min(this.deviceRatio,this.low?1:1.5),this.camera.aspect=this.width/this.height;const o=this.width<this.height,a=Math.tan(Ae.degToRad(this.camera.fov/2)),h=2.9/(a*this.camera.aspect)+.65,n=4.18/(a*Math.max(.64,1-136/this.height)),c=Math.max(h,n);this._resetTarget.y=-Math.min(.86,58*c*2*a/this.height),this.defaultCamPos.set(0,o?.35:.55,c),this._softMaxDist=Math.max(16.2,c*1.16),this.controls.maxDistance=this._softMaxDist+2.6,!this.userOrbiting&&!this.hasInteracted&&(this.controls.target.copy(this._resetTarget),this.camera.position.copy(this.defaultCamPos),this.controls.update()),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height);const f=this.low?.5:1;this.bloomPass.setSize(Math.max(1,Math.round(this.width*f)),Math.max(1,Math.round(this.height*f)))}resetCamera(){this.resettingCamera=!0,this.hasInteracted=!1,this.gallery.clearSelection()}launchAtScreen(t,e){const i=this.canvas.getBoundingClientRect(),o=(t-i.left)/i.width*2-1,a=-((e-i.top)/i.height)*2+1,h=this.gallery.pick(o,a,this.camera);if(h>=0)return{type:"card",index:this.gallery.select(h)};if(this.gallery.selectedIndex>=0)return this.gallery.clearSelection(),{type:"card",index:-1};if(this._raycaster.setFromCamera({x:o,y:a},this.camera),this._rayPlane.normal.copy(this.camera.position).normalize(),this._rayPlane.constant=0,this._raycaster.ray.intersectPlane(this._rayPlane,this._hitVec)){const n=nt(this._hitVec.x,-4.5,4.5),c=nt(this._hitVec.y,-2.5,4.2),f=nt(this._hitVec.z,-2.5,2.5);this.gifts.launch(n,c,f,this.low||this.slow);const r=["chrysanthemum","ring","heart"],l=r[Math.floor(Math.random()*r.length)];this.atmosphere.launchFirework(n,c,f-.6,l,1.18),this.burst.set(n,c,0)}return{type:"gift"}}resetEffects(){this.gallery.clearSelection(),this.snapFocus=!0,this.atmosphere.clearFireworks(),this.gifts.clear(),this.burst.z=1}getRenderStats(){const t=this.renderer.info.render;return{drawCalls:t.calls,triangles:t.triangles}}draw({time:t,idleTime:e,ambientSec:i,storySec:o,theme:a,lighting:h,flash:n,options:c,rhythm:f,storyDt:r,uiDt:l,storyFxFade:d=1}){const p=c.mode!=="free",m=c.quality==="low"||c.quality==="auto"&&this.slow;!!this.low!=!!m&&(this.low=m,this.resize(this.width,this.height,this.deviceRatio));const[y,_,w]=a;this.aurora.update(i,a,this.camera,this.pixelRatio,m);const C=p?Li(t):{from:"tree",to:"tree",amount:0,color:mt.themes.gold,photoVisibility:1},u=C.from==="heart"?"cloud":C.from,v=C.to==="heart"?"cloud":C.to;this.tree.setShapes(u,v);const x=p?0:c.scattered?1:0,M=Math.min(l||.016,.05),T=Math.min(Math.max(r||0,0),.05);this.scatterBlend+=(x-this.scatterBlend)*(1-Math.exp(-M*4.5)),Math.abs(this.scatterBlend-x)<.002&&(this.scatterBlend=x);const R=t/gt;if(c.spin&&this.gallery.selectedIndex<0&&T>0&&!c.seeking&&(p?this.lastPhase!=null&&!this.snapFocus&&(this.spinPhase+=R-this.lastPhase):this.spinPhase+=T/(gt/mt.playbackRate)),this.lastPhase=p?R:null,this.burst.z<1&&(this.burst.z=Math.min(1,this.burst.z+M/1.45)),this.resettingCamera){const Q=1-Math.exp(-M*7.5);this.camera.position.lerp(this.defaultCamPos,Q),this.controls.target.lerp(this._resetTarget,Q),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.resettingCamera=!1)}else if(!this.userOrbiting){this._camOffset.subVectors(this.camera.position,this.controls.target);const Q=this._camOffset.length();if(Q<this._softMinDist||Q>this._softMaxDist){const Bt=nt(Q,this._softMinDist,this._softMaxDist),Z=Q+(Bt-Q)*(1-Math.exp(-M*10.5));this._camOffset.multiplyScalar(Z/Math.max(.001,Q)),this.camera.position.copy(this.controls.target).add(this._camOffset)}if(!c.reduced&&this.gallery.selectedIndex<0&&T>0){const Bt=Math.sin(o*.35)*5e-4*(T/.0167);this.camera.position.applyAxisAngle(this._upAxis,Bt)}}this.controls.update();const[z,j,I]=f.level,ot=c.bloom/100,H=Math.max(0,(z-.45)/.55);this.bloomPass.strength=ot*(m?.28:.42)*(1+.32*H*H),this.bloomPass.radius=.58+.12*ot;const at=t/mt.playbackRate,ct=!p||c.reduced?1:c.opened?nt(at/oe,0,1):0,L=ct<=0||ct>=1?ct:.5-.5*Math.cos(Math.PI*ct),Ct=Math.min(c.particleLimit/mt.particleCount,m?.46:1);this.tree.setDensity(c.reduced?Math.min(.3,Ct):Ct);const P=this.tree.uniforms,E=p?1-lt(t,16,21):1,F=p?lt(t,...mt.showPhotos):1;P.u_turn.value.set(ye(u,this.spinPhase),ye(v,this.spinPhase));const[U,O,B]=C.color;P.u_color.value.setRGB(y*U+_*(.62+.18*U)+w*(.18+.15*U),y*O+_*(.24+.18*O)+w*(.67+.22*O),y*B+(_+w)*(.91+.09*B)),P.u_mix.value=C.amount,P.u_scatter.value=this.scatterBlend,P.u_phase.value=(t+e)/gt,P.u_pixel.value=this.pixelRatio,P.u_festive.value=y*Math.max(E,F),P.u_purple.value=_+w,P.u_cyber.value=w,P.u_grow.value=L,P.u_visibility.value=1-(c.heartOpacity||0),P.u_bloom.value=ot,P.u_focusDist.value=this.camera.position.length(),P.u_audio.value.set(z*ls.bassSize,j*ls.midHue,f.phase,0),P.u_burst.value.copy(this.burst);const rt=it(+(u==="tree"),+(v==="tree"),C.amount)*(1-this.scatterBlend),k=this.tree.reflectionUniforms;k.u_turn.value=ye("tree",this.spinPhase),k.u_phase.value=(t+e)/gt,k.u_pixel.value=this.pixelRatio,k.u_purple.value=_+w,k.u_cyber.value=w,k.u_grow.value=L,k.u_opacity.value=rt*(1-(c.heartOpacity||0));const _t=this.tree.crown;_t.visible=k.u_opacity.value>.01&&L>.01,_t.rotation.y=k.u_turn.value,_t.material.uniforms.u_grow.value=L,_t.material.uniforms.u_visibility.value=k.u_opacity.value,_t.material.uniforms.u_theme.value.set(y,_,w),this.tree.reflectionPoints.visible=k.u_opacity.value>.01&&L>.005,this.starRibbon.update({storySec:o,ambientSec:i,seconds:at,spinAngle:ye("tree",this.spinPhase),theme:a,grow:L,opened:c.opened||!p,flash:p?n:0,camera:this.camera,reduced:c.reduced,treeWeight:rt,visibility:1-(c.heartOpacity||0),bass:z,bloom:ot,storyMode:p,pixelRatio:this.pixelRatio});const At=this.gallery.update({time:t,storySec:o,dt:M,spinAngle:ye("tree",this.spinPhase),snapFocus:this.snapFocus||c.seeking,scatter:p?it(+(u==="cloud"),+(v==="cloud"),C.amount):this.scatterBlend,grow:L,photoVisibility:C.photoVisibility,camera:this.camera,storyMode:p});this.snapFocus=!1,this.bloomPass.strength*=1-.86*At,this.gifts.update(M,a);const vt=Math.max(6,this.camera.position.length()+3.5),et=Math.tan(Ae.degToRad(this.camera.fov*.5))*vt*this.camera.aspect;return this.atmosphere.update({seconds:at,ambientSec:i,storySec:o,storyDt:T,uiDt:M,storyFxFade:d,visibleHalfW:et,theme:a,wind:I*ls.trebleSnow,snow:c.snow,low:m,reduced:c.reduced,pixelRatio:this.pixelRatio,storyMode:p,opened:c.opened||!p,grow:L,treeDriftOpacity:rt*lt(L,.12,.55)*(1-(c.heartOpacity||0))}),this.renderer.info.reset(),this.composer.render(),{cardFocus:At,low:m}}dispose(){this.controls.dispose(),this.aurora.dispose(),this.tree.dispose(),this.starRibbon.dispose(),this.atmosphere.dispose(),this.gallery.dispose(),this.gifts.dispose(),this.composer.dispose(),this.renderer.dispose()}}const je=Math.PI*2,Ni=s=>Math.max(0,Math.min(1,s)),Vt=s=>(s=Ni(s),s*s*(3-2*s)),gi=[[[255,146,185],[233,95,156],[255,186,106],[255,229,219]],[[213,175,255],[249,128,201],[156,145,255],[247,234,255]],[[90,244,255],[255,83,193],[132,130,255],[225,250,255]]];function Mr(s){const t=[];let e=0;for(let o=0;o<=1024;o++){const a=je*o/1024,h=16*Math.sin(a)**3,n=-13*Math.cos(a)+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a);o&&(e+=Math.hypot(h-t[o-1].x,n-t[o-1].y)),t.push({x:h,y:n,length:e})}let i=0;return Array.from({length:s},(o,a)=>{for(;t[i].length<e*a/s;)i++;return t[i]})}function vi(s){const t=(s%2+2)%2;return t<=1?t:2-t}class xr{constructor(t){this.canvas=t,this.ctx=t.getContext("2d"),this.near=this.speed=this.phase=0,this.previous=null,this.particles=Mr(284).map(i=>({target:i,x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,seed:Math.random()*je,radius:.55+Math.random()*1.05,color:Math.floor(Math.random()*4)}));const e=t.parentElement;this._onMove=i=>{const o=t.getBoundingClientRect();if(!o.width)return;const a=Math.hypot(i.clientX-o.left-o.width/2,i.clientY-o.top-o.height/2);this.near=1-Vt(a/(Math.min(o.width,o.height)*.44))},this._onLeave=()=>{this.near=0},e.addEventListener("pointermove",this._onMove),e.addEventListener("pointerleave",this._onLeave)}draw(t,e=!1,i=[1,0,0]){const{canvas:o,ctx:a}=this,h=o.clientWidth,n=o.clientHeight;if(!h||!n)return;const c=Math.min(devicePixelRatio||1,1.5);(o.width!==Math.round(h*c)||o.height!==Math.round(n*c))&&(o.width=Math.round(h*c),o.height=Math.round(n*c)),a.setTransform(c,0,0,c,0,0);const f=t-this.previous;if(this.previous===null||f<0||f>.25)this.phase=Math.max(0,t-.35)/1.5,this.speed=0;else{this.speed+=(this.near-this.speed)*(1-Math.exp(-f*4));const v=Math.max(0,t-.35)-Math.max(0,this.previous-.35);this.phase+=v/(1.5-.42*this.speed)}this.previous=t;const r=this.phase%1,l=.29,d=Math.min(h,n),p=d*.4/32,m=e?0:Vt((r-.19)/.1)*(1-Vt((r-l)/.12)),y=e?0:Vt((r-l)/.12)*(1-Vt((r-.41)/.18)),_=1-.15*m+.11*y,w=1-.1*m+.07*y;a.clearRect(0,0,h,n);const C=gi[0].map((v,x)=>v.map((M,T)=>Math.round(i.reduce((R,z,j)=>R+z*gi[j][x][T],0))).join(",")),u=r-l;if(!e&&u>=0){const v=(1-Math.exp(-u*90))*Math.exp(-u*7)*(1+.22*this.speed),x=d*(.08+.29*(1-Math.exp(-u*14))),M=a.createRadialGradient(h/2,n/2,0,h/2,n/2,x);M.addColorStop(0,`rgba(255,232,222,${.49*v})`),M.addColorStop(.33,`rgba(${C[1]},${.32*v})`),M.addColorStop(.7,`rgba(${C[2]},${.14*v})`),M.addColorStop(1,"rgba(161,95,198,0)"),a.fillStyle=M,a.fillRect(h/2-x,n/2-x,x*2,x*2)}for(const v of this.particles){const x=e?0:t,M=Math.sin(v.seed+x*.8),T=3+(h-6)*vi(v.x+(v.vx*x+M*3)/h),R=3+(n-6)*vi(v.y+(v.vy*x+Math.cos(v.seed+x*.71)*3)/n),z=.038*(1+Math.sin(v.seed))/2,j=.46+z,I=e?1:Vt((r-z)/(.19-z))*(1-Vt((r-j)/(1-j))),ot=h/2+v.target.x*p*_+M*1.05,H=1-.045*y*Ni(v.target.y/17),at=n/2+(v.target.y-2.55)*p*w*H+Math.cos(v.seed)*1.15,ct=T+(ot-T)*I,L=R+(at-R)*I;a.fillStyle=`rgb(${C[v.color]})`,a.globalAlpha=.07+.09*I,a.beginPath(),a.arc(ct,L,v.radius*2.6,0,je),a.fill(),a.globalAlpha=.42+.32*I+.12*Math.sin(v.seed)**2,a.beginPath(),a.arc(ct,L,v.radius,0,je),a.fill()}a.globalAlpha=1}dispose(){const t=this.canvas.parentElement;t==null||t.removeEventListener("pointermove",this._onMove),t==null||t.removeEventListener("pointerleave",this._onLeave)}}const{particleCount:bi,playbackRate:Cs}=mt,Cr=310,he=400,Xe={festive:[1,0,0],purple:[0,1,0],cyber:[0,0,1]},Ps=["festive","purple","cyber"],Pr={idle:["播放贺卡","play"],playing:["暂停","pause"],paused:["继续播放","play"],finished:["重播","replay"]},D=s=>document.getElementById(s),g={screen:document.querySelector(".screen"),title:document.querySelector(".title"),canvas:D("scene"),heartbeat:D("heartbeat"),message:D("message"),caption:D("caption"),photoHint:D("photo-hint"),controls:D("controls"),gestureHint:document.querySelector(".gesture-hint"),openCard:D("open-card"),introMute:D("intro-mute"),modeToggle:D("mode-toggle"),play:D("play"),icon:D("icon"),label:D("label"),scatterToggle:D("scatter-toggle"),lightsToggle:D("lights-toggle"),drawer:D("lights-drawer"),plate:D("selection-plate"),progressWrap:D("progress-wrap"),progress:D("progress"),seekTip:D("seek-tip"),bloom:D("bloom"),quality:D("quality"),spin:D("spin"),muted:D("muted"),snow:D("snow"),audioMode:D("audio-mode"),chooseSong:D("choose-song"),musicFile:D("music-file"),audioStatus:D("audio-status"),choosePhotos:D("choose-photos"),resetPhotos:D("reset-photos"),photoFiles:D("photo-files"),photoStatus:D("photo-status"),styles:{festive:D("festive"),purple:D("purple"),cyber:D("cyber")}},Ft=new URLSearchParams(location.search),Vi=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent);var Si,Ti;(Vi||!((Si=navigator.mediaDevices)!=null&&Si.getUserMedia))&&((Ti=g.audioMode.querySelector('[value="mic"]'))==null||Ti.remove());const _i=Ft.get("style")==="classic"?"festive":Ft.get("style"),Sr=Object.prototype.hasOwnProperty.call(Xe,_i)?_i:"purple",yi=(s,t,e,i)=>s!=null&&s!==""&&Number.isFinite(Number(s))?nt(Number(s),e,i):t,b={opened:!1,opening:!1,ready:!1,error:"",mode:"story",scattered:!1,style:Sr,bloom:Math.round(100*yi(Ft.get("bloom"),.8,0,1.5)),particleLimit:Math.round(yi(Ft.get("particles"),bi,512,bi)),quality:"auto",snow:!0,spin:!0,muted:Ft.get("audio")==="off",reduced:!1,audioMode:Ft.get("audio")==="off"?"off":"demo",audioStatus:"",photoStatus:"",customPhotos:!1,drawerOpen:!1,buttonLabel:"播放贺卡",icon:"play",progress:0,caption:"",captionOpacity:0,titleOpacity:1,seekTip:"",seekTipLeft:0,cardFocused:!1},X=new ma,Tr=new ga;let Ze=new zs,S=null,Oe=null,tt=null,we=0,wi=null,Ss=!1,Mt=null,ji=Date.now(),ps=0,Ts=0;const se=new Eo(Xe[b.style]),Ke=new zo;let Hi=0,Yi=0;const qi=()=>{Hi=performance.now()+650};let Te=0,Wi=null,Mi=!1,Be=0,xi=0,Kt=1,Qt=1,ms=!1,gs=!0,As=60;const Me=Object.assign({},b,{reveal:0,heartOpacity:0,seeking:!1});function N(s){var i,o;Object.assign(b,s);const t=!Mi,e=(...a)=>t||a.some(h=>h in s);if(Mi=!0,e("style")&&(t&&(g.plate.style.transform=`translateX(${Ps.indexOf(b.style)*100}%)`),g.screen.classList.toggle("purple-theme",b.style==="purple"),g.screen.classList.toggle("cyber-theme",b.style==="cyber")),e("titleOpacity")&&(g.title.style.opacity=b.titleOpacity),e("error","ready")&&(g.message.classList.toggle("loading",!b.error&&!b.ready),g.message.textContent=b.error||(b.ready?"":"正在准备星尘动画…")),e("caption")&&(g.caption.textContent=b.caption),e("captionOpacity")&&(g.caption.style.opacity=b.captionOpacity),e("cardFocused")&&(g.photoHint.hidden=!b.cardFocused),e("bloom")&&(g.bloom.value=b.bloom),e("quality")&&(g.quality.value=b.quality),e("spin")&&(g.spin.checked=b.spin),e("snow")&&(g.snow.checked=b.snow),e("muted")&&(g.muted.checked=b.muted,g.introMute.textContent=b.muted?"已静音 · 点击开启声音":"开场铃音已开启 · 点击静音",g.introMute.setAttribute("aria-pressed",String(b.muted))),e("audioMode")&&(g.audioMode.value=b.audioMode,g.chooseSong.hidden=b.audioMode!=="file"),e("audioStatus")&&(g.audioStatus.textContent=b.audioStatus),e("photoStatus")&&(g.photoStatus.textContent=b.photoStatus),e("customPhotos")&&(g.resetPhotos.hidden=!b.customPhotos),e("icon")&&(g.icon.className="icon icon-"+b.icon,b.opened&&!b.reduced&&((o=(i=g.icon).animate)==null||o.call(i,[{transform:"scale(.7)"},{transform:"scale(1.06)",offset:.62},{transform:"scale(1)"}],{duration:250,easing:"ease-out"}))),e("buttonLabel")&&(g.label.textContent=b.buttonLabel),e("mode","scattered","opened")){const a=b.mode==="free";g.modeToggle.textContent=a?"返回贺卡":"自由赏树",g.modeToggle.classList.toggle("in-free",a),g.play.hidden=a,g.scatterToggle.hidden=!a,g.progressWrap.hidden=a,g.scatterToggle.textContent=b.scattered?"聚成圣诞树":"散开星海",g.scatterToggle.classList.toggle("scattered",b.scattered)}if(e("progress")&&(g.progress.value=b.progress,g.progress.style.setProperty("--played",`${100*b.progress/he}%`)),e("seekTip","seekTipLeft")&&(g.seekTip.textContent=b.seekTip,g.seekTip.style.left=`${b.seekTipLeft}%`,g.seekTip.classList.toggle("visible",!!b.seekTip)),e("ready","opened","opening")){const a=b.opened&&!b.opening;g.openCard.disabled=!b.ready,g.openCard.classList.toggle("opening",b.opening),g.openCard.hidden=a,g.controls.classList.toggle("active",b.opened),g.controls.classList.toggle("launching",b.opening),g.play.disabled=!b.ready,g.modeToggle.disabled=!b.opened,g.lightsToggle.disabled=!b.ready,g.progress.disabled=!b.ready||!b.opened}if(e("drawerOpen")&&(g.lightsToggle.setAttribute("aria-expanded",String(b.drawerOpen)),g.drawer.setAttribute("aria-hidden",String(!b.drawerOpen)),g.drawer.inert=!b.drawerOpen,g.drawer.classList.toggle("expanded",b.drawerOpen),g.gestureHint.style.visibility=b.drawerOpen?"hidden":"visible",b.drawerOpen||(D("advanced").open=!1,g.drawer.scrollTop=0)),e("style","ready","drawerOpen"))for(const a of Ps){const h=g.styles[a],n=b.style===a;h.classList.toggle("selected",n),h.setAttribute("aria-pressed",String(n)),h.disabled=!b.ready||!b.drawerOpen}}const Ht={get data(){return b},get bell(){return wi},set bell(s){wi=s}};function Ar(){!b.ready||b.opened||(N({opened:!0,opening:!0,drawerOpen:!1}),ts(),setTimeout(()=>N({opening:!1}),Cr))}function ts(){if(!S||!b.ready||!b.opened)return;const s=Date.now();X.state==="idle"&&(Ts=(s-ji)/1e3%gt),X.state==="finished"&&(Ts=0,S.resetEffects(),S.lastPhase=null,S.spinPhase=0,S.resetCamera(),Ze=new zs),["idle","finished"].includes(X.state)&&ba(Ht,()=>new(window.AudioContext||window.webkitAudioContext)),X.state==="playing"&&le(Ht),X.toggle(s),Is(X.time,b.titleOpacity)}function Is(s,t=1){const[e,i]=Pr[X.state],o=b.mode==="story"?Li(s):{caption:"",captionOpacity:0},a={buttonLabel:e,icon:i,progress:Math.round(s/gt*he),caption:o.caption,captionOpacity:Math.round(o.captionOpacity*20)/20,titleOpacity:t},h={};for(const[n,c]of Object.entries(a))c!==b[n]&&(h[n]=c);Object.keys(h).length&&N(h)}async function Us(s,t){var o,a,h;const e=++we;if(tt==null||tt.close(),tt=null,Ze=new zs,N({audioMode:s,audioStatus:s==="file"?"正在读取音乐…":s==="mic"?"正在连接麦克风…":""}),s==="off"||s==="demo")return;let i;try{const n=new(window.AudioContext||window.webkitAudioContext);if(i=new ya(n),(h=(a=(o=n.resume)==null?void 0:o.call(n))==null?void 0:a.catch)==null||h.call(a,()=>{}),s==="mic"){const c=await navigator.mediaDevices.getUserMedia({audio:!0});i.stream=c,e===we&&(i.mic=n.createMediaStreamSource(c),i.mic.connect(i.analyser))}else{const c=await t();if(e!==we){i.close();return}i.clip=await new Promise((f,r)=>{const l=n.decodeAudioData(c,f,r);l!=null&&l.then&&l.then(f,r)})}if(e!==we){i.close();return}tt=i,N({audioStatus:s==="mic"?"麦克风已连接":"音乐已就绪"})}catch(n){if(i==null||i.close(),e!==we)return;const c=String(n.message||n);N({audioMode:"off",audioStatus:/cancel/i.test(c)?"":s==="mic"?"麦克风未连接，请检查权限或选择音乐。":"音乐读取失败，请尝试 MP3 或 WAV。"})}}function Rr(s){if(!Xe[s]||s===b.style)return;se.select(Xe[s]),N({style:s});const t=new URL(location.href);t.searchParams.set("style",s==="festive"?"classic":s),history.replaceState(null,"",t)}function Xi(s){le(Ht),tt==null||tt.stopSource(),S==null||S.resetEffects(),Mt=nt(gt*s/he,0,gt),N({seekTip:va(Mt),seekTipLeft:nt(Mt/gt*100,10,90)})}function Ls(s){le(Ht);const t=s==null?Mt:gt*s/he;Mt=null,b.seekTip&&N({seekTip:""}),t!=null&&(tt==null||tt.stopSource(),S==null||S.resetEffects(),X.seek(t,Date.now()))}const Fs=mt.shots,Qe=Fs.findIndex(s=>s[1]==="heart"),Ce=Qe>0?Fs[Qe-1][0]:1/0;var Ai;const vs=Qe>0?(Ai=Fs.slice(Qe).find(s=>s[1]!=="heart"))==null?void 0:Ai[0]:Ce;function Zi(s){if(Wi=requestAnimationFrame(Zi),Ss||!S)return;const t=b.mode==="free",e=!t&&X.state==="idle",i=t||X.state==="playing"||Mt!=null||se.moving||S.userOrbiting||S.resettingCamera||s<Hi,o=Ke.fps;if(!Ke.due(s,i?60:30))return;Yi++;const a=Date.now(),h=Te?s-Te:16.7;Te=s;const n=Math.min(.1,Math.max(.001,h/1e3));h>1&&h<250&&(As+=(1e3/h-As)*.08),i&&o===60&&h<400&&(S.slow=Tr.sample(h,a));const c=t?X.time:Mt??X.tick(a);ps=e?(a-ji)/1e3%gt:0;const f=c/Cs,{reveal:r,lighting:l,flash:d}=da(f,b.opened,b.reduced),p=t||Mt==null&&(e||X.state==="playing");Be+=n;const m=p?1:0;b.reduced?Kt=m:(Kt+=(m-Kt)*(1-Math.exp(-n*15)),Math.abs(Kt-m)<.003&&(Kt=m));const y=n*Kt;xi+=y;const _=t||X.state==="playing"&&Mt==null?1:0,w=_>Qt?5.5:3.2;if(Qt+=(_-Qt)*(1-Math.exp(-n*w)),Math.abs(Qt-_)<.005&&(Qt=_),tt==null||tt.sync(p&&(!e||t),t?Be:f,b.muted),p){const M=t?Be:e?ps:f,T=tt?tt.sample(M):b.audioMode==="demo"?_a(M):[0,0,0];Ze.update(T,n)}if(se.moving){const[,M,T]=se.advance(n,b.reduced);g.plate.style.transform=`translateX(${100*(M+2*T)}%)`}const C=se.value,u=!t&&c>=Ce&&c<vs;gs!==!u&&(gs=!u,g.heartbeat.hidden=gs);let v=0;const x=e?1:0;if(u){Oe||(Oe=new xr(g.heartbeat));const M=lt(c,Ce,Ce+.55)*(1-lt(c,vs-.55,vs));g.heartbeat.style.opacity=M,Oe.draw((c-Ce)/Cs,b.reduced,C),v=M*.86}else Oe&&(Oe.previous=null);Object.assign(Me,b),Me.reveal=r,Me.heartOpacity=v,Me.seeking=Mt!=null,S.draw({time:c,idleTime:ps+Ts,ambientSec:Be,storySec:xi,theme:C,lighting:l,flash:d,options:Me,rhythm:Ze,storyDt:y,uiDt:n,storyFxFade:Qt}),b.cardFocused!==S.gallery.selectedIndex>=0&&N({cardFocused:S.gallery.selectedIndex>=0}),Is(c,x)}function kr(){try{S=new wr(g.canvas,()=>{});const s=()=>{const{width:t,height:e}=g.canvas.getBoundingClientRect();t&&e&&S.resize(t,e,devicePixelRatio)};window.addEventListener("resize",s),s(),N({ready:!0,error:""}),qi(),Wi=requestAnimationFrame(Zi)}catch(s){console.error(s),N({ready:!1,error:"3D 动画无法启动，请使用支持 WebGL 的现代浏览器（如 Chrome、Edge 或 Safari）打开。"})}}for(const s of["pointerdown","pointerup","wheel","input","keydown"])window.addEventListener(s,qi,{passive:!0,capture:!0});D("advanced").addEventListener("toggle",s=>{s.target.open&&g.drawer.scrollHeight>g.drawer.clientHeight?g.drawer.scrollTop=s.target.offsetTop-8:g.drawer.scrollTop=0});g.openCard.onclick=()=>{Ar(),Ft.get("audio")==="mic"&&!Vi&&g.audioMode.querySelector('[value="mic"]')&&Us("mic")};g.introMute.onclick=()=>{const s=!b.muted;s&&le(Ht),N({muted:s})};g.play.onclick=ts;let Ci=!1;g.modeToggle.onclick=()=>{(b.mode==="story"?"free":"story")==="free"?(Ci=X.state==="playing",X.pause(Date.now()),S==null||S.gallery.clearSelection(),N({mode:"free",scattered:!1,caption:"",captionOpacity:0})):(S==null||S.gallery.clearSelection(),N({mode:"story",scattered:!1}),Ci&&X.state==="paused"&&ts())};g.scatterToggle.onclick=()=>{N({scattered:!b.scattered})};g.lightsToggle.onclick=()=>N({drawerOpen:!b.drawerOpen});for(const s of Ps)g.styles[s].onclick=()=>Rr(s);g.bloom.oninput=s=>N({bloom:nt(s.target.valueAsNumber,0,150)});g.quality.onchange=s=>N({quality:s.target.value});g.spin.onchange=s=>N({spin:s.target.checked});g.snow.onchange=s=>N({snow:s.target.checked});g.muted.onchange=s=>{s.target.checked&&le(Ht),N({muted:s.target.checked})};const Ki=()=>{g.musicFile.value="",g.musicFile.click()};g.chooseSong.onclick=Ki;g.audioMode.onchange=s=>{s.target.value==="file"?(s.target.value=b.audioMode,Ki()):Us(s.target.value)};g.musicFile.onchange=()=>{var t;const s=(t=g.musicFile.files)==null?void 0:t[0];s&&Us("file",()=>s.arrayBuffer())};g.choosePhotos.onclick=()=>{g.photoFiles.value="",g.photoFiles.click()};g.photoFiles.onchange=async()=>{var s;if(!(!S||!((s=g.photoFiles.files)!=null&&s.length))){N({photoStatus:"正在载入照片…"});try{const t=await S.gallery.setCustomFiles(g.photoFiles.files);N({customPhotos:t>0,photoStatus:t?`已替换 ${t} 张拍立得照片（仅本地预览）`:"未读取到有效图片"})}catch{N({photoStatus:"照片读取失败，请选择 JPG / PNG / WebP 图片。"})}}};g.resetPhotos.onclick=()=>{S==null||S.gallery.resetDefaultImages(),N({customPhotos:!1,photoStatus:"已恢复默认插画"})};let ae;function Os(s){const{left:t,width:e}=g.progress.getBoundingClientRect(),i=nt((s.clientX-t-6)/Math.max(1,e-12),0,1);Xi(Math.round(i*he))}g.progress.addEventListener("input",()=>Xi(g.progress.valueAsNumber));g.progress.addEventListener("change",()=>Ls(g.progress.valueAsNumber));g.progress.addEventListener("pointerdown",s=>{g.progress.disabled||s.button!==0||ae!==void 0||(s.preventDefault(),ae=s.pointerId,g.progress.classList.add("dragging"),g.progress.focus({preventScroll:!0}),g.progress.setPointerCapture(ae),Os(s))});g.progress.addEventListener("pointermove",s=>{s.pointerId===ae&&Os(s)});function Bs(s){s.pointerId===ae&&(s.type==="pointerup"&&Os(s),ae=void 0,g.progress.classList.remove("dragging"),Mt!=null&&Ls(null))}g.progress.addEventListener("pointerup",Bs);g.progress.addEventListener("pointercancel",Bs);g.progress.addEventListener("lostpointercapture",Bs);let jt=null,Pi=0,$t=null,bs=null;g.canvas.addEventListener("pointerdown",s=>{if(s.button===0){if(b.drawerOpen){N({drawerOpen:!1}),jt=null;return}jt={x:s.clientX,y:s.clientY,t:Date.now()}}});g.canvas.addEventListener("pointerup",s=>{if(!jt||!S)return;const t=Math.hypot(s.clientX-jt.x,s.clientY-jt.y),e=Date.now()-jt.t;if(jt=null,t>7||e>320)return;const i=Date.now();if($t&&i-Pi<280&&Math.hypot(s.clientX-$t.x,s.clientY-$t.y)<32){clearTimeout(bs),$t=null,S.resetCamera();return}Pi=i,$t={x:s.clientX,y:s.clientY},clearTimeout(bs),bs=setTimeout(()=>{$t=null,S.launchAtScreen(s.clientX,s.clientY)},240)});window.addEventListener("keydown",s=>{var t,e,i,o;if(!(s.altKey||s.ctrlKey||s.metaKey||(e=(t=s.target).closest)!=null&&e.call(t,"input,select,textarea,[contenteditable]"))){if(s.key==="Escape")(S==null?void 0:S.gallery.selectedIndex)>=0?S.gallery.clearSelection():b.drawerOpen&&N({drawerOpen:!1});else if(s.code==="Space"&&!s.target.closest('summary, [role="switch"]')){if((o=(i=s.target).closest)!=null&&o.call(i,"button")&&s.target.closest("button").id!=="play")return;s.preventDefault(),s.repeat||(b.opened?b.mode==="story"?ts():N({scattered:!b.scattered}):g.openCard.click())}else if(b.opened&&b.mode==="story"&&["ArrowLeft","ArrowRight"].includes(s.key)){s.preventDefault();const a=nt(X.time+(s.key==="ArrowLeft"?-2:2)*Cs,0,gt);Ls(a/gt*he)}}});const He=matchMedia("(prefers-reduced-motion: reduce)");function Qi(){N({reduced:He.matches,snow:!He.matches,spin:!He.matches})}He.addEventListener("change",Qi);document.addEventListener("visibilitychange",()=>{Ss=document.hidden,Te=0,Ke.next=0,Ss?(ms=X.state==="playing",le(Ht),tt==null||tt.stopSource(),X.pause(Date.now())):ms&&(ms=!1,Te=0,X.state==="paused"&&b.mode==="story"&&(X.toggle(Date.now()),Is(X.time,b.titleOpacity)))});Ft.has("debug")&&(window.previewState=()=>{const s=(S==null?void 0:S.getRenderStats())||{drawCalls:0,triangles:0};return{...b,time:X.time,theme:se.value.slice(),framesRendered:Yi,snowCount:S!=null&&S.atmosphere.snowPoints.visible?S.atmosphere.snowPoints.geometry.drawRange.count:0,fireworkVertices:(S==null?void 0:S.atmosphere.fireworkLines.geometry.drawRange.count)??0,targetFps:Ke.fps,low:!!(S!=null&&S.low),dpr:S==null?void 0:S.pixelRatio,fps:Math.round(As),drawCalls:s.drawCalls,triangles:s.triangles,selectedCard:(S==null?void 0:S.gallery.selectedIndex)??-1}});Qi();kr();

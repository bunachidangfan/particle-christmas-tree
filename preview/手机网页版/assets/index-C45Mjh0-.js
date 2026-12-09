import{C as Wi,V as R,M as Je,T as $e,Q as cs,S as Bs,a as F,R as Xi,P as Mi,b as Ci,c as le,O as Zi,B as pe,F as us,d as te,U as Bt,W as zt,H as Dt,N as Ki,e as Qi,f as V,A as fe,g as Ke,h as $i,i as Ji,j as eo,L as to,k as so,l as io,m as Ti,n as oo,o as ao,p as U,q as _t,r as ro,s as De,G as _e,t as ds,u as we,I as be,v as it,w as Gs,x as Mt,y as ps,z as ms,D as Ns,E as wt,J as gs,K as no,X as Ce,Y as Zt,Z as fo,_ as lo,$ as ho,a0 as It,a1 as co,a2 as Pi,a3 as Si,a4 as uo,a5 as po,a6 as Ai,a7 as mo,a8 as go,a9 as vo,aa as bo,ab as Vs,ac as _o}from"./three-bL5Vi10z.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const js={type:"change"},Ms={type:"start"},Ri={type:"end"},St=new Xi,Ys=new Mi,yo=Math.cos(70*Ci.DEG2RAD),J=new R,ce=2*Math.PI,N={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kt=1e-6;class wo extends Wi{constructor(e,t=null){super(e,t),this.state=N.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Je.ROTATE,MIDDLE:Je.DOLLY,RIGHT:Je.PAN},this.touches={ONE:$e.ROTATE,TWO:$e.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new cs,this._lastTargetPosition=new R,this._quat=new cs().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new R,this._rotateStart=new F,this._rotateEnd=new F,this._rotateDelta=new F,this._panStart=new F,this._panEnd=new F,this._panDelta=new F,this._dollyStart=new F,this._dollyEnd=new F,this._dollyDelta=new F,this._dollyDirection=new R,this._mouse=new F,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mo.bind(this),this._onPointerDown=xo.bind(this),this._onPointerUp=Co.bind(this),this._onContextMenu=Eo.bind(this),this._onMouseWheel=So.bind(this),this._onKeyDown=Ao.bind(this),this._onTouchStart=Ro.bind(this),this._onTouchMove=ko.bind(this),this._onMouseDown=To.bind(this),this._onMouseMove=Po.bind(this),this._interceptControlDown=zo.bind(this),this._interceptControlUp=Do.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(js),this.update(),this.state=N.NONE}update(e=null){const t=this.object.position;J.copy(t).sub(this.target),J.applyQuaternion(this._quat),this._spherical.setFromVector3(J),this.autoRotate&&this.state===N.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=ce:s>Math.PI&&(s-=ce),o<-Math.PI?o+=ce:o>Math.PI&&(o-=ce),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=l!=this._spherical.radius}if(J.setFromSpherical(this._spherical),J.applyQuaternion(this._quatInverse),t.copy(this.target).add(J),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){const f=J.length();l=this._clampDistance(f*this._scale);const n=f-l;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),r=!!n}else if(this.object.isOrthographicCamera){const f=new R(this._mouse.x,this._mouse.y,0);f.unproject(this.object);const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=n!==this.object.zoom;const h=new R(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(f),this.object.updateMatrixWorld(),l=J.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(St.origin.copy(this.object.position),St.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(St.direction))<yo?this.object.lookAt(this.target):(Ys.setFromNormalAndCoplanarPoint(this.object.up,this.target),St.intersectPlane(Ys,this.target))))}else if(this.object.isOrthographicCamera){const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Kt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kt||this._lastTargetPosition.distanceToSquared(this.target)>Kt?(this.dispatchEvent(js),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ce/60*this.autoRotateSpeed*e:ce/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){J.setFromMatrixColumn(t,0),J.multiplyScalar(-e),this._panOffset.add(J)}_panUp(e,t){this.screenSpacePanning===!0?J.setFromMatrixColumn(t,1):(J.setFromMatrixColumn(t,0),J.crossVectors(this.object.up,J)),J.multiplyScalar(e),this._panOffset.add(J)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;J.copy(o).sub(this.target);let r=J.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/s.clientHeight,this.object.matrix),this._panUp(2*t*r/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=e-s.left,r=t-s.top,l=s.width,f=s.height;this._mouse.x=o/l*2-1,this._mouse.y=-(r/f)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ce*this._rotateDelta.x/t.clientHeight),this._rotateUp(ce*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ce*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ce*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ce*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ce*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(s,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,r=Math.sqrt(s*s+o*o);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),o=.5*(e.pageX+s.x),r=.5*(e.pageY+s.y);this._rotateEnd.set(o,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ce*this._rotateDelta.x/t.clientHeight),this._rotateUp(ce*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,r=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const l=(e.pageX+t.x)*.5,f=(e.pageY+t.y)*.5;this._updateZoomParameters(l,f)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new F,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function xo(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Mo(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Co(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ri),this.state=N.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function To(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=N.DOLLY;break;case Je.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=N.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=N.ROTATE}break;case Je.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=N.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=N.PAN}break;default:this.state=N.NONE}this.state!==N.NONE&&this.dispatchEvent(Ms)}function Po(i){switch(this.state){case N.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case N.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case N.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function So(i){this.enabled===!1||this.enableZoom===!1||this.state!==N.NONE||(i.preventDefault(),this.dispatchEvent(Ms),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ri))}function Ao(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ro(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $e.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=N.TOUCH_ROTATE;break;case $e.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=N.TOUCH_PAN;break;default:this.state=N.NONE}break;case 2:switch(this.touches.TWO){case $e.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=N.TOUCH_DOLLY_PAN;break;case $e.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=N.TOUCH_DOLLY_ROTATE;break;default:this.state=N.NONE}break;default:this.state=N.NONE}this.state!==N.NONE&&this.dispatchEvent(Ms)}function ko(i){switch(this._trackPointer(i),this.state){case N.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case N.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case N.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case N.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=N.NONE}}function Eo(i){this.enabled!==!1&&i.preventDefault()}function zo(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Do(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ki={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ot{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Io=new Zi(-1,1,1,-1,0,1);class Uo extends pe{constructor(){super(),this.setAttribute("position",new us([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new us([0,2,0,0,2,0],2))}}const Oo=new Uo;class Cs{constructor(e){this._mesh=new le(Oo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Io)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Fo extends ot{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof te?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Bt.clone(e.uniforms),this.material=new te({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Cs(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Hs extends ot{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const o=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let l,f;this.inverse?(l=0,f=1):(l=1,f=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),r.buffers.stencil.setFunc(o.ALWAYS,l,4294967295),r.buffers.stencil.setClear(f),r.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(o.EQUAL,1,4294967295),r.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),r.buffers.stencil.setLocked(!0)}}class Lo extends ot{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Bo{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new F);this._width=s.width,this._height=s.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fo(ki),this.copyPass.material.blending=Ki,this.clock=new Qi}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let o=0,r=this.passes.length;o<r;o++){const l=this.passes[o];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),l.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),l.needsSwap){if(s){const f=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(f.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(f.EQUAL,1,4294967295)}this.swapBuffers()}Hs!==void 0&&(l instanceof Hs?s=!0:l instanceof Lo&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new F);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Go extends ot{constructor(e,t,s=null,o=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new V}render(e,t,s){const o=e.autoClear;e.autoClear=!1;let r,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),e.autoClear=o}}const No={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class st extends ot{constructor(e,t,s,o){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new F(e.x,e.y):new F(256,256),this.clearColor=new V(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,l,{type:Dt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new zt(r,l,{type:Dt});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const p=new zt(r,l,{type:Dt});p.texture.name="UnrealBloomPass.v"+c,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),l=Math.round(l/2)}const f=No;this.highPassUniforms=Bt.clone(f.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new te({uniforms:this.highPassUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader}),this.separableBlurMaterials=[];const n=[3,5,7,9,11];r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(n[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new F(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const a=ki;this.copyUniforms=Bt.clone(a.uniforms),this.blendMaterial=new te({uniforms:this.copyUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,blending:fe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new V,this.oldClearAlpha=1,this.basic=new Ke,this.fsQuad=new Cs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(s,o);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(s,o),this.renderTargetsVertical[r].setSize(s,o),this.separableBlurMaterials[r].uniforms.invSize.value=new F(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,t,s,o,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const l=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let f=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=f.texture,this.separableBlurMaterials[n].uniforms.direction.value=st.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[n]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=st.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[n]),e.clear(),this.fsQuad.render(e),f=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=l}getSeparableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new te({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new F(.5,.5)},direction:{value:new F(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new te({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}st.BlurDirectionX=new F(1,0);st.BlurDirectionY=new F(0,1);const Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class jo extends ot{constructor(){super();const e=Vo;this.uniforms=Bt.clone(e.uniforms),this.material=new $i({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Cs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ji.getTransfer(this._outputColorSpace)===eo&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===to?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===so?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===io?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ti?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ao&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Vt(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Qt,qs;function Ei(){return qs||(qs=1,Qt={playbackRate:2,particleCount:11200,themes:{gold:[1,.72,.38],blue:[.29,.62,1],pink:[1,.32,.67],green:[.36,1,.58],red:[1,.24,.31]},title:"星光落肩，温暖朝夕",message:"圣诞快乐",captions:[{start:8.2,end:12.2,text:"星光落肩，温暖朝夕"},{start:12.8,end:16,text:"粒子圣诞树"}],shots:[[0,"tree","gold"],[16,"tree","gold"],[20.5,"cloud","gold"],[30,"cloud","gold"],[35,"cloud","blue"],[44,"cloud","blue"],[49,"cloud","pink"],[58,"cloud","pink"],[63,"tree","pink"],[69,"tree","pink"],[71,"cloud","gold"],[74.2,"title","gold"],[81.5,"title","gold"],[83.8,"cloud","gold"],[86.8,"message","green"],[90.4,"message","green"],[92.8,"cloud","green"],[95.8,"flag","red"],[99.4,"flag","red"],[101.8,"cloud","red"],[104.8,"heart","red"],[111.8,"heart","red"],[113.8,"cloud","gold"],[118.8,"tree","gold"],[124,"tree","gold"]],photos:[{path:"/assets/panda.jpg",width:720,height:540,peek:{path:"/assets/panda-peek.png",width:400,height:330},reveal:[21,24,28.5,32]},{path:"/assets/winter.jpg",width:720,height:540,reveal:[46,49,53,57.5]},{path:"/assets/night.jpg",width:720,height:540,reveal:[35,38,42.5,46]}],hidePhotos:[67,70.7],showPhotos:[114.3,118.8]}),Qt}var Yo=Ei();const ge=Vt(Yo);var $t,Ws;function Ho(){return Ws||(Ws=1,$t={圣诞快乐:["000000000600000fe07803e000000003e0","3ffffffe0f3fefffe07803e000001fffe0","3ffffffe0fbfefffe07803e0003ffffff0","3ffffffe0fbfefffe07803e0003ffffff0","3ffffffe07dfeffe007803e0003ffffff0","07f001fc07c3e01e0078ffffe03ffff800","03f803f80303c01e007affffe03e000000","01fc07f00007c01e07feffffe03e000000","00fe1fe00007801e07ffffffe07e07c000","007fffc03f8f8f1e07ff83e3e07e07c000","003fff003f8f0f1e077f83e3e07c07c000","001ffe003f9f0f1fe77bc3e3e07c07c000","01fffff83f9fef1fe77bc3e3e07c07c000","3fffffff8f9fef1fe77b03e3e07ffffffc","7fff3fff879fef1fef7803e3e0fffffffc","7ff807ff079fef1e0e7803c3e0fffffffc","3fc1e07f0781ef1e0e7bfffff8fffffffc","3c01e0000789ef1e007bfffff80007e000","0001e00007bdef1e007bfffff80607c180","0001e00007bdef1e007bfffff80787c3c0","0ffffffe079fef1e007807f0000fc7c7c0","0ffffffe07bfcfffe07807f8001f87c7e0","0ffffffe07efcfffe0780ff8001f87c3f0","0ffffffe07efcfffe0780ffc003f07c1f0","0003f00007e7cfffe0781f3e007e07c1f8","0001e00007efc00000783f3f00fe07c0fc","0001e0000feff00000787e1f80fc07c0fc","0001e0000fdffc000078fc1fc1f80fc07e","7fffffff8fbffffff07bfc0ff9f1ffc03e","7fffffff877e7fffe07bf807f8f1ffc038","7fffffff867c1fffe07bf003f021ff8010","7fffffff803807ffe079c000f000ff8000","0000000000180000007880006000fe0000"],"星光落肩，温暖朝夕":["000000000000000000000000000000000000000001f00000","00000000000000000fe000000007e007e00000000ff80000","00000000000000000fe000000007e007e000000007f80000","03ffffffffe000000fe000000007e007e000000007f80000","03ffffffffe000800fe002003ffffffffffc07fffffffff8","03ffffffffe001c00fe007803ffffffffffc07fffffffff8","03ffffffffe007e00fe007c03ffffffffffc07fffffffff8","03ffffffffe00ff00fe00ff03ffffffffffc07fffffffff8","03f000000fe00ff80fe01ff03ffffffffffc07fffffffff8","03f000000fe007fc0fe03ff00007e007e00007f0000003f8","03ffffffffe003fe0fe07fe00207e7c7e00007f0000003f8","03ffffffffe001ff0fe0ffc00707e7e7e00007f0000003f8","03ffffffffe000ff8fe1ff800fc7efc0000007fffffffff8","03ffffffffe000ff8fe3ff001fe00fffffe007fffffffff8","03f000000fe0007f8fe1fe000ff01fffffe007fffffffff8","03f000000fe0003e0fe0fc0007f83fffffe007fffffffff8","03ffffffffe0001c0fe0780003f87fffffe007fffffffff8","03ffffffffe000080fe0100001f0ffffffe007f000000000","03ffffffffe000000fe0000000e0ff801fc007f000000000","03ffffffffe07ffffffffffe0841ffc07f8007f000000000","03ffffffffe07ffffffffffe1c03ffe0ff0007f7fffffff0","00f803f800007ffffffffffe3f07fffbfe0007f7fffffff0","01fc03f800007ffffffffffe7f87e7fffc0007f7fffffff0","01fc03f800007ffffffffffe7fc381fff80007f7fffffff0","03fc03f800007ffffffffffe1fe100fff00007f7fffffff0","03fffffffff83ffffffffffc0fe007fffc0007f7f00007f0","07fffffffff80007f03f800007c03fffffc007f7f00007f0","07fffffffff80007f03f80000383fffffffe07f7f00007f0","0ffffffffff80007f03f8000010ffff1fffe07e7fffffff0","1ffffffffff80007f03f80c0000fff803ffe07e7fffffff0","1fc003f80000000ff03f80f80107fe0007fc0fe7fffffff0","3f8003f80000000ff03f80fe03c7fffffffc0fe7fffffff0","7f8003f80000000fe03f80fe03f3ffffffec0fe7f00007f0","7ffffffffff0001fe03f80fe07f0ffffffc00fe7f00007f0","1efffffffff0003fe03f80fe07f0ffffffc00fe7f00007f0","0cfffffffff0003fc03f80fe07e0ffffffc01fe7fffffff0","00fffffffff0007fc03f81fc0fe0fc0007c01fc7fffffff0","00ffffffffe000ffc03f81fc0fc0fc0007c01fc7fffffff0","000003f8000001ff803f81fc1fc0fc0007c03fc7fffffff0","000003f8000007ff003fc3fc1fc0fc0007c03f87f00007f0","000003f800001ffe003ffffc3f80ffffffc03f87f00007f0","3ffffffffffe7ffe003ffff83f80ffffffc07f87f0000ff0","3ffffffffffe3ffc001ffff87f00ffffffc07f07f007fff0","3ffffffffffe1ff0001ffff07f00ffffffc03f07f003ffe0","3ffffffffffe0fe0000ffff07f00ffffffc01e07f003ffe0","3ffffffffffe0f800003ffc01e00fc0007c00e07f003ffc0","0000000000000600000000000600fc0007c00407f001ff00","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","0000000000000000000000f8003f0000000000001c000000","0600000000000000000ffff8003f0000000000003fc00000","0f00ffffffe000007ffffff8003f003ffff800003fc00000","1f80ffffffe01fff3ffffffc7fffff3ffff800007f800000","3fe0ffffffe01fff3ffffffc7fffff3ffff800007f800000","1ff0ffffffe01fff3fffff807fffff3ffff80000ff000000","0ff8ffffffe01fff3ff001807fffff3ffff80001ff000000","07f8f80007e01fff010181f07fffff3ffff80001fe000000","03f0f80007e01fff0f8fc3f03fffff3f81f80003fffffff8","01e0f80007e01f1f0f87c3f0003f003f81f80007fffffff8","0040ffffffe01f1f0fc7c7e0003f003f81f8000ffffffff8","0000ffffffe01f1f07c7e7e01ffffe3f81f8000ffffffff8","0000ffffffe01f1f3ffffffc1ffffe3f81f8001ffffffff8","0800ffffffe01f1f3ffffffc1ffffe3ffff8003ffffffff8","1c00ffffffe01f1f3ffffffc1ffffe3ffff8007ffffffff0","3f00f80007e01f1f3ffffffc1ffffe3ffff800ff80000ff0","7f80f80007e01f1f3ffffffc1f003e3ffff801ff00001ff0","7fc0ffffffe01f1f01f800001f003e3ffff803ff00001fe0","3fe0ffffffe01fff01f800001f003e3f81f80ffe10003fe0","1ff0ffffffe01fff7ffffffe1ffffe3f81f81ffc38003fc0","0fe0ffffffe01fff7ffffffe1ffffe3f81f83ff87c007fc0","07c0ffffffe01fff7ffffffe1ffffe3f81f83ff0ff007f80","0380000000001fff7ffffffe1ffffe3f81f81fe1ff80ff80","0100000000001fff7ffffffe1f803e3f81f80f81ffc1ff00","0000000000001f1f03f000001f003e3f81f80700ffe3fe00","0003fffffff81f1f03f000001f003e3f81f802003ff7fe00","0603fffffff81f1f03f000001ffffe3ffff800001ffffc00","0783fffffff81f1f07fffff01ffffe3ffff800000ffff800","07e3fffffff81f1f07fffff01ffffe3ffff8000007fff000","07e3fffffff81f1f07fffff01ffffe3ffff8000003ffe000","0fe3e1e1e1f81f1f0ffffff01ffffe3ffff8000001ffc000","0fc3e1e1e1f81f1f0ffffff0003f003ffff8000003ff8000","0fc3e1e1e1f81f1f1ff803f0003f003f01f8000007ff0000","0fc3e1e1e1f81f1f1ffc07e03fffff3f01f800001ffe0000","1fc3e1e1e1f81f1f3ffe0fe03fffff7f01f800007ffc0000","1fc3e1e1e1f81fff7f7f1fc03fffff7f01f80001fff80000","1f83e1e1e1f81fffff3fbf803fffff7f01f80007ffe00000","1f83e1e1e1f81ffffe1fff803fffff7e01f8003fffc00000","1f83e1e1e1f81ffffe0fff003ffffffe01f800ffff800000","3fbffffffffe1ffffc0ffe00003f01fe03f807fffe000000","3fbffffffffe1ffff87fffc0003f03fc7ff807fff8000000","3f3ffffffffe1f03fbfffffe003f03fc7ff807ffe0000000","3f3ffffffffe1f01fffffffe003f03f87ff803ff80000000","7f3ffffffffe0001e7ff1ffc003f01f87ff801fe00000000","3f00000000000001c7fc07fc003f00f07ff000f800000000","020000000000000083f001f8003f00703f80004000000000","000000000000000083800038003f00200000000000000000","000000000000000000000000000000000000000000000000"]}),$t}var qo=Ho();const Wo=Vt(qo);var Jt,Xs;function Xo(){if(Xs)return Jt;Xs=1;const i=Ei(),e=i.shots[i.shots.length-1][0],t=i.playbackRate/1e3,s=(u,g=0,x=1)=>Math.min(x,Math.max(g,u)),o=(u,g,x)=>u+(g-u)*x,r=u=>{const g=s(u);return g*g*(3-2*g)},l=(u,g,x)=>r((u-g)/(x-g));function f(u){const g=s(u,0,e),x=i.shots.findIndex(H=>H[0]>g),w=x<0?i.shots.length-1:x-1,A=i.shots[w],k=i.shots[w+1]||A,E=A===k?0:l(g,A[0],k[0]),B=i.themes[A[2]].map((H,ne)=>o(H,i.themes[k[2]][ne],E)),X=i.captions.find(H=>g>=H.start&&g<H.end);let O=0;if(X){const H=Math.min(.6,(X.end-X.start)/2);O=l(g,X.start,X.start+H)*(1-l(g,X.end-H,X.end))}return{from:A[1],to:k[1],amount:E,color:B,caption:X?X.text:"",captionOpacity:O,photoVisibility:1-l(g,...i.hidePhotos)+l(g,...i.showPhotos)}}function n(u,g){if(!g)return 0;const[x,w,A,k]=g;return l(u,x,w)*(1-l(u,A,k))}class h{constructor(){this.state="idle",this.time=0,this.anchor=0}tick(g){return this.state==="playing"&&(this.time=s((g-this.anchor)*t,0,e),this.time===e&&(this.state="finished")),this.time}pause(g){this.tick(g),this.state==="playing"&&(this.state="paused")}seek(g,x){this.time=s(g,0,e),this.anchor=x-this.time/t,this.time===e?this.state="finished":this.state==="finished"&&(this.state="paused")}toggle(g){if(this.state==="playing"){this.pause(g);return}this.state==="finished"&&(this.time=0),this.anchor=g-this.time/t,this.state="playing"}}const a=3.4;function c(u,g,x){return g?x?{reveal:1,lighting:1,flash:0}:{reveal:s(u/2),lighting:s((u-2)/(a-2)),flash:l(u,a-.05,a+.03)*(1-l(u,a+.03,a+.5))}:{reveal:0,lighting:0,flash:0}}function d(u,g=.7,x=1.6){if(u<g){const w=g-u;return g-w/(2.6+w*3.2)}if(u>x){const w=u-x;return x+w/(2.6+w*3.2)}return u}function p(u){return Math.atan2(Math.sin(u),Math.cos(u))}function _(u,g,x=!1){if(g<=0)return!!(u.resetting||Math.abs(u.orbitVelocity||0)>.015||u.zoom<.7||u.zoom>1.6||Math.abs(u.zoomVelocity||0)>.005);if(x)return u.resetting&&(u.orbitAngle=0,u.zoom=1,u.resetting=!1),u.orbitVelocity=0,u.zoomVelocity=0,u.zoom=s(u.zoom,.7,1.6),!1;const w=Math.min(g,.05);let A=!1;if(u.resetting){const k=-56*u.orbitAngle-15*(u.orbitVelocity||0);u.orbitVelocity=(u.orbitVelocity||0)+k*w,u.orbitAngle=p(u.orbitAngle+u.orbitVelocity*w);const B=-64*(u.zoom-1)-16*(u.zoomVelocity||0);return u.zoomVelocity=(u.zoomVelocity||0)+B*w,u.zoom+=u.zoomVelocity*w,Math.abs(u.orbitAngle)<.0015&&Math.abs(u.orbitVelocity)<.008&&Math.abs(u.zoom-1)<.0015&&Math.abs(u.zoomVelocity)<.008?(u.orbitAngle=0,u.orbitVelocity=0,u.zoom=1,u.zoomVelocity=0,u.resetting=!1):A=!0,A}if(!u.draggingOrbit&&Math.abs(u.orbitVelocity||0)>.015&&(u.orbitAngle=p(u.orbitAngle+u.orbitVelocity*w),u.orbitVelocity*=Math.exp(-w*5.2),Math.abs(u.orbitVelocity)<=.015?u.orbitVelocity=0:A=!0),!u.pinching){const k=s(u.zoom,.7,1.6),E=u.zoom-k;if(Math.abs(E)>.001||Math.abs(u.zoomVelocity||0)>.005){const B=-90*E-18*(u.zoomVelocity||0);u.zoomVelocity=(u.zoomVelocity||0)+B*w,u.zoom+=u.zoomVelocity*w,Math.abs(u.zoom-k)<.0015&&Math.abs(u.zoomVelocity)<.008?(u.zoom=k,u.zoomVelocity=0):A=!0}}return A}class M{constructor(){this.frameMs=16.7,this.badFrames=0,this.goodFrames=0,this.slow=!1,this.lockedUntil=0}sample(g,x){return g<=0||g>=400?this.slow:(this.frameMs=this.frameMs*.94+g*.06,this.slow?x>=this.lockedUntil&&(this.goodFrames=this.frameMs<18.5?this.goodFrames+1:0,this.goodFrames>=90&&(this.slow=!1,this.goodFrames=0,this.badFrames=0)):(this.badFrames=this.frameMs>24?this.badFrames+1:0,this.badFrames>=30&&(this.slow=!0,this.badFrames=0,this.goodFrames=0,this.lockedUntil=x+6e3)),this.slow)}}function m(u){const g=Math.round(s(u,0,e)/i.playbackRate),x=String(Math.floor(g/60)).padStart(2,"0"),w=String(g%60).padStart(2,"0"),A=u/e;let k="";return A>=.59&&A<=.67?k="金色祝福":A>=.82&&A<=.91&&(k="片尾心跳"),k?`${x}:${w} · ${k}`:`${x}:${w}`}function y(u,g,x){var k;const w=u.pendingTap;if(w){if(clearTimeout(w.timer),u.pendingTap=null,Math.hypot(w.x-g,w.y-x)<32){u.reduced||(k=u.data)!=null&&k.reduced?(u.orbitAngle=0,u.orbitVelocity=0,u.renderer.zoom=1,u.zoomVelocity=0,u.viewResetting=!1):u.viewResetting=!0,u.render();return}w.fire()}const A=()=>{u.pendingTap=null,!(!u.renderer||u.hidden||u.reduced||u.data.reduced)&&(u.renderer.launch(g,x,u.frameMs>20),u.effectUntil=Date.now()+4e3,u.render())};u.pendingTap={x:g,y:x,fire:A,timer:setTimeout(A,250)}}function P(u){var g;clearTimeout((g=u.pendingTap)==null?void 0:g.timer),u.pendingTap=null,u.effectUntil=0}return Jt={openingAt:c,starTime:a,tapScene:y,cancelTap:P,duration:e,clamp:s,mix:o,ramp:l,sample:f,photoFocus:n,Playback:h,rubberZoom:d,wrapAngle:p,stepViewMotion:_,QualityGuard:M,seekLabel:m},Jt}var Zo=Xo();const Ko=Vt(Zo);var es,Zs;function Qo(){if(Zs)return es;Zs=1;const i={gate:.085,attack:[.025,.065,.04],release:[.32,.24,.18],bassSize:.22,midHue:.22,trebleSnow:.65};class e{constructor(){this.level=[0,0,0],this.phase=0}update(f,n){for(let h=0;h<3;h++){const a=Math.max(0,(f[h]-i.gate)/(1-i.gate)),c=a>this.level[h]?i.attack[h]:i.release[h];this.level[h]+=(a-this.level[h])*(1-Math.exp(-n/c))}this.phase=(this.phase+n*this.level[2]*9)%(Math.PI*2)}}function t(l){return[Math.exp(-6*(l*1.6%1)),.4+.22*Math.sin(l*2.1),Math.exp(-7*((l*3.2+.5)%1))*.72]}class s{constructor(f){var n;this.ctx=f,this.analyser=(n=f.createAnalyser)==null?void 0:n.call(f),this.bands=[0,0,0],this.analyser&&(this.analyser.fftSize=1024,this.analyser.smoothingTimeConstant=.55,this.bins=new Uint8Array(this.analyser.frequencyBinCount))}sample(f){if(!this.analyser){if(!this.clip)return[0,0,0];const a=this.pcm||(this.pcm=this.clip.getChannelData(0)),c=Math.floor(f*this.clip.sampleRate)%a.length,d=1-Math.exp(-2*Math.PI*220/this.clip.sampleRate),p=1-Math.exp(-2*Math.PI*2e3/this.clip.sampleRate);let _=0,M=0;this.bands.fill(0);for(let m=0;m<1024;m++){const y=a[(c+m)%a.length];_+=d*(y-_),M+=p*(y-M),this.bands[0]+=_*_,this.bands[1]+=(M-_)**2,this.bands[2]+=(y-M)**2}for(let m=0;m<3;m++)this.bands[m]=Math.min(1,4*Math.sqrt(this.bands[m]/1024));return this.bands}this.analyser.getByteFrequencyData(this.bins);const n=this.ctx.sampleRate/this.analyser.fftSize,h=[40,220,2e3,9500];for(let a=0;a<3;a++){const c=Math.max(1,Math.ceil(h[a]/n)),d=Math.min(this.bins.length,Math.ceil(h[a+1]/n));let p=0;for(let _=c;_<d;_++)p+=(this.bins[_]/255)**2;this.bands[a]=Math.sqrt(p/Math.max(1,d-c))}return this.bands}sync(f,n,h=!1){var c;if(this.output&&(this.output.gain.value=h?0:1),!this.clip)return;if(!f){this.stopSource();return}if(this.source)return;const a=this.ctx.createBufferSource();a.buffer=this.clip,a.loop=!0,this.output||(this.output=this.ctx.createGain(),this.output.gain.value=h?0:1,this.output.connect(this.ctx.destination),(c=this.analyser)==null||c.connect(this.output)),a.connect(this.analyser||this.output),a.start(0,n%this.clip.duration),this.source=a}stopSource(){this.source&&(this.source.stop(),this.source.disconnect(),this.source=null)}close(){var f;this.stopSource(),this.stream&&this.stream.getTracks().forEach(n=>n.stop()),this.mic&&this.mic.disconnect(),(f=this.analyser)==null||f.disconnect(),this.ctx.close&&this.ctx.close()}}function o(l,f){var n,h,a;if(!l.data.muted)try{const c=l.bell||(l.bell=f());(a=(h=(n=c.resume)==null?void 0:n.call(c))==null?void 0:h.catch)==null||a.call(h,()=>{}),[523.25,659.25,783.99,1046.5].forEach((d,p)=>{const _=c.currentTime+.24*p,M=c.createOscillator(),m=c.createGain();M.frequency.value=d,m.gain.setValueAtTime(0,_),m.gain.linearRampToValueAtTime(.054,_+.022),m.gain.exponentialRampToValueAtTime(1e-4,_+1.65),M.connect(m),m.connect(c.destination),M.start(_),M.stop(_+1.7)})}catch{r(l)}}function r(l){var f,n,h,a;(a=(h=(n=(f=l.bell)==null?void 0:f.close)==null?void 0:n.call(f))==null?void 0:h.catch)==null||a.call(h,()=>{}),l.bell=null}return es={ring:o,stopBell:r,tuning:i,Rhythm:e,demoBands:t,AudioInput:s},es}var $o=Qo();const Jo=Vt($o),{openingAt:ea,starTime:yt,duration:ve,clamp:re,mix:ae,ramp:he,sample:zi,photoFocus:ta,Playback:sa,QualityGuard:ia,seekLabel:oa,wrapAngle:vr}=Ko,{ring:aa,stopBell:at,tuning:ts,Rhythm:Ts,demoBands:ra,AudioInput:na}=Jo,et=Math.PI*2,xe=22e3;function Di(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function fa(i,e=Math.PI/2){return Array.from({length:10},(t,s)=>{const o=e+et*s/10,r=i*(s%2===0?1:.382);return[r*Math.cos(o),r*Math.sin(o)]})}function Ii(i,e,t){let s=!1;for(let o=0,r=t.length-1;o<t.length;r=o++){const[l,f]=t[o],[n,h]=t[r];f>e!=h>e&&i<(n-l)*(e-f)/(h-f)+l&&(s=!s)}return s}function la(i,e,t){let s,o;do s=(i()*2-1)*t,o=(i()*2-1)*t;while(!Ii(s,o,e));return[s,o]}function Ut(i,e=!1,t=0){const s=Math.PI/2+et*((e?6.2:6)*i+t),o=2.62*Math.pow(1-i,.94)+.05;return[o*Math.cos(s),-2.78+5.72*i,o*Math.sin(s)]}function jt(i,e){const t=Di(i),s=new Float32Array(xe*4);for(let o=0;o<xe;o++){const r=e(t,o);s[o*4]=r[0],s[o*4+1]=r[1],s[o*4+2]=r[2],s[o*4+3]=r[3]}return s}function Ks(i=!1){return jt(i?614:604,(e,t)=>{const s=t/xe;if(s<.032){const d=.21*Math.sqrt(e()),p=e()*et;return[d*Math.cos(p),-2.73-e()*.52,d*Math.sin(p),i?6:0]}if(s<(i?.12:.075)){const d=e()*et,p=3.35*Math.pow(e(),.58);return[p*Math.cos(d),-3.02-.18*e(),p*Math.sin(d),13]}if(s<(i?.29:.22)){const d=e(),[p,_,M]=Ut(d,i,t%2?.5:0),m=e()<.18?.24:.09;return[p+(e()-.5)*m,_+(e()-.5)*m,M+(e()-.5)*m,10]}const o=1-Math.pow(e(),.7),r=e()*et,l=1-.16*(o*7%1),f=.88+.12*Math.cos(12*r+22*o),n=e()<.8?.62+.38*Math.sqrt(e()):Math.sqrt(e()),h=(2.34*(1-o)+.05)*l*f*n,a=e(),c=a<.028?7:a<.068?8:a<.112?9:6;return[h*Math.cos(r),-2.79+5.38*o+(e()-.5)*.15,h*Math.sin(r),c]})}function ha(){return jt(771,i=>{const e=i()*et,t=2*i()-1,s=Math.pow(i(),.34),o=s*Math.sqrt(1-t*t),r=i()>.9?1.35:1;return[3.6*o*Math.cos(e)*r,t*s*3.1*r,3.2*o*Math.sin(e)*r,i()>.88?1:0]})}function ca(){const e=[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]].map(([t,s,o],r)=>({x:t,y:s,radius:o,outline:fa(o,r===0?Math.PI/2:Math.atan2(s-5,5-t))}));return jt(1437,(t,s)=>{const o=s<xe*.14,r=o?e[t()<.69?0:1+Math.floor(t()*4)]:null,l=r?la(t,r.outline,r.radius):null,f=r?r.x+l[0]:t()*30,n=r?r.y-l[1]:t()*20,h=o||e.some(c=>Math.abs(f-c.x)<=c.radius&&Math.abs(n-c.y)<=c.radius&&Ii(f-c.x,c.y-n,c.outline)),a=.18*Math.sin(f*.33)*(f/30);return[(f-15)*.18,(10-n)*.18+a,.12*Math.sin(f*.34),h?3:4]})}function ua(i){const e=[];return i.forEach((t,s)=>{for(let o=0;o<t.length;o++){const r=parseInt(t[o],16);for(let l=0;l<4;l++)r&8>>l&&e.push([o*4+l,s])}}),e}function Qs(i,e,t){const s=ua(Wo[i]);let o=1/0,r=-1/0,l=1/0,f=-1/0;s.forEach(([c,d])=>{o=Math.min(c,o),r=Math.max(c,r),l=Math.min(d,l),f=Math.max(d,f)});const n=Math.min(4.9/Math.max(1,r-o),e/Math.max(1,f-l)),h=(r+o)/2,a=(f+l)/2;return jt(t,c=>{const[d,p]=s[Math.floor(c()*s.length)];return[(d-h)*n+(c()-.5)*.024,(a-p)*n+(c()-.5)*.024,(c()-.5)*.07,5]})}const da=`
  attribute vec4 a_from;
  attribute vec4 a_to;
  attribute vec4 a_violetFrom;
  attribute vec4 a_violetTo;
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

  vec3 roleColor(float role, bool isPurple, float y) {
    if (isPurple) {
      if (role > 12.5) return vec3(0.62, 0.72, 1.0);
      if (role > 9.5) return mix(vec3(0.76, 0.84, 1.0), vec3(1.0, 0.99, 1.0), pow(a_seed.x, 0.5));
      if (role > 6.5) {
        // 银白冰晶主调上点缀少量暖金/红/冰蓝高光星点
        return a_seed.x < 0.25 ? vec3(0.54, 0.92, 1.0)
          : a_seed.x < 0.52 ? vec3(1.0, 0.84, 0.48)
          : a_seed.x < 0.76 ? vec3(1.0, 0.42, 0.68)
          : vec3(0.86, 0.76, 1.0);
      }
      // 镂空冷银白/淡冰紫冰晶粒子树冠
      if (role > 5.5) return mix(vec3(0.58, 0.66, 0.90), vec3(0.92, 0.95, 1.0), smoothstep(-2.79, 2.58, y) * 0.55 + a_seed.x * 0.45);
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

  float weighted(vec4 v) {
    return mix(mix(v.x, v.y, u_mix), mix(v.z, v.w, u_mix), u_purple);
  }

  float inRange(vec4 roles, float low, float high) {
    return weighted(step(vec4(low), roles) - step(vec4(high), roles));
  }

  void main() {
    vec3 p = mix(spinY(a_from.xyz, u_turn.x), spinY(a_to.xyz, u_turn.y), u_mix);
    if (u_purple > 0.0) {
      vec3 vp = mix(spinY(a_violetFrom.xyz, u_turn.x), spinY(a_violetTo.xyz, u_turn.y), u_mix);
      p = mix(p, vp, u_purple);
    }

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
    float hNorm = clamp((p.y + 3.15) / 6.05, 0.0, 1.0);
    float birthStart = hNorm * 0.84 + a_seed.x * 0.04;
    float settled = smoothstep(birthStart, birthStart + 0.14, u_grow);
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

    vec4 roles = vec4(a_from.w, a_to.w, a_violetFrom.w, a_violetTo.w);
    float twinkle = 0.66 + 0.34 * pow(0.5 + 0.5 * cos(wave), 3.0);
    // 收光：压低单颗粒子叠加权重，呈现柔和星雾微光而不糊白
    float intensity = (0.24 + 0.38 * a_seed.x) * twinkle *
      weighted(vec4(roleSparkle(roles.x), roleSparkle(roles.y), roleSparkle(roles.z), roleSparkle(roles.w)));

    vec3 baseTint = mix(roleColor(roles.x, false, a_from.y), roleColor(roles.y, false, a_to.y), u_mix);
    vec3 violetTint = mix(roleColor(roles.z, true, a_violetFrom.y), roleColor(roles.w, true, a_violetTo.y), u_mix);
    v_color = mix(baseTint, violetTint, u_purple) * intensity;

    float foliage = inRange(roles, 5.5, 6.5);
    float light = inRange(roles, 6.5, 9.5);
    float ribbon = inRange(roles, 9.5, 10.5);
    float dust = inRange(roles, 12.5, 13.5);
    v_star = light;

    // 霓虹主题分层撞色：赛博青蓝树体 + 洋红/霓虹粉灯珠 + 冰青高光光带
    float cyberH = clamp((p.y + 2.79) / 5.38, 0.0, 1.0);
    vec3 cyberFoliage = mix(vec3(0.05, 0.34, 0.74), vec3(0.14, 0.88, 0.98), cyberH * 0.65 + a_seed.x * 0.35);
    vec3 cyberBulb = a_seed.x < 0.42 ? vec3(1.0, 0.16, 0.66) : a_seed.x < 0.78 ? vec3(1.0, 0.44, 0.88) : vec3(0.42, 0.98, 1.0);
    vec3 cyberRibbon = mix(vec3(0.35, 0.95, 1.0), vec3(0.95, 1.0, 1.0), pow(a_seed.x, 0.6));
    vec3 cyberCol = cyberFoliage * foliage + cyberBulb * light + cyberRibbon * ribbon;
    v_color = mix(v_color, cyberCol * intensity * 1.06, u_cyber * clamp(foliage + light + ribbon, 0.0, 1.0));

    // 音频中频与闪烁律动
    v_color *= mix(1.0, 0.84 + 0.32 * cos(wave + u_audio.z), light);
    v_color = mix(v_color, v_color.brg, light * u_audio.y * 0.78);

    // 刚诞生瞬间轻微提亮余辉
    float birthGlow = 1.0 + 0.45 * settled * unborn;
    v_color *= birthGlow * mix(1.0, 0.52, dust);
    v_color *= settled * u_visibility * mix(1.0, 0.58, dof * 0.75);

    // 粒子尺寸：树身保留柔和星雾微光，灯珠略大形成星芒层次
    float glint = step(0.992, a_seed.y);
    float size = 1.85 + 1.15 * a_seed.x + 2.2 * glint + (2.7 + 1.5 * a_seed.x) * light;
    size *= 1.0 + u_audio.x * clamp(foliage + light, 0.0, 1.0);
    size = mix(size, 1.65 + 0.9 * a_seed.x, ribbon);
    size = mix(size, 1.5 + 1.8 * a_seed.x, dust);
    size *= 1.0 + dof * 1.35;
    size *= 1.0 + 0.18 * u_bloom * light;

    float perspective = 11.5 / camDist;
    gl_PointSize = min(size * perspective * u_pixel, 36.0 * u_pixel);
  }
`,pa=`
  varying vec3 v_color;
  varying float v_star;
  varying float v_bokeh;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;

    // 柔和星雾微光：核部克制不发白，外围带淡淡柔雾过渡
    float sharp = 0.56 * exp(-6.2 * r2) + 0.30 * exp(-2.2 * r2);
    float bokehDisc = smoothstep(1.0, 0.22, r2) * (0.50 + 0.40 * smoothstep(0.28, 0.85, r2));
    float core = mix(sharp, bokehDisc * 0.62, v_bokeh * 0.82);

    // 灯珠星芒尖角
    vec2 arms = abs(p);
    float starShape = max(0.0, 1.0 - pow(pow(arms.x, 0.58) + pow(arms.y, 0.58), 1.72));
    core = mix(core, mix(starShape * 1.35, bokehDisc * 0.82, v_bokeh * 0.65), v_star);

    float edge = 1.0 - smoothstep(0.62, 1.0, r2);
    gl_FragColor = vec4(v_color * core * edge, 1.0);
  }
`,ma=`
  attribute vec4 a_tree;
  attribute vec4 a_violet;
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
    vec3 src = mix(a_tree.xyz, a_violet.xyz, u_purple);
    src = spinY(src, u_turn);

    float hNorm = clamp((src.y + 3.15) / 6.05, 0.0, 1.0);
    float settled = smoothstep(hNorm * 0.84, hNorm * 0.84 + 0.14, u_grow);

    // 沿雪地镜面 y = -3.14 镜像翻转并叠加柔和水平水波纹
    float distAbove = max(0.0, src.y + 3.14);
    float ripple = sin(distAbove * 5.5 + u_phase * 28.0 + a_seed.y * 12.0) * (0.03 + 0.025 * distAbove);
    vec3 p = vec3(src.x + ripple, -3.14 - distAbove * 0.72, src.z);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    vec3 cClassic = vec3(0.68, 0.88, 0.86);
    vec3 cPurple = vec3(0.76, 0.84, 1.0);
    vec3 cCyber = vec3(0.36, 0.92, 1.0);
    vec3 tint = mix(cClassic, cPurple, u_purple);
    tint = mix(tint, cCyber, u_cyber);
    v_color = tint * (0.62 + 0.38 * a_seed.x);
    v_alpha = settled * u_opacity * exp(-0.42 * distAbove) * 0.30;

    gl_PointSize = min((2.2 + 2.0 * a_seed.x) * (11.0 / max(1.5, -mvPos.z)) * u_pixel, 14.0 * u_pixel);
  }
`,ga=`
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.004) discard;
    float glow = exp(-2.6 * r2) * (1.0 - smoothstep(0.55, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`;class va{constructor(){this.figures={tree:Ks(!1),purpleTree:Ks(!0),cloud:ha(),title:Qs("星光落肩，温暖朝夕",2.45,85),message:Qs("圣诞快乐",1.45,107),flag:ca()};const e=Di(13921),t=new Float32Array(xe*2),s=new Uint16Array(xe);for(let a=0;a<xe;a++)t[a*2]=e(),t[a*2+1]=e(),s[a]=a;for(let a=xe-1;a>0;a--){const c=Math.floor(e()*(a+1)),d=s[a];s[a]=s[c],s[c]=d}this.buffers={};for(const[a,c]of Object.entries(this.figures))this.buffers[a]=new U(c,4);const o=new pe;o.setAttribute("position",new U(new Float32Array(xe*3),3)),o.setAttribute("a_from",this.buffers.tree),o.setAttribute("a_to",this.buffers.tree),o.setAttribute("a_violetFrom",this.buffers.purpleTree),o.setAttribute("a_violetTo",this.buffers.purpleTree),o.setAttribute("a_cloud",this.buffers.cloud),o.setAttribute("a_seed",new U(t,2)),o.setIndex(new U(s,1)),o.boundingSphere=new _t(new R(0,0,0),20),this.uniforms={u_turn:{value:new F(0,0)},u_color:{value:new V(1,.72,.38)},u_mix:{value:0},u_scatter:{value:0},u_phase:{value:0},u_pixel:{value:1},u_festive:{value:0},u_purple:{value:1},u_cyber:{value:0},u_grow:{value:1},u_visibility:{value:1},u_bloom:{value:.8},u_focusDist:{value:10.5},u_audio:{value:new ro(0,0,0,0)},u_burst:{value:new R(0,0,1)}},this.material=new te({vertexShader:da,fragmentShader:pa,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:fe}),this.points=new De(o,this.material),this.points.frustumCulled=!1,this.currentFrom="tree",this.currentTo="tree";const r=2400,l=new Float32Array(r*4),f=new Float32Array(r*4),n=new Float32Array(r*2);for(let a=0;a<r;a++){const c=s[a];l.set(this.figures.tree.subarray(c*4,c*4+4),a*4),f.set(this.figures.purpleTree.subarray(c*4,c*4+4),a*4),n[a*2]=t[c*2],n[a*2+1]=t[c*2+1]}const h=new pe;h.setAttribute("position",new U(new Float32Array(r*3),3)),h.setAttribute("a_tree",new U(l,4)),h.setAttribute("a_violet",new U(f,4)),h.setAttribute("a_seed",new U(n,2)),h.boundingSphere=new _t(new R(0,-5,0),16),this.reflectionUniforms={u_turn:{value:0},u_phase:{value:0},u_pixel:{value:1},u_purple:{value:1},u_cyber:{value:0},u_grow:{value:1},u_opacity:{value:1}},this.reflectionMaterial=new te({vertexShader:ma,fragmentShader:ga,uniforms:this.reflectionUniforms,transparent:!0,depthWrite:!1,blending:fe}),this.reflectionPoints=new De(h,this.reflectionMaterial),this.reflectionPoints.frustumCulled=!1}setShapes(e,t){const s=this.buffers[e]?e:"cloud",o=this.buffers[t]?t:"cloud";s!==this.currentFrom&&(this.points.geometry.setAttribute("a_from",this.buffers[s]),this.points.geometry.setAttribute("a_violetFrom",this.buffers[s==="tree"?"purpleTree":s]),this.currentFrom=s),o!==this.currentTo&&(this.points.geometry.setAttribute("a_to",this.buffers[o]),this.points.geometry.setAttribute("a_violetTo",this.buffers[o==="tree"?"purpleTree":o]),this.currentTo=o)}setDensity(e){const t=Math.max(1e3,Math.round(xe*e));this.points.geometry.setDrawRange(0,t)}dispose(){this.points.geometry.dispose(),this.material.dispose(),this.reflectionPoints.geometry.dispose(),this.reflectionMaterial.dispose()}}function Ct(i,e=!1){const t=i[0].index!==null,s=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),r={},l={},f=i[0].morphTargetsRelative,n=new pe;let h=0;for(let a=0;a<i.length;++a){const c=i[a];let d=0;if(t!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in c.attributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". Make sure all geometries have the same number of attributes."),null;if(f!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in c.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+".  .morphAttributes must be consistent throughout all geometries."),null;l[p]===void 0&&(l[p]=[]),l[p].push(c.morphAttributes[p])}if(e){let p;if(t)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+a+". The geometry must have either an index or a position attribute"),null;n.addGroup(h,p,a),h+=p}}if(t){let a=0;const c=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let _=0;_<p.count;++_)c.push(p.getX(_)+a);a+=i[d].attributes.position.count}n.setIndex(c)}for(const a in r){const c=$s(r[a]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" attribute."),null;n.setAttribute(a,c)}for(const a in l){const c=l[a][0].length;if(c===0)break;n.morphAttributes=n.morphAttributes||{},n.morphAttributes[a]=[];for(let d=0;d<c;++d){const p=[];for(let M=0;M<l[a].length;++M)p.push(l[a][M][d]);const _=$s(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+a+" morphAttribute."),null;n.morphAttributes[a].push(_)}}return n}function $s(i){let e,t,s,o=-1,r=0;for(let h=0;h<i.length;++h){const a=i[h];if(e===void 0&&(e=a.array.constructor),e!==a.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=a.itemSize),t!==a.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=a.normalized),s!==a.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=a.gpuType),o!==a.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=a.count*t}const l=new e(r),f=new U(l,t,s);let n=0;for(let h=0;h<i.length;++h){const a=i[h];if(a.isInterleavedBufferAttribute){const c=n/t;for(let d=0,p=a.count;d<p;d++)for(let _=0;_<t;_++){const M=a.getComponent(d,_);f.setComponent(d+c,_,M)}}else l.set(a.array,n);n+=a.count*t}return o!==void 0&&(f.gpuType=o),f}const ba=-3.14;function ht(i){if(i<=0)return 0;if(i>=1)return 1;const e=1.42;return 1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2)}function ue(i){const e=i.index?i.toNonIndexed():i.clone();return e.attributes.normal||e.computeVertexNormals(),e.attributes.uv&&e.deleteAttribute("uv"),i.dispose(),e}function _a(){const t=document.createElement("canvas");t.width=128,t.height=128;const s=t.getContext("2d");s.fillStyle="#fff8f5",s.fillRect(0,0,128,128),s.strokeStyle="#df1f33",s.lineWidth=26;for(let r=-128;r<256;r+=52)s.beginPath(),s.moveTo(r,0),s.lineTo(r+128,128),s.stroke();s.strokeStyle="#f25866",s.lineWidth=5;for(let r=-104;r<256;r+=52)s.beginPath(),s.moveTo(r,0),s.lineTo(r+128,128),s.stroke();const o=new it(t);return o.wrapS=Gs,o.wrapT=Gs,o.repeat.set(3,1),o.colorSpace=Mt,o.needsUpdate=!0,o}function ya(){const i=new ps([new R(0,-.22,0),new R(0,-.02,0),new R(0,.13,0),new R(.032,.21,0),new R(.105,.225,0),new R(.155,.175,0),new R(.15,.1,0)]);return new ms(i,24,.028,9,!1)}function wa(){const i=[new F(.001,.115),new F(.032,.108),new F(.048,.075),new F(.058,.015),new F(.088,-.068),new F(.108,-.095),new F(.096,-.102)],e=[],t=ue(new Ns(i,14));t.rotateZ(-.26),t.translate(-.045,-.04,.01),e.push(t);const s=ue(new wt(.024,7,7));s.translate(-.072,-.125,.01),e.push(s);const o=ue(new Ns(i,14));o.scale(.88,.88,.88),o.rotateZ(.28),o.translate(.048,-.055,-.01),e.push(o);const r=ue(new wt(.022,7,7));r.translate(.072,-.132,-.01),e.push(r);const l=Ct(e,!1);return e.forEach(f=>f.dispose()),l}function xa(){const i=[],e=ue(new gs(.055,.017,7,12));e.scale(1.15,.78,.65),e.rotateX(.2),e.rotateY(.3),e.rotateZ(.42),e.translate(-.042,.018,0),i.push(e);const t=ue(new gs(.055,.017,7,12));t.scale(1.15,.78,.65),t.rotateX(.2),t.rotateY(-.3),t.rotateZ(-.42),t.translate(.042,.018,0),i.push(t),i.push(ue(new wt(.024,7,7)));const s=Ct(i,!1);return i.forEach(o=>o.dispose()),s}function Ma(){const i=[ue(new no(.036,0))];for(let t=0;t<3;t++){const s=ue(new Ce(.016,.24,.012));s.rotateZ(Math.PI/3*t),i.push(s)}for(let t=0;t<6;t++){const s=Math.PI/3*t,o=.072;for(const r of[-1,1]){const l=ue(new Ce(.012,.085,.01));l.rotateZ(s+r*.72),l.translate(Math.cos(s)*o,Math.sin(s)*o,0),i.push(l)}}const e=Ct(i,!1);return i.forEach(t=>t.dispose()),e}function Ca(){const i=ue(new Ce(1,1,1));i.translate(0,.5,0);const e=ue(new Ce(1.04,.16,1.04));e.translate(0,.94,0);const t=Ct([i,e],!1);return i.dispose(),e.dispose(),t}function Ta(){const i=ue(new Ce(1.055,1.03,.18));i.translate(0,.51,0);const e=ue(new Ce(.18,1.03,1.055));e.translate(0,.51,0);const t=Ct([i,e],!1);return i.dispose(),e.dispose(),t}const Pa=`
  attribute float aLevel;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float u_time;
  uniform float u_grow;
  uniform float u_vis;
  uniform float u_pixel;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float lit = smoothstep(aLevel * 0.84, aLevel * 0.84 + 0.10, u_grow);
    float vis = lit * u_vis;
    float tw = 0.62 + 0.38 * sin(u_time * 3.4 + aPhase);
    vColor = aColor;
    vAlpha = vis * (0.72 + 0.28 * tw);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((5.6 + 2.6 * tw) * vis * (10.5 / max(1.5, -mvPos.z)) * u_pixel, 0.0, 18.0 * u_pixel);
  }
`,Sa=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float core = exp(-4.0 * r2);
    float halo = exp(-1.8 * r2) * 0.45;
    gl_FragColor = vec4(vColor * (0.9 + 0.6 * core), clamp((core + halo) * vAlpha, 0.0, 1.0));
  }
`;function ct(i,e,t=.06){const s=2.26*(1-i)+.1+t,o=-2.68+5.25*i;return[s*Math.cos(e),o,s*Math.sin(e)]}const Js=[[.16,1.05],[.22,3.65],[.29,5.75],[.36,1.85],[.44,4.72],[.5,.72],[.58,2.85],[.65,5.15],[.72,1.62],[.79,4.18]],Ue=[[.2,2.65],[.31,.55],[.39,3.88],[.48,2.05],[.55,4.95],[.63,.92],[.7,3.25],[.78,5.45]],ei=[[.26,4.55],[.34,2.35],[.42,.18],[.49,3.15],[.56,1.35],[.64,4.25],[.71,.42],[.77,2.62],[.83,4.95],[.88,1.95]],ut=[[.12,1.65,0],[.15,4.92,1],[.23,.18,2],[.27,2.48,0],[.35,5.38,1],[.41,1.32,2],[.46,3.72,0],[.54,5.95,1]],At=[{x:-2.08,z:1.15,w:.54,h:.42,d:.52,rotY:.35,col:"#c82032",rib:"#f7cf54"},{x:-1.96,z:1.62,w:.38,h:.3,d:.38,rotY:-.22,col:"#1c6b48",rib:"#f5d262"},{x:-2.06,z:1.12,yOff:.42,w:.32,h:.26,d:.32,rotY:.85,col:"#f2e8dc",rib:"#d62638"},{x:-2.42,z:.24,w:.6,h:.48,d:.56,rotY:.18,col:"#224c8c",rib:"#e8f1ff"},{x:-2.14,z:-.84,w:.48,h:.38,d:.46,rotY:-.48,col:"#d89b28",rib:"#b81d2c"},{x:2.08,z:1.18,w:.56,h:.44,d:.5,rotY:-.32,col:"#1c6b48",rib:"#f7cf54"},{x:1.96,z:1.64,w:.38,h:.3,d:.38,rotY:.28,col:"#c82032",rib:"#fff3d6"},{x:2.06,z:1.16,yOff:.44,w:.34,h:.26,d:.34,rotY:-.78,col:"#c82032",rib:"#f7cf54"},{x:2.42,z:.2,w:.58,h:.46,d:.54,rotY:-.15,col:"#d62436",rib:"#f5d262"},{x:2.12,z:-.86,w:.5,h:.4,d:.48,rotY:.44,col:"#224c8c",rib:"#f5d262"},{x:-1.24,z:-1.86,w:.56,h:.44,d:.52,rotY:.52,col:"#b81f30",rib:"#f7cf54"},{x:-.12,z:-2.18,w:.62,h:.5,d:.56,rotY:.12,col:"#1a6845",rib:"#f5d262"},{x:1.14,z:-1.88,w:.52,h:.4,d:.5,rotY:-.45,col:"#e8dfd4",rib:"#cf2436"},{x:-.1,z:-2.16,yOff:.5,w:.36,h:.28,d:.36,rotY:.65,col:"#d89b28",rib:"#fff6e0"}];class Aa{constructor(){this.treeGroup=new _e,this.baseGiftsGroup=new _e,this._disposables=[],this._dummy=new ds,this._subDummy=new ds,this.candyTex=_a(),this._disposables.push(this.candyTex);const e=this._track(ya()),t=this._track(wa()),s=this._track(xa()),o=this._track(Ma()),r=this._track(Ca()),l=this._track(Ta()),f=this._track(new we({map:this.candyTex,roughness:.24,metalness:.08,emissive:"#421218",emissiveIntensity:.28}));this.caneIM=new be(e,f,Js.length),this.caneIM.frustumCulled=!1,this.caneMeta=Js.map(([m,y],P)=>({pos:ct(m,y,.08),rotY:-y+Math.PI*.5,baseRotZ:(P%2===0?1:-1)*.22,level:m,phase:P*1.15})),this.treeGroup.add(this.caneIM);const n=this._track(new we({color:"#ffd666",roughness:.2,metalness:.85,emissive:"#b87614",emissiveIntensity:.34}));this.bellIM=new be(t,n,Ue.length),this.bellIM.frustumCulled=!1,this.bellMeta=Ue.map(([m,y],P)=>({pos:ct(m,y,.09),rotY:-y+Math.PI*.5,level:m,phase:P*1.45+.5})),this.treeGroup.add(this.bellIM);const h=this._track(new we({color:"#ffffff",roughness:.3,metalness:.35,emissive:"#381018",emissiveIntensity:.25}));this.treeBowIM=new be(s,h,Ue.length+ut.length),this.treeBowIM.frustumCulled=!1;const a=new V,c=[["#d62234","#f8d25a"],["#1b784d","#f8d25a"],["#e5a42c","#d62234"]];for(let m=0;m<Ue.length;m++)this.treeBowIM.setColorAt(m,a.set("#e01f32"));ut.forEach(([,,m],y)=>{this.treeBowIM.setColorAt(Ue.length+y,a.set(c[m][1]))}),this.treeBowIM.instanceColor&&(this.treeBowIM.instanceColor.needsUpdate=!0),this.treeGroup.add(this.treeBowIM);const d=this._track(new we({color:"#e6f6ff",roughness:.14,metalness:.35,emissive:"#8ad8ff",emissiveIntensity:.85}));this.flakeIM=new be(o,d,ei.length),this.flakeIM.frustumCulled=!1,this.flakeMeta=ei.map(([m,y],P)=>({pos:ct(m,y,.1),baseRotY:-y+Math.PI*.5,level:m,phase:P*.9})),this.treeGroup.add(this.flakeIM);const p=this._track(new we({color:"#ffffff",roughness:.36,metalness:.14,emissive:"#1e1620",emissiveIntensity:.22})),_=this._track(new we({color:"#ffffff",roughness:.25,metalness:.55,emissive:"#281e12",emissiveIntensity:.24}));this.miniBodyIM=new be(r,p,ut.length),this.miniRibIM=new be(l,_,ut.length),this.miniBodyIM.frustumCulled=!1,this.miniRibIM.frustumCulled=!1,this.miniMeta=ut.map(([m,y,P],u)=>(this.miniBodyIM.setColorAt(u,a.set(c[P][0])),this.miniRibIM.setColorAt(u,a.set(c[P][1])),{pos:ct(m,y,.08),rotY:-y+.4,baseRotZ:(u%2===0?1:-1)*.12,level:m,phase:u*1.3})),this.miniBodyIM.instanceColor&&(this.miniBodyIM.instanceColor.needsUpdate=!0),this.miniRibIM.instanceColor&&(this.miniRibIM.instanceColor.needsUpdate=!0),this.treeGroup.add(this.miniBodyIM,this.miniRibIM),this._buildFairyLights();const M=At.length;this.baseBodyIM=new be(r,p,M),this.baseRibIM=new be(l,_,M),this.baseBowIM=new be(s,h,M),this.baseBodyIM.frustumCulled=!1,this.baseRibIM.frustumCulled=!1,this.baseBowIM.frustumCulled=!1,At.forEach((m,y)=>{this.baseBodyIM.setColorAt(y,a.set(m.col)),this.baseRibIM.setColorAt(y,a.set(m.rib)),this.baseBowIM.setColorAt(y,a.set(m.rib))}),this.baseBodyIM.instanceColor&&(this.baseBodyIM.instanceColor.needsUpdate=!0),this.baseRibIM.instanceColor&&(this.baseRibIM.instanceColor.needsUpdate=!0),this.baseBowIM.instanceColor&&(this.baseBowIM.instanceColor.needsUpdate=!0),this.baseGiftsGroup.add(this.baseBodyIM,this.baseRibIM,this.baseBowIM)}_track(e){return this._disposables.push(e),e}_buildFairyLights(){const t=new Float32Array(156),s=new Float32Array(52),o=new Float32Array(52),r=new Float32Array(156),l=["#ffe596","#ffd06b","#fff4d2","#ffae6e"].map(h=>new V(h));for(let h=0;h<52;h++){const a=.07+h/51*.86,c=h*.88+.35,[d,p,_]=ct(a,c,.04);t[h*3]=d,t[h*3+1]=p,t[h*3+2]=_,s[h]=a,o[h]=h*.73;const M=l[h%l.length];r[h*3]=M.r,r[h*3+1]=M.g,r[h*3+2]=M.b}const f=this._track(new pe);f.setAttribute("position",new U(t,3)),f.setAttribute("aLevel",new U(s,1)),f.setAttribute("aPhase",new U(o,1)),f.setAttribute("aColor",new U(r,3)),this.fairyUniforms={u_time:{value:0},u_grow:{value:0},u_vis:{value:0},u_pixel:{value:1}};const n=this._track(new te({vertexShader:Pa,fragmentShader:Sa,uniforms:this.fairyUniforms,transparent:!0,depthWrite:!1,blending:fe}));this.fairyPoints=new De(f,n),this.fairyPoints.frustumCulled=!1,this.treeGroup.add(this.fairyPoints)}update({storySec:e,grow:t,opened:s,treeWeight:o,visibility:r,pixelRatio:l=1}){const f=s?o*r:0,n=this._dummy;if(this.treeGroup.visible=f>.015&&t>.01,this.treeGroup.visible){for(let h=0;h<this.caneMeta.length;h++){const a=this.caneMeta[h],c=he(t,a.level*.82,a.level*.82+.14),d=ht(c)*f;d<.01?n.scale.setScalar(0):(n.position.set(a.pos[0],a.pos[1],a.pos[2]),n.rotation.set(0,a.rotY,a.baseRotZ+Math.sin(e*1.85+a.phase)*.08),n.scale.setScalar(d)),n.updateMatrix(),this.caneIM.setMatrixAt(h,n.matrix)}this.caneIM.instanceMatrix.needsUpdate=!0;for(let h=0;h<this.bellMeta.length;h++){const a=this.bellMeta[h],c=he(t,a.level*.82,a.level*.82+.14),d=ht(c)*f,p=Math.sin(e*1.85+a.phase)*.08;d<.01?(n.scale.setScalar(0),n.updateMatrix(),this.bellIM.setMatrixAt(h,n.matrix),this.treeBowIM.setMatrixAt(h,n.matrix)):(n.position.set(a.pos[0],a.pos[1],a.pos[2]),n.rotation.set(0,a.rotY,p),n.scale.setScalar(d),n.updateMatrix(),this.bellIM.setMatrixAt(h,n.matrix),this._subDummy.position.set(0,.07,.025),this._subDummy.rotation.set(0,0,0),this._subDummy.scale.setScalar(1.05),this._subDummy.updateMatrix(),this._subDummy.matrix.premultiply(n.matrix),this.treeBowIM.setMatrixAt(h,this._subDummy.matrix))}this.bellIM.instanceMatrix.needsUpdate=!0;for(let h=0;h<this.flakeMeta.length;h++){const a=this.flakeMeta[h],c=he(t,a.level*.82,a.level*.82+.14),d=ht(c)*f;d<.01?n.scale.setScalar(0):(n.position.set(a.pos[0],a.pos[1],a.pos[2]),n.rotation.set(0,a.baseRotY+e*.75+a.phase,0),n.scale.setScalar(d)),n.updateMatrix(),this.flakeIM.setMatrixAt(h,n.matrix)}this.flakeIM.instanceMatrix.needsUpdate=!0;for(let h=0;h<this.miniMeta.length;h++){const a=this.miniMeta[h],c=he(t,a.level*.82,a.level*.82+.14),d=ht(c)*f,p=a.baseRotZ+Math.sin(e*1.85+a.phase)*.08;d<.01?(n.scale.setScalar(0),n.updateMatrix(),this.miniBodyIM.setMatrixAt(h,n.matrix),this.miniRibIM.setMatrixAt(h,n.matrix),this.treeBowIM.setMatrixAt(Ue.length+h,n.matrix)):(n.position.set(a.pos[0],a.pos[1]-.075*d,a.pos[2]),n.rotation.set(0,a.rotY,p),n.scale.set(.16*d,.15*d,.16*d),n.updateMatrix(),this.miniBodyIM.setMatrixAt(h,n.matrix),this.miniRibIM.setMatrixAt(h,n.matrix),n.position.set(a.pos[0],a.pos[1]+.085*d,a.pos[2]),n.rotation.set(0,a.rotY,p),n.scale.setScalar(.65*d),n.updateMatrix(),this.treeBowIM.setMatrixAt(Ue.length+h,n.matrix))}this.miniBodyIM.instanceMatrix.needsUpdate=!0,this.miniRibIM.instanceMatrix.needsUpdate=!0,this.treeBowIM.instanceMatrix.needsUpdate=!0,this.fairyUniforms.u_time.value=e,this.fairyUniforms.u_grow.value=t,this.fairyUniforms.u_vis.value=f,this.fairyUniforms.u_pixel.value=l}if(this.baseGiftsGroup.visible=f>.015&&t>.04,this.baseGiftsGroup.visible){for(let h=0;h<At.length;h++){const a=At[h],c=he(t,.06+h*.032,.24+h*.032),d=ht(c)*f;if(d<.01)n.scale.setScalar(0),n.updateMatrix(),this.baseBodyIM.setMatrixAt(h,n.matrix),this.baseRibIM.setMatrixAt(h,n.matrix),this.baseBowIM.setMatrixAt(h,n.matrix);else{const p=ba+(a.yOff||0);n.position.set(a.x,p,a.z),n.rotation.set(0,a.rotY,0),n.scale.set(a.w*d,a.h*d,a.d*d),n.updateMatrix(),this.baseBodyIM.setMatrixAt(h,n.matrix),this.baseRibIM.setMatrixAt(h,n.matrix),n.position.set(a.x,p+(a.h+.035)*d,a.z),n.rotation.set(0,a.rotY,0),n.scale.setScalar(Math.min(a.w,a.d)*2.15*d),n.updateMatrix(),this.baseBowIM.setMatrixAt(h,n.matrix)}}this.baseBodyIM.instanceMatrix.needsUpdate=!0,this.baseRibIM.instanceMatrix.needsUpdate=!0,this.baseBowIM.instanceMatrix.needsUpdate=!0}}dispose(){for(const e of this._disposables)e&&typeof e.dispose=="function"&&e.dispose()}}function Ra(i=.46,e=.18,t=.15,s=5){const o=[],r=[0,0,t],l=[0,0,-t],f=[],n=s*2;for(let a=0;a<n;a++){const c=Math.PI/2+Math.PI*2*a/n,d=a%2===0?i:e;f.push([d*Math.cos(c),d*Math.sin(c),0])}for(let a=0;a<n;a++){const c=f[a],d=f[(a+1)%n];o.push(...r,...c,...d),o.push(...l,...d,...c)}const h=new pe;return h.setAttribute("position",new us(o,3)),h.computeVertexNormals(),h}function ka(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),s=256/2,o=t.createRadialGradient(s,s,0,s,s,s);o.addColorStop(0,"rgba(255,255,255,0.95)"),o.addColorStop(.18,"rgba(235,244,255,0.55)"),o.addColorStop(.5,"rgba(180,210,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(0,0,256,256);const r=(f,n,h)=>{t.save(),t.translate(s,s),t.rotate(f);const a=t.createLinearGradient(-n,0,n,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,"rgba(255,255,255,0.92)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(-n,-h/2,n*2,h),t.restore()};r(0,s*.96,3.2),r(Math.PI/2,s*.96,3.2),r(Math.PI/4,s*.56,1.8),r(-Math.PI/4,s*.56,1.8);const l=new it(e);return l.needsUpdate=!0,l}function Ea(){const t=document.createElement("canvas");t.width=1024,t.height=192;const s=t.getContext("2d");s.clearRect(0,0,1024,192),s.font='italic 600 96px Georgia, "Times New Roman", "Songti SC", serif',s.textAlign="center",s.textBaseline="middle",s.shadowColor="rgba(200, 225, 255, 0.72)",s.shadowBlur=16,s.fillStyle="#f6f9ff",s.fillText("Merry Christmas",1024/2,192/2+4);const o=new it(t);return o.colorSpace=Mt,o.needsUpdate=!0,o}const za=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Da=`
  uniform vec3 u_coreColor;
  uniform vec3 u_rimColor;
  uniform float u_opacity;
  uniform float u_flash;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float fresnel = pow(1.0 - ndv, 2.0);
    float facet = 0.62 + 0.38 * ndv;
    vec3 col = mix(u_coreColor * facet, u_rimColor * 1.4, fresnel);
    col *= (1.1 + u_flash * 1.3);
    gl_FragColor = vec4(col, u_opacity * (0.82 + 0.18 * fresnel));
  }
`,ti=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,si=`
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform float u_time;
  uniform float u_lighting;
  uniform float u_opacity;
  varying vec2 vUv;
  void main() {
    float lit = 1.0 - smoothstep(u_lighting - 0.03, u_lighting + 0.015, vUv.x);
    float pulse = 0.72 + 0.28 * sin(vUv.x * 32.0 - u_time * 4.5);
    float head = exp(-pow((vUv.x - u_lighting) * 32.0, 2.0)) * step(0.004, u_lighting) * step(u_lighting, 0.994);
    float edgeFade = smoothstep(0.0, 0.025, vUv.x) * (1.0 - smoothstep(0.96, 1.0, vUv.x));
    vec3 col = mix(u_colorA, u_colorB, vUv.x * 0.55 + pulse * 0.45) * (0.68 + 0.32 * pulse) + vec3(1.0) * head * 1.4;
    float alpha = (lit * 0.62 * edgeFade + head * 0.92) * u_opacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Ia=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ua=`
  uniform sampler2D u_map;
  uniform float u_reveal;
  uniform float u_opacity;
  varying vec2 vUv;
  void main() {
    vec4 tex = texture2D(u_map, vUv);
    float mask = 1.0 - smoothstep(u_reveal - 0.08, u_reveal + 0.02, vUv.x);
    float alpha = tex.a * mask * u_opacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(tex.rgb, alpha);
  }
`,ss=[[.1,.4,0],[.14,2.2,1],[.18,4.1,2],[.24,1.1,1],[.28,3,0],[.32,5.2,2],[.38,.3,2],[.43,2.4,0],[.47,4.4,1],[.52,1.4,0],[.57,3.5,1],[.61,5.5,2],[.66,.7,1],[.71,2.7,2],[.75,4.8,0],[.8,1.7,1],[.85,3.9,0],[.9,5.8,1]],Oa=[new V("#e62e3d"),new V("#f7c948"),new V("#38a8ff")];class Fa{constructor(){this.group=new _e,this.flareTex=ka(),this.merryTex=Ea(),this.starGroup=new _e,this.starUniforms={u_coreColor:{value:new V("#f8fbff")},u_rimColor:{value:new V("#b8d6ff")},u_opacity:{value:1},u_flash:{value:0}};const e=Ra(.45,.17,.14,5),t=new te({vertexShader:za,fragmentShader:Da,uniforms:this.starUniforms,transparent:!0,depthWrite:!1,blending:fe,side:Zt});this.starMesh=new le(e,t),this.starGroup.add(this.starMesh);const s=new fo({map:this.flareTex,color:new V("#eef6ff"),transparent:!0,opacity:.75,depthWrite:!1,blending:fe});this.flareSprite=new lo(s),this.flareSprite.scale.set(2.3,2.3,1),this.starGroup.add(this.flareSprite),this.group.add(this.starGroup),this.ribbonGroup=new _e,this.ribbonUniforms={u_colorA:{value:new V("#dceeff")},u_colorB:{value:new V("#ffffff")},u_time:{value:0},u_lighting:{value:1},u_opacity:{value:1}};const o=new te({vertexShader:ti,fragmentShader:si,uniforms:this.ribbonUniforms,transparent:!0,depthWrite:!1,blending:fe,side:Zt}),r={...this.ribbonUniforms,u_opacity:{value:.24}};this.reflRibbonUniforms=r;const l=new te({vertexShader:ti,fragmentShader:si,uniforms:r,transparent:!0,depthWrite:!1,blending:fe,side:Zt}),f=[],n=[],h=220;for(let a=0;a<=h;a++){const[c,d,p]=Ut(a/h,!0,0);f.push(new R(c,d,p));const _=Math.max(0,d+3.14);n.push(new R(c,-3.14-_*.62,p))}this.mainRibbon=new le(new ms(new ps(f),220,.011,6,!1),o),this.reflRibbon=new le(new ms(new ps(n),160,.012,5,!1),l),this.ribbonGroup.add(this.mainRibbon,this.reflRibbon),this.baubleGeo=new wt(.088,12,10),this.baubleMat=new we({color:"#ffffff",roughness:.22,metalness:.55,emissive:"#3a2a38",emissiveIntensity:.26}),this.baubleCapGeo=new ho(.022,.026,.032,8),this.baubleCapMat=new we({color:"#f5d26a",roughness:.25,metalness:.85}),this.baubleIM=new be(this.baubleGeo,this.baubleMat,ss.length),this.baubleCapIM=new be(this.baubleCapGeo,this.baubleCapMat,ss.length),this.baubleIM.frustumCulled=!1,this.baubleCapIM.frustumCulled=!1,this._baubleDummy=new ds,this.baubles=ss.map(([a,c,d],p)=>{const _=2.24*(1-a)+.08,M=[_*Math.cos(c),-2.68+5.25*a,_*Math.sin(c)];return this.baubleIM.setColorAt(p,Oa[d]),{pos:M,level:a}}),this.baubleIM.instanceColor&&(this.baubleIM.instanceColor.needsUpdate=!0),this.ribbonGroup.add(this.baubleIM,this.baubleCapIM),this.ornaments=new Aa,this.ribbonGroup.add(this.ornaments.treeGroup),this.group.add(this.ornaments.baseGiftsGroup),this.group.add(this.ribbonGroup),this.merryUniforms={u_map:{value:this.merryTex},u_reveal:{value:0},u_opacity:{value:0}},this.merryMesh=new le(new It(3.02,.56),new te({vertexShader:Ia,fragmentShader:Ua,uniforms:this.merryUniforms,transparent:!0,depthWrite:!1,blending:fe})),this.merryMesh.position.set(0,-1.94,2.52),this.group.add(this.merryMesh)}update({storySec:e,ambientSec:t,seconds:s,spinAngle:o,theme:r,grow:l,opened:f,flash:n,treeWeight:h,visibility:a,bass:c,bloom:d,storyMode:p,pixelRatio:_=1}){const[M,m,y]=r,P=new V(1*M+.96*m+.8*y,.94*M+.97*m+.99*y,.78*M+1*m+1*y),u=new V(1*M+.78*m+.62*y,.8*M+.86*m+.94*y,.46*M+1*m+1*y);this.starUniforms.u_coreColor.value.copy(P),this.starUniforms.u_rimColor.value.copy(u),this.starUniforms.u_flash.value=n;const[g,x,w]=Ut(0,!0,0);if(!f)this.starGroup.position.set(g,x+Math.sin(t*2.2)*.05,w);else if(l<.995){const[G,T,C]=Ut(l,!0,0),D=Math.cos(o),Z=Math.sin(o);this.starGroup.position.set(G*D+C*Z,T,-G*Z+C*D)}else this.starGroup.position.set(0,2.96,0);const A=h*a,k=f?1:.68+.32*Math.sin(t*2.5);this.starUniforms.u_opacity.value=A*k;const E=f?e:t;this.starMesh.rotation.y=E*(l<.995&&f?3.2:.75),this.starMesh.rotation.z=Math.sin(E*.85)*.06;const B=(f&&l<.995?.72:1)*(1+.07*c+.34*n);this.starMesh.scale.setScalar(B),this.flareSprite.material.color.copy(u),this.flareSprite.material.opacity=A*k*(.42+.48*n+.14*c)*Math.min(1.15,d*.55+.4);const X=(1.85+1.45*n+.25*c)*(.85+.16*d);this.flareSprite.scale.set(X,X,1),this.starGroup.visible=A>.01,this.ribbonGroup.rotation.y=o,this.ribbonUniforms.u_time.value=e,this.ribbonUniforms.u_lighting.value=f?l:0,this.ribbonUniforms.u_opacity.value=h*a,this.ribbonUniforms.u_colorA.value.setRGB(1*M+.82*m+.58*y,.88*M+.9*m+.96*y,.66*M+1*m+1*y),this.ribbonUniforms.u_colorB.value.setRGB(1,.99,1),this.reflRibbonUniforms.u_time.value=e,this.reflRibbonUniforms.u_lighting.value=f?l:0,this.reflRibbonUniforms.u_opacity.value=h*a*.26,this.reflRibbonUniforms.u_colorA.value.copy(this.ribbonUniforms.u_colorA.value),this.reflRibbonUniforms.u_colorB.value.copy(this.ribbonUniforms.u_colorB.value);const O=this._baubleDummy,H=f?h*a:0;for(let G=0;G<this.baubles.length;G++){const T=this.baubles[G],C=f?he(l,T.level*.84,T.level*.84+.12):0,D=1.42,j=(C<=0?0:C>=1?1:1+(D+1)*Math.pow(C-1,3)+D*Math.pow(C-1,2))*H;j<.015?(O.scale.setScalar(0),O.updateMatrix(),this.baubleIM.setMatrixAt(G,O.matrix),this.baubleCapIM.setMatrixAt(G,O.matrix)):(O.position.set(T.pos[0],T.pos[1],T.pos[2]),O.rotation.set(0,0,0),O.scale.setScalar(j),O.updateMatrix(),this.baubleIM.setMatrixAt(G,O.matrix),O.position.set(T.pos[0],T.pos[1]+.092*j,T.pos[2]),O.updateMatrix(),this.baubleCapIM.setMatrixAt(G,O.matrix))}this.baubleIM.instanceMatrix.needsUpdate=!0,this.baubleCapIM.instanceMatrix.needsUpdate=!0,this.ornaments.update({storySec:e,grow:l,opened:f,treeWeight:h,visibility:a,pixelRatio:_}),this.ribbonGroup.visible=f&&h*a>.01&&l>.002;const ne=f?p?re((s-3.5)/1.45,0,1):1:0,se=h*a*(f?.92:0);this.merryUniforms.u_reveal.value=ne,this.merryUniforms.u_opacity.value=se,this.merryMesh.visible=ne>.01&&se>.01}dispose(){this.starMesh.geometry.dispose(),this.starMesh.material.dispose(),this.flareSprite.material.dispose(),this.flareTex.dispose(),this.merryTex.dispose(),this.merryMesh.geometry.dispose(),this.merryMesh.material.dispose(),this.mainRibbon.geometry.dispose(),this.mainRibbon.material.dispose(),this.reflRibbon.geometry.dispose(),this.reflRibbon.material.dispose(),this.baubleGeo.dispose(),this.baubleMat.dispose(),this.baubleCapGeo.dispose(),this.baubleCapMat.dispose(),this.ornaments.dispose()}}const vs=260,Ui=1200,La=940,He=vs+Ui+La,is=1600,os=1e3,Ba=`
  attribute vec4 a_seed;
  attribute float a_layer; // 0=远景, 1=中景, 2=前景六角大雪片
  uniform float u_time;
  uniform float u_wind;
  uniform float u_pixel;
  varying float v_alpha;
  varying float v_layer;
  varying float v_rot;

  void main() {
    float speed = a_layer > 1.5 ? (0.062 + a_seed.w * 0.036)
                : a_layer > 0.5 ? (0.046 + a_seed.w * 0.044)
                : (0.030 + a_seed.w * 0.032);
    float fall = fract(a_seed.x + u_time * speed);
    float sway = sin(a_seed.y * 6.2831 + u_time * (0.95 + 0.45 * a_layer) + fall * 5.8)
               + 0.45 * cos(a_seed.z * 9.42 + u_time * 0.65 - fall * 3.4);
    float zSpan = a_layer > 1.5 ? mix(1.8, 5.4, a_seed.z)
                : a_layer > 0.5 ? mix(-3.2, 3.0, a_seed.z)
                : mix(-8.8, -3.2, a_seed.z);
    float xSpan = a_layer > 1.5 ? 9.6 : a_layer > 0.5 ? 13.6 : 18.2;
    vec3 p = vec3(
      (a_seed.y - 0.5) * xSpan + sway * (0.34 + 0.65 * u_wind),
      (0.5 - fall) * 11.4,
      zSpan
    );

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float fade = smoothstep(0.0, 0.07, fall) * (1.0 - smoothstep(0.90, 1.0, fall));
    v_layer = a_layer;
    v_rot = u_time * (0.65 + a_seed.w * 1.1) + a_seed.x * 6.2831;
    v_alpha = fade * (a_layer > 1.5 ? (0.58 + 0.22 * a_seed.w) : a_layer > 0.5 ? (0.64 + 0.24 * a_seed.w) : (0.40 + 0.28 * a_seed.w));

    float baseSize = a_layer > 1.5 ? (5.6 + 3.6 * a_seed.w)
                   : a_layer > 0.5 ? (3.0 + 2.2 * a_seed.w)
                   : (1.6 + 1.3 * a_seed.w);
    gl_PointSize = min(baseSize * (10.5 / max(1.8, -mvPos.z)) * u_pixel, 18.0 * u_pixel);
  }
`,Ga=`
  varying float v_alpha;
  varying float v_layer;
  varying float v_rot;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;

    float shape;
    if (v_layer > 1.5) {
      // 前景柔和六角冰晶雪片
      float c = cos(v_rot), s = sin(v_rot);
      vec2 rp = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
      float angle = atan(rp.y, rp.x);
      float hex = 0.54 + 0.46 * pow(abs(cos(angle * 3.0)), 1.7);
      float crystal = smoothstep(hex * 0.94, hex * 0.20, r);
      float softCore = exp(-2.8 * r * r) * 0.72;
      shape = max(crystal * 0.88, softCore) * (1.0 - smoothstep(0.78, 1.0, r));
    } else {
      // 明亮晶莹纯白圆雪粒
      shape = (0.85 * exp(-3.0 * r * r) + 0.25 * smoothstep(0.95, 0.3, r)) * (1.0 - smoothstep(0.65, 1.0, r));
    }
    gl_FragColor = vec4(vec3(0.98, 0.99, 1.0), clamp(shape * v_alpha, 0.0, 1.0));
  }
`,Na=`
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
    v_alpha = env * u_opacity * (0.48 + 0.42 * a_seed.w);

    vec3 cClassic = mix(vec3(1.0, 0.94, 0.78), vec3(0.85, 0.97, 1.0), a_seed.w);
    vec3 cPurple = mix(vec3(0.92, 0.84, 1.0), vec3(1.0, 0.72, 0.92), a_seed.w);
    vec3 cCyber = mix(vec3(0.62, 0.98, 1.0), vec3(1.0, 0.54, 0.88), a_seed.w);
    v_color = cClassic * u_theme.x + cPurple * u_theme.y + cCyber * u_theme.z;

    gl_PointSize = min((2.0 + 2.2 * a_seed.w) * (10.8 / max(1.6, -mvPos.z)) * u_pixel, 14.0 * u_pixel);
  }
`,Va=`
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.005) discard;
    float glow = exp(-3.6 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`,ja=`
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
`,Ya=`
  uniform vec3 u_tint;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-3.2 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(u_tint * glow * v_alpha, 1.0);
  }
`,Ha=`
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
`,qa=`
  varying vec3 v_color;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-12.0 * r2) + 0.28 * exp(-3.5 * r2);
    gl_FragColor = vec4(v_color * glow, 1.0);
  }
`,ii=[[[[1,.28,.56],[.95,.72,.22]],[[.22,.96,.84],[.24,.52,1]],[[1,.84,.24],[1,.36,.26]],[[.68,.44,1],[1,.38,.82]],[[.36,.86,1],[.76,.98,.46]]],[[[.3,.98,.92],[.56,.38,1]],[[1,.52,.86],[.46,.62,1]],[[.78,.94,1],[.92,.36,.82]]],[[[1,.86,.36],[1,.34,.28]],[[1,.58,.32],[1,.26,.58]],[[1,.96,.74],[1,.68,.22]]],[[[.24,.98,.62],[.18,.68,1]],[[.46,.96,1],[.68,.38,1]],[[.84,1,.48],[.22,.88,.76]]],[[[1,.38,.72],[1,.78,.48]],[[1,.66,.86],[.72,.46,1]],[[1,.86,.62],[1,.34,.62]]],[[[1,.92,.56],[.96,.58,.16]],[[1,.8,.32],[.88,.38,.14]],[[1,.96,.78],[1,.64,.34]]]],oi=ge.shots.find(i=>i[1]==="title")[0]/ge.playbackRate,qe=ge.shots[ge.shots.length-2][0]/ge.playbackRate,Wa=[[yt+.1,-4.1,3.1,-3.6,1.62,"chrysanthemum",0],[yt+.45,4.1,3.2,-3.6,1.62,"ring",1],[yt+.9,-4.5,2.7,-3.9,1.54,"vortex",3],[oi,-3.9,3,-3.6,1.68,"chrysanthemum",0],[oi+.3,3.9,3.1,-3.6,1.68,"heart",4],[qe-.5,-4.3,3.5,-3.5,1.92,"willow",5],[qe-.1,4.3,3.6,-3.5,1.92,"willow",5],[qe+.25,-3.5,3.9,-3.7,1.98,"willow",5],[qe+.45,3.5,3.9,-3.7,1.98,"willow",5],[qe+.75,-3.9,2.9,-3.4,1.62,"vortex",0],[qe+.95,3.9,3,-3.4,1.62,"heart",4]],as=28e3,Rt=2600;class Xa{constructor(){this.group=new _e;const e=new Float32Array(He*4),t=new Float32Array(He);for(let a=0;a<He;a++)e[a*4]=Math.random(),e[a*4+1]=Math.random(),e[a*4+2]=Math.random(),e[a*4+3]=Math.random(),t[a]=a<vs?2:a<vs+Ui?1:0;const s=new pe;s.setAttribute("position",new U(new Float32Array(He*3),3)),s.setAttribute("a_seed",new U(e,4)),s.setAttribute("a_layer",new U(t,1)),s.boundingSphere=new _t(new R,30),this.snowUniforms={u_time:{value:0},u_wind:{value:0},u_pixel:{value:1}},this.snowPoints=new De(s,new te({vertexShader:Ba,fragmentShader:Ga,uniforms:this.snowUniforms,transparent:!0,depthWrite:!1,blending:co})),this.snowPoints.frustumCulled=!1,this.group.add(this.snowPoints);const o=new Float32Array(is*4);for(let a=0;a<o.length;a++)o[a]=Math.random();const r=new pe;r.setAttribute("position",new U(new Float32Array(is*3),3)),r.setAttribute("a_seed",new U(o,4)),r.boundingSphere=new _t(new R,22),this.driftUniforms={u_time:{value:0},u_wind:{value:0},u_pixel:{value:1},u_opacity:{value:1},u_theme:{value:new R(0,1,0)}},this.driftPoints=new De(r,new te({vertexShader:Na,fragmentShader:Va,uniforms:this.driftUniforms,transparent:!0,depthWrite:!1,blending:fe})),this.driftPoints.frustumCulled=!1,this.group.add(this.driftPoints);const l=new Float32Array(os*4);for(let a=0;a<l.length;a++)l[a]=Math.random();const f=new pe;f.setAttribute("position",new U(new Float32Array(os*3),3)),f.setAttribute("a_seed",new U(l,4)),f.boundingSphere=new _t(new R,20),this.floorUniforms={u_pixel:{value:1},u_tint:{value:new V(.72,.7,.96)}},this.floorPoints=new De(f,new te({vertexShader:ja,fragmentShader:Ya,uniforms:this.floorUniforms,transparent:!0,depthWrite:!1,blending:fe})),this.floorPoints.frustumCulled=!1,this.group.add(this.floorPoints),this.linePos=new Float32Array(as*3),this.lineCol=new Float32Array(as*3);const n=new pe;n.setAttribute("position",new U(this.linePos,3)),n.setAttribute("color",new U(this.lineCol,3)),n.setDrawRange(0,0),this.fireworkLines=new Pi(n,new Si({vertexColors:!0,transparent:!0,depthWrite:!1,blending:fe})),this.fireworkLines.frustumCulled=!1,this.group.add(this.fireworkLines),this.headPos=new Float32Array(Rt*3),this.headCol=new Float32Array(Rt*3),this.headSize=new Float32Array(Rt);const h=new pe;h.setAttribute("position",new U(this.headPos,3)),h.setAttribute("a_color",new U(this.headCol,3)),h.setAttribute("a_size",new U(this.headSize,1)),h.setDrawRange(0,0),this.headUniforms={u_pixel:{value:1}},this.fireworkHeads=new De(h,new te({vertexShader:Ha,fragmentShader:qa,uniforms:this.headUniforms,transparent:!0,depthWrite:!1,blending:fe})),this.fireworkHeads.frustumCulled=!1,this.group.add(this.fireworkHeads),this.taps=Array.from({length:10},()=>({x:0,y:0,z:0,age:6,kind:"chrysanthemum",size:.8,palette:0})),this.nextTap=0,this.autoTimer=0,this.autoCycle=0,this._prevLineVerts=0,this._prevHeadCount=0}launchFirework(e,t,s=0,o="chrysanthemum",r=1.32,l=null){const f=l??(o==="willow"?5:o==="heart"?4:Math.floor(Math.random()*5));Object.assign(this.taps[this.nextTap++%this.taps.length],{x:e,y:t,z:s,age:0,kind:o,size:r,palette:f})}clearFireworks(){this.taps.forEach(e=>{e.age=6}),this.autoTimer=0}update({seconds:e,ambientSec:t,storySec:s,storyDt:o,uiDt:r,storyFxFade:l=1,visibleHalfW:f=5.6,theme:n,wind:h,snow:a,low:c,reduced:d,pixelRatio:p,storyMode:_,opened:M,treeDriftOpacity:m=1}){const[y,P,u]=n,g=new V(.68*y+.74*P+.54*u,.86*y+.7*P+.9*u,.98*y+.98*P+1*u);this.snowUniforms.u_time.value=t,this.snowUniforms.u_wind.value=h,this.snowUniforms.u_pixel.value=p,this.snowPoints.visible=a&&!d,this.snowPoints.geometry.setDrawRange(0,c?Math.floor(He*.55):He),this.driftUniforms.u_time.value=s,this.driftUniforms.u_wind.value=h,this.driftUniforms.u_pixel.value=p,this.driftUniforms.u_opacity.value=m,this.driftUniforms.u_theme.value.set(y,P,u),this.driftPoints.visible=!d&&m>.01,this.driftPoints.geometry.setDrawRange(0,c?700:is),this.floorUniforms.u_pixel.value=p,this.floorUniforms.u_tint.value.copy(g),this.floorPoints.geometry.setDrawRange(0,c?420:os);const x=Math.max(2.1,f),w=re(x/4.7,.72,1),A=T=>{const C=T<0?-1:1,D=Math.min(3.3,x*.52),Z=Math.min(5.3,x*.84),j=re((Math.abs(T)-3.3)/2,0,1);return C*ae(D,Z,j)};if(M&&!d&&o>0&&(!_||e>=yt+.6&&e<50.5)&&(this.autoTimer+=o,this.autoTimer>=1.8)){this.autoTimer=0;const T=["chrysanthemum","ring","vortex","heart","willow"],C=T[this.autoCycle%T.length],D=C==="willow"?5:C==="heart"?4:this.autoCycle%5,Z=this.autoCycle%2===0?-1:1;this.autoCycle++;const j=Z*(3.3+Math.random()*2),I=A(j),de=2.2+Math.random()*1.8,Y=-3.3-Math.random()*1.2;this.launchFirework(I,de,Y,C,(C==="willow"?1.88:1.62)*w,D)}if(this.headUniforms.u_pixel.value=p,d){this.fireworkLines.geometry.setDrawRange(0,0),this.fireworkHeads.geometry.setDrawRange(0,0);return}let E=0,B=0,X=c?4:6;const O=c?6:10,H=c?.86:1.12,ne=(T,C,D,Z,j,I,de,Y,Be,Ae,q,Te)=>{if(E+2>as)return;const Q=E*3;this.linePos[Q]=T,this.linePos[Q+1]=C,this.linePos[Q+2]=D,this.linePos[Q+3]=Z,this.linePos[Q+4]=j,this.linePos[Q+5]=I,this.lineCol[Q]=de,this.lineCol[Q+1]=Y,this.lineCol[Q+2]=Be,this.lineCol[Q+3]=Ae,this.lineCol[Q+4]=q,this.lineCol[Q+5]=Te,E+=2},se=(T,C,D,Z,j,I,de)=>{if(B>=Rt)return;const Y=B*3;this.headPos[Y]=T,this.headPos[Y+1]=C,this.headPos[Y+2]=D,this.headCol[Y]=j,this.headCol[Y+1]=I,this.headCol[Y+2]=de,this.headSize[B]=Z,B++},G=(T,C,D,Z,j,I,de,Y=1)=>{if(X<=0||Y<=.01)return;const Be=I==="willow"?3.85:2.85;if(T<-.5||T>=Be)return;if(X--,T<0){const oe=re(1+T/.5,0,1),Tt=re(oe-.18,0,1),ye=D-2.9*(1-oe),Pt=D-2.9*(1-Tt);ne(C,ye,Z,C,Pt,Z,Y,.92*Y,.72*Y,.25*Y,.18*Y,.08*Y),se(C,ye,Z,9.5,Y,.94*Y,.78*Y);return}const Ae=ii[de%ii.length],q=I==="ring"?c?56:112:I==="vortex"?c?54:102:I==="heart"?c?52:100:I==="willow"?c?56:114:c?62:128,Te=I==="willow"?1.05:1.48,Q=I==="willow"?.78:.38,Ds=C*.65%1.1,Is=D*.45%.85;for(let oe=0;oe<q;oe++){const Tt=Math.sin(oe*78.233+C*42+D*13)*43758.5453,ye=Tt-Math.floor(Tt),Pt=(I==="willow"?2.65:1.8)+.95*ye;if(T>=Pt)continue;let Re,ke,Ge;const Us=I==="vortex";if(I==="ring"){const W=oe%2,ie=Math.PI*2*Math.floor(oe/2)/(q/2),$=(W===0?1.75:1.08)*j,me=$*Math.cos(ie),Ee=$*Math.sin(ie),Ve=Math.cos(Ds),je=Math.sin(Ds),ft=Math.cos(Is),ze=Math.sin(Is);Re=me*ft,ke=Ee*Ve-me*ze*je,Ge=Ee*je+me*ze*Ve}else if(Us){const ie=oe%6,$=Math.floor(oe/6)/Math.ceil(q/6),me=Math.PI*2*ie/6+$*1.45,Ee=(.45+1.55*$)*j;Re=Ee*Math.cos(me),ke=Ee*Math.sin(me),Ge=(ye-.5)*.45}else if(I==="heart"){const W=Math.PI*2*oe/q,ie=16*Math.sin(W)**3,$=13*Math.cos(W)-5*Math.cos(2*W)-2*Math.cos(3*W)-Math.cos(4*W),me=.1*j*(.94+.14*ye);Re=ie*me,ke=$*me,Ge=(ye-.5)*.35}else if(I==="willow"){const W=Math.acos(1-2*((oe+.5)/q)),ie=oe*2.39996+C,$=j*(1.25+1.4*Math.sqrt(ye));Re=$*Math.sin(W)*Math.cos(ie),ke=$*Math.cos(W)*.85+.42,Ge=$*Math.sin(W)*Math.sin(ie)}else{const W=Math.acos(1-2*((oe+.5)/q)),ie=oe*2.39996+C,$=j*(.95+1.75*Math.sqrt(ye));Re=$*Math.sin(W)*Math.cos(ie),ke=$*Math.cos(W),Ge=$*Math.sin(W)*Math.sin(ie)}const[Pe,Ne]=Ae[oe%Ae.length],nt=Math.min(1,(Pt-T)*1.4)*(.82+.18*Math.cos(T*16+oe))*ae(.5,1,re(T*14))*Y,qi=I==="willow"?.088:.058;let Os=0,Fs=0,Ls=0;for(let W=0;W<=O;W++){const ie=Math.max(0,T-W*qi),$=(1-Math.exp(-Te*ie))/Te;let me=Re,Ee=ke;if(Us){const ze=ie*2.2,lt=Math.cos(ze),Ye=Math.sin(ze);me=Re*lt-ke*Ye,Ee=Re*Ye+ke*lt}const Ve=C+me*$,je=D+Ee*$-Q*ie*ie,ft=Z+Ge*$;if(W===0)se(Ve,je,ft,(3.4+2.2*ye)*Math.min(j,1.75),Pe[0]*nt*H,Pe[1]*nt*H,Pe[2]*nt*H);else{const ze=1-(W-1)/O,lt=1-W/O,Ye=nt*ze*ze*H,qt=nt*lt*lt*H,Wt=(W-1)/O,Xt=W/O;ne(Os,Fs,Ls,Ve,je,ft,ae(Pe[0],Ne[0],Wt)*Ye,ae(Pe[1],Ne[1],Wt)*Ye,ae(Pe[2],Ne[2],Wt)*Ye,ae(Pe[0],Ne[0],Xt)*qt,ae(Pe[1],Ne[1],Xt)*qt,ae(Pe[2],Ne[2],Xt)*qt)}if(Os=Ve,Fs=je,Ls=ft,ie<=0)break}}};for(const T of this.taps)T.age+=r,T.age<4.2&&G(T.age,T.x,T.y,T.z,T.size,T.kind,T.palette,1);if(_&&M&&l>.01)for(const[T,C,D,Z,j,I,de]of Wa)G(e-T,A(C),D,Z,j*w,I,de,l);if(E>0){const T=this.fireworkLines.geometry.attributes.position,C=this.fireworkLines.geometry.attributes.color;T.clearUpdateRanges(),C.clearUpdateRanges(),T.addUpdateRange(0,E*3),C.addUpdateRange(0,E*3),T.needsUpdate=!0,C.needsUpdate=!0}if(E!==this._prevLineVerts&&(this.fireworkLines.geometry.setDrawRange(0,E),this._prevLineVerts=E),B>0){const T=this.fireworkHeads.geometry.attributes.position,C=this.fireworkHeads.geometry.attributes.a_color,D=this.fireworkHeads.geometry.attributes.a_size;T.clearUpdateRanges(),C.clearUpdateRanges(),D.clearUpdateRanges(),T.addUpdateRange(0,B*3),C.addUpdateRange(0,B*3),D.addUpdateRange(0,B),T.needsUpdate=!0,C.needsUpdate=!0,D.needsUpdate=!0}B!==this._prevHeadCount&&(this.fireworkHeads.geometry.setDrawRange(0,B),this._prevHeadCount=B)}dispose(){[this.snowPoints,this.driftPoints,this.floorPoints,this.fireworkLines,this.fireworkHeads].forEach(e=>{e.geometry.dispose(),e.material.dispose()})}}const Za=[{tree:[-1.05,-1.05,1.68],cloud:[-2.2,.75,1.6],tilt:-.11,photo:0,scale:.76,tag:"No.01 · 星光"},{tree:[1.18,.15,1.15],cloud:[2.45,1.15,1.2],tilt:.14,photo:1,scale:.64,tag:"No.02 · 冬日"},{tree:[1.88,-1.65,-.95],cloud:[2.15,-1.35,1.9],tilt:.08,photo:2,scale:.62,tag:"No.03 · 夜色"},{tree:[-.95,1.05,-.82],cloud:[-1.85,1.75,.7],tilt:-.13,photo:1,scale:.56,tag:"No.04 · 暖雪"},{tree:[-.55,-2.05,-2.1],cloud:[-2.1,-1.65,1],tilt:-.09,photo:2,scale:.58,tag:"No.05 · 朝夕"}],ai=["./assets/panda.jpg","./assets/winter.jpg","./assets/night.jpg"];function Ka(i){const s=document.createElement("canvas");s.width=512,s.height=620;const o=s.getContext("2d"),r=o.createLinearGradient(0,0,512,620);r.addColorStop(0,"#fcf8f0"),r.addColorStop(1,"#ede4d5"),o.fillStyle=r,o.fillRect(0,0,512,620),o.fillStyle="#d7cbb8",o.fillRect(28,28,456,456),o.fillStyle="#8b7b6b",o.font='500 22px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="right",o.fillText(i,478,578),o.fillStyle="rgba(195, 168, 128, 0.45)",o.fillRect(34,542,92,2);const l=new it(s);return l.colorSpace=Mt,l.needsUpdate=!0,l}function ri(i){const t=document.createElement("canvas");t.width=t.height=512;const s=t.getContext("2d"),o=i.naturalWidth||i.width,r=i.naturalHeight||i.height,l=Math.max(512/o,512/r),f=o*l,n=r*l;s.drawImage(i,(512-f)/2,(512-n)/2,f,n);const h=new it(t);return h.colorSpace=Mt,h.needsUpdate=!0,h}function Qa(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),s=t.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);s.addColorStop(0,"rgba(255, 224, 175, 0.55)"),s.addColorStop(.55,"rgba(180, 145, 255, 0.18)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,128,128);const o=new it(e);return o.needsUpdate=!0,o}class $a{constructor(e){this.group=new _e,this.cards=[],this.pickables=[],this.selectedIndex=-1,this.customActive=!1,this.onReady=e,this.backGlowTex=Qa(),this.defaultTextures=[null,null,null],this.customTextures=[],this.peekTexture=null,this._tmpPos=new R,this._tmpTarget=new R,this._tmpCamForward=new R,this._tmpQuat=new cs,this._tmpEuler=new uo;const t=new Ce(1,1.22,.028),s=new It(.88,.88),o=new It(1.75,2),r=new It(.46,.38);this.sharedGeos=[t,s,o,r],Za.forEach((l,f)=>{var P;const n=new _e,h=Ka(l.tag),a=new Ke({color:15195339,transparent:!0,opacity:1}),c=new Ke({map:h,transparent:!0,opacity:1}),d=new le(t,[a,a,a,a,c,a]);d.userData.cardIndex=f,n.add(d);const p=new Ke({color:16777215,transparent:!0,opacity:1}),_=new le(s,p);_.position.set(0,.095,.017),_.userData.cardIndex=f,n.add(_);const M=new Ke({map:this.backGlowTex,transparent:!0,opacity:.42,depthWrite:!1,blending:fe}),m=new le(o,M);m.position.set(0,0,-.025),n.add(m);let y=null;if(f===0){const u=new Ke({transparent:!0,opacity:0,depthWrite:!1});y=new le(r,u),y.position.set(.28,.52,.025),y.rotation.z=-.12,n.add(y)}this.group.add(n),this.pickables.push(d,_),this.cards.push({index:f,spot:l,root:n,frameMesh:d,faceMat:c,sideMat:a,photoMesh:_,photoMat:p,glowMat:M,peekMesh:y,frameTex:h,focusBlend:0,storyReveal:f<3?(P=ge.photos[l.photo])==null?void 0:P.reveal:null})}),this.loadDefaults()}loadDefaults(){let e=ai.length+1;const t=()=>{var o;--e===0&&((o=this.onReady)==null||o.call(this))};ai.forEach((o,r)=>{const l=new Image;l.onload=()=>{const f=ri(l);this.defaultTextures[r]=f,this.customActive||this.applyDefaultTextures(),t()},l.onerror=t,l.src=o});const s=new Image;s.onload=()=>{var r;const o=new po(s);o.colorSpace=Mt,o.needsUpdate=!0,this.peekTexture=o,(r=this.cards[0])!=null&&r.peekMesh&&(this.cards[0].peekMesh.material.map=o,this.cards[0].peekMesh.material.needsUpdate=!0),t()},s.onerror=t,s.src="./assets/panda-peek.png"}applyDefaultTextures(){this.cards.forEach(e=>{const t=this.defaultTextures[e.spot.photo];t&&(e.photoMat.map=t,e.photoMat.needsUpdate=!0)})}async setCustomFiles(e){const t=Array.from(e||[]).slice(0,5);if(!t.length)return 0;const s=[];for(const o of t){const r=URL.createObjectURL(o);try{const l=await new Promise((f,n)=>{const h=new Image;h.onload=()=>f(h),h.onerror=n,h.src=r});s.push(ri(l))}finally{URL.revokeObjectURL(r)}}return s.length?(this.customTextures.forEach(o=>o.dispose()),this.customTextures=s,this.customActive=!0,this.cards.forEach((o,r)=>{o.photoMat.map=s[r%s.length],o.photoMat.needsUpdate=!0}),s.length):0}resetDefaultImages(){this.customTextures.forEach(e=>e.dispose()),this.customTextures=[],this.customActive=!1,this.applyDefaultTextures()}pick(e,t,s){const o=new Ai;o.setFromCamera({x:e,y:t},s);const r=o.intersectObjects(this.pickables,!1);if(!r.length)return-1;const l=r[0].object.userData.cardIndex,f=this.cards[l];return!f||!f.root.visible||f.faceMat.opacity<.15?-1:l}select(e){return this.selectedIndex=this.selectedIndex===e?-1:e,this.selectedIndex}clearSelection(){this.selectedIndex=-1}update({time:e,storySec:t,dt:s,spinAngle:o,scatter:r,grow:l,photoVisibility:f,camera:n,storyMode:h}){const a=h?f:1,c=Math.min(s||.016,.05),d=1-Math.exp(-c*8.5);n.getWorldDirection(this._tmpCamForward);const p=Math.min(4.6,n.position.length()*.48),_=this._tmpTarget.copy(n.position).addScaledVector(this._tmpCamForward,p);let M=0;return this.cards.forEach(m=>{const{spot:y,root:P}=m,u=h&&this.selectedIndex<0&&m.storyReveal?ta(e,m.storyReveal):0,g=this.selectedIndex===m.index?1:0,x=Math.max(u,g);m.focusBlend+=(x-m.focusBlend)*d,Math.abs(m.focusBlend-x)<.002&&(m.focusBlend=x);const w=m.focusBlend;M=Math.max(M,w);const[A,k,E]=y.tree,[B,X,O]=y.cloud,H=Math.min(1,Math.max(0,(k+3.15)/6.05)),ne=he(l,H*.84,H*.84+.16),se=1-ne,G=ae(A,B,r)*(1+.24*se),T=ae(k,X,r)-.25*se+Math.sin(t*1.15+m.index*1.7)*(.06+.12*r),C=ae(E,O,r)*(1+.24*se),D=o-1.5*se+r*Math.sin(t*.4+m.index)*.55,Z=Math.cos(D),j=Math.sin(D),I=G*Z+C*j,de=-G*j+C*Z;this._tmpPos.set(I,T,de),P.position.lerpVectors(this._tmpPos,_,w);const Y=y.scale*ae(1,1.24,r),Be=Math.min(2.15,p*.44);P.scale.setScalar(ae(Y,Be,w)),w>.005?(this._tmpEuler.set(0,D+Math.atan2(G,C),y.tilt),this._tmpQuat.setFromEuler(this._tmpEuler),P.quaternion.copy(this._tmpQuat).slerp(n.quaternion,w)):P.rotation.set(Math.sin(t*.9+m.index)*.06,D+Math.atan2(G,C),y.tilt+Math.cos(t*.8+m.index)*.04);const Ae=this.selectedIndex>=0&&this.selectedIndex!==m.index?.32:1,q=ne*ae(a*Ae,1,w);if(P.visible=q>.01,m.faceMat.opacity=q,m.sideMat.opacity=q,m.photoMat.opacity=q,m.glowMat.opacity=q*ae(.36,.62,w),m.peekMesh)if(!this.customActive&&w>.15){const Q=h&&m.storyReveal&&this.selectedIndex<0?he(e,m.storyReveal[1]+.15,m.storyReveal[1]+1.6)*(1-he(e,m.storyReveal[2]-1,m.storyReveal[2])):Math.min(1,(w-.15)/.65);m.peekMesh.visible=Q>.01,m.peekMesh.material.opacity=q*Q,m.peekMesh.position.y=ae(.42,.72,Q)}else m.peekMesh.visible=!1}),M}dispose(){var e;this.sharedGeos.forEach(t=>t.dispose()),this.backGlowTex.dispose(),this.defaultTextures.forEach(t=>t==null?void 0:t.dispose()),this.customTextures.forEach(t=>t==null?void 0:t.dispose()),(e=this.peekTexture)==null||e.dispose(),this.cards.forEach(t=>{var s;t.frameTex.dispose(),t.faceMat.dispose(),t.sideMat.dispose(),t.photoMat.dispose(),t.glowMat.dispose(),(s=t.peekMesh)==null||s.material.dispose()})}}const ni=36,dt=8.4,Se={festive:[[.76,.16,.2],[.14,.56,.36],[1,.84,.44]],purple:[[.52,.3,.84],[.84,.46,.78],[.96,.88,1]],cyber:[[.1,.64,.84],[.86,.18,.62],[.74,.98,1]]};class Ja{constructor(){this.group=new _e,this.slots=[];const e=new Ce(1,.9,1),t=new Ce(1.04,.94,.18),s=new Ce(.18,.94,1.04),o=new gs(.16,.045,6,12);this.sharedGeos=[e,t,s,o];for(let r=0;r<ni;r++){const l=new _e;l.visible=!1;const f=new we({color:16777215,roughness:.42,metalness:.15,transparent:!0,opacity:1}),n=new we({color:16768904,roughness:.28,metalness:.4,emissive:new V(2629136),emissiveIntensity:.35,transparent:!0,opacity:1}),h=new le(e,f),a=new le(t,n),c=new le(s,n),d=new le(o,n);d.position.set(-.14,.54,0),d.rotation.set(.3,.4,.55);const p=new le(o,n);p.position.set(.14,.54,0),p.rotation.set(.3,-.4,-.55),l.add(h,a,c,d,p),this.group.add(l),this.slots.push({active:!1,root:l,boxMat:f,ribbonMat:n,variant:r%2,age:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,floor:-3.02,rotX:0,rotY:0,rotZ:0,size:.3})}}launch(e,t,s=0,o=!1){const r=this.slots.reduce((f,n)=>f+(n.active?1:0),0);let l=Math.min(o?4:7,(o?16:ni)-r);if(!(l<=0))for(const f of this.slots){if(f.active)continue;const n=-3.02+Math.random()*.22;if(f.active=!0,f.age=0,f.x=e+(Math.random()-.5)*.25,f.y=Math.max(n+.1,t),f.z=s+(Math.random()-.5)*.25,f.floor=n,f.vx=(Math.random()-.5)*4.2,f.vy=2.2+Math.random()*2.4,f.vz=(Math.random()-.5)*3.4,f.rotX=(Math.random()-.5)*6.5,f.rotY=(Math.random()-.5)*7.5,f.rotZ=(Math.random()-.5)*5.5,f.size=.24+Math.random()*.14,f.root.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),f.root.visible=!0,--l===0)break}}clear(){for(const e of this.slots)e.active=!1,e.root.visible=!1}update(e,t){const[s,o,r]=t,l=[0,1,2].map(a=>Se.festive[0][a]*s+Se.purple[0][a]*o+Se.cyber[0][a]*r),f=[0,1,2].map(a=>Se.festive[1][a]*s+Se.purple[1][a]*o+Se.cyber[1][a]*r),n=[0,1,2].map(a=>Se.festive[2][a]*s+Se.purple[2][a]*o+Se.cyber[2][a]*r);let h=0;for(const a of this.slots){if(!a.active)continue;a.age+=e;const c=Math.sqrt(a.vy*a.vy+2*dt*Math.max(0,a.y-a.floor)),d=(a.vy+c)/dt,p=c*.3,_=d+2*p/dt,M=Math.max(0,a.age-_);if(M>1.15){a.active=!1,a.root.visible=!1;continue}h++;const m=Math.min(a.age,d),y=Math.max(0,Math.min(a.age,_)-d),P=a.x+a.vx*(m+y*.42),u=a.z+a.vz*(m+y*.42),g=a.age<d?a.y+a.vy*m-.5*dt*m*m:a.floor+p*y-.5*dt*y*y;a.root.position.set(P,g,u);const x=m+y*.55;a.root.rotation.set(a.rotX*x,a.rotY*x,a.rotZ*x);const w=Math.exp(-Math.abs(a.age-d)*24)*.18,A=Math.min(1,(1.15-M)/.42),k=a.size*(.7+.3*A);a.root.scale.set(k*(1+w*.6),k*(1-w),k*(1+w*.6));const E=a.variant===0?l:f;a.boxMat.color.setRGB(E[0],E[1],E[2]),a.boxMat.opacity=A,a.ribbonMat.color.setRGB(n[0],n[1],n[2]),a.ribbonMat.emissive.setRGB(n[0]*.25,n[1]*.25,n[2]*.25),a.ribbonMat.opacity=A}return h}dispose(){this.sharedGeos.forEach(e=>e.dispose());for(const e of this.slots)e.boxMat.dispose(),e.ribbonMat.dispose()}}const er=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,tr=`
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
                    + vec3(0.16, 0.92, 0.68) * u_theme.y
                    + vec3(0.10, 0.94, 0.82) * u_theme.z;
    // 中段过渡色（冰极光青）
    vec3 colCyan    = vec3(0.16, 0.76, 0.88) * u_theme.x
                    + vec3(0.20, 0.78, 0.98) * u_theme.y
                    + vec3(0.14, 0.84, 1.00) * u_theme.z;
    // 顶部上缘色（淡紫微韵，霓虹主题略增强洋红紫）
    vec3 colViolet  = vec3(0.46, 0.34, 0.86) * u_theme.x
                    + vec3(0.62, 0.34, 0.94) * u_theme.y
                    + vec3(0.88, 0.22, 0.78) * u_theme.z;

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
                   + vec3(0.010, 0.014, 0.052) * u_theme.y
                   + vec3(0.007, 0.015, 0.050) * u_theme.z;
    vec3 horCol    = vec3(0.024, 0.058, 0.102) * u_theme.x
                   + vec3(0.026, 0.048, 0.112) * u_theme.y
                   + vec3(0.018, 0.054, 0.118) * u_theme.z;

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
    skyCol += aurora * 0.62;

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

    // 圣诞树正后方轻微柔和压暗 16%，进一步烘托银白粒子树冠与金色文字
    float treeBackdrop = exp(-pow(az / 0.34, 2.0)) * exp(-pow((el - 0.05) / 0.28, 2.0));
    skyCol *= (1.0 - 0.16 * treeBackdrop);

    // ==================== 4. 宽柔过渡的深黑镜面夜地 ====================
    float groundMask = 1.0 - smoothstep(horizon - 0.075, horizon + 0.068, el);
    float gDepth = clamp((horizon - el) / 0.42, 0.0, 1.0);
    vec3 blackGround = mix(vec3(0.008, 0.014, 0.028), vec3(0.002, 0.003, 0.008), pow(gDepth, 0.62));
    if (u_low < 0.5) {
      float mirrorFade = exp(-gDepth * 5.6);
      float ripple = 0.65 + 0.35 * sin(gDepth * 90.0 - u_time * 1.0 + noise(vec2(az * 12.0, gDepth * 18.0)) * 3.0);
      vec3 reflAur = evalPolarAurora(az, horizon + gDepth * 0.55, u_time);
      blackGround += reflAur * mirrorFade * ripple * 0.10;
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
`,sr=`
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
`,ir=`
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
`,pt=6,Oe=960;class or{constructor(){this.group=new _e,this.uniforms={u_time:{value:0},u_low:{value:0},u_theme:{value:new R(0,1,0)}};const e=new wt(48,48,32),t=new te({vertexShader:er,fragmentShader:tr,uniforms:this.uniforms,side:mo,depthWrite:!1,depthTest:!1});this.mesh=new le(e,t),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this._buildPolarStars(),this._buildMeteors(),this._lastTime=0}_buildPolarStars(){const e=new Float32Array(Oe*3),t=new Float32Array(Oe),s=new Float32Array(Oe),o=new Float32Array(Oe*3),r=[new V("#eef6ff"),new V("#9cd8ff"),new V("#7cf5d0"),new V("#ffe8be"),new V("#cbb6ff")];let l=8841;const f=()=>(l=l*16807%2147483647,(l-1)/2147483646);for(let a=0;a<Oe;a++){const c=(f()-.5)*Math.PI*2,d=-.05+Math.pow(f(),.85)*.8,p=41.5+(f()-.5)*3.5;e[a*3]=Math.sin(c)*Math.cos(d)*p,e[a*3+1]=Math.sin(d)*p,e[a*3+2]=-Math.cos(c)*Math.cos(d)*p,t[a]=2.8+Math.pow(f(),2.6)*10.5,s[a]=f()*12;const _=r[Math.floor(f()*r.length)];o[a*3]=_.r,o[a*3+1]=_.g,o[a*3+2]=_.b}const n=new pe;n.setAttribute("position",new U(e,3)),n.setAttribute("aSize",new U(t,1)),n.setAttribute("aPhase",new U(s,1)),n.setAttribute("aColor",new U(o,3)),this.sparkleUniforms={u_time:{value:0},u_pixel:{value:1}};const h=new te({vertexShader:sr,fragmentShader:ir,uniforms:this.sparkleUniforms,transparent:!0,depthWrite:!1,blending:fe});this.sparklePoints=new De(n,h),this.sparklePoints.renderOrder=-9,this.sparklePoints.frustumCulled=!1,this.group.add(this.sparklePoints)}_buildMeteors(){this.meteorPositions=new Float32Array(pt*2*3),this.meteorColors=new Float32Array(pt*2*3);const e=new pe;e.setAttribute("position",new U(this.meteorPositions,3)),e.setAttribute("color",new U(this.meteorColors,3));const t=new Si({vertexColors:!0,transparent:!0,opacity:.9,blending:fe,depthWrite:!1});this.meteorsLine=new Pi(e,t),this.meteorsLine.renderOrder=-8,this.meteorsLine.frustumCulled=!1,this.group.add(this.meteorsLine),this.meteors=Array.from({length:pt},(s,o)=>({active:!1,age:0,life:1,nextAt:1.2+o*2.2,start:new R,vel:new R,tailLen:.2,tint:new V("#d8f6ff")}))}_spawnMeteor(e,t){e.active=!0,e.age=0,e.life=.72+Math.random()*.48,e.nextAt=t+e.life+1.8+Math.random()*3.4;const s=(Math.random()-.5)*2.1,o=.18+Math.random()*.44,r=40;e.start.set(Math.sin(s)*Math.cos(o)*r,Math.sin(o)*r,-Math.cos(s)*Math.cos(o)*r);const l=Math.random()<.5?1:-1;e.vel.set(l*(13+Math.random()*10),-(6.8+Math.random()*5.2),(Math.random()-.5)*4),e.tailLen=.16+Math.random()*.12;const f=["#e4f8ff","#a8ffdf","#d8ccff","#fff4d8","#ffffff"];e.tint.set(f[Math.floor(Math.random()*f.length)])}update(e,t,s,o=1,r=!1){const l=Math.min(.05,Math.max(0,e-this._lastTime));this._lastTime=e,this.uniforms.u_time.value=e,this.uniforms.u_low.value=r?1:0,this.uniforms.u_theme.value.set(t[0],t[1],t[2]),this.sparkleUniforms.u_time.value=e,this.sparkleUniforms.u_pixel.value=o,this.sparklePoints.geometry.setDrawRange(0,r?Math.floor(Oe*.45):Oe),this.group.position.copy(s.position);const f=r?3:pt,n=this.meteorPositions,h=this.meteorColors;for(let a=0;a<pt;a++){const c=this.meteors[a];a<f&&!c.active&&e>=c.nextAt&&this._spawnMeteor(c,e);const d=a*6;if(c.active&&(c.age+=l,c.age>=c.life&&(c.active=!1)),c.active&&a<f){const p=c.age/c.life,_=Math.sin(Math.min(1,p)*Math.PI),M=c.start.x+c.vel.x*c.age,m=c.start.y+c.vel.y*c.age,y=c.start.z+c.vel.z*c.age,P=Math.max(0,c.age-c.tailLen),u=c.start.x+c.vel.x*P,g=c.start.y+c.vel.y*P,x=c.start.z+c.vel.z*P;n[d]=M,n[d+1]=m,n[d+2]=y,n[d+3]=u,n[d+4]=g,n[d+5]=x;const w=_*1.2;h[d]=c.tint.r*w,h[d+1]=c.tint.g*w,h[d+2]=c.tint.b*w,h[d+3]=c.tint.r*_*.04,h[d+4]=c.tint.g*_*.05,h[d+5]=c.tint.b*_*.1}else n[d]=n[d+1]=n[d+2]=0,n[d+3]=n[d+4]=n[d+5]=0,h[d]=h[d+1]=h[d+2]=0,h[d+3]=h[d+4]=h[d+5]=0}this.meteorsLine.geometry.attributes.position.needsUpdate=!0,this.meteorsLine.geometry.attributes.color.needsUpdate=!0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.sparklePoints.geometry.dispose(),this.sparklePoints.material.dispose(),this.meteorsLine.geometry.dispose(),this.meteorsLine.material.dispose()}}const fi=Math.PI*2;function mt(i,e){return i==="tree"?fi*2*e:i==="cloud"?fi*3*e:0}class ar{constructor(e,t){this.canvas=e,this.width=1,this.height=1,this.pixelRatio=1,this.low=!1,this.slow=!1,this.renderer=new go({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.toneMapping=Ti,this.renderer.toneMappingExposure=.92,this.scene=new vo,this.scene.background=new V("#090a1a"),this.scene.add(new bo(14477055,.92));const s=new Vs(16774367,1.48);s.position.set(4,8,6),this.scene.add(s);const o=new Vs(10017023,.72);o.position.set(-5,6,-8),this.scene.add(o),this.camera=new _o(45,1,.1,100),this.defaultCamPos=new R(0,.55,10.6),this.camera.position.copy(this.defaultCamPos),this.controls=new wo(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=4.4,this.controls.maxDistance=18.8,this.controls.minPolarAngle=Math.PI*.18,this.controls.maxPolarAngle=Math.PI*.72,this.controls.target.set(0,-.1,0),this.controls.update(),this._softMinDist=5.4,this._softMaxDist=16.2,this._camOffset=new R,this.userOrbiting=!1,this.hasInteracted=!1,this.resettingCamera=!1,this._resetTarget=new R(0,-.1,0),this._upAxis=new R(0,1,0),this.controls.addEventListener("start",()=>{this.userOrbiting=!0,this.hasInteracted=!0,this.resettingCamera=!1}),this.controls.addEventListener("end",()=>{this.userOrbiting=!1}),this.composer=new Bo(this.renderer),this.composer.addPass(new Go(this.scene,this.camera)),this.bloomPass=new st(new F(1,1),.34,.62,.52),this.composer.addPass(this.bloomPass),this.composer.addPass(new jo),this.aurora=new or,this.tree=new va,this.starRibbon=new Fa,this.atmosphere=new Xa,this.gallery=new $a(t),this.gifts=new Ja,this.scene.add(this.aurora.group),this.scene.add(this.tree.points),this.scene.add(this.tree.reflectionPoints),this.scene.add(this.starRibbon.group),this.scene.add(this.atmosphere.group),this.scene.add(this.gallery.group),this.scene.add(this.gifts.group),this.spinPhase=0,this.lastPhase=null,this.scatterBlend=0,this.burst=new R(0,0,1),this._bgColor=new V,this._rayPlane=new Mi(new R(0,0,1),0),this._raycaster=new Ai,this._hitVec=new R}resize(e,t,s=1){this.width=Math.max(1,e),this.height=Math.max(1,t),this.deviceRatio=s||1,this.pixelRatio=Math.min(this.deviceRatio,this.low?1:1.5),this.camera.aspect=this.width/this.height;const o=this.width<this.height;this.defaultCamPos.set(0,o?.35:.55,o?12.2:10.4),!this.userOrbiting&&!this.hasInteracted&&this.camera.position.copy(this.defaultCamPos),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height);const r=this.low?.5:1;this.bloomPass.setSize(Math.max(1,Math.round(this.width*r)),Math.max(1,Math.round(this.height*r)))}resetCamera(){this.resettingCamera=!0,this.hasInteracted=!1,this.gallery.clearSelection()}launchAtScreen(e,t){const s=this.canvas.getBoundingClientRect(),o=(e-s.left)/s.width*2-1,r=-((t-s.top)/s.height)*2+1,l=this.gallery.pick(o,r,this.camera);if(l>=0)return{type:"card",index:this.gallery.select(l)};if(this.gallery.selectedIndex>=0)return this.gallery.clearSelection(),{type:"card",index:-1};if(this._raycaster.setFromCamera({x:o,y:r},this.camera),this._rayPlane.normal.copy(this.camera.position).normalize(),this._rayPlane.constant=0,this._raycaster.ray.intersectPlane(this._rayPlane,this._hitVec)){const f=re(this._hitVec.x,-4.5,4.5),n=re(this._hitVec.y,-2.5,4.2),h=re(this._hitVec.z,-2.5,2.5);this.gifts.launch(f,n,h,this.low||this.slow);const a=["chrysanthemum","ring","heart"],c=a[Math.floor(Math.random()*a.length)];this.atmosphere.launchFirework(f,n,h-.6,c,1.18),this.burst.set(f,n,0)}return{type:"gift"}}resetEffects(){this.atmosphere.clearFireworks(),this.gifts.clear(),this.burst.z=1}getRenderStats(){const e=this.renderer.info.render;return{drawCalls:e.calls,triangles:e.triangles}}draw({time:e,idleTime:t,ambientSec:s,storySec:o,theme:r,lighting:l,flash:f,options:n,rhythm:h,storyDt:a,uiDt:c,storyFxFade:d=1}){const p=n.mode!=="free",_=n.quality==="low"||n.quality==="auto"&&this.slow;!!this.low!=!!_&&(this.low=_,this.resize(this.width,this.height,this.deviceRatio));const[M,m,y]=r;this.aurora.update(s,r,this.camera,this.pixelRatio,_);const P=p?zi(e):{from:"tree",to:"tree",amount:0,color:ge.themes.gold,photoVisibility:1},u=P.from==="heart"?"cloud":P.from,g=P.to==="heart"?"cloud":P.to;this.tree.setShapes(u,g);const x=p?0:n.scattered?1:0,w=Math.min(c||.016,.05),A=Math.min(Math.max(a||0,0),.05);this.scatterBlend+=(x-this.scatterBlend)*(1-Math.exp(-w*4.5)),Math.abs(this.scatterBlend-x)<.002&&(this.scatterBlend=x);const k=p?e/ve:o/62;if(this.lastPhase==null?this.spinPhase+=k:n.spin&&!n.seeking&&this.gallery.selectedIndex<0&&A>0&&(this.spinPhase+=p?k-this.lastPhase:A/62),this.lastPhase=k,this.burst.z<1&&(this.burst.z=Math.min(1,this.burst.z+w/1.45)),this.resettingCamera){const q=1-Math.exp(-w*7.5);this.camera.position.lerp(this.defaultCamPos,q),this.controls.target.lerp(this._resetTarget,q),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.resettingCamera=!1)}else if(!this.userOrbiting){this._camOffset.subVectors(this.camera.position,this.controls.target);const q=this._camOffset.length();if(q<this._softMinDist||q>this._softMaxDist){const Te=re(q,this._softMinDist,this._softMaxDist),Q=q+(Te-q)*(1-Math.exp(-w*10.5));this._camOffset.multiplyScalar(Q/Math.max(.001,q)),this.camera.position.copy(this.controls.target).add(this._camOffset)}if(!n.reduced&&this.gallery.selectedIndex<0&&A>0){const Te=Math.sin(o*.35)*5e-4*(A/.0167);this.camera.position.applyAxisAngle(this._upAxis,Te)}}this.controls.update();const[E,B,X]=h.level,O=n.bloom/100,H=Math.max(0,(E-.45)/.55);this.bloomPass.strength=O*(_?.28:.42)*(1+.32*H*H),this.bloomPass.radius=.58+.12*O;const ne=e/ge.playbackRate,se=!p||n.reduced?1:n.opened?re(ne/yt,0,1):0,G=se<=0||se>=1?se:.5-.5*Math.cos(Math.PI*se),T=Math.min(n.particleLimit/ge.particleCount,_?.46:1);this.tree.setDensity(n.reduced?Math.min(.3,T):T);const C=this.tree.uniforms,D=p?1-he(e,16,21):1,Z=p?he(e,...ge.showPhotos):1;C.u_turn.value.set(mt(u,this.spinPhase),mt(g,this.spinPhase)),C.u_color.value.setRGB(P.color[0],P.color[1],P.color[2]),C.u_mix.value=P.amount,C.u_scatter.value=this.scatterBlend,C.u_phase.value=(e+t)/ve,C.u_pixel.value=this.pixelRatio,C.u_festive.value=M*Math.max(D,Z),C.u_purple.value=m+y,C.u_cyber.value=y,C.u_grow.value=G,C.u_visibility.value=1-(n.heartOpacity||0),C.u_bloom.value=O,C.u_focusDist.value=this.camera.position.length(),C.u_audio.value.set(E*ts.bassSize,B*ts.midHue,h.phase,0),C.u_burst.value.copy(this.burst);const j=ae(+(u==="tree"),+(g==="tree"),P.amount)*(1-this.scatterBlend),I=this.tree.reflectionUniforms;I.u_turn.value=mt("tree",this.spinPhase),I.u_phase.value=(e+t)/ve,I.u_pixel.value=this.pixelRatio,I.u_purple.value=m+y,I.u_cyber.value=y,I.u_grow.value=G,I.u_opacity.value=j*(1-(n.heartOpacity||0)),this.tree.reflectionPoints.visible=I.u_opacity.value>.01&&G>.005,this.starRibbon.update({storySec:o,ambientSec:s,seconds:ne,spinAngle:mt("tree",this.spinPhase),theme:r,grow:G,opened:n.opened||!p,flash:p?f:0,treeWeight:j,visibility:1-(n.heartOpacity||0),bass:E,bloom:O,storyMode:p,pixelRatio:this.pixelRatio});const de=this.gallery.update({time:e,storySec:o,dt:w,spinAngle:mt("tree",this.spinPhase),scatter:p?u==="cloud"&&g==="cloud"?1:u==="tree"&&g==="cloud"?P.amount:0:this.scatterBlend,grow:G,photoVisibility:P.photoVisibility,camera:this.camera,storyMode:p});this.gifts.update(w,r);const Y=Math.max(6,this.camera.position.length()+3.5),Ae=Math.tan(Ci.degToRad(this.camera.fov*.5))*Y*this.camera.aspect;return this.atmosphere.update({seconds:ne,ambientSec:s,storySec:o,storyDt:A,uiDt:w,storyFxFade:d,visibleHalfW:Ae,theme:r,wind:X*ts.trebleSnow,snow:n.snow,low:_,reduced:n.reduced,pixelRatio:this.pixelRatio,storyMode:p,opened:n.opened||!p,treeDriftOpacity:j*he(G,.12,.55)*(1-(n.heartOpacity||0))}),this.composer.render(),{cardFocus:de,low:_}}dispose(){this.controls.dispose(),this.aurora.dispose(),this.tree.dispose(),this.starRibbon.dispose(),this.atmosphere.dispose(),this.gallery.dispose(),this.gifts.dispose(),this.composer.dispose(),this.renderer.dispose()}}const Ot=Math.PI*2,Oi=i=>Math.max(0,Math.min(1,i)),Fe=i=>(i=Oi(i),i*i*(3-2*i)),li=[[[255,146,185],[233,95,156],[255,186,106],[255,229,219]],[[213,175,255],[249,128,201],[156,145,255],[247,234,255]],[[90,244,255],[255,83,193],[132,130,255],[225,250,255]]];function rr(i){const e=[];let t=0;for(let o=0;o<=1024;o++){const r=Ot*o/1024,l=16*Math.sin(r)**3,f=-13*Math.cos(r)+5*Math.cos(2*r)+2*Math.cos(3*r)+Math.cos(4*r);o&&(t+=Math.hypot(l-e[o-1].x,f-e[o-1].y)),e.push({x:l,y:f,length:t})}let s=0;return Array.from({length:i},(o,r)=>{for(;e[s].length<t*r/i;)s++;return e[s]})}function hi(i){const e=(i%2+2)%2;return e<=1?e:2-e}class nr{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.near=this.speed=this.phase=0,this.previous=null,this.particles=rr(284).map(s=>({target:s,x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,seed:Math.random()*Ot,radius:.55+Math.random()*1.05,color:Math.floor(Math.random()*4)}));const t=e.parentElement;this._onMove=s=>{const o=e.getBoundingClientRect();if(!o.width)return;const r=Math.hypot(s.clientX-o.left-o.width/2,s.clientY-o.top-o.height/2);this.near=1-Fe(r/(Math.min(o.width,o.height)*.44))},this._onLeave=()=>{this.near=0},t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerleave",this._onLeave)}draw(e,t=!1,s=[1,0,0]){const{canvas:o,ctx:r}=this,l=o.clientWidth,f=o.clientHeight;if(!l||!f)return;const n=Math.min(devicePixelRatio||1,1.5);(o.width!==Math.round(l*n)||o.height!==Math.round(f*n))&&(o.width=Math.round(l*n),o.height=Math.round(f*n)),r.setTransform(n,0,0,n,0,0);const h=e-this.previous;if(this.previous===null||h<0||h>.25)this.phase=Math.max(0,e-.35)/1.5,this.speed=0;else{this.speed+=(this.near-this.speed)*(1-Math.exp(-h*4));const g=Math.max(0,e-.35)-Math.max(0,this.previous-.35);this.phase+=g/(1.5-.42*this.speed)}this.previous=e;const a=this.phase%1,c=.29,d=Math.min(l,f),p=d*.4/32,_=t?0:Fe((a-.19)/.1)*(1-Fe((a-c)/.12)),M=t?0:Fe((a-c)/.12)*(1-Fe((a-.41)/.18)),m=1-.15*_+.11*M,y=1-.1*_+.07*M;r.clearRect(0,0,l,f);const P=li[0].map((g,x)=>g.map((w,A)=>Math.round(s.reduce((k,E,B)=>k+E*li[B][x][A],0))).join(",")),u=a-c;if(!t&&u>=0){const g=(1-Math.exp(-u*90))*Math.exp(-u*7)*(1+.22*this.speed),x=d*(.08+.29*(1-Math.exp(-u*14))),w=r.createRadialGradient(l/2,f/2,0,l/2,f/2,x);w.addColorStop(0,`rgba(255,232,222,${.49*g})`),w.addColorStop(.33,`rgba(${P[1]},${.32*g})`),w.addColorStop(.7,`rgba(${P[2]},${.14*g})`),w.addColorStop(1,"rgba(161,95,198,0)"),r.fillStyle=w,r.fillRect(l/2-x,f/2-x,x*2,x*2)}for(const g of this.particles){const x=t?0:e,w=Math.sin(g.seed+x*.8),A=3+(l-6)*hi(g.x+(g.vx*x+w*3)/l),k=3+(f-6)*hi(g.y+(g.vy*x+Math.cos(g.seed+x*.71)*3)/f),E=.038*(1+Math.sin(g.seed))/2,B=.46+E,X=t?1:Fe((a-E)/(.19-E))*(1-Fe((a-B)/(1-B))),O=l/2+g.target.x*p*m+w*1.05,H=1-.045*M*Oi(g.target.y/17),ne=f/2+(g.target.y-2.55)*p*y*H+Math.cos(g.seed)*1.15,se=A+(O-A)*X,G=k+(ne-k)*X;r.fillStyle=`rgb(${P[g.color]})`,r.globalAlpha=.07+.09*X,r.beginPath(),r.arc(se,G,g.radius*2.6,0,Ot),r.fill(),r.globalAlpha=.42+.32*X+.12*Math.sin(g.seed)**2,r.beginPath(),r.arc(se,G,g.radius,0,Ot),r.fill()}r.globalAlpha=1}dispose(){const e=this.canvas.parentElement;e==null||e.removeEventListener("pointermove",this._onMove),e==null||e.removeEventListener("pointerleave",this._onLeave)}}const{particleCount:ci,playbackRate:bs}=ge,fr=310,rt=400,lr=260,xt={festive:[1,0,0],purple:[0,1,0],cyber:[0,0,1]},Yt=["festive","purple","cyber"],hr={idle:["播放贺卡","play"],playing:["暂停","pause"],paused:["继续播放","play"],finished:["重播","replay"]},z=i=>document.getElementById(i),v={screen:document.querySelector(".screen"),title:document.querySelector(".title"),canvas:z("scene"),heartbeat:z("heartbeat"),message:z("message"),caption:z("caption"),photoHint:z("photo-hint"),controls:z("controls"),gestureHint:document.querySelector(".gesture-hint"),openCard:z("open-card"),introMute:z("intro-mute"),modeToggle:z("mode-toggle"),play:z("play"),icon:z("icon"),label:z("label"),scatterToggle:z("scatter-toggle"),lightsToggle:z("lights-toggle"),drawer:z("lights-drawer"),plate:z("selection-plate"),progressWrap:z("progress-wrap"),progress:z("progress"),seekTip:z("seek-tip"),bloom:z("bloom"),quality:z("quality"),spin:z("spin"),muted:z("muted"),snow:z("snow"),audioMode:z("audio-mode"),chooseSong:z("choose-song"),musicFile:z("music-file"),audioStatus:z("audio-status"),choosePhotos:z("choose-photos"),resetPhotos:z("reset-photos"),photoFiles:z("photo-files"),photoStatus:z("photo-status"),styles:{festive:z("festive"),purple:z("purple"),cyber:z("cyber")}},Ie=new URLSearchParams(location.search),Fi=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent);var yi,wi;(Fi||!((yi=navigator.mediaDevices)!=null&&yi.getUserMedia))&&((wi=v.audioMode.querySelector('[value="mic"]'))==null||wi.remove());const ui=Ie.get("style")==="classic"?"festive":Ie.get("style"),di=Object.prototype.hasOwnProperty.call(xt,ui)?ui:"purple",pi=(i,e,t,s)=>i!=null&&i!==""&&Number.isFinite(Number(i))?re(Number(i),t,s):e,b={opened:!1,opening:!1,ready:!1,error:"",mode:"story",scattered:!1,style:di,styleIndex:Yt.indexOf(di),bloom:Math.round(100*pi(Ie.get("bloom"),.8,0,1.5)),particleLimit:Math.round(pi(Ie.get("particles"),ci,512,ci)),quality:"auto",snow:!0,spin:!0,muted:Ie.get("audio")==="off",reduced:!1,audioMode:Ie.get("audio")==="off"?"off":"demo",audioStatus:"",photoStatus:"",customPhotos:!1,drawerOpen:!1,buttonLabel:"播放贺卡",icon:"play",progress:0,caption:"",captionOpacity:0,titleOpacity:1,seekTip:"",seekTipLeft:0,cardFocused:!1},K=new sa,cr=new ia;let Gt=new Ts,S=null,kt=null,ee=null,gt=0,mi=null,_s=!1,Me=null,Li=Date.now(),rs=0,ys=0,Bi=xt[b.style],Gi=xt[b.style],ws=0,Ft=0,Ni=null,gi=!1,Et=0,vi=0,We=1,Xe=1,ns=!1,fs=!0,xs=60;const vt=Object.assign({},b,{reveal:0,heartOpacity:0,seeking:!1});function ur(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function Ps(i){const e=he(i,ws,ws+lr),t=ur(e);return Bi.map((s,o)=>s+(Gi[o]-s)*t)}function L(i){Object.assign(b,i);const e=!gi,t=(...s)=>e||s.some(o=>o in i);if(gi=!0,t("style")&&(v.screen.classList.toggle("purple-theme",b.style==="purple"),v.screen.classList.toggle("cyber-theme",b.style==="cyber")),t("titleOpacity")&&(v.title.style.opacity=b.titleOpacity),t("error","ready")&&(v.message.classList.toggle("loading",!b.error&&!b.ready),v.message.textContent=b.error||(b.ready?"":"正在准备星尘动画…")),t("caption")&&(v.caption.textContent=b.caption),t("captionOpacity")&&(v.caption.style.opacity=b.captionOpacity),t("cardFocused")&&(v.photoHint.hidden=!b.cardFocused),t("bloom")&&(v.bloom.value=b.bloom),t("quality")&&(v.quality.value=b.quality),t("spin")&&(v.spin.checked=b.spin),t("snow")&&(v.snow.checked=b.snow),t("muted")&&(v.muted.checked=b.muted,v.introMute.textContent=b.muted?"已静音 · 点击开启声音":"开场铃音已开启 · 点击静音",v.introMute.setAttribute("aria-pressed",String(b.muted))),t("audioMode")&&(v.audioMode.value=b.audioMode,v.chooseSong.hidden=b.audioMode!=="file"),t("audioStatus")&&(v.audioStatus.textContent=b.audioStatus),t("photoStatus")&&(v.photoStatus.textContent=b.photoStatus),t("customPhotos")&&(v.resetPhotos.hidden=!b.customPhotos),t("icon")&&(v.icon.className="icon icon-"+b.icon),t("buttonLabel")&&(v.label.textContent=b.buttonLabel),t("mode","scattered","opened")){const s=b.mode==="free";v.modeToggle.textContent=s?"返回贺卡":"自由赏树",v.modeToggle.classList.toggle("in-free",s),v.play.hidden=s,v.scatterToggle.hidden=!s,v.progressWrap.hidden=s,v.scatterToggle.textContent=b.scattered?"聚成圣诞树":"散开星海",v.scatterToggle.classList.toggle("scattered",b.scattered)}if(t("progress")&&(v.progress.value=b.progress,v.progress.style.setProperty("--played",`${100*b.progress/rt}%`)),t("seekTip","seekTipLeft")&&(v.seekTip.textContent=b.seekTip,v.seekTip.style.left=`${b.seekTipLeft}%`,v.seekTip.classList.toggle("visible",!!b.seekTip)),t("ready","opened","opening")){const s=b.opened&&!b.opening;v.openCard.disabled=!b.ready,v.openCard.classList.toggle("opening",b.opening),v.openCard.hidden=s,v.controls.classList.toggle("active",b.opened),v.controls.classList.toggle("launching",b.opening),v.play.disabled=!b.ready,v.modeToggle.disabled=!b.opened,v.lightsToggle.disabled=!b.ready,v.progress.disabled=!b.ready||!b.opened}if(t("drawerOpen")&&(v.lightsToggle.setAttribute("aria-expanded",String(b.drawerOpen)),v.drawer.setAttribute("aria-hidden",String(!b.drawerOpen)),v.drawer.inert=!b.drawerOpen,v.drawer.classList.toggle("expanded",b.drawerOpen),v.gestureHint.style.visibility=b.drawerOpen?"hidden":"visible"),t("styleIndex")&&(v.plate.style.transform=`translateX(${b.styleIndex*100}%)`),t("style","ready","drawerOpen"))for(const s of Yt){const o=v.styles[s],r=b.style===s;o.classList.toggle("selected",r),o.setAttribute("aria-pressed",String(r)),o.disabled=!b.ready||!b.drawerOpen}}const Le={get data(){return b},get bell(){return mi},set bell(i){mi=i}};function dr(){!b.ready||b.opened||(L({opened:!0,opening:!0}),Ht(),setTimeout(()=>L({opening:!1}),fr))}function Ht(){if(!S||!b.ready||!b.opened)return;const i=Date.now();K.state==="idle"&&(ys=(i-Li)/1e3%ve),K.state==="finished"&&(ys=0,S.resetEffects(),S.lastPhase=null,S.spinPhase=0,S.resetCamera(),Gt=new Ts),["idle","finished"].includes(K.state)&&aa(Le,()=>new(window.AudioContext||window.webkitAudioContext)),K.state==="playing"&&at(Le),K.toggle(i),Ss(K.time,b.titleOpacity)}function Ss(i,e=1){const[t,s]=hr[K.state],o=b.mode==="story"?zi(i):{caption:"",captionOpacity:0},r={buttonLabel:t,icon:s,progress:Math.round(i/ve*rt),caption:o.caption,captionOpacity:Math.round(o.captionOpacity*20)/20,titleOpacity:e},l={};for(const[f,n]of Object.entries(r))n!==b[f]&&(l[f]=n);Object.keys(l).length&&L(l)}async function As(i,e){var o,r,l;const t=++gt;if(ee==null||ee.close(),ee=null,Gt=new Ts,L({audioMode:i,audioStatus:i==="file"?"正在读取音乐…":i==="mic"?"正在连接麦克风…":""}),i==="off"||i==="demo")return;let s;try{const f=new(window.AudioContext||window.webkitAudioContext);if(s=new na(f),(l=(r=(o=f.resume)==null?void 0:o.call(f))==null?void 0:r.catch)==null||l.call(r,()=>{}),i==="mic"){const n=await navigator.mediaDevices.getUserMedia({audio:!0});s.stream=n,t===gt&&(s.mic=f.createMediaStreamSource(n),s.mic.connect(s.analyser))}else{const n=await e();if(t!==gt){s.close();return}s.clip=await new Promise((h,a)=>{const c=f.decodeAudioData(n,h,a);c!=null&&c.then&&c.then(h,a)})}if(t!==gt){s.close();return}ee=s,L({audioStatus:i==="mic"?"麦克风已连接":"音乐已就绪"})}catch(f){if(s==null||s.close(),t!==gt)return;const n=String(f.message||f);L({audioMode:"off",audioStatus:/cancel/i.test(n)?"":i==="mic"?"麦克风未连接，请检查权限或选择音乐。":"音乐读取失败，请尝试 MP3 或 WAV。"})}}function pr(i){if(!xt[i]||i===b.style)return;const e=Date.now();Bi=Ps(e),Gi=xt[i],ws=e,L({style:i,styleIndex:Yt.indexOf(i)});const t=new URL(location.href);t.searchParams.set("style",i==="festive"?"classic":i),history.replaceState(null,"",t)}function Vi(i){at(Le),ee==null||ee.stopSource(),S==null||S.resetEffects(),Me=re(ve*i/rt,0,ve),L({seekTip:oa(Me),seekTipLeft:re(Me/ve*100,10,90)})}function Rs(i){at(Le);const e=i==null?Me:ve*i/rt;Me=null,b.seekTip&&L({seekTip:""}),e!=null&&(ee==null||ee.stopSource(),S==null||S.resetEffects(),K.seek(e,Date.now()))}const ks=ge.shots,Nt=ks.findIndex(i=>i[1]==="heart"),bt=Nt>0?ks[Nt-1][0]:1/0;var xi;const ls=Nt>0?(xi=ks.slice(Nt).find(i=>i[1]!=="heart"))==null?void 0:xi[0]:bt;function ji(i){if(Ni=requestAnimationFrame(ji),_s||!S)return;const e=Date.now(),t=Ft?i-Ft:16.7;Ft=i;const s=Math.min(.1,Math.max(.001,t/1e3));t>1&&t<250&&(xs+=(1e3/t-xs)*.08),t<400&&(S.slow=cr.sample(t,e));const o=b.mode==="free",r=!o&&K.state==="idle",l=o?K.time:Me??K.tick(e);rs=r?(e-Li)/1e3%ve:0;const f=l/bs,{reveal:n,lighting:h,flash:a}=ea(f,b.opened,b.reduced),c=o||Me==null&&(r||K.state==="playing");Et+=s;const d=c?1:0;b.reduced?We=d:(We+=(d-We)*(1-Math.exp(-s*15)),Math.abs(We-d)<.003&&(We=d));const p=s*We;vi+=p;const _=o||K.state==="playing"&&Me==null?1:0,M=_>Xe?5.5:3.2;if(Xe+=(_-Xe)*(1-Math.exp(-s*M)),Math.abs(Xe-_)<.005&&(Xe=_),ee==null||ee.sync(c&&(!r||o),o?Et:f,b.muted),c){const g=o?Et:r?rs:f,x=ee?ee.sample(g):b.audioMode==="demo"?ra(g):[0,0,0];Gt.update(x,s)}const m=Ps(e),y=!o&&l>=bt&&l<ls;fs!==!y&&(fs=!y,v.heartbeat.hidden=fs);let P=0,u=1;if(y){kt||(kt=new nr(v.heartbeat));const g=he(l,bt,bt+.55)*(1-he(l,ls-.55,ls));v.heartbeat.style.opacity=g,kt.draw((l-bt)/bs,b.reduced,m),P=g*.86,u=Math.round((1-g)*40)/40}else kt&&(kt.previous=null);Object.assign(vt,b),vt.reveal=n,vt.heartOpacity=P,vt.seeking=Me!=null,S.draw({time:l,idleTime:rs+ys,ambientSec:Et,storySec:vi,theme:m,lighting:h,flash:a,options:vt,rhythm:Gt,storyDt:p,uiDt:s,storyFxFade:Xe}),b.cardFocused!==S.gallery.selectedIndex>=0&&L({cardFocused:S.gallery.selectedIndex>=0}),Ss(l,u)}function mr(){try{S=new ar(v.canvas,()=>{});const i=()=>{const{width:e,height:t}=v.canvas.getBoundingClientRect();e&&t&&S.resize(e,t,devicePixelRatio)};window.addEventListener("resize",i),i(),L({ready:!0,error:""}),Ni=requestAnimationFrame(ji)}catch(i){console.error(i),L({ready:!1,error:"3D 动画无法启动，请使用支持 WebGL 的现代浏览器（如 Chrome、Edge 或 Safari）打开。"})}}v.openCard.onclick=()=>{dr(),Ie.get("audio")==="mic"&&!Fi&&v.audioMode.querySelector('[value="mic"]')&&As("mic")};v.introMute.onclick=()=>{const i=!b.muted;i&&at(Le),L({muted:i})};v.play.onclick=Ht;let bi=!1;v.modeToggle.onclick=()=>{(b.mode==="story"?"free":"story")==="free"?(bi=K.state==="playing",K.pause(Date.now()),S==null||S.gallery.clearSelection(),L({mode:"free",scattered:!1,caption:"",captionOpacity:0})):(S==null||S.gallery.clearSelection(),L({mode:"story",scattered:!1}),bi&&K.state==="paused"&&Ht())};v.scatterToggle.onclick=()=>{L({scattered:!b.scattered})};v.lightsToggle.onclick=()=>L({drawerOpen:!b.drawerOpen});for(const i of Yt)v.styles[i].onclick=()=>pr(i);v.bloom.oninput=i=>L({bloom:re(i.target.valueAsNumber,0,150)});v.quality.onchange=i=>L({quality:i.target.value});v.spin.onchange=i=>L({spin:i.target.checked});v.snow.onchange=i=>L({snow:i.target.checked});v.muted.onchange=i=>{i.target.checked&&at(Le),L({muted:i.target.checked})};const Yi=()=>{v.musicFile.value="",v.musicFile.click()};v.chooseSong.onclick=Yi;v.audioMode.onchange=i=>{i.target.value==="file"?(i.target.value=b.audioMode,Yi()):As(i.target.value)};v.musicFile.onchange=()=>{var e;const i=(e=v.musicFile.files)==null?void 0:e[0];i&&As("file",()=>i.arrayBuffer())};v.choosePhotos.onclick=()=>{v.photoFiles.value="",v.photoFiles.click()};v.photoFiles.onchange=async()=>{var i;if(!(!S||!((i=v.photoFiles.files)!=null&&i.length))){L({photoStatus:"正在载入照片…"});try{const e=await S.gallery.setCustomFiles(v.photoFiles.files);L({customPhotos:e>0,photoStatus:e?`已替换 ${e} 张拍立得照片（仅本地预览）`:"未读取到有效图片"})}catch{L({photoStatus:"照片读取失败，请选择 JPG / PNG / WebP 图片。"})}}};v.resetPhotos.onclick=()=>{S==null||S.gallery.resetDefaultImages(),L({customPhotos:!1,photoStatus:"已恢复默认插画"})};let tt;function Es(i){const{left:e,width:t}=v.progress.getBoundingClientRect(),s=re((i.clientX-e-6)/Math.max(1,t-12),0,1);Vi(Math.round(s*rt))}v.progress.addEventListener("input",()=>Vi(v.progress.valueAsNumber));v.progress.addEventListener("change",()=>Rs(v.progress.valueAsNumber));v.progress.addEventListener("pointerdown",i=>{v.progress.disabled||i.button!==0||tt!==void 0||(i.preventDefault(),tt=i.pointerId,v.progress.focus({preventScroll:!0}),v.progress.setPointerCapture(tt),Es(i))});v.progress.addEventListener("pointermove",i=>{i.pointerId===tt&&Es(i)});function zs(i){i.pointerId===tt&&(i.type==="pointerup"&&Es(i),tt=void 0,Me!=null&&Rs(null))}v.progress.addEventListener("pointerup",zs);v.progress.addEventListener("pointercancel",zs);v.progress.addEventListener("lostpointercapture",zs);let Qe=null,_i=0,Ze=null,hs=null;v.canvas.addEventListener("pointerdown",i=>{i.button===0&&(b.drawerOpen&&L({drawerOpen:!1}),Qe={x:i.clientX,y:i.clientY,t:Date.now()})});v.canvas.addEventListener("pointerup",i=>{if(!Qe||!S)return;const e=Math.hypot(i.clientX-Qe.x,i.clientY-Qe.y),t=Date.now()-Qe.t;if(Qe=null,e>7||t>320)return;const s=Date.now();if(Ze&&s-_i<280&&Math.hypot(i.clientX-Ze.x,i.clientY-Ze.y)<32){clearTimeout(hs),Ze=null,S.resetCamera();return}_i=s,Ze={x:i.clientX,y:i.clientY},clearTimeout(hs),hs=setTimeout(()=>{Ze=null,S.launchAtScreen(i.clientX,i.clientY)},240)});window.addEventListener("keydown",i=>{var e,t,s,o;if(!(i.altKey||i.ctrlKey||i.metaKey||(t=(e=i.target).closest)!=null&&t.call(e,"input,select,textarea,[contenteditable]"))){if(i.key==="Escape")(S==null?void 0:S.gallery.selectedIndex)>=0?S.gallery.clearSelection():b.drawerOpen&&L({drawerOpen:!1});else if(i.code==="Space"){if((o=(s=i.target).closest)!=null&&o.call(s,"button")&&i.target.closest("button").id!=="play")return;i.preventDefault(),i.repeat||(b.opened?b.mode==="story"?Ht():L({scattered:!b.scattered}):v.openCard.click())}else if(b.opened&&b.mode==="story"&&["ArrowLeft","ArrowRight"].includes(i.key)){i.preventDefault();const r=re(K.time+(i.key==="ArrowLeft"?-2:2)*bs,0,ve);Rs(r/ve*rt)}}});const Lt=matchMedia("(prefers-reduced-motion: reduce)");function Hi(){L({reduced:Lt.matches,snow:!Lt.matches,spin:!Lt.matches})}Lt.addEventListener("change",Hi);document.addEventListener("visibilitychange",()=>{_s=document.hidden,_s?(ns=K.state==="playing",at(Le),ee==null||ee.stopSource(),K.pause(Date.now())):ns&&(ns=!1,Ft=0,K.state==="paused"&&b.mode==="story"&&(K.toggle(Date.now()),Ss(K.time,b.titleOpacity)))});Ie.has("debug")&&(window.previewState=()=>{const i=(S==null?void 0:S.getRenderStats())||{drawCalls:0,triangles:0};return{...b,time:K.time,theme:Ps(Date.now()),low:!!(S!=null&&S.low),dpr:S==null?void 0:S.pixelRatio,fps:Math.round(xs),drawCalls:i.drawCalls,triangles:i.triangles,selectedCard:(S==null?void 0:S.gallery.selectedIndex)??-1}});Hi();mr();

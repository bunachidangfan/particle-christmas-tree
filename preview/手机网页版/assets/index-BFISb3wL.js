import{C as ci,V as D,M as Ne,T as Le,Q as Vt,S as fs,a as V,R as ui,P as js,b as di,c as se,O as pi,B as ve,F as jt,d as ee,U as gt,W as lt,H as ht,N as mi,e as gi,f as G,A as ne,g as Fe,h as vi,i as _i,j as yi,L as bi,k as wi,l as xi,m as Gs,n as Mi,o as Ti,p as j,q as tt,r as Si,s as Ie,G as _e,D as Ct,t as Pi,u as Ci,v as ls,w as hs,x as Hs,y as Gt,z as ct,E as ot,I as yt,J as Ri,K as Ai,X as Ei,Y as zi,Z as ut,_ as Di,$ as Ys,a0 as ki,a1 as Ui,a2 as Fi,a3 as Oi,a4 as Li,a5 as Ii,a6 as Ni}from"./three-FpDi-lNX.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const f of a.addedNodes)f.tagName==="LINK"&&f.rel==="modulepreload"&&s(f)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();const cs={type:"change"},Kt={type:"start"},qs={type:"end"},rt=new ui,us=new js,Bi=Math.cos(70*di.DEG2RAD),W=new D,ie=2*Math.PI,F={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rt=1e-6;class Vi extends ci{constructor(e,t=null){super(e,t),this.state=F.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ne.ROTATE,MIDDLE:Ne.DOLLY,RIGHT:Ne.PAN},this.touches={ONE:Le.ROTATE,TWO:Le.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vt,this._lastTargetPosition=new D,this._quat=new Vt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fs,this._sphericalDelta=new fs,this._scale=1,this._panOffset=new D,this._rotateStart=new V,this._rotateEnd=new V,this._rotateDelta=new V,this._panStart=new V,this._panEnd=new V,this._panDelta=new V,this._dollyStart=new V,this._dollyEnd=new V,this._dollyDelta=new V,this._dollyDirection=new D,this._mouse=new V,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gi.bind(this),this._onPointerDown=ji.bind(this),this._onPointerUp=Hi.bind(this),this._onContextMenu=Qi.bind(this),this._onMouseWheel=Wi.bind(this),this._onKeyDown=Xi.bind(this),this._onTouchStart=Ki.bind(this),this._onTouchMove=Zi.bind(this),this._onMouseDown=Yi.bind(this),this._onMouseMove=qi.bind(this),this._interceptControlDown=$i.bind(this),this._interceptControlUp=Ji.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cs),this.update(),this.state=F.NONE}update(e=null){const t=this.object.position;W.copy(t).sub(this.target),W.applyQuaternion(this._quat),this._spherical.setFromVector3(W),this.autoRotate&&this.state===F.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=ie:s>Math.PI&&(s-=ie),o<-Math.PI?o+=ie:o>Math.PI&&(o-=ie),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const f=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=f!=this._spherical.radius}if(W.setFromSpherical(this._spherical),W.applyQuaternion(this._quatInverse),t.copy(this.target).add(W),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let f=null;if(this.object.isPerspectiveCamera){const n=W.length();f=this._clampDistance(n*this._scale);const l=n-f;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const n=new D(this._mouse.x,this._mouse.y,0);n.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const u=new D(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(n),this.object.updateMatrixWorld(),f=W.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;f!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(f).add(this.object.position):(rt.origin.copy(this.object.position),rt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rt.direction))<Bi?this.object.lookAt(this.target):(us.setFromNormalAndCoplanarPoint(this.object.up,this.target),rt.intersectPlane(us,this.target))))}else if(this.object.isOrthographicCamera){const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),f!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Rt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rt||this._lastTargetPosition.distanceToSquared(this.target)>Rt?(this.dispatchEvent(cs),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ie/60*this.autoRotateSpeed*e:ie/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){W.setFromMatrixColumn(t,0),W.multiplyScalar(-e),this._panOffset.add(W)}_panUp(e,t){this.screenSpacePanning===!0?W.setFromMatrixColumn(t,1):(W.setFromMatrixColumn(t,0),W.crossVectors(this.object.up,W)),W.multiplyScalar(e),this._panOffset.add(W)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;W.copy(o).sub(this.target);let a=W.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/s.clientHeight,this.object.matrix),this._panUp(2*t*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=e-s.left,a=t-s.top,f=s.width,n=s.height;this._mouse.x=o/f*2-1,this._mouse.y=-(a/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ie*this._rotateDelta.x/t.clientHeight),this._rotateUp(ie*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(s,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,a=Math.sqrt(s*s+o*o);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),o=.5*(e.pageX+s.x),a=.5*(e.pageY+s.y);this._rotateEnd.set(o,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ie*this._rotateDelta.x/t.clientHeight),this._rotateUp(ie*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,a=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const f=(e.pageX+t.x)*.5,n=(e.pageY+t.y)*.5;this._updateZoomParameters(f,n)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new V,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function ji(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Gi(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hi(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qs),this.state=F.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Yi(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=F.DOLLY;break;case Ne.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=F.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=F.ROTATE}break;case Ne.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=F.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=F.PAN}break;default:this.state=F.NONE}this.state!==F.NONE&&this.dispatchEvent(Kt)}function qi(i){switch(this.state){case F.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case F.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case F.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wi(i){this.enabled===!1||this.enableZoom===!1||this.state!==F.NONE||(i.preventDefault(),this.dispatchEvent(Kt),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qs))}function Xi(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ki(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=F.TOUCH_ROTATE;break;case Le.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=F.TOUCH_PAN;break;default:this.state=F.NONE}break;case 2:switch(this.touches.TWO){case Le.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=F.TOUCH_DOLLY_PAN;break;case Le.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=F.TOUCH_DOLLY_ROTATE;break;default:this.state=F.NONE}break;default:this.state=F.NONE}this.state!==F.NONE&&this.dispatchEvent(Kt)}function Zi(i){switch(this._trackPointer(i),this.state){case F.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case F.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case F.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case F.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=F.NONE}}function Qi(i){this.enabled!==!1&&i.preventDefault()}function $i(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ji(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ws={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ge{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const eo=new pi(-1,1,1,-1,0,1);class to extends ve{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}}const so=new to;class Zt{constructor(e){this._mesh=new se(so,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class io extends Ge{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ee?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gt.clone(e.uniforms),this.material=new ee({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Zt(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ds extends Ge{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){const o=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let f,n;this.inverse?(f=0,n=1):(f=1,n=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),a.buffers.stencil.setFunc(o.ALWAYS,f,4294967295),a.buffers.stencil.setClear(n),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(o.EQUAL,1,4294967295),a.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),a.buffers.stencil.setLocked(!0)}}class oo extends Ge{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ao{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const s=e.getSize(new V);this._width=s.width,this._height=s.height,t=new lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new io(Ws),this.copyPass.material.blending=mi,this.clock=new gi}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let s=!1;for(let o=0,a=this.passes.length;o<a;o++){const f=this.passes[o];if(f.enabled!==!1){if(f.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),f.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),f.needsSwap){if(s){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}ds!==void 0&&(f instanceof ds?s=!0:f instanceof oo&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const s=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(s,o),this.renderTarget2.setSize(s,o);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ro extends Ge{constructor(e,t,s=null,o=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=o,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new G}render(e,t,s){const o=e.autoClear;e.autoClear=!1;let a,f;this.overrideMaterial!==null&&(f=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=f),e.autoClear=o}}const no={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class je extends Ge{constructor(e,t,s,o){super(),this.strength=t!==void 0?t:1,this.radius=s,this.threshold=o,this.resolution=e!==void 0?new V(e.x,e.y):new V(256,256),this.clearColor=new G(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new lt(a,f,{type:ht}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const v=new lt(a,f,{type:ht});v.texture.name="UnrealBloomPass.h"+c,v.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(v);const b=new lt(a,f,{type:ht});b.texture.name="UnrealBloomPass.v"+c,b.texture.generateMipmaps=!1,this.renderTargetsVertical.push(b),a=Math.round(a/2),f=Math.round(f/2)}const n=no;this.highPassUniforms=gt.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ee({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new V(1/a,1/f),a=Math.round(a/2),f=Math.round(f/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const r=Ws;this.copyUniforms=gt.clone(r.uniforms),this.blendMaterial=new ee({uniforms:this.copyUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,blending:ne,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new G,this.oldClearAlpha=1,this.basic=new Fe,this.fsQuad=new Zt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(s,o);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,o),this.renderTargetsVertical[a].setSize(s,o),this.separableBlurMaterials[a].uniforms.invSize.value=new V(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2)}render(e,t,s,o,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const f=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=s.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=je.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=je.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(s),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=f}getSeparableBlurMaterial(e){const t=[];for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(e*e))/e);return new ee({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ee({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}je.BlurDirectionX=new V(1,0);je.BlurDirectionY=new V(0,1);const fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lo extends Ge{constructor(){super();const e=fo;this.uniforms=gt.clone(e.uniforms),this.material=new vi({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Zt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},_i.getTransfer(this._outputColorSpace)===yi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ti&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function bt(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var At,ps;function Xs(){return ps||(ps=1,At={playbackRate:2,particleCount:11200,themes:{gold:[1,.72,.38],blue:[.29,.62,1],pink:[1,.32,.67],green:[.36,1,.58],red:[1,.24,.31]},title:"星光落肩，温暖朝夕",message:"圣诞快乐",captions:[{start:8.2,end:12.2,text:"星光落肩，温暖朝夕"},{start:12.8,end:16,text:"粒子圣诞树"}],shots:[[0,"tree","gold"],[16,"tree","gold"],[20.5,"cloud","gold"],[30,"cloud","gold"],[35,"cloud","blue"],[44,"cloud","blue"],[49,"cloud","pink"],[58,"cloud","pink"],[63,"tree","pink"],[69,"tree","pink"],[71,"cloud","gold"],[74.2,"title","gold"],[81.5,"title","gold"],[83.8,"cloud","gold"],[86.8,"message","green"],[90.4,"message","green"],[92.8,"cloud","green"],[95.8,"flag","red"],[99.4,"flag","red"],[101.8,"cloud","red"],[104.8,"heart","red"],[111.8,"heart","red"],[113.8,"cloud","gold"],[118.8,"tree","gold"],[124,"tree","gold"]],photos:[{path:"/assets/panda.jpg",width:720,height:540,peek:{path:"/assets/panda-peek.png",width:400,height:330},reveal:[21,24,28.5,32]},{path:"/assets/winter.jpg",width:720,height:540,reveal:[46,49,53,57.5]},{path:"/assets/night.jpg",width:720,height:540,reveal:[35,38,42.5,46]}],hidePhotos:[67,70.7],showPhotos:[114.3,118.8]}),At}var ho=Xs();const ce=bt(ho);var Et,ms;function co(){return ms||(ms=1,Et={圣诞快乐:["000000000600000fe07803e000000003e0","3ffffffe0f3fefffe07803e000001fffe0","3ffffffe0fbfefffe07803e0003ffffff0","3ffffffe0fbfefffe07803e0003ffffff0","3ffffffe07dfeffe007803e0003ffffff0","07f001fc07c3e01e0078ffffe03ffff800","03f803f80303c01e007affffe03e000000","01fc07f00007c01e07feffffe03e000000","00fe1fe00007801e07ffffffe07e07c000","007fffc03f8f8f1e07ff83e3e07e07c000","003fff003f8f0f1e077f83e3e07c07c000","001ffe003f9f0f1fe77bc3e3e07c07c000","01fffff83f9fef1fe77bc3e3e07c07c000","3fffffff8f9fef1fe77b03e3e07ffffffc","7fff3fff879fef1fef7803e3e0fffffffc","7ff807ff079fef1e0e7803c3e0fffffffc","3fc1e07f0781ef1e0e7bfffff8fffffffc","3c01e0000789ef1e007bfffff80007e000","0001e00007bdef1e007bfffff80607c180","0001e00007bdef1e007bfffff80787c3c0","0ffffffe079fef1e007807f0000fc7c7c0","0ffffffe07bfcfffe07807f8001f87c7e0","0ffffffe07efcfffe0780ff8001f87c3f0","0ffffffe07efcfffe0780ffc003f07c1f0","0003f00007e7cfffe0781f3e007e07c1f8","0001e00007efc00000783f3f00fe07c0fc","0001e0000feff00000787e1f80fc07c0fc","0001e0000fdffc000078fc1fc1f80fc07e","7fffffff8fbffffff07bfc0ff9f1ffc03e","7fffffff877e7fffe07bf807f8f1ffc038","7fffffff867c1fffe07bf003f021ff8010","7fffffff803807ffe079c000f000ff8000","0000000000180000007880006000fe0000"],"星光落肩，温暖朝夕":["000000000000000000000000000000000000000001f00000","00000000000000000fe000000007e007e00000000ff80000","00000000000000000fe000000007e007e000000007f80000","03ffffffffe000000fe000000007e007e000000007f80000","03ffffffffe000800fe002003ffffffffffc07fffffffff8","03ffffffffe001c00fe007803ffffffffffc07fffffffff8","03ffffffffe007e00fe007c03ffffffffffc07fffffffff8","03ffffffffe00ff00fe00ff03ffffffffffc07fffffffff8","03f000000fe00ff80fe01ff03ffffffffffc07fffffffff8","03f000000fe007fc0fe03ff00007e007e00007f0000003f8","03ffffffffe003fe0fe07fe00207e7c7e00007f0000003f8","03ffffffffe001ff0fe0ffc00707e7e7e00007f0000003f8","03ffffffffe000ff8fe1ff800fc7efc0000007fffffffff8","03ffffffffe000ff8fe3ff001fe00fffffe007fffffffff8","03f000000fe0007f8fe1fe000ff01fffffe007fffffffff8","03f000000fe0003e0fe0fc0007f83fffffe007fffffffff8","03ffffffffe0001c0fe0780003f87fffffe007fffffffff8","03ffffffffe000080fe0100001f0ffffffe007f000000000","03ffffffffe000000fe0000000e0ff801fc007f000000000","03ffffffffe07ffffffffffe0841ffc07f8007f000000000","03ffffffffe07ffffffffffe1c03ffe0ff0007f7fffffff0","00f803f800007ffffffffffe3f07fffbfe0007f7fffffff0","01fc03f800007ffffffffffe7f87e7fffc0007f7fffffff0","01fc03f800007ffffffffffe7fc381fff80007f7fffffff0","03fc03f800007ffffffffffe1fe100fff00007f7fffffff0","03fffffffff83ffffffffffc0fe007fffc0007f7f00007f0","07fffffffff80007f03f800007c03fffffc007f7f00007f0","07fffffffff80007f03f80000383fffffffe07f7f00007f0","0ffffffffff80007f03f8000010ffff1fffe07e7fffffff0","1ffffffffff80007f03f80c0000fff803ffe07e7fffffff0","1fc003f80000000ff03f80f80107fe0007fc0fe7fffffff0","3f8003f80000000ff03f80fe03c7fffffffc0fe7fffffff0","7f8003f80000000fe03f80fe03f3ffffffec0fe7f00007f0","7ffffffffff0001fe03f80fe07f0ffffffc00fe7f00007f0","1efffffffff0003fe03f80fe07f0ffffffc00fe7f00007f0","0cfffffffff0003fc03f80fe07e0ffffffc01fe7fffffff0","00fffffffff0007fc03f81fc0fe0fc0007c01fc7fffffff0","00ffffffffe000ffc03f81fc0fc0fc0007c01fc7fffffff0","000003f8000001ff803f81fc1fc0fc0007c03fc7fffffff0","000003f8000007ff003fc3fc1fc0fc0007c03f87f00007f0","000003f800001ffe003ffffc3f80ffffffc03f87f00007f0","3ffffffffffe7ffe003ffff83f80ffffffc07f87f0000ff0","3ffffffffffe3ffc001ffff87f00ffffffc07f07f007fff0","3ffffffffffe1ff0001ffff07f00ffffffc03f07f003ffe0","3ffffffffffe0fe0000ffff07f00ffffffc01e07f003ffe0","3ffffffffffe0f800003ffc01e00fc0007c00e07f003ffc0","0000000000000600000000000600fc0007c00407f001ff00","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000","0000000000000000000000f8003f0000000000001c000000","0600000000000000000ffff8003f0000000000003fc00000","0f00ffffffe000007ffffff8003f003ffff800003fc00000","1f80ffffffe01fff3ffffffc7fffff3ffff800007f800000","3fe0ffffffe01fff3ffffffc7fffff3ffff800007f800000","1ff0ffffffe01fff3fffff807fffff3ffff80000ff000000","0ff8ffffffe01fff3ff001807fffff3ffff80001ff000000","07f8f80007e01fff010181f07fffff3ffff80001fe000000","03f0f80007e01fff0f8fc3f03fffff3f81f80003fffffff8","01e0f80007e01f1f0f87c3f0003f003f81f80007fffffff8","0040ffffffe01f1f0fc7c7e0003f003f81f8000ffffffff8","0000ffffffe01f1f07c7e7e01ffffe3f81f8000ffffffff8","0000ffffffe01f1f3ffffffc1ffffe3f81f8001ffffffff8","0800ffffffe01f1f3ffffffc1ffffe3ffff8003ffffffff8","1c00ffffffe01f1f3ffffffc1ffffe3ffff8007ffffffff0","3f00f80007e01f1f3ffffffc1ffffe3ffff800ff80000ff0","7f80f80007e01f1f3ffffffc1f003e3ffff801ff00001ff0","7fc0ffffffe01f1f01f800001f003e3ffff803ff00001fe0","3fe0ffffffe01fff01f800001f003e3f81f80ffe10003fe0","1ff0ffffffe01fff7ffffffe1ffffe3f81f81ffc38003fc0","0fe0ffffffe01fff7ffffffe1ffffe3f81f83ff87c007fc0","07c0ffffffe01fff7ffffffe1ffffe3f81f83ff0ff007f80","0380000000001fff7ffffffe1ffffe3f81f81fe1ff80ff80","0100000000001fff7ffffffe1f803e3f81f80f81ffc1ff00","0000000000001f1f03f000001f003e3f81f80700ffe3fe00","0003fffffff81f1f03f000001f003e3f81f802003ff7fe00","0603fffffff81f1f03f000001ffffe3ffff800001ffffc00","0783fffffff81f1f07fffff01ffffe3ffff800000ffff800","07e3fffffff81f1f07fffff01ffffe3ffff8000007fff000","07e3fffffff81f1f07fffff01ffffe3ffff8000003ffe000","0fe3e1e1e1f81f1f0ffffff01ffffe3ffff8000001ffc000","0fc3e1e1e1f81f1f0ffffff0003f003ffff8000003ff8000","0fc3e1e1e1f81f1f1ff803f0003f003f01f8000007ff0000","0fc3e1e1e1f81f1f1ffc07e03fffff3f01f800001ffe0000","1fc3e1e1e1f81f1f3ffe0fe03fffff7f01f800007ffc0000","1fc3e1e1e1f81fff7f7f1fc03fffff7f01f80001fff80000","1f83e1e1e1f81fffff3fbf803fffff7f01f80007ffe00000","1f83e1e1e1f81ffffe1fff803fffff7e01f8003fffc00000","1f83e1e1e1f81ffffe0fff003ffffffe01f800ffff800000","3fbffffffffe1ffffc0ffe00003f01fe03f807fffe000000","3fbffffffffe1ffff87fffc0003f03fc7ff807fff8000000","3f3ffffffffe1f03fbfffffe003f03fc7ff807ffe0000000","3f3ffffffffe1f01fffffffe003f03f87ff803ff80000000","7f3ffffffffe0001e7ff1ffc003f01f87ff801fe00000000","3f00000000000001c7fc07fc003f00f07ff000f800000000","020000000000000083f001f8003f00703f80004000000000","000000000000000083800038003f00200000000000000000","000000000000000000000000000000000000000000000000"]}),Et}var uo=co();const po=bt(uo);var zt,gs;function mo(){if(gs)return zt;gs=1;const i=Xs(),e=i.shots[i.shots.length-1][0],t=i.playbackRate/1e3,s=(h,d=0,w=1)=>Math.min(w,Math.max(d,h)),o=(h,d,w)=>h+(d-h)*w,a=h=>{const d=s(h);return d*d*(3-2*d)},f=(h,d,w)=>a((h-d)/(w-d));function n(h){const d=s(h,0,e),w=i.shots.findIndex(T=>T[0]>d),_=w<0?i.shots.length-1:w-1,P=i.shots[_],A=i.shots[_+1]||P,O=P===A?0:f(d,P[0],A[0]),B=i.themes[P[2]].map((T,I)=>o(T,i.themes[A[2]][I],O)),y=i.captions.find(T=>d>=T.start&&d<T.end);let C=0;if(y){const T=Math.min(.6,(y.end-y.start)/2);C=f(d,y.start,y.start+T)*(1-f(d,y.end-T,y.end))}return{from:P[1],to:A[1],amount:O,color:B,caption:y?y.text:"",captionOpacity:C,photoVisibility:1-f(d,...i.hidePhotos)+f(d,...i.showPhotos)}}function l(h,d){if(!d)return 0;const[w,_,P,A]=d;return f(h,w,_)*(1-f(h,P,A))}class u{constructor(){this.state="idle",this.time=0,this.anchor=0}tick(d){return this.state==="playing"&&(this.time=s((d-this.anchor)*t,0,e),this.time===e&&(this.state="finished")),this.time}pause(d){this.tick(d),this.state==="playing"&&(this.state="paused")}seek(d,w){this.time=s(d,0,e),this.anchor=w-this.time/t,this.time===e?this.state="finished":this.state==="finished"&&(this.state="paused")}toggle(d){if(this.state==="playing"){this.pause(d);return}this.state==="finished"&&(this.time=0),this.anchor=d-this.time/t,this.state="playing"}}const r=3.4;function c(h,d,w){return d?w?{reveal:1,lighting:1,flash:0}:{reveal:s(h/2),lighting:s((h-2)/(r-2)),flash:f(h,r-.05,r+.03)*(1-f(h,r+.03,r+.5))}:{reveal:0,lighting:0,flash:0}}function v(h,d=.7,w=1.6){if(h<d){const _=d-h;return d-_/(2.6+_*3.2)}if(h>w){const _=h-w;return w+_/(2.6+_*3.2)}return h}function b(h){return Math.atan2(Math.sin(h),Math.cos(h))}function x(h,d,w=!1){if(d<=0)return!!(h.resetting||Math.abs(h.orbitVelocity||0)>.015||h.zoom<.7||h.zoom>1.6||Math.abs(h.zoomVelocity||0)>.005);if(w)return h.resetting&&(h.orbitAngle=0,h.zoom=1,h.resetting=!1),h.orbitVelocity=0,h.zoomVelocity=0,h.zoom=s(h.zoom,.7,1.6),!1;const _=Math.min(d,.05);let P=!1;if(h.resetting){const A=-56*h.orbitAngle-15*(h.orbitVelocity||0);h.orbitVelocity=(h.orbitVelocity||0)+A*_,h.orbitAngle=b(h.orbitAngle+h.orbitVelocity*_);const B=-64*(h.zoom-1)-16*(h.zoomVelocity||0);return h.zoomVelocity=(h.zoomVelocity||0)+B*_,h.zoom+=h.zoomVelocity*_,Math.abs(h.orbitAngle)<.0015&&Math.abs(h.orbitVelocity)<.008&&Math.abs(h.zoom-1)<.0015&&Math.abs(h.zoomVelocity)<.008?(h.orbitAngle=0,h.orbitVelocity=0,h.zoom=1,h.zoomVelocity=0,h.resetting=!1):P=!0,P}if(!h.draggingOrbit&&Math.abs(h.orbitVelocity||0)>.015&&(h.orbitAngle=b(h.orbitAngle+h.orbitVelocity*_),h.orbitVelocity*=Math.exp(-_*5.2),Math.abs(h.orbitVelocity)<=.015?h.orbitVelocity=0:P=!0),!h.pinching){const A=s(h.zoom,.7,1.6),O=h.zoom-A;if(Math.abs(O)>.001||Math.abs(h.zoomVelocity||0)>.005){const B=-90*O-18*(h.zoomVelocity||0);h.zoomVelocity=(h.zoomVelocity||0)+B*_,h.zoom+=h.zoomVelocity*_,Math.abs(h.zoom-A)<.0015&&Math.abs(h.zoomVelocity)<.008?(h.zoom=A,h.zoomVelocity=0):P=!0}}return P}class M{constructor(){this.frameMs=16.7,this.badFrames=0,this.goodFrames=0,this.slow=!1,this.lockedUntil=0}sample(d,w){return d<=0||d>=400?this.slow:(this.frameMs=this.frameMs*.94+d*.06,this.slow?w>=this.lockedUntil&&(this.goodFrames=this.frameMs<18.5?this.goodFrames+1:0,this.goodFrames>=90&&(this.slow=!1,this.goodFrames=0,this.badFrames=0)):(this.badFrames=this.frameMs>24?this.badFrames+1:0,this.badFrames>=30&&(this.slow=!0,this.badFrames=0,this.goodFrames=0,this.lockedUntil=w+6e3)),this.slow)}}function m(h){const d=Math.round(s(h,0,e)/i.playbackRate),w=String(Math.floor(d/60)).padStart(2,"0"),_=String(d%60).padStart(2,"0"),P=h/e;let A="";return P>=.59&&P<=.67?A="金色祝福":P>=.82&&P<=.91&&(A="片尾心跳"),A?`${w}:${_} · ${A}`:`${w}:${_}`}function E(h,d,w){var A;const _=h.pendingTap;if(_){if(clearTimeout(_.timer),h.pendingTap=null,Math.hypot(_.x-d,_.y-w)<32){h.reduced||(A=h.data)!=null&&A.reduced?(h.orbitAngle=0,h.orbitVelocity=0,h.renderer.zoom=1,h.zoomVelocity=0,h.viewResetting=!1):h.viewResetting=!0,h.render();return}_.fire()}const P=()=>{h.pendingTap=null,!(!h.renderer||h.hidden||h.reduced||h.data.reduced)&&(h.renderer.launch(d,w,h.frameMs>20),h.effectUntil=Date.now()+4e3,h.render())};h.pendingTap={x:d,y:w,fire:P,timer:setTimeout(P,250)}}function L(h){var d;clearTimeout((d=h.pendingTap)==null?void 0:d.timer),h.pendingTap=null,h.effectUntil=0}return zt={openingAt:c,starTime:r,tapScene:E,cancelTap:L,duration:e,clamp:s,mix:o,ramp:f,sample:n,photoFocus:l,Playback:u,rubberZoom:v,wrapAngle:b,stepViewMotion:x,QualityGuard:M,seekLabel:m},zt}var go=mo();const vo=bt(go);var Dt,vs;function _o(){if(vs)return Dt;vs=1;const i={gate:.085,attack:[.025,.065,.04],release:[.32,.24,.18],bassSize:.22,midHue:.22,trebleSnow:.65};class e{constructor(){this.level=[0,0,0],this.phase=0}update(n,l){for(let u=0;u<3;u++){const r=Math.max(0,(n[u]-i.gate)/(1-i.gate)),c=r>this.level[u]?i.attack[u]:i.release[u];this.level[u]+=(r-this.level[u])*(1-Math.exp(-l/c))}this.phase=(this.phase+l*this.level[2]*9)%(Math.PI*2)}}function t(f){return[Math.exp(-6*(f*1.6%1)),.4+.22*Math.sin(f*2.1),Math.exp(-7*((f*3.2+.5)%1))*.72]}class s{constructor(n){var l;this.ctx=n,this.analyser=(l=n.createAnalyser)==null?void 0:l.call(n),this.bands=[0,0,0],this.analyser&&(this.analyser.fftSize=1024,this.analyser.smoothingTimeConstant=.55,this.bins=new Uint8Array(this.analyser.frequencyBinCount))}sample(n){if(!this.analyser){if(!this.clip)return[0,0,0];const r=this.pcm||(this.pcm=this.clip.getChannelData(0)),c=Math.floor(n*this.clip.sampleRate)%r.length,v=1-Math.exp(-2*Math.PI*220/this.clip.sampleRate),b=1-Math.exp(-2*Math.PI*2e3/this.clip.sampleRate);let x=0,M=0;this.bands.fill(0);for(let m=0;m<1024;m++){const E=r[(c+m)%r.length];x+=v*(E-x),M+=b*(E-M),this.bands[0]+=x*x,this.bands[1]+=(M-x)**2,this.bands[2]+=(E-M)**2}for(let m=0;m<3;m++)this.bands[m]=Math.min(1,4*Math.sqrt(this.bands[m]/1024));return this.bands}this.analyser.getByteFrequencyData(this.bins);const l=this.ctx.sampleRate/this.analyser.fftSize,u=[40,220,2e3,9500];for(let r=0;r<3;r++){const c=Math.max(1,Math.ceil(u[r]/l)),v=Math.min(this.bins.length,Math.ceil(u[r+1]/l));let b=0;for(let x=c;x<v;x++)b+=(this.bins[x]/255)**2;this.bands[r]=Math.sqrt(b/Math.max(1,v-c))}return this.bands}sync(n,l,u=!1){var c;if(this.output&&(this.output.gain.value=u?0:1),!this.clip)return;if(!n){this.stopSource();return}if(this.source)return;const r=this.ctx.createBufferSource();r.buffer=this.clip,r.loop=!0,this.output||(this.output=this.ctx.createGain(),this.output.gain.value=u?0:1,this.output.connect(this.ctx.destination),(c=this.analyser)==null||c.connect(this.output)),r.connect(this.analyser||this.output),r.start(0,l%this.clip.duration),this.source=r}stopSource(){this.source&&(this.source.stop(),this.source.disconnect(),this.source=null)}close(){var n;this.stopSource(),this.stream&&this.stream.getTracks().forEach(l=>l.stop()),this.mic&&this.mic.disconnect(),(n=this.analyser)==null||n.disconnect(),this.ctx.close&&this.ctx.close()}}function o(f,n){var l,u,r;if(!f.data.muted)try{const c=f.bell||(f.bell=n());(r=(u=(l=c.resume)==null?void 0:l.call(c))==null?void 0:u.catch)==null||r.call(u,()=>{}),[523.25,659.25,783.99,1046.5].forEach((v,b)=>{const x=c.currentTime+.24*b,M=c.createOscillator(),m=c.createGain();M.frequency.value=v,m.gain.setValueAtTime(0,x),m.gain.linearRampToValueAtTime(.054,x+.022),m.gain.exponentialRampToValueAtTime(1e-4,x+1.65),M.connect(m),m.connect(c.destination),M.start(x),M.stop(x+1.7)})}catch{a(f)}}function a(f){var n,l,u,r;(r=(u=(l=(n=f.bell)==null?void 0:n.close)==null?void 0:l.call(n))==null?void 0:u.catch)==null||r.call(u,()=>{}),f.bell=null}return Dt={ring:o,stopBell:a,tuning:i,Rhythm:e,demoBands:t,AudioInput:s},Dt}var yo=_o();const bo=bt(yo),{openingAt:wo,starTime:st,duration:ue,clamp:oe,mix:te,ramp:pe,sample:Ks,photoFocus:xo,Playback:Mo,QualityGuard:To,seekLabel:So,wrapAngle:Ta}=vo,{ring:Po,stopBell:He,tuning:kt,Rhythm:Qt,demoBands:Co,AudioInput:Ro}=bo,Be=Math.PI*2,de=22e3;function Zs(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Ao(i,e=Math.PI/2){return Array.from({length:10},(t,s)=>{const o=e+Be*s/10,a=i*(s%2===0?1:.382);return[a*Math.cos(o),a*Math.sin(o)]})}function Qs(i,e,t){let s=!1;for(let o=0,a=t.length-1;o<t.length;a=o++){const[f,n]=t[o],[l,u]=t[a];n>e!=u>e&&i<(l-f)*(e-n)/(u-n)+f&&(s=!s)}return s}function Eo(i,e,t){let s,o;do s=(i()*2-1)*t,o=(i()*2-1)*t;while(!Qs(s,o,e));return[s,o]}function dt(i,e=!1,t=0){const s=Math.PI/2+Be*((e?6.2:6)*i+t),o=2.62*Math.pow(1-i,.94)+.05;return[o*Math.cos(s),-2.78+5.72*i,o*Math.sin(s)]}function wt(i,e){const t=Zs(i),s=new Float32Array(de*4);for(let o=0;o<de;o++){const a=e(t,o);s[o*4]=a[0],s[o*4+1]=a[1],s[o*4+2]=a[2],s[o*4+3]=a[3]}return s}function _s(i=!1){return wt(i?614:604,(e,t)=>{const s=t/de;if(s<.032){const v=.21*Math.sqrt(e()),b=e()*Be;return[v*Math.cos(b),-2.73-e()*.52,v*Math.sin(b),i?6:0]}if(s<(i?.12:.075)){const v=e()*Be,b=3.35*Math.pow(e(),.58);return[b*Math.cos(v),-3.02-.18*e(),b*Math.sin(v),13]}if(s<(i?.29:.22)){const v=e(),[b,x,M]=dt(v,i,t%2?.5:0),m=e()<.18?.24:.09;return[b+(e()-.5)*m,x+(e()-.5)*m,M+(e()-.5)*m,10]}const o=1-Math.pow(e(),.7),a=e()*Be,f=1-.16*(o*7%1),n=.88+.12*Math.cos(12*a+22*o),l=e()<.8?.62+.38*Math.sqrt(e()):Math.sqrt(e()),u=(2.34*(1-o)+.05)*f*n*l,r=e(),c=r<.028?7:r<.068?8:r<.112?9:6;return[u*Math.cos(a),-2.79+5.38*o+(e()-.5)*.15,u*Math.sin(a),c]})}function zo(){return wt(771,i=>{const e=i()*Be,t=2*i()-1,s=Math.pow(i(),.34),o=s*Math.sqrt(1-t*t),a=i()>.9?1.35:1;return[3.6*o*Math.cos(e)*a,t*s*3.1*a,3.2*o*Math.sin(e)*a,i()>.88?1:0]})}function Do(){const e=[[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]].map(([t,s,o],a)=>({x:t,y:s,radius:o,outline:Ao(o,a===0?Math.PI/2:Math.atan2(s-5,5-t))}));return wt(1437,(t,s)=>{const o=s<de*.14,a=o?e[t()<.69?0:1+Math.floor(t()*4)]:null,f=a?Eo(t,a.outline,a.radius):null,n=a?a.x+f[0]:t()*30,l=a?a.y-f[1]:t()*20,u=o||e.some(c=>Math.abs(n-c.x)<=c.radius&&Math.abs(l-c.y)<=c.radius&&Qs(n-c.x,c.y-l,c.outline)),r=.18*Math.sin(n*.33)*(n/30);return[(n-15)*.18,(10-l)*.18+r,.12*Math.sin(n*.34),u?3:4]})}function ko(i){const e=[];return i.forEach((t,s)=>{for(let o=0;o<t.length;o++){const a=parseInt(t[o],16);for(let f=0;f<4;f++)a&8>>f&&e.push([o*4+f,s])}}),e}function ys(i,e,t){const s=ko(po[i]);let o=1/0,a=-1/0,f=1/0,n=-1/0;s.forEach(([c,v])=>{o=Math.min(c,o),a=Math.max(c,a),f=Math.min(v,f),n=Math.max(v,n)});const l=Math.min(4.9/Math.max(1,a-o),e/Math.max(1,n-f)),u=(a+o)/2,r=(n+f)/2;return wt(t,c=>{const[v,b]=s[Math.floor(c()*s.length)];return[(v-u)*l+(c()-.5)*.024,(r-b)*l+(c()-.5)*.024,(c()-.5)*.07,5]})}const Uo=`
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
`,Fo=`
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
`,Oo=`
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
`,Lo=`
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.004) discard;
    float glow = exp(-2.6 * r2) * (1.0 - smoothstep(0.55, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`;class Io{constructor(){this.figures={tree:_s(!1),purpleTree:_s(!0),cloud:zo(),title:ys("星光落肩，温暖朝夕",2.45,85),message:ys("圣诞快乐",1.45,107),flag:Do()};const e=Zs(13921),t=new Float32Array(de*2),s=new Uint16Array(de);for(let r=0;r<de;r++)t[r*2]=e(),t[r*2+1]=e(),s[r]=r;for(let r=de-1;r>0;r--){const c=Math.floor(e()*(r+1)),v=s[r];s[r]=s[c],s[c]=v}this.buffers={};for(const[r,c]of Object.entries(this.figures))this.buffers[r]=new j(c,4);const o=new ve;o.setAttribute("position",new j(new Float32Array(de*3),3)),o.setAttribute("a_from",this.buffers.tree),o.setAttribute("a_to",this.buffers.tree),o.setAttribute("a_violetFrom",this.buffers.purpleTree),o.setAttribute("a_violetTo",this.buffers.purpleTree),o.setAttribute("a_cloud",this.buffers.cloud),o.setAttribute("a_seed",new j(t,2)),o.setIndex(new j(s,1)),o.boundingSphere=new tt(new D(0,0,0),20),this.uniforms={u_turn:{value:new V(0,0)},u_color:{value:new G(1,.72,.38)},u_mix:{value:0},u_scatter:{value:0},u_phase:{value:0},u_pixel:{value:1},u_festive:{value:0},u_purple:{value:1},u_cyber:{value:0},u_grow:{value:1},u_visibility:{value:1},u_bloom:{value:.8},u_focusDist:{value:10.5},u_audio:{value:new Si(0,0,0,0)},u_burst:{value:new D(0,0,1)}},this.material=new ee({vertexShader:Uo,fragmentShader:Fo,uniforms:this.uniforms,transparent:!0,depthWrite:!1,blending:ne}),this.points=new Ie(o,this.material),this.points.frustumCulled=!1,this.currentFrom="tree",this.currentTo="tree";const a=2400,f=new Float32Array(a*4),n=new Float32Array(a*4),l=new Float32Array(a*2);for(let r=0;r<a;r++){const c=s[r];f.set(this.figures.tree.subarray(c*4,c*4+4),r*4),n.set(this.figures.purpleTree.subarray(c*4,c*4+4),r*4),l[r*2]=t[c*2],l[r*2+1]=t[c*2+1]}const u=new ve;u.setAttribute("position",new j(new Float32Array(a*3),3)),u.setAttribute("a_tree",new j(f,4)),u.setAttribute("a_violet",new j(n,4)),u.setAttribute("a_seed",new j(l,2)),u.boundingSphere=new tt(new D(0,-5,0),16),this.reflectionUniforms={u_turn:{value:0},u_phase:{value:0},u_pixel:{value:1},u_purple:{value:1},u_cyber:{value:0},u_grow:{value:1},u_opacity:{value:1}},this.reflectionMaterial=new ee({vertexShader:Oo,fragmentShader:Lo,uniforms:this.reflectionUniforms,transparent:!0,depthWrite:!1,blending:ne}),this.reflectionPoints=new Ie(u,this.reflectionMaterial),this.reflectionPoints.frustumCulled=!1}setShapes(e,t){const s=this.buffers[e]?e:"cloud",o=this.buffers[t]?t:"cloud";s!==this.currentFrom&&(this.points.geometry.setAttribute("a_from",this.buffers[s]),this.points.geometry.setAttribute("a_violetFrom",this.buffers[s==="tree"?"purpleTree":s]),this.currentFrom=s),o!==this.currentTo&&(this.points.geometry.setAttribute("a_to",this.buffers[o]),this.points.geometry.setAttribute("a_violetTo",this.buffers[o==="tree"?"purpleTree":o]),this.currentTo=o)}setDensity(e){const t=Math.max(1e3,Math.round(de*e));this.points.geometry.setDrawRange(0,t)}dispose(){this.points.geometry.dispose(),this.material.dispose(),this.reflectionPoints.geometry.dispose(),this.reflectionMaterial.dispose()}}function No(i=.46,e=.18,t=.15,s=5){const o=[],a=[0,0,t],f=[0,0,-t],n=[],l=s*2;for(let r=0;r<l;r++){const c=Math.PI/2+Math.PI*2*r/l,v=r%2===0?i:e;n.push([v*Math.cos(c),v*Math.sin(c),0])}for(let r=0;r<l;r++){const c=n[r],v=n[(r+1)%l];o.push(...a,...c,...v),o.push(...f,...v,...c)}const u=new ve;return u.setAttribute("position",new jt(o,3)),u.computeVertexNormals(),u}function Bo(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),s=256/2,o=t.createRadialGradient(s,s,0,s,s,s);o.addColorStop(0,"rgba(255,255,255,0.95)"),o.addColorStop(.18,"rgba(235,244,255,0.55)"),o.addColorStop(.5,"rgba(180,210,255,0.12)"),o.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=o,t.fillRect(0,0,256,256);const a=(n,l,u)=>{t.save(),t.translate(s,s),t.rotate(n);const r=t.createLinearGradient(-l,0,l,0);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,0.92)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(-l,-u/2,l*2,u),t.restore()};a(0,s*.96,3.2),a(Math.PI/2,s*.96,3.2),a(Math.PI/4,s*.56,1.8),a(-Math.PI/4,s*.56,1.8);const f=new ot(e);return f.needsUpdate=!0,f}function Vo(){const t=document.createElement("canvas");t.width=1024,t.height=192;const s=t.getContext("2d");s.clearRect(0,0,1024,192),s.font='italic 600 96px Georgia, "Times New Roman", "Songti SC", serif',s.textAlign="center",s.textBaseline="middle",s.shadowColor="rgba(200, 225, 255, 0.72)",s.shadowBlur=16,s.fillStyle="#f6f9ff",s.fillText("Merry Christmas",1024/2,192/2+4);const o=new ot(t);return o.colorSpace=yt,o.needsUpdate=!0,o}const jo=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,Go=`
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
`,bs=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ws=`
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
`,Ho=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Yo=`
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
`,qo=[[.1,.4,0],[.14,2.2,1],[.18,4.1,2],[.24,1.1,1],[.28,3,0],[.32,5.2,2],[.38,.3,2],[.43,2.4,0],[.47,4.4,1],[.52,1.4,0],[.57,3.5,1],[.61,5.5,2],[.66,.7,1],[.71,2.7,2],[.75,4.8,0],[.8,1.7,1],[.85,3.9,0],[.9,5.8,1]],xs=[new G("#e62e3d"),new G("#f7c948"),new G("#38a8ff")];class Wo{constructor(){this.group=new _e,this.flareTex=Bo(),this.merryTex=Vo(),this.starGroup=new _e,this.starUniforms={u_coreColor:{value:new G("#f8fbff")},u_rimColor:{value:new G("#b8d6ff")},u_opacity:{value:1},u_flash:{value:0}};const e=No(.45,.17,.14,5),t=new ee({vertexShader:jo,fragmentShader:Go,uniforms:this.starUniforms,transparent:!0,depthWrite:!1,blending:ne,side:Ct});this.starMesh=new se(e,t),this.starGroup.add(this.starMesh);const s=new Pi({map:this.flareTex,color:new G("#eef6ff"),transparent:!0,opacity:.75,depthWrite:!1,blending:ne});this.flareSprite=new Ci(s),this.flareSprite.scale.set(2.3,2.3,1),this.starGroup.add(this.flareSprite),this.group.add(this.starGroup),this.ribbonGroup=new _e,this.ribbonUniforms={u_colorA:{value:new G("#dceeff")},u_colorB:{value:new G("#ffffff")},u_time:{value:0},u_lighting:{value:1},u_opacity:{value:1}};const o=new ee({vertexShader:bs,fragmentShader:ws,uniforms:this.ribbonUniforms,transparent:!0,depthWrite:!1,blending:ne,side:Ct}),a={...this.ribbonUniforms,u_opacity:{value:.24}};this.reflRibbonUniforms=a;const f=new ee({vertexShader:bs,fragmentShader:ws,uniforms:a,transparent:!0,depthWrite:!1,blending:ne,side:Ct}),n=[],l=[],u=220;for(let r=0;r<=u;r++){const[c,v,b]=dt(r/u,!0,0);n.push(new D(c,v,b));const x=Math.max(0,v+3.14);l.push(new D(c,-3.14-x*.62,b))}this.mainRibbon=new se(new ls(new hs(n),220,.011,6,!1),o),this.reflRibbon=new se(new ls(new hs(l),160,.012,5,!1),f),this.ribbonGroup.add(this.mainRibbon,this.reflRibbon),this.baublesGroup=new _e,this.baubleGeo=new Hs(.088,12,10),this.baubles=qo.map(([r,c,v])=>{const b=new Gt({color:xs[v],roughness:.22,metalness:.55,emissive:xs[v],emissiveIntensity:.35,transparent:!0,opacity:0}),x=new se(this.baubleGeo,b),M=2.24*(1-r)+.08;return x.position.set(M*Math.cos(c),-2.68+5.25*r,M*Math.sin(c)),this.baublesGroup.add(x),{mesh:x,mat:b,level:r}}),this.ribbonGroup.add(this.baublesGroup),this.group.add(this.ribbonGroup),this.merryUniforms={u_map:{value:this.merryTex},u_reveal:{value:0},u_opacity:{value:0}},this.merryMesh=new se(new ct(3.4,.64),new ee({vertexShader:Ho,fragmentShader:Yo,uniforms:this.merryUniforms,transparent:!0,depthWrite:!1,blending:ne})),this.merryMesh.position.set(0,-2.42,2.38),this.group.add(this.merryMesh)}update({timeSec:e,seconds:t,spinAngle:s,theme:o,grow:a,opened:f,flash:n,treeWeight:l,visibility:u,bass:r,bloom:c,storyMode:v}){const[b,x,M]=o,m=new G(1*b+.96*x+.8*M,.94*b+.97*x+.99*M,.78*b+1*x+1*M),E=new G(1*b+.78*x+.62*M,.8*b+.86*x+.94*M,.46*b+1*x+1*M);this.starUniforms.u_coreColor.value.copy(m),this.starUniforms.u_rimColor.value.copy(E),this.starUniforms.u_flash.value=n;const[L,h,d]=dt(0,!0,0);if(!f)this.starGroup.position.set(L,h+Math.sin(e*2.2)*.05,d);else if(a<.995){const[y,C,T]=dt(a,!0,0),I=Math.cos(s),R=Math.sin(s);this.starGroup.position.set(y*I+T*R,C,-y*R+T*I)}else this.starGroup.position.set(0,2.96,0);const w=l*u,_=f?1:.68+.32*Math.sin(e*2.5);this.starUniforms.u_opacity.value=w*_,this.starMesh.rotation.y=e*(a<.995&&f?3.2:.75),this.starMesh.rotation.z=Math.sin(e*.85)*.06;const P=(f&&a<.995?.72:1)*(1+.07*r+.34*n);this.starMesh.scale.setScalar(P),this.flareSprite.material.color.copy(E),this.flareSprite.material.opacity=w*_*(.42+.48*n+.14*r)*Math.min(1.15,c*.55+.4);const A=(1.85+1.45*n+.25*r)*(.85+.16*c);this.flareSprite.scale.set(A,A,1),this.starGroup.visible=w>.01,this.ribbonGroup.rotation.y=s,this.ribbonUniforms.u_time.value=e,this.ribbonUniforms.u_lighting.value=f?a:0,this.ribbonUniforms.u_opacity.value=l*u,this.ribbonUniforms.u_colorA.value.setRGB(1*b+.82*x+.58*M,.88*b+.9*x+.96*M,.66*b+1*x+1*M),this.ribbonUniforms.u_colorB.value.setRGB(1,.99,1),this.reflRibbonUniforms.u_time.value=e,this.reflRibbonUniforms.u_lighting.value=f?a:0,this.reflRibbonUniforms.u_opacity.value=l*u*.26,this.reflRibbonUniforms.u_colorA.value.copy(this.ribbonUniforms.u_colorA.value),this.reflRibbonUniforms.u_colorB.value.copy(this.ribbonUniforms.u_colorB.value);for(const y of this.baubles){const C=f?pe(a,y.level*.84,y.level*.84+.12):0,T=C*l*u;y.mesh.visible=T>.02,y.mat.opacity=T,y.mesh.scale.setScalar(.5+.5*C)}this.ribbonGroup.visible=f&&l*u>.01&&a>.002;const O=f?v?oe((t-3.5)/1.45,0,1):1:0,B=l*u*(f?.92:0);this.merryUniforms.u_reveal.value=O,this.merryUniforms.u_opacity.value=B,this.merryMesh.visible=O>.01&&B>.01}dispose(){this.starMesh.geometry.dispose(),this.starMesh.material.dispose(),this.flareSprite.material.dispose(),this.flareTex.dispose(),this.merryTex.dispose(),this.merryMesh.geometry.dispose(),this.merryMesh.material.dispose(),this.mainRibbon.geometry.dispose(),this.mainRibbon.material.dispose(),this.reflRibbon.geometry.dispose(),this.reflRibbon.material.dispose(),this.baubleGeo.dispose(),this.baubles.forEach(e=>e.mat.dispose())}}const Ht=260,$s=1200,Xo=940,De=Ht+$s+Xo,Ut=1600,Ft=1e3,Ko=`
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
    v_alpha = fade * (a_layer > 1.5 ? (0.76 + 0.22 * a_seed.w) : a_layer > 0.5 ? (0.72 + 0.26 * a_seed.w) : (0.44 + 0.32 * a_seed.w));

    float baseSize = a_layer > 1.5 ? (8.8 + 5.8 * a_seed.w)
                   : a_layer > 0.5 ? (3.4 + 2.6 * a_seed.w)
                   : (1.8 + 1.5 * a_seed.w);
    gl_PointSize = min(baseSize * (10.8 / max(1.8, -mvPos.z)) * u_pixel, 28.0 * u_pixel);
  }
`,Zo=`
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
`,Qo=`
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
`,$o=`
  varying vec3 v_color;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0 || v_alpha < 0.005) discard;
    float glow = exp(-3.6 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(v_color * glow * v_alpha, 1.0);
  }
`,Jo=`
  attribute vec4 a_seed;
  uniform float u_pixel;
  varying float v_alpha;
  void main() {
    float angle = 6.2831853 * a_seed.x;
    float radius = sqrt(a_seed.y);
    vec3 p = vec3(5.6 * radius * cos(angle), -3.14 + 0.14 * a_seed.z, 5.6 * radius * sin(angle));
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    v_alpha = (0.14 + 0.28 * a_seed.z) * (1.0 - smoothstep(0.50, 1.0, radius));
    gl_PointSize = min((1.5 + 1.8 * a_seed.w) * (11.0 / max(1.5, -mvPos.z)) * u_pixel, 12.0 * u_pixel);
  }
`,ea=`
  uniform vec3 u_tint;
  varying float v_alpha;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-3.2 * r2) * (1.0 - smoothstep(0.6, 1.0, r2));
    gl_FragColor = vec4(u_tint * glow * v_alpha, 1.0);
  }
`,ta=`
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
`,sa=`
  varying vec3 v_color;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float glow = exp(-12.0 * r2) + 0.28 * exp(-3.5 * r2);
    gl_FragColor = vec4(v_color * glow, 1.0);
  }
`,Ms=[[[[1,.28,.56],[.95,.72,.22]],[[.22,.96,.84],[.24,.52,1]],[[1,.84,.24],[1,.36,.26]],[[.68,.44,1],[1,.38,.82]],[[.36,.86,1],[.76,.98,.46]]],[[[.3,.98,.92],[.56,.38,1]],[[1,.52,.86],[.46,.62,1]],[[.78,.94,1],[.92,.36,.82]]],[[[1,.86,.36],[1,.34,.28]],[[1,.58,.32],[1,.26,.58]],[[1,.96,.74],[1,.68,.22]]],[[[.24,.98,.62],[.18,.68,1]],[[.46,.96,1],[.68,.38,1]],[[.84,1,.48],[.22,.88,.76]]],[[[1,.38,.72],[1,.78,.48]],[[1,.66,.86],[.72,.46,1]],[[1,.86,.62],[1,.34,.62]]],[[[1,.92,.56],[.96,.58,.16]],[[1,.8,.32],[.88,.38,.14]],[[1,.96,.78],[1,.64,.34]]]],Ts=ce.shots.find(i=>i[1]==="title")[0]/ce.playbackRate,ke=ce.shots[ce.shots.length-2][0]/ce.playbackRate,ia=[[st+.1,-3.5,2.9,-3.5,1.02,"chrysanthemum",0],[st+.45,3.5,3,-3.5,1.02,"ring",1],[st+.9,-3.8,2.5,-3.8,.96,"vortex",3],[Ts,-3.3,2.8,-3.5,1.05,"chrysanthemum",0],[Ts+.3,3.3,2.9,-3.5,1.05,"heart",4],[ke-.5,-3.6,3.3,-3.4,1.22,"willow",5],[ke-.1,3.6,3.4,-3.4,1.22,"willow",5],[ke+.25,-2.9,3.7,-3.6,1.25,"willow",5],[ke+.45,2.9,3.7,-3.6,1.25,"willow",5],[ke+.75,-3.2,2.6,-3.2,1,"vortex",0],[ke+.95,3.2,2.7,-3.2,1,"heart",4]],Ot=16e3,nt=1400;class oa{constructor(){this.group=new _e;const e=new Float32Array(De*4),t=new Float32Array(De);for(let r=0;r<De;r++)e[r*4]=Math.random(),e[r*4+1]=Math.random(),e[r*4+2]=Math.random(),e[r*4+3]=Math.random(),t[r]=r<Ht?2:r<Ht+$s?1:0;const s=new ve;s.setAttribute("position",new j(new Float32Array(De*3),3)),s.setAttribute("a_seed",new j(e,4)),s.setAttribute("a_layer",new j(t,1)),s.boundingSphere=new tt(new D,30),this.snowUniforms={u_time:{value:0},u_wind:{value:0},u_pixel:{value:1}},this.snowPoints=new Ie(s,new ee({vertexShader:Ko,fragmentShader:Zo,uniforms:this.snowUniforms,transparent:!0,depthWrite:!1,blending:Ri})),this.snowPoints.frustumCulled=!1,this.group.add(this.snowPoints);const o=new Float32Array(Ut*4);for(let r=0;r<o.length;r++)o[r]=Math.random();const a=new ve;a.setAttribute("position",new j(new Float32Array(Ut*3),3)),a.setAttribute("a_seed",new j(o,4)),a.boundingSphere=new tt(new D,22),this.driftUniforms={u_time:{value:0},u_wind:{value:0},u_pixel:{value:1},u_opacity:{value:1},u_theme:{value:new D(0,1,0)}},this.driftPoints=new Ie(a,new ee({vertexShader:Qo,fragmentShader:$o,uniforms:this.driftUniforms,transparent:!0,depthWrite:!1,blending:ne})),this.driftPoints.frustumCulled=!1,this.group.add(this.driftPoints);const f=new Float32Array(Ft*4);for(let r=0;r<f.length;r++)f[r]=Math.random();const n=new ve;n.setAttribute("position",new j(new Float32Array(Ft*3),3)),n.setAttribute("a_seed",new j(f,4)),n.boundingSphere=new tt(new D,20),this.floorUniforms={u_pixel:{value:1},u_tint:{value:new G(.72,.7,.96)}},this.floorPoints=new Ie(n,new ee({vertexShader:Jo,fragmentShader:ea,uniforms:this.floorUniforms,transparent:!0,depthWrite:!1,blending:ne})),this.floorPoints.frustumCulled=!1,this.group.add(this.floorPoints),this.linePos=new Float32Array(Ot*3),this.lineCol=new Float32Array(Ot*3);const l=new ve;l.setAttribute("position",new j(this.linePos,3)),l.setAttribute("color",new j(this.lineCol,3)),l.setDrawRange(0,0),this.fireworkLines=new Ai(l,new Ei({vertexColors:!0,transparent:!0,depthWrite:!1,blending:ne})),this.fireworkLines.frustumCulled=!1,this.group.add(this.fireworkLines),this.headPos=new Float32Array(nt*3),this.headCol=new Float32Array(nt*3),this.headSize=new Float32Array(nt);const u=new ve;u.setAttribute("position",new j(this.headPos,3)),u.setAttribute("a_color",new j(this.headCol,3)),u.setAttribute("a_size",new j(this.headSize,1)),u.setDrawRange(0,0),this.headUniforms={u_pixel:{value:1}},this.fireworkHeads=new Ie(u,new ee({vertexShader:ta,fragmentShader:sa,uniforms:this.headUniforms,transparent:!0,depthWrite:!1,blending:ne})),this.fireworkHeads.frustumCulled=!1,this.group.add(this.fireworkHeads),this.taps=Array.from({length:10},()=>({x:0,y:0,z:0,age:6,kind:"chrysanthemum",size:.8,palette:0})),this.nextTap=0,this.autoTimer=0,this.autoCycle=0,this._prevLineVerts=0,this._prevHeadCount=0}launchFirework(e,t,s=0,o="chrysanthemum",a=.82,f=null){const n=f??(o==="willow"?5:o==="heart"?4:Math.floor(Math.random()*5));Object.assign(this.taps[this.nextTap++%this.taps.length],{x:e,y:t,z:s,age:0,kind:o,size:a,palette:n})}clearFireworks(){this.taps.forEach(e=>{e.age=6}),this.autoTimer=0}update({seconds:e,timeSec:t,storyDt:s,uiDt:o,theme:a,wind:f,snow:n,low:l,reduced:u,pixelRatio:r,storyMode:c,opened:v,treeDriftOpacity:b=1}){const[x,M,m]=a,E=new G(.68*x+.74*M+.54*m,.86*x+.7*M+.9*m,.98*x+.98*M+1*m);if(this.snowUniforms.u_time.value=t,this.snowUniforms.u_wind.value=f,this.snowUniforms.u_pixel.value=r,this.snowPoints.visible=n&&!u,this.snowPoints.geometry.setDrawRange(0,l?Math.floor(De*.55):De),this.driftUniforms.u_time.value=t,this.driftUniforms.u_wind.value=f,this.driftUniforms.u_pixel.value=r,this.driftUniforms.u_opacity.value=b,this.driftUniforms.u_theme.value.set(x,M,m),this.driftPoints.visible=!u&&b>.01,this.driftPoints.geometry.setDrawRange(0,l?800:Ut),this.floorUniforms.u_pixel.value=r,this.floorUniforms.u_tint.value.copy(E),this.floorPoints.geometry.setDrawRange(0,l?500:Ft),v&&!u&&s>0&&(!c||e>=st+.6&&e<50.5)&&(this.autoTimer+=s,this.autoTimer>=1.8)){this.autoTimer=0;const y=["chrysanthemum","ring","vortex","heart","willow"],C=y[this.autoCycle%y.length],T=C==="willow"?5:C==="heart"?4:this.autoCycle%5,I=this.autoCycle%2===0?-1:1;this.autoCycle++;const R=I*(2.8+Math.random()*1.8),k=2+Math.random()*1.7,ae=-3.2-Math.random()*1.2;this.launchFirework(R,k,ae,C,C==="willow"?1.15:.98,T)}if(this.headUniforms.u_pixel.value=r,u){this.fireworkLines.geometry.setDrawRange(0,0),this.fireworkHeads.geometry.setDrawRange(0,0);return}let h=0,d=0,w=l?4:6;const _=l?5:8,P=l?.82:1.05,A=(y,C,T,I,R,k,ae,H,K,re,fe,qe)=>{if(h+2>Ot)return;const $=h*3;this.linePos[$]=y,this.linePos[$+1]=C,this.linePos[$+2]=T,this.linePos[$+3]=I,this.linePos[$+4]=R,this.linePos[$+5]=k,this.lineCol[$]=ae,this.lineCol[$+1]=H,this.lineCol[$+2]=K,this.lineCol[$+3]=re,this.lineCol[$+4]=fe,this.lineCol[$+5]=qe,h+=2},O=(y,C,T,I,R,k,ae)=>{if(d>=nt)return;const H=d*3;this.headPos[H]=y,this.headPos[H+1]=C,this.headPos[H+2]=T,this.headCol[H]=R,this.headCol[H+1]=k,this.headCol[H+2]=ae,this.headSize[d]=I,d++},B=(y,C,T,I,R,k,ae)=>{if(w<=0)return;const H=k==="willow"?3.3:2.35;if(y<-.5||y>=H)return;if(w--,y<0){const Y=oe(1+y/.5,0,1),Pe=oe(Y-.16,0,1),J=T-2.3*(1-Y),We=T-2.3*(1-Pe);A(C,J,I,C,We,I,1,.92,.72,.25,.18,.08),O(C,J,I,7.5,1,.94,.78);return}const K=Ms[ae%Ms.length],re=k==="ring"?l?48:76:k==="vortex"?l?44:68:k==="heart"?l?40:64:k==="willow"?l?46:72:l?50:82,fe=k==="willow"?1.28:1.85,qe=k==="willow"?.86:.44,$=C*.65%1.1,at=T*.45%.85;for(let Y=0;Y<re;Y++){const Pe=Math.sin(Y*78.233+C*42+T*13)*43758.5453,J=Pe-Math.floor(Pe),We=(k==="willow"?2.2:1.4)+.85*J;if(y>=We)continue;let le,be,Ce;const os=k==="vortex";if(k==="ring"){const N=Y%2,Z=Math.PI*2*Math.floor(Y/2)/(re/2),q=(N===0?1.75:1.08)*R,he=q*Math.cos(Z),we=q*Math.sin(Z),Ae=Math.cos($),Ee=Math.sin($),Ke=Math.cos(at),xe=Math.sin(at);le=he*Ke,be=we*Ae-he*xe*Ee,Ce=we*Ee+he*xe*Ae}else if(os){const Z=Y%6,q=Math.floor(Y/6)/Math.ceil(re/6),he=Math.PI*2*Z/6+q*1.45,we=(.45+1.55*q)*R;le=we*Math.cos(he),be=we*Math.sin(he),Ce=(J-.5)*.45}else if(k==="heart"){const N=Math.PI*2*Y/re,Z=16*Math.sin(N)**3,q=13*Math.cos(N)-5*Math.cos(2*N)-2*Math.cos(3*N)-Math.cos(4*N),he=.1*R*(.94+.14*J);le=Z*he,be=q*he,Ce=(J-.5)*.35}else if(k==="willow"){const N=Math.acos(1-2*((Y+.5)/re)),Z=Y*2.39996+C,q=R*(1.25+1.4*Math.sqrt(J));le=q*Math.sin(N)*Math.cos(Z),be=q*Math.cos(N)*.85+.42,Ce=q*Math.sin(N)*Math.sin(Z)}else{const N=Math.acos(1-2*((Y+.5)/re)),Z=Y*2.39996+C,q=R*(.95+1.75*Math.sqrt(J));le=q*Math.sin(N)*Math.cos(Z),be=q*Math.cos(N),Ce=q*Math.sin(N)*Math.sin(Z)}const[me,Re]=K[Y%K.length],Xe=Math.min(1,(We-y)*1.4)*(.82+.18*Math.cos(y*16+Y))*te(.5,1,oe(y*14)),hi=k==="willow"?.068:.044;let as=0,rs=0,ns=0;for(let N=0;N<=_;N++){const Z=Math.max(0,y-N*hi),q=(1-Math.exp(-fe*Z))/fe;let he=le,we=be;if(os){const xe=Z*2.2,Ze=Math.cos(xe),ze=Math.sin(xe);he=le*Ze-be*ze,we=le*ze+be*Ze}const Ae=C+he*q,Ee=T+we*q-qe*Z*Z,Ke=I+Ce*q;if(N===0)O(Ae,Ee,Ke,(3.6+2.4*J)*R,me[0]*Xe*P,me[1]*Xe*P,me[2]*Xe*P);else{const xe=1-(N-1)/_,Ze=1-N/_,ze=Xe*xe*xe*P,Tt=Xe*Ze*Ze*P,St=(N-1)/_,Pt=N/_;A(as,rs,ns,Ae,Ee,Ke,te(me[0],Re[0],St)*ze,te(me[1],Re[1],St)*ze,te(me[2],Re[2],St)*ze,te(me[0],Re[0],Pt)*Tt,te(me[1],Re[1],Pt)*Tt,te(me[2],Re[2],Pt)*Tt)}if(as=Ae,rs=Ee,ns=Ke,Z<=0)break}}};for(const y of this.taps)y.age+=o,y.age<3.5&&B(y.age,y.x,y.y,y.z,y.size,y.kind,y.palette);if(c&&v)for(const[y,C,T,I,R,k,ae]of ia)B(e-y,C,T,I,R,k,ae);if(h>0){const y=this.fireworkLines.geometry.attributes.position,C=this.fireworkLines.geometry.attributes.color;y.clearUpdateRanges(),C.clearUpdateRanges(),y.addUpdateRange(0,h*3),C.addUpdateRange(0,h*3),y.needsUpdate=!0,C.needsUpdate=!0}if(h!==this._prevLineVerts&&(this.fireworkLines.geometry.setDrawRange(0,h),this._prevLineVerts=h),d>0){const y=this.fireworkHeads.geometry.attributes.position,C=this.fireworkHeads.geometry.attributes.a_color,T=this.fireworkHeads.geometry.attributes.a_size;y.clearUpdateRanges(),C.clearUpdateRanges(),T.clearUpdateRanges(),y.addUpdateRange(0,d*3),C.addUpdateRange(0,d*3),T.addUpdateRange(0,d),y.needsUpdate=!0,C.needsUpdate=!0,T.needsUpdate=!0}d!==this._prevHeadCount&&(this.fireworkHeads.geometry.setDrawRange(0,d),this._prevHeadCount=d)}dispose(){[this.snowPoints,this.driftPoints,this.floorPoints,this.fireworkLines,this.fireworkHeads].forEach(e=>{e.geometry.dispose(),e.material.dispose()})}}const aa=[{tree:[-1.05,-1.05,1.68],cloud:[-2.2,.75,1.6],tilt:-.11,photo:0,scale:.76,tag:"No.01 · 星光"},{tree:[1.18,.15,1.15],cloud:[2.45,1.15,1.2],tilt:.14,photo:1,scale:.64,tag:"No.02 · 冬日"},{tree:[1.88,-1.65,-.95],cloud:[2.15,-1.35,1.9],tilt:.08,photo:2,scale:.62,tag:"No.03 · 夜色"},{tree:[-.95,1.05,-.82],cloud:[-1.85,1.75,.7],tilt:-.13,photo:1,scale:.56,tag:"No.04 · 暖雪"},{tree:[-.55,-2.05,-2.1],cloud:[-2.1,-1.65,1],tilt:-.09,photo:2,scale:.58,tag:"No.05 · 朝夕"}],Ss=["./assets/panda.jpg","./assets/winter.jpg","./assets/night.jpg"];function ra(i){const s=document.createElement("canvas");s.width=512,s.height=620;const o=s.getContext("2d"),a=o.createLinearGradient(0,0,512,620);a.addColorStop(0,"#fcf8f0"),a.addColorStop(1,"#ede4d5"),o.fillStyle=a,o.fillRect(0,0,512,620),o.fillStyle="#d7cbb8",o.fillRect(28,28,456,456),o.fillStyle="#8b7b6b",o.font='500 22px "PingFang SC", "Microsoft YaHei", sans-serif',o.textAlign="right",o.fillText(i,478,578),o.fillStyle="rgba(195, 168, 128, 0.45)",o.fillRect(34,542,92,2);const f=new ot(s);return f.colorSpace=yt,f.needsUpdate=!0,f}function Ps(i){const t=document.createElement("canvas");t.width=t.height=512;const s=t.getContext("2d"),o=i.naturalWidth||i.width,a=i.naturalHeight||i.height,f=Math.max(512/o,512/a),n=o*f,l=a*f;s.drawImage(i,(512-n)/2,(512-l)/2,n,l);const u=new ot(t);return u.colorSpace=yt,u.needsUpdate=!0,u}function na(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),s=t.createRadialGradient(128/2,128/2,10,128/2,128/2,128/2);s.addColorStop(0,"rgba(255, 224, 175, 0.55)"),s.addColorStop(.55,"rgba(180, 145, 255, 0.18)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,128,128);const o=new ot(e);return o.needsUpdate=!0,o}class fa{constructor(e){this.group=new _e,this.cards=[],this.pickables=[],this.selectedIndex=-1,this.customActive=!1,this.onReady=e,this.backGlowTex=na(),this.defaultTextures=[null,null,null],this.customTextures=[],this.peekTexture=null,this._tmpPos=new D,this._tmpTarget=new D,this._tmpCamForward=new D,this._tmpQuat=new Vt,this._tmpEuler=new zi;const t=new ut(1,1.22,.028),s=new ct(.88,.88),o=new ct(1.75,2),a=new ct(.46,.38);this.sharedGeos=[t,s,o,a],aa.forEach((f,n)=>{var L;const l=new _e,u=ra(f.tag),r=new Fe({color:15195339,transparent:!0,opacity:1}),c=new Fe({map:u,transparent:!0,opacity:1}),v=new se(t,[r,r,r,r,c,r]);v.userData.cardIndex=n,l.add(v);const b=new Fe({color:16777215,transparent:!0,opacity:1}),x=new se(s,b);x.position.set(0,.095,.017),x.userData.cardIndex=n,l.add(x);const M=new Fe({map:this.backGlowTex,transparent:!0,opacity:.42,depthWrite:!1,blending:ne}),m=new se(o,M);m.position.set(0,0,-.025),l.add(m);let E=null;if(n===0){const h=new Fe({transparent:!0,opacity:0,depthWrite:!1});E=new se(a,h),E.position.set(.28,.52,.025),E.rotation.z=-.12,l.add(E)}this.group.add(l),this.pickables.push(v,x),this.cards.push({index:n,spot:f,root:l,frameMesh:v,faceMat:c,sideMat:r,photoMesh:x,photoMat:b,glowMat:M,peekMesh:E,frameTex:u,focusBlend:0,storyReveal:n<3?(L=ce.photos[f.photo])==null?void 0:L.reveal:null})}),this.loadDefaults()}loadDefaults(){let e=Ss.length+1;const t=()=>{var o;--e===0&&((o=this.onReady)==null||o.call(this))};Ss.forEach((o,a)=>{const f=new Image;f.onload=()=>{const n=Ps(f);this.defaultTextures[a]=n,this.customActive||this.applyDefaultTextures(),t()},f.onerror=t,f.src=o});const s=new Image;s.onload=()=>{var a;const o=new Di(s);o.colorSpace=yt,o.needsUpdate=!0,this.peekTexture=o,(a=this.cards[0])!=null&&a.peekMesh&&(this.cards[0].peekMesh.material.map=o,this.cards[0].peekMesh.material.needsUpdate=!0),t()},s.onerror=t,s.src="./assets/panda-peek.png"}applyDefaultTextures(){this.cards.forEach(e=>{const t=this.defaultTextures[e.spot.photo];t&&(e.photoMat.map=t,e.photoMat.needsUpdate=!0)})}async setCustomFiles(e){const t=Array.from(e||[]).slice(0,5);if(!t.length)return 0;const s=[];for(const o of t){const a=URL.createObjectURL(o);try{const f=await new Promise((n,l)=>{const u=new Image;u.onload=()=>n(u),u.onerror=l,u.src=a});s.push(Ps(f))}finally{URL.revokeObjectURL(a)}}return s.length?(this.customTextures.forEach(o=>o.dispose()),this.customTextures=s,this.customActive=!0,this.cards.forEach((o,a)=>{o.photoMat.map=s[a%s.length],o.photoMat.needsUpdate=!0}),s.length):0}resetDefaultImages(){this.customTextures.forEach(e=>e.dispose()),this.customTextures=[],this.customActive=!1,this.applyDefaultTextures()}pick(e,t,s){const o=new Ys;o.setFromCamera({x:e,y:t},s);const a=o.intersectObjects(this.pickables,!1);if(!a.length)return-1;const f=a[0].object.userData.cardIndex,n=this.cards[f];return!n||!n.root.visible||n.faceMat.opacity<.15?-1:f}select(e){return this.selectedIndex=this.selectedIndex===e?-1:e,this.selectedIndex}clearSelection(){this.selectedIndex=-1}update({time:e,timeSec:t,dt:s,spinAngle:o,scatter:a,grow:f,photoVisibility:n,camera:l,storyMode:u}){const r=u?n:1,c=Math.min(s||.016,.05),v=1-Math.exp(-c*8.5);l.getWorldDirection(this._tmpCamForward);const b=Math.min(4.6,l.position.length()*.48),x=this._tmpTarget.copy(l.position).addScaledVector(this._tmpCamForward,b);let M=0;return this.cards.forEach(m=>{const{spot:E,root:L}=m,h=u&&this.selectedIndex<0&&m.storyReveal?xo(e,m.storyReveal):0,d=this.selectedIndex===m.index?1:0,w=Math.max(h,d);m.focusBlend+=(w-m.focusBlend)*v,Math.abs(m.focusBlend-w)<.002&&(m.focusBlend=w);const _=m.focusBlend;M=Math.max(M,_);const[P,A,O]=E.tree,[B,y,C]=E.cloud,T=Math.min(1,Math.max(0,(A+3.15)/6.05)),I=pe(f,T*.84,T*.84+.16),R=1-I,k=te(P,B,a)*(1+.24*R),ae=te(A,y,a)-.25*R+Math.sin(t*1.15+m.index*1.7)*(.06+.12*a),H=te(O,C,a)*(1+.24*R),K=o-1.5*R+a*Math.sin(t*.4+m.index)*.55,re=Math.cos(K),fe=Math.sin(K),qe=k*re+H*fe,$=-k*fe+H*re;this._tmpPos.set(qe,ae,$),L.position.lerpVectors(this._tmpPos,x,_);const at=E.scale*te(1,1.24,a),Y=Math.min(2.15,b*.44);L.scale.setScalar(te(at,Y,_)),_>.005?(this._tmpEuler.set(0,K+Math.atan2(k,H),E.tilt),this._tmpQuat.setFromEuler(this._tmpEuler),L.quaternion.copy(this._tmpQuat).slerp(l.quaternion,_)):L.rotation.set(Math.sin(t*.9+m.index)*.06,K+Math.atan2(k,H),E.tilt+Math.cos(t*.8+m.index)*.04);const Pe=this.selectedIndex>=0&&this.selectedIndex!==m.index?.32:1,J=I*te(r*Pe,1,_);if(L.visible=J>.01,m.faceMat.opacity=J,m.sideMat.opacity=J,m.photoMat.opacity=J,m.glowMat.opacity=J*te(.36,.62,_),m.peekMesh)if(!this.customActive&&_>.15){const le=u&&m.storyReveal&&this.selectedIndex<0?pe(e,m.storyReveal[1]+.15,m.storyReveal[1]+1.6)*(1-pe(e,m.storyReveal[2]-1,m.storyReveal[2])):Math.min(1,(_-.15)/.65);m.peekMesh.visible=le>.01,m.peekMesh.material.opacity=J*le,m.peekMesh.position.y=te(.42,.72,le)}else m.peekMesh.visible=!1}),M}dispose(){var e;this.sharedGeos.forEach(t=>t.dispose()),this.backGlowTex.dispose(),this.defaultTextures.forEach(t=>t==null?void 0:t.dispose()),this.customTextures.forEach(t=>t==null?void 0:t.dispose()),(e=this.peekTexture)==null||e.dispose(),this.cards.forEach(t=>{var s;t.frameTex.dispose(),t.faceMat.dispose(),t.sideMat.dispose(),t.photoMat.dispose(),t.glowMat.dispose(),(s=t.peekMesh)==null||s.material.dispose()})}}const Cs=36,Qe=8.4,ge={festive:[[.76,.16,.2],[.14,.56,.36],[1,.84,.44]],purple:[[.52,.3,.84],[.84,.46,.78],[.96,.88,1]],cyber:[[.1,.64,.84],[.86,.18,.62],[.74,.98,1]]};class la{constructor(){this.group=new _e,this.slots=[];const e=new ut(1,.9,1),t=new ut(1.04,.94,.18),s=new ut(.18,.94,1.04),o=new ki(.16,.045,6,12);this.sharedGeos=[e,t,s,o];for(let a=0;a<Cs;a++){const f=new _e;f.visible=!1;const n=new Gt({color:16777215,roughness:.42,metalness:.15,transparent:!0,opacity:1}),l=new Gt({color:16768904,roughness:.28,metalness:.4,emissive:new G(2629136),emissiveIntensity:.35,transparent:!0,opacity:1}),u=new se(e,n),r=new se(t,l),c=new se(s,l),v=new se(o,l);v.position.set(-.14,.54,0),v.rotation.set(.3,.4,.55);const b=new se(o,l);b.position.set(.14,.54,0),b.rotation.set(.3,-.4,-.55),f.add(u,r,c,v,b),this.group.add(f),this.slots.push({active:!1,root:f,boxMat:n,ribbonMat:l,variant:a%2,age:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,floor:-3.02,rotX:0,rotY:0,rotZ:0,size:.3})}}launch(e,t,s=0,o=!1){const a=this.slots.reduce((n,l)=>n+(l.active?1:0),0);let f=Math.min(o?4:7,(o?16:Cs)-a);if(!(f<=0))for(const n of this.slots){if(n.active)continue;const l=-3.02+Math.random()*.22;if(n.active=!0,n.age=0,n.x=e+(Math.random()-.5)*.25,n.y=Math.max(l+.1,t),n.z=s+(Math.random()-.5)*.25,n.floor=l,n.vx=(Math.random()-.5)*4.2,n.vy=2.2+Math.random()*2.4,n.vz=(Math.random()-.5)*3.4,n.rotX=(Math.random()-.5)*6.5,n.rotY=(Math.random()-.5)*7.5,n.rotZ=(Math.random()-.5)*5.5,n.size=.24+Math.random()*.14,n.root.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),n.root.visible=!0,--f===0)break}}clear(){for(const e of this.slots)e.active=!1,e.root.visible=!1}update(e,t){const[s,o,a]=t,f=[0,1,2].map(r=>ge.festive[0][r]*s+ge.purple[0][r]*o+ge.cyber[0][r]*a),n=[0,1,2].map(r=>ge.festive[1][r]*s+ge.purple[1][r]*o+ge.cyber[1][r]*a),l=[0,1,2].map(r=>ge.festive[2][r]*s+ge.purple[2][r]*o+ge.cyber[2][r]*a);let u=0;for(const r of this.slots){if(!r.active)continue;r.age+=e;const c=Math.sqrt(r.vy*r.vy+2*Qe*Math.max(0,r.y-r.floor)),v=(r.vy+c)/Qe,b=c*.3,x=v+2*b/Qe,M=Math.max(0,r.age-x);if(M>1.15){r.active=!1,r.root.visible=!1;continue}u++;const m=Math.min(r.age,v),E=Math.max(0,Math.min(r.age,x)-v),L=r.x+r.vx*(m+E*.42),h=r.z+r.vz*(m+E*.42),d=r.age<v?r.y+r.vy*m-.5*Qe*m*m:r.floor+b*E-.5*Qe*E*E;r.root.position.set(L,d,h);const w=m+E*.55;r.root.rotation.set(r.rotX*w,r.rotY*w,r.rotZ*w);const _=Math.exp(-Math.abs(r.age-v)*24)*.18,P=Math.min(1,(1.15-M)/.42),A=r.size*(.7+.3*P);r.root.scale.set(A*(1+_*.6),A*(1-_),A*(1+_*.6));const O=r.variant===0?f:n;r.boxMat.color.setRGB(O[0],O[1],O[2]),r.boxMat.opacity=P,r.ribbonMat.color.setRGB(l[0],l[1],l[2]),r.ribbonMat.emissive.setRGB(l[0]*.25,l[1]*.25,l[2]*.25),r.ribbonMat.opacity=P}return u}dispose(){this.sharedGeos.forEach(e=>e.dispose());for(const e of this.slots)e.boxMat.dispose(),e.ribbonMat.dispose()}}const ha=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ca=`
  uniform float u_time;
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
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(13.1, 7.7);
      a *= 0.5;
    }
    return v;
  }

  // 极淡流云与柔和极光帷幕（压低亮度，给前景银白粒子与彩色烟花留高对比）
  float curtain(vec2 uv, float t, float freq, float offset) {
    float wave = sin(uv.x * freq + t * 0.28 + offset) * 0.12
               + sin(uv.x * freq * 1.8 - t * 0.20 + offset * 1.5) * 0.06;
    float y = uv.y + wave;
    float band = smoothstep(-0.06, 0.16, y) * exp(-max(0.0, y - 0.08) * 3.8);
    float rays = 0.58 + 0.42 * noise(vec2(uv.x * 10.0 + t * 0.22 + offset, y * 2.0));
    return band * rays;
  }

  // 低饱和连绵远山轮廓高度函数
  float mountainHeight(float x, float freq, float amp, float seed) {
    float h = sin(x * freq + seed) * 0.45
            + sin(x * freq * 2.13 + seed * 1.7) * 0.28
            + sin(x * freq * 4.37 - seed * 0.8) * 0.15
            + noise(vec2(x * freq * 1.6 + seed, 1.5)) * 0.22;
    return amp * (0.52 + 0.48 * h);
  }

  float starField(vec2 uv, float scale, float density, float t) {
    vec2 g = uv * scale;
    vec2 id = floor(g);
    vec2 f = fract(g);
    float s = hash(id);
    if (s < density) return 0.0;
    vec2 pos = vec2(hash(id + 13.7), hash(id - 7.3)) * 0.66 + 0.17;
    float d = length(f - pos);
    float twinkle = 0.65 + 0.35 * sin(t * 2.0 + s * 42.0);
    return smoothstep(0.10, 0.0, d) * twinkle * (0.45 + 0.55 * fract(s * 91.3));
  }

  void main() {
    vec3 dir = normalize(vDir);
    float az = atan(dir.x, dir.z);
    float el = dir.y;
    vec2 skyUv = vec2(az / 3.1415926, el);

    // 1. 深蓝黑夜空底色（压低亮度与饱和度，凸显银白树冠与绚丽烟花）
    vec3 topCol = vec3(0.010, 0.018, 0.038) * u_theme.x
                + vec3(0.014, 0.013, 0.044) * u_theme.y
                + vec3(0.008, 0.016, 0.042) * u_theme.z;
    vec3 horCol = vec3(0.032, 0.068, 0.106) * u_theme.x
                + vec3(0.038, 0.036, 0.102) * u_theme.y
                + vec3(0.022, 0.056, 0.108) * u_theme.z;
    vec3 col = mix(horCol, topCol, smoothstep(-0.08, 0.62, el));

    // 极淡流云带
    float cloud = fbm(vec2(az * 2.2 + u_time * 0.035, el * 6.5));
    float cloudMask = smoothstep(0.02, 0.18, el) * (1.0 - smoothstep(0.32, 0.62, el));
    col += vec3(0.04, 0.07, 0.12) * smoothstep(0.42, 0.78, cloud) * cloudMask * 0.65;

    // 轻柔流动极光微韵（与主题联动但保持克制）
    vec3 aurA = vec3(0.10, 0.72, 0.54) * u_theme.x
              + vec3(0.18, 0.72, 0.66) * u_theme.y
              + vec3(0.10, 0.78, 0.92) * u_theme.z;
    vec3 aurB = vec3(0.18, 0.48, 0.88) * u_theme.x
              + vec3(0.48, 0.32, 0.92) * u_theme.y
              + vec3(0.84, 0.22, 0.68) * u_theme.z;
    float c1 = curtain(vec2(skyUv.x, el - 0.08), u_time, 2.7, 0.0);
    float c2 = curtain(vec2(skyUv.x, el - 0.18), u_time * 0.85, 3.9, 2.3);
    vec3 aurora = (aurA * c1 * 0.16 + aurB * c2 * 0.14) * smoothstep(-0.04, 0.10, el);
    col += aurora;

    // 深空微弱繁星
    vec2 starUv = vec2(az * 1.4, el * 2.2);
    float stars = starField(starUv, 15.0, 0.79, u_time) * 0.65
                + starField(starUv + 4.3, 29.0, 0.83, u_time * 1.2) * 0.38;
    col += vec3(0.84, 0.91, 1.0) * stars * smoothstep(0.02, 0.14, el);

    // 2. 低饱和连绵远山剪影（远近双层山脊，位于地平线 el = -0.10 附近）
    float horizon = -0.10;
    float mFar = horizon + mountainHeight(az, 3.2, 0.095, 1.1);
    float mNear = horizon + mountainHeight(az, 5.1, 0.058, 3.7);

    vec3 farMountCol = vec3(0.046, 0.072, 0.122);
    vec3 nearMountCol = vec3(0.028, 0.048, 0.088);
    float inFar = 1.0 - smoothstep(mFar - 0.004, mFar + 0.004, el);
    float inNear = 1.0 - smoothstep(mNear - 0.003, mNear + 0.003, el);
    // 山脊微弱冷月光勾边
    float farRim = smoothstep(mFar - 0.008, mFar, el) * inFar * 0.14;
    col = mix(col, farMountCol + vec3(0.14, 0.22, 0.34) * farRim, inFar);
    col = mix(col, nearMountCol, inNear);

    // 3. 地平线以下：深蓝镜面冰湖底色 + 极淡水平冰面微光与极光倒影
    float inLake = 1.0 - smoothstep(horizon - 0.004, horizon + 0.004, el);
    float lakeDepth = clamp((horizon - el) / 0.45, 0.0, 1.0);
    vec3 lakeCol = mix(vec3(0.032, 0.064, 0.112), vec3(0.010, 0.020, 0.044), lakeDepth);
    float iceShimmer = sin(el * 120.0 + noise(vec2(az * 14.0, el * 25.0)) * 3.0 + u_time * 0.6) * 0.5 + 0.5;
    lakeCol += vec3(0.04, 0.08, 0.14) * iceShimmer * (1.0 - lakeDepth) * 0.35;
    // 冰湖微弱极光倒影
    float reflAur = curtain(vec2(skyUv.x, (horizon - el) * 0.9), u_time, 2.7, 0.0);
    lakeCol += aurA * reflAur * 0.08 * (1.0 - lakeDepth);
    // 地平线冰岸微亮分界线
    float shoreLine = exp(-pow((el - horizon) * 140.0, 2.0)) * 0.12;
    col = mix(col, lakeCol, inLake) + vec3(0.28, 0.44, 0.62) * shoreLine;

    gl_FragColor = vec4(col, 1.0);
  }
`;class ua{constructor(){this.uniforms={u_time:{value:0},u_theme:{value:new D(0,1,0)}};const e=new Hs(48,40,28),t=new ee({vertexShader:ha,fragmentShader:ca,uniforms:this.uniforms,side:Ui,depthWrite:!1,depthTest:!1});this.mesh=new se(e,t),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1}update(e,t,s){this.uniforms.u_time.value=e,this.uniforms.u_theme.value.set(t[0],t[1],t[2]),this.mesh.position.copy(s.position)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Rs=Math.PI*2;function $e(i,e){return i==="tree"?Rs*2*e:i==="cloud"?Rs*3*e:0}class da{constructor(e,t){this.canvas=e,this.width=1,this.height=1,this.pixelRatio=1,this.low=!1,this.slow=!1,this.renderer=new Fi({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1}),this.renderer.toneMapping=Gs,this.renderer.toneMappingExposure=.92,this.scene=new Oi,this.scene.background=new G("#090a1a"),this.scene.add(new Li(14477055,.78));const s=new Ii(16774367,1.35);s.position.set(4,8,6),this.scene.add(s),this.camera=new Ni(45,1,.1,100),this.defaultCamPos=new D(0,.55,10.6),this.camera.position.copy(this.defaultCamPos),this.controls=new Vi(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=5.4,this.controls.maxDistance=16.5,this.controls.minPolarAngle=Math.PI*.18,this.controls.maxPolarAngle=Math.PI*.72,this.controls.target.set(0,-.1,0),this.controls.update(),this.userOrbiting=!1,this.hasInteracted=!1,this.resettingCamera=!1,this._resetTarget=new D(0,-.1,0),this._upAxis=new D(0,1,0),this.controls.addEventListener("start",()=>{this.userOrbiting=!0,this.hasInteracted=!0,this.resettingCamera=!1}),this.controls.addEventListener("end",()=>{this.userOrbiting=!1}),this.composer=new ao(this.renderer),this.composer.addPass(new ro(this.scene,this.camera)),this.bloomPass=new je(new V(1,1),.34,.62,.52),this.composer.addPass(this.bloomPass),this.composer.addPass(new lo),this.aurora=new ua,this.tree=new Io,this.starRibbon=new Wo,this.atmosphere=new oa,this.gallery=new fa(t),this.gifts=new la,this.scene.add(this.aurora.mesh),this.scene.add(this.tree.points),this.scene.add(this.tree.reflectionPoints),this.scene.add(this.starRibbon.group),this.scene.add(this.atmosphere.group),this.scene.add(this.gallery.group),this.scene.add(this.gifts.group),this.spinPhase=0,this.lastPhase=null,this.scatterBlend=0,this.burst=new D(0,0,1),this._bgColor=new G,this._rayPlane=new js(new D(0,0,1),0),this._raycaster=new Ys,this._hitVec=new D}resize(e,t,s=1){this.width=Math.max(1,e),this.height=Math.max(1,t),this.deviceRatio=s||1,this.pixelRatio=Math.min(this.deviceRatio,this.low?1:1.5),this.camera.aspect=this.width/this.height;const o=this.width<this.height;this.defaultCamPos.set(0,o?.35:.55,o?12.2:10.4),!this.userOrbiting&&!this.hasInteracted&&this.camera.position.copy(this.defaultCamPos),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.pixelRatio),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(this.pixelRatio),this.composer.setSize(this.width,this.height);const a=this.low?.5:1;this.bloomPass.setSize(Math.max(1,Math.round(this.width*a)),Math.max(1,Math.round(this.height*a)))}resetCamera(){this.resettingCamera=!0,this.hasInteracted=!1,this.gallery.clearSelection()}launchAtScreen(e,t){const s=this.canvas.getBoundingClientRect(),o=(e-s.left)/s.width*2-1,a=-((t-s.top)/s.height)*2+1,f=this.gallery.pick(o,a,this.camera);if(f>=0)return{type:"card",index:this.gallery.select(f)};if(this.gallery.selectedIndex>=0)return this.gallery.clearSelection(),{type:"card",index:-1};if(this._raycaster.setFromCamera({x:o,y:a},this.camera),this._rayPlane.normal.copy(this.camera.position).normalize(),this._rayPlane.constant=0,this._raycaster.ray.intersectPlane(this._rayPlane,this._hitVec)){const n=oe(this._hitVec.x,-4.5,4.5),l=oe(this._hitVec.y,-2.5,4.2),u=oe(this._hitVec.z,-2.5,2.5);this.gifts.launch(n,l,u,this.low||this.slow);const r=["chrysanthemum","ring","heart"],c=r[Math.floor(Math.random()*r.length)];this.atmosphere.launchFirework(n,l,u-.6,c,.66),this.burst.set(n,l,0)}return{type:"gift"}}resetEffects(){this.atmosphere.clearFireworks(),this.gifts.clear(),this.burst.z=1}draw({time:e,idleTime:t,timeSec:s,theme:o,lighting:a,flash:f,options:n,rhythm:l,storyDt:u,uiDt:r}){const c=n.mode!=="free",v=n.quality==="low"||n.quality==="auto"&&this.slow;!!this.low!=!!v&&(this.low=v,this.resize(this.width,this.height,this.deviceRatio));const[b,x,M]=o;this.aurora.update(s,o,this.camera);const m=c?Ks(e):{from:"tree",to:"tree",amount:0,color:ce.themes.gold,photoVisibility:1},E=m.from==="heart"?"cloud":m.from,L=m.to==="heart"?"cloud":m.to;this.tree.setShapes(E,L);const h=c?0:n.scattered?1:0,d=Math.min(r||.016,.05),w=Math.min(u||0,.05);this.scatterBlend+=(h-this.scatterBlend)*(1-Math.exp(-d*4.5)),Math.abs(this.scatterBlend-h)<.002&&(this.scatterBlend=h);const _=c?e/ue:s/62;if(this.lastPhase==null?this.spinPhase+=_:n.spin&&!n.seeking&&this.gallery.selectedIndex<0&&w>0&&(this.spinPhase+=c?_-this.lastPhase:w/62),this.lastPhase=_,this.burst.z<1&&(this.burst.z=Math.min(1,this.burst.z+d/1.45)),this.resettingCamera){const fe=1-Math.exp(-d*7.5);this.camera.position.lerp(this.defaultCamPos,fe),this.controls.target.lerp(this._resetTarget,fe),this.camera.position.distanceTo(this.defaultCamPos)<.02&&(this.camera.position.copy(this.defaultCamPos),this.resettingCamera=!1)}else if(!this.userOrbiting&&!n.reduced&&this.gallery.selectedIndex<0&&w>0){const fe=Math.sin(s*.35)*5e-4;this.camera.position.applyAxisAngle(this._upAxis,fe)}this.controls.update();const[P,A,O]=l.level,B=n.bloom/100,y=Math.max(0,(P-.45)/.55);this.bloomPass.strength=B*(v?.28:.42)*(1+.32*y*y),this.bloomPass.radius=.58+.12*B;const C=e/ce.playbackRate,T=!c||n.reduced?1:n.opened?oe(C/st,0,1):0,I=Math.min(n.particleLimit/ce.particleCount,v?.46:1);this.tree.setDensity(n.reduced?Math.min(.3,I):I);const R=this.tree.uniforms,k=c?1-pe(e,16,21):1,ae=c?pe(e,...ce.showPhotos):1;R.u_turn.value.set($e(E,this.spinPhase),$e(L,this.spinPhase)),R.u_color.value.setRGB(m.color[0],m.color[1],m.color[2]),R.u_mix.value=m.amount,R.u_scatter.value=this.scatterBlend,R.u_phase.value=(e+t)/ue,R.u_pixel.value=this.pixelRatio,R.u_festive.value=b*Math.max(k,ae),R.u_purple.value=x+M,R.u_cyber.value=M,R.u_grow.value=T,R.u_visibility.value=1-(n.heartOpacity||0),R.u_bloom.value=B,R.u_focusDist.value=this.camera.position.length(),R.u_audio.value.set(P*kt.bassSize,A*kt.midHue,l.phase,0),R.u_burst.value.copy(this.burst);const H=te(+(E==="tree"),+(L==="tree"),m.amount)*(1-this.scatterBlend),K=this.tree.reflectionUniforms;K.u_turn.value=$e("tree",this.spinPhase),K.u_phase.value=(e+t)/ue,K.u_pixel.value=this.pixelRatio,K.u_purple.value=x+M,K.u_cyber.value=M,K.u_grow.value=T,K.u_opacity.value=H*(1-(n.heartOpacity||0)),this.tree.reflectionPoints.visible=K.u_opacity.value>.01&&T>.005,this.starRibbon.update({timeSec:s,seconds:C,spinAngle:$e("tree",this.spinPhase),theme:o,grow:T,opened:n.opened||!c,flash:c?f:0,treeWeight:H,visibility:1-(n.heartOpacity||0),bass:P,bloom:B,storyMode:c});const re=this.gallery.update({time:e,timeSec:s,dt:d,spinAngle:$e("tree",this.spinPhase),scatter:c?E==="cloud"&&L==="cloud"?1:E==="tree"&&L==="cloud"?m.amount:0:this.scatterBlend,grow:T,photoVisibility:m.photoVisibility,camera:this.camera,storyMode:c});return this.gifts.update(d,o),this.atmosphere.update({seconds:C,timeSec:s,storyDt:w,uiDt:d,theme:o,wind:O*kt.trebleSnow,snow:n.snow,low:v,reduced:n.reduced,pixelRatio:this.pixelRatio,storyMode:c,opened:n.opened||!c,treeDriftOpacity:H*pe(T,.12,.55)*(1-(n.heartOpacity||0))}),this.composer.render(),{cardFocus:re,low:v}}dispose(){this.controls.dispose(),this.aurora.dispose(),this.tree.dispose(),this.starRibbon.dispose(),this.atmosphere.dispose(),this.gallery.dispose(),this.gifts.dispose(),this.composer.dispose(),this.renderer.dispose()}}const pt=Math.PI*2,Js=i=>Math.max(0,Math.min(1,i)),Te=i=>(i=Js(i),i*i*(3-2*i)),As=[[[255,146,185],[233,95,156],[255,186,106],[255,229,219]],[[213,175,255],[249,128,201],[156,145,255],[247,234,255]],[[90,244,255],[255,83,193],[132,130,255],[225,250,255]]];function pa(i){const e=[];let t=0;for(let o=0;o<=1024;o++){const a=pt*o/1024,f=16*Math.sin(a)**3,n=-13*Math.cos(a)+5*Math.cos(2*a)+2*Math.cos(3*a)+Math.cos(4*a);o&&(t+=Math.hypot(f-e[o-1].x,n-e[o-1].y)),e.push({x:f,y:n,length:t})}let s=0;return Array.from({length:i},(o,a)=>{for(;e[s].length<t*a/i;)s++;return e[s]})}function Es(i){const e=(i%2+2)%2;return e<=1?e:2-e}class ma{constructor(e){this.canvas=e,this.ctx=e.getContext("2d"),this.near=this.speed=this.phase=0,this.previous=null,this.particles=pa(284).map(s=>({target:s,x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*20,vy:(Math.random()-.5)*20,seed:Math.random()*pt,radius:.55+Math.random()*1.05,color:Math.floor(Math.random()*4)}));const t=e.parentElement;this._onMove=s=>{const o=e.getBoundingClientRect();if(!o.width)return;const a=Math.hypot(s.clientX-o.left-o.width/2,s.clientY-o.top-o.height/2);this.near=1-Te(a/(Math.min(o.width,o.height)*.44))},this._onLeave=()=>{this.near=0},t.addEventListener("pointermove",this._onMove),t.addEventListener("pointerleave",this._onLeave)}draw(e,t=!1,s=[1,0,0]){const{canvas:o,ctx:a}=this,f=o.clientWidth,n=o.clientHeight;if(!f||!n)return;const l=Math.min(devicePixelRatio||1,1.5);(o.width!==Math.round(f*l)||o.height!==Math.round(n*l))&&(o.width=Math.round(f*l),o.height=Math.round(n*l)),a.setTransform(l,0,0,l,0,0);const u=e-this.previous;if(this.previous===null||u<0||u>.25)this.phase=Math.max(0,e-.35)/1.5,this.speed=0;else{this.speed+=(this.near-this.speed)*(1-Math.exp(-u*4));const d=Math.max(0,e-.35)-Math.max(0,this.previous-.35);this.phase+=d/(1.5-.42*this.speed)}this.previous=e;const r=this.phase%1,c=.29,v=Math.min(f,n),b=v*.4/32,x=t?0:Te((r-.19)/.1)*(1-Te((r-c)/.12)),M=t?0:Te((r-c)/.12)*(1-Te((r-.41)/.18)),m=1-.15*x+.11*M,E=1-.1*x+.07*M;a.clearRect(0,0,f,n);const L=As[0].map((d,w)=>d.map((_,P)=>Math.round(s.reduce((A,O,B)=>A+O*As[B][w][P],0))).join(",")),h=r-c;if(!t&&h>=0){const d=(1-Math.exp(-h*90))*Math.exp(-h*7)*(1+.22*this.speed),w=v*(.08+.29*(1-Math.exp(-h*14))),_=a.createRadialGradient(f/2,n/2,0,f/2,n/2,w);_.addColorStop(0,`rgba(255,232,222,${.49*d})`),_.addColorStop(.33,`rgba(${L[1]},${.32*d})`),_.addColorStop(.7,`rgba(${L[2]},${.14*d})`),_.addColorStop(1,"rgba(161,95,198,0)"),a.fillStyle=_,a.fillRect(f/2-w,n/2-w,w*2,w*2)}for(const d of this.particles){const w=t?0:e,_=Math.sin(d.seed+w*.8),P=3+(f-6)*Es(d.x+(d.vx*w+_*3)/f),A=3+(n-6)*Es(d.y+(d.vy*w+Math.cos(d.seed+w*.71)*3)/n),O=.038*(1+Math.sin(d.seed))/2,B=.46+O,y=t?1:Te((r-O)/(.19-O))*(1-Te((r-B)/(1-B))),C=f/2+d.target.x*b*m+_*1.05,T=1-.045*M*Js(d.target.y/17),I=n/2+(d.target.y-2.55)*b*E*T+Math.cos(d.seed)*1.15,R=P+(C-P)*y,k=A+(I-A)*y;a.fillStyle=`rgb(${L[d.color]})`,a.globalAlpha=.07+.09*y,a.beginPath(),a.arc(R,k,d.radius*2.6,0,pt),a.fill(),a.globalAlpha=.42+.32*y+.12*Math.sin(d.seed)**2,a.beginPath(),a.arc(R,k,d.radius,0,pt),a.fill()}a.globalAlpha=1}dispose(){const e=this.canvas.parentElement;e==null||e.removeEventListener("pointermove",this._onMove),e==null||e.removeEventListener("pointerleave",this._onLeave)}}const{particleCount:zs,playbackRate:Yt}=ce,ga=310,Ye=400,va=260,it={festive:[1,0,0],purple:[0,1,0],cyber:[0,0,1]},xt=["festive","purple","cyber"],_a={idle:["播放贺卡","play"],playing:["暂停","pause"],paused:["继续播放","play"],finished:["重播","replay"]},z=i=>document.getElementById(i),p={screen:document.querySelector(".screen"),title:document.querySelector(".title"),canvas:z("scene"),heartbeat:z("heartbeat"),message:z("message"),caption:z("caption"),photoHint:z("photo-hint"),controls:z("controls"),gestureHint:document.querySelector(".gesture-hint"),openCard:z("open-card"),introMute:z("intro-mute"),modeToggle:z("mode-toggle"),play:z("play"),icon:z("icon"),label:z("label"),scatterToggle:z("scatter-toggle"),lightsToggle:z("lights-toggle"),drawer:z("lights-drawer"),plate:z("selection-plate"),progressWrap:z("progress-wrap"),progress:z("progress"),seekTip:z("seek-tip"),bloom:z("bloom"),quality:z("quality"),spin:z("spin"),muted:z("muted"),snow:z("snow"),audioMode:z("audio-mode"),chooseSong:z("choose-song"),musicFile:z("music-file"),audioStatus:z("audio-status"),choosePhotos:z("choose-photos"),resetPhotos:z("reset-photos"),photoFiles:z("photo-files"),photoStatus:z("photo-status"),styles:{festive:z("festive"),purple:z("purple"),cyber:z("cyber")}},Me=new URLSearchParams(location.search),ei=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent);var Ns,Bs;(ei||!((Ns=navigator.mediaDevices)!=null&&Ns.getUserMedia))&&((Bs=p.audioMode.querySelector('[value="mic"]'))==null||Bs.remove());const Ds=Me.get("style")==="classic"?"festive":Me.get("style"),ks=Object.prototype.hasOwnProperty.call(it,Ds)?Ds:"purple",Us=(i,e,t,s)=>i!=null&&i!==""&&Number.isFinite(Number(i))?oe(Number(i),t,s):e,g={opened:!1,opening:!1,ready:!1,error:"",mode:"story",scattered:!1,style:ks,styleIndex:xt.indexOf(ks),bloom:Math.round(100*Us(Me.get("bloom"),.8,0,1.5)),particleLimit:Math.round(Us(Me.get("particles"),zs,512,zs)),quality:"auto",snow:!0,spin:!0,muted:Me.get("audio")==="off",reduced:!1,audioMode:Me.get("audio")==="off"?"off":"demo",audioStatus:"",photoStatus:"",customPhotos:!1,drawerOpen:!1,buttonLabel:"播放贺卡",icon:"play",progress:0,caption:"",captionOpacity:0,titleOpacity:1,seekTip:"",seekTipLeft:0,cardFocused:!1},Q=new Mo,ya=new To;let vt=new Qt,S=null,ft=null,X=null,Je=0,Fs=null,qt=!1,ye=null,ti=Date.now(),Lt=0,Wt=0,si=it[g.style],ii=it[g.style],Xt=0,It=0,oi=null,Os=!1;function $t(i){const e=pe(i,Xt,Xt+va);return si.map((t,s)=>t+(ii[s]-t)*e)}function U(i){Object.assign(g,i);const e=!Os,t=(...s)=>e||s.some(o=>o in i);if(Os=!0,t("style")&&(p.screen.classList.toggle("purple-theme",g.style==="purple"),p.screen.classList.toggle("cyber-theme",g.style==="cyber")),t("titleOpacity")&&(p.title.style.opacity=g.titleOpacity),t("error","ready")&&(p.message.classList.toggle("loading",!g.error&&!g.ready),p.message.textContent=g.error||(g.ready?"":"正在准备星尘动画…")),t("caption")&&(p.caption.textContent=g.caption),t("captionOpacity")&&(p.caption.style.opacity=g.captionOpacity),t("cardFocused")&&(p.photoHint.hidden=!g.cardFocused),t("bloom")&&(p.bloom.value=g.bloom),t("quality")&&(p.quality.value=g.quality),t("spin")&&(p.spin.checked=g.spin),t("snow")&&(p.snow.checked=g.snow),t("muted")&&(p.muted.checked=g.muted,p.introMute.textContent=g.muted?"已静音 · 点击开启声音":"开场铃音已开启 · 点击静音",p.introMute.setAttribute("aria-pressed",String(g.muted))),t("audioMode")&&(p.audioMode.value=g.audioMode,p.chooseSong.hidden=g.audioMode!=="file"),t("audioStatus")&&(p.audioStatus.textContent=g.audioStatus),t("photoStatus")&&(p.photoStatus.textContent=g.photoStatus),t("customPhotos")&&(p.resetPhotos.hidden=!g.customPhotos),t("icon")&&(p.icon.className="icon icon-"+g.icon),t("buttonLabel")&&(p.label.textContent=g.buttonLabel),t("mode","scattered","opened")){const s=g.mode==="free";p.modeToggle.textContent=s?"返回贺卡":"自由赏树",p.modeToggle.classList.toggle("in-free",s),p.play.hidden=s,p.scatterToggle.hidden=!s,p.progressWrap.hidden=s,p.scatterToggle.textContent=g.scattered?"聚成圣诞树":"散开星海",p.scatterToggle.classList.toggle("scattered",g.scattered)}if(t("progress")&&(p.progress.value=g.progress,p.progress.style.setProperty("--played",`${100*g.progress/Ye}%`)),t("seekTip","seekTipLeft")&&(p.seekTip.textContent=g.seekTip,p.seekTip.style.left=`${g.seekTipLeft}%`,p.seekTip.classList.toggle("visible",!!g.seekTip)),t("ready","opened","opening")){const s=g.opened&&!g.opening;p.openCard.disabled=!g.ready,p.openCard.classList.toggle("opening",g.opening),p.openCard.hidden=s,p.controls.classList.toggle("active",g.opened),p.controls.classList.toggle("launching",g.opening),p.play.disabled=!g.ready,p.modeToggle.disabled=!g.opened,p.lightsToggle.disabled=!g.opened,p.progress.disabled=!g.ready||!g.opened}if(t("drawerOpen")&&(p.lightsToggle.setAttribute("aria-expanded",String(g.drawerOpen)),p.drawer.setAttribute("aria-hidden",String(!g.drawerOpen)),p.drawer.inert=!g.drawerOpen,p.drawer.classList.toggle("expanded",g.drawerOpen),p.gestureHint.style.visibility=g.drawerOpen?"hidden":"visible"),t("styleIndex")&&(p.plate.style.transform=`translateX(${g.styleIndex*100}%)`),t("style","ready","drawerOpen"))for(const s of xt){const o=p.styles[s],a=g.style===s;o.classList.toggle("selected",a),o.setAttribute("aria-pressed",String(a)),o.disabled=!g.ready||!g.drawerOpen}}const Se={get data(){return g},get bell(){return Fs},set bell(i){Fs=i}};function ba(){!g.ready||g.opened||(U({opened:!0,opening:!0}),Mt(),setTimeout(()=>U({opening:!1}),ga))}function Mt(){if(!S||!g.ready||!g.opened)return;const i=Date.now();Q.state==="idle"&&(Wt=(i-ti)/1e3%ue),Q.state==="finished"&&(Wt=0,S.resetEffects(),S.lastPhase=null,S.spinPhase=0,S.resetCamera(),vt=new Qt),["idle","finished"].includes(Q.state)&&Po(Se,()=>new(window.AudioContext||window.webkitAudioContext)),Q.state==="playing"&&He(Se),Q.toggle(i),ai(Q.time,g.titleOpacity)}function ai(i,e=1){const[t,s]=_a[Q.state],o=g.mode==="story"?Ks(i):{caption:"",captionOpacity:0},a={buttonLabel:t,icon:s,progress:Math.round(i/ue*Ye),caption:o.caption,captionOpacity:Math.round(o.captionOpacity*20)/20,titleOpacity:e},f={};for(const[n,l]of Object.entries(a))l!==g[n]&&(f[n]=l);Object.keys(f).length&&U(f)}async function Jt(i,e){var o,a,f;const t=++Je;if(X==null||X.close(),X=null,vt=new Qt,U({audioMode:i,audioStatus:i==="file"?"正在读取音乐…":i==="mic"?"正在连接麦克风…":""}),i==="off"||i==="demo")return;let s;try{const n=new(window.AudioContext||window.webkitAudioContext);if(s=new Ro(n),(f=(a=(o=n.resume)==null?void 0:o.call(n))==null?void 0:a.catch)==null||f.call(a,()=>{}),i==="mic"){const l=await navigator.mediaDevices.getUserMedia({audio:!0});s.stream=l,t===Je&&(s.mic=n.createMediaStreamSource(l),s.mic.connect(s.analyser))}else{const l=await e();if(t!==Je){s.close();return}s.clip=await new Promise((u,r)=>{const c=n.decodeAudioData(l,u,r);c!=null&&c.then&&c.then(u,r)})}if(t!==Je){s.close();return}X=s,U({audioStatus:i==="mic"?"麦克风已连接":"音乐已就绪"})}catch(n){if(s==null||s.close(),t!==Je)return;const l=String(n.message||n);U({audioMode:"off",audioStatus:/cancel/i.test(l)?"":i==="mic"?"麦克风未连接，请检查权限或选择音乐。":"音乐读取失败，请尝试 MP3 或 WAV。"})}}function wa(i){if(!it[i]||i===g.style)return;const e=Date.now();si=$t(e),ii=it[i],Xt=e,U({style:i,styleIndex:xt.indexOf(i)});const t=new URL(location.href);t.searchParams.set("style",i==="festive"?"classic":i),history.replaceState(null,"",t)}function ri(i){He(Se),X==null||X.stopSource(),S==null||S.resetEffects(),ye=oe(ue*i/Ye,0,ue),U({seekTip:So(ye),seekTipLeft:oe(ye/ue*100,10,90)})}function es(i){He(Se);const e=i==null?ye:ue*i/Ye;ye=null,g.seekTip&&U({seekTip:""}),e!=null&&(X==null||X.stopSource(),S==null||S.resetEffects(),Q.seek(e,Date.now()))}const ts=ce.shots,_t=ts.findIndex(i=>i[1]==="heart"),et=_t>0?ts[_t-1][0]:1/0;var Vs;const Nt=_t>0?(Vs=ts.slice(_t).find(i=>i[1]!=="heart"))==null?void 0:Vs[0]:et;function ni(i){if(oi=requestAnimationFrame(ni),qt||!S)return;const e=Date.now(),t=It?i-It:16.7;It=i;const s=Math.min(.1,Math.max(.001,t/1e3));t<400&&(S.slow=ya.sample(t,e));const o=g.mode==="free",a=!o&&Q.state==="idle",f=o?Q.time:ye??Q.tick(e);Lt=a?(e-ti)/1e3%ue:0;const n=f/Yt,{reveal:l,lighting:u,flash:r}=wo(n,g.opened,g.reduced),c=o||ye==null&&(a||Q.state==="playing");if(X==null||X.sync(c&&(!a||o),o?i/1e3:n,g.muted),c){const m=o?i/1e3:a?Lt:n,E=X?X.sample(m):g.audioMode==="demo"?Co(m):[0,0,0];vt.update(E,s)}const v=$t(e),b=!o&&f>=et&&f<Nt;p.heartbeat.hidden=!b;let x=0,M=1;if(b){ft||(ft=new ma(p.heartbeat));const m=pe(f,et,et+.55)*(1-pe(f,Nt-.55,Nt));p.heartbeat.style.opacity=m,ft.draw((f-et)/Yt,g.reduced,v),x=m*.86,M=Math.round((1-m)*40)/40}else ft&&(ft.previous=null);S.draw({time:f,idleTime:Lt+Wt,timeSec:i/1e3,theme:v,lighting:u,flash:r,options:{...g,reveal:l,heartOpacity:x,seeking:ye!=null},rhythm:vt,storyDt:c?s:0,uiDt:s}),g.cardFocused!==S.gallery.selectedIndex>=0&&U({cardFocused:S.gallery.selectedIndex>=0}),ai(f,M)}function xa(){try{S=new da(p.canvas,()=>{});const i=()=>{const{width:e,height:t}=p.canvas.getBoundingClientRect();e&&t&&S.resize(e,t,devicePixelRatio)};window.addEventListener("resize",i),i(),U({ready:!0,error:""}),oi=requestAnimationFrame(ni)}catch(i){console.error(i),U({ready:!1,error:"3D 动画无法启动，请使用支持 WebGL 的现代浏览器（如 Chrome、Edge 或 Safari）打开。"})}}p.openCard.onclick=()=>{ba(),Me.get("audio")==="mic"&&!ei&&p.audioMode.querySelector('[value="mic"]')&&Jt("mic")};p.introMute.onclick=()=>{const i=!g.muted;i&&He(Se),U({muted:i})};p.play.onclick=Mt;let Ls=!1;p.modeToggle.onclick=()=>{(g.mode==="story"?"free":"story")==="free"?(Ls=Q.state==="playing",Q.pause(Date.now()),S==null||S.gallery.clearSelection(),U({mode:"free",scattered:!1,caption:"",captionOpacity:0})):(S==null||S.gallery.clearSelection(),U({mode:"story",scattered:!1}),Ls&&Q.state==="paused"&&Mt())};p.scatterToggle.onclick=()=>{U({scattered:!g.scattered})};p.lightsToggle.onclick=()=>U({drawerOpen:!g.drawerOpen});for(const i of xt)p.styles[i].onclick=()=>wa(i);p.bloom.oninput=i=>U({bloom:oe(i.target.valueAsNumber,0,150)});p.quality.onchange=i=>U({quality:i.target.value});p.spin.onchange=i=>U({spin:i.target.checked});p.snow.onchange=i=>U({snow:i.target.checked});p.muted.onchange=i=>{i.target.checked&&He(Se),U({muted:i.target.checked})};const fi=()=>{p.musicFile.value="",p.musicFile.click()};p.chooseSong.onclick=fi;p.audioMode.onchange=i=>{i.target.value==="file"?(i.target.value=g.audioMode,fi()):Jt(i.target.value)};p.musicFile.onchange=()=>{var e;const i=(e=p.musicFile.files)==null?void 0:e[0];i&&Jt("file",()=>i.arrayBuffer())};p.choosePhotos.onclick=()=>{p.photoFiles.value="",p.photoFiles.click()};p.photoFiles.onchange=async()=>{var i;if(!(!S||!((i=p.photoFiles.files)!=null&&i.length))){U({photoStatus:"正在载入照片…"});try{const e=await S.gallery.setCustomFiles(p.photoFiles.files);U({customPhotos:e>0,photoStatus:e?`已替换 ${e} 张拍立得照片（仅本地预览）`:"未读取到有效图片"})}catch{U({photoStatus:"照片读取失败，请选择 JPG / PNG / WebP 图片。"})}}};p.resetPhotos.onclick=()=>{S==null||S.gallery.resetDefaultImages(),U({customPhotos:!1,photoStatus:"已恢复默认插画"})};let Ve;function ss(i){const{left:e,width:t}=p.progress.getBoundingClientRect(),s=oe((i.clientX-e-6)/Math.max(1,t-12),0,1);ri(Math.round(s*Ye))}p.progress.addEventListener("input",()=>ri(p.progress.valueAsNumber));p.progress.addEventListener("change",()=>es(p.progress.valueAsNumber));p.progress.addEventListener("pointerdown",i=>{p.progress.disabled||i.button!==0||Ve!==void 0||(i.preventDefault(),Ve=i.pointerId,p.progress.focus({preventScroll:!0}),p.progress.setPointerCapture(Ve),ss(i))});p.progress.addEventListener("pointermove",i=>{i.pointerId===Ve&&ss(i)});function is(i){i.pointerId===Ve&&(i.type==="pointerup"&&ss(i),Ve=void 0,ye!=null&&es(null))}p.progress.addEventListener("pointerup",is);p.progress.addEventListener("pointercancel",is);p.progress.addEventListener("lostpointercapture",is);let Oe=null,Is=0,Ue=null,Bt=null;p.canvas.addEventListener("pointerdown",i=>{i.button===0&&(g.drawerOpen&&U({drawerOpen:!1}),Oe={x:i.clientX,y:i.clientY,t:Date.now()})});p.canvas.addEventListener("pointerup",i=>{if(!Oe||!S)return;const e=Math.hypot(i.clientX-Oe.x,i.clientY-Oe.y),t=Date.now()-Oe.t;if(Oe=null,e>7||t>320)return;const s=Date.now();if(Ue&&s-Is<280&&Math.hypot(i.clientX-Ue.x,i.clientY-Ue.y)<32){clearTimeout(Bt),Ue=null,S.resetCamera();return}Is=s,Ue={x:i.clientX,y:i.clientY},clearTimeout(Bt),Bt=setTimeout(()=>{Ue=null,S.launchAtScreen(i.clientX,i.clientY)},240)});window.addEventListener("keydown",i=>{var e,t,s,o;if(!(i.altKey||i.ctrlKey||i.metaKey||(t=(e=i.target).closest)!=null&&t.call(e,"input,select,textarea,[contenteditable]"))){if(i.key==="Escape")(S==null?void 0:S.gallery.selectedIndex)>=0?S.gallery.clearSelection():g.drawerOpen&&U({drawerOpen:!1});else if(i.code==="Space"){if((o=(s=i.target).closest)!=null&&o.call(s,"button")&&i.target.closest("button").id!=="play")return;i.preventDefault(),i.repeat||(g.opened?g.mode==="story"?Mt():U({scattered:!g.scattered}):p.openCard.click())}else if(g.opened&&g.mode==="story"&&["ArrowLeft","ArrowRight"].includes(i.key)){i.preventDefault();const a=oe(Q.time+(i.key==="ArrowLeft"?-2:2)*Yt,0,ue);es(a/ue*Ye)}}});const mt=matchMedia("(prefers-reduced-motion: reduce)");function li(){U({reduced:mt.matches,snow:!mt.matches,spin:!mt.matches})}mt.addEventListener("change",li);document.addEventListener("visibilitychange",()=>{qt=document.hidden,qt&&(He(Se),X==null||X.stopSource(),Q.pause(Date.now()))});Me.has("debug")&&(window.previewState=()=>({...g,time:Q.time,theme:$t(Date.now()),low:!!(S!=null&&S.low),dpr:S==null?void 0:S.pixelRatio,selectedCard:(S==null?void 0:S.gallery.selectedIndex)??-1}));li();xa();

import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{$s as t,Bi as n,Bt as r,Fs as i,Kt as a,Lr as o,Ri as s,Rt as c,Vt as l,Xi as u,Zi as d,a as f,c as p,i as m,l as h,o as g,s as _}from"./iframe-BRuvSDl2.js";import{n as v,t as y}from"./Column-DGNDJQMf.js";import{n as b,t as x}from"./useTrackException-FFWLJS_8.js";import{n as S,t as C}from"./Button-Z1xKXNoj.js";import{n as w,t as T}from"./Box-C31rOQoT.js";import{i as E,o as D,r as O}from"./index.esm-Cruh_qDv.js";import{n as k,t as A}from"./useBottomSheet-oHF_w9bq.js";import{n as j,t as ee}from"./ParkingLicensePlateFormProvider-DRdwiUZm.js";import{n as te,t as M}from"./ParkingSessionAddLicensePlate-BLurOAOS.js";import{n as N,t as P}from"./ParkingSessionSelectLicensePlate-BSiS4kAA.js";import{n as F,t as I}from"./ParkingSessionFormProvider-CRPcBNPu.js";var L,R,z;function B(){return(B=e((()=>{L=t(),O(),A(),S(),m(),d(),x(),R=i(),z=({setLicensePlate:e})=>{let{close:t}=k(),{handleSubmit:n,reset:r}=D(),{saveLicensePlate:i,editLicensePlate:a,isLoadingAddLicensePlate:o,isLoadingEditLicensePlate:c,isErrorAddLicensePlate:l,isErrorEditLicensePlate:d}=_(),{licensePlates:f}=g(),p=b(),m=L.useCallback(async n=>{let o=f?.find(({vehicle_id:e})=>e===n.vehicle_id);try{n.visitor_name&&(o?o.visitor_name!==n.visitor_name&&await a({id:o.id,vehicle_id:o.vehicle_id,visitor_name:n.visitor_name}):await i({vehicle_id:n.vehicle_id,visitor_name:n.visitor_name})),e({...o,...n}),t(),r()}catch(e){u(e),p(s.parkingLicensePlate,`ParkingSessionAddLicensePlateSubmitButton.tsx`,{error:e})}},[f,t,p,r,e,i,a]);return R.jsx(C,{isError:l||d,isLoading:o||c,label:`Gereed`,onPress:n(m),testID:`ParkingSessionAddLicensePlateSubmitButton`})};try{z.displayName=`ParkingSessionAddLicensePlateSubmitButton`,z.__docgenInfo={description:``,displayName:`ParkingSessionAddLicensePlateSubmitButton`,filePath:`/Users/runner/work/1/s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,methods:[],props:{setLicensePlate:{defaultValue:null,declarations:[{fileName:`s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,name:`TypeLiteral`}],description:``,name:`setLicensePlate`,required:!0,tags:{},type:{name:`(licensePlate: Optional<ParkingLicensePlate, "id" | "visitor_name">) => void`}}},tags:{}}}catch{}})))()}var V,H;function U(){return(U=e((()=>{O(),w(),v(),B(),j(),te(),N(),m(),l(),r(),V=i(),H=()=>{let e=f(),{watch:t}=D(),n=a(),{field:{onChange:r}}=E({name:`licensePlate`}),{forced_license_plate_list:i}=e;return V.jsx(T,{grow:!0,children:V.jsx(y,{grow:1,gutter:`lg`,children:V.jsxs(ee,{defaultValues:{vehicle_id:t(`licensePlate`)?.vehicle_id},children:[!i&&V.jsxs(V.Fragment,{children:[V.jsx(M,{}),V.jsx(z,{setLicensePlate:r})]}),n?.scope===c.permitHolder&&V.jsx(P,{setLicensePlate:r})]})})})}})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{o(),p(),F(),U(),W=i(),G=Array.from({length:10},(e,t)=>({id:String(t+1),vehicle_id:`CAR${t+1}`,visitor_name:`Bezoeker ${t+1}`})),K={component:H,decorators:[e=>W.jsx(I,{children:W.jsx(e,{})})],parameters:{bottomSheet:{isOpen:!0}}},q={},J={parameters:{parking:{isLoadingLicensePlates:!0}}},Y={parameters:{parking:{licensePlates:[]}}},X={parameters:{parking:{currentPermit:{...h,forced_license_plate_list:!0}}}},Z={parameters:{parking:{licensePlates:G}}},Q=[`Default`,`Loading`,`NoSavedLicensePlates`,`ForceLicensePlateList`,`MaximumSavedLicensePlatesAvailable`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: {
    parking: {
      isLoadingLicensePlates: true
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  parameters: {
    parking: {
      licensePlates: []
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: {
    parking: {
      currentPermit: {
        ...permitMock,
        forced_license_plate_list: true
      }
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  parameters: {
    parking: {
      licensePlates: maximumLicensePlates
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{q as Default,X as ForceLicensePlateList,J as Loading,Z as MaximumSavedLicensePlatesAvailable,Y as NoSavedLicensePlates,Q as __namedExportsOrder,K as default};
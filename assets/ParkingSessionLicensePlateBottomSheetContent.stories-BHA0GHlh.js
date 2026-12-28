import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{$t as t,Ha as n,Qt as r,Wa as i,Xt as a,Zc as o,a as s,c,di as l,eo as u,hl as d,i as f,in as p,l as m,o as h,s as g,to as _}from"./iframe-JNvnmXGL.js";import{n as v,t as y}from"./Column-xeGixMKf.js";import{n as b,t as x}from"./useTrackException-BWqjIXI3.js";import{n as S,t as C}from"./Button-SwxUyxm_.js";import{n as w,t as T}from"./Box-DiwX-jBg.js";import{i as E,o as D,r as O}from"./index.esm-BECGuh33.js";import{n as k,t as A}from"./useBottomSheet-Bu-TMHjm.js";import{n as j,t as ee}from"./ParkingLicensePlateFormProvider-B5zFAAhs.js";import{n as te,t as M}from"./ParkingSessionAddLicensePlate-ZILY5fJw.js";import{n as N,t as P}from"./ParkingSessionSelectLicensePlate-CuhzQujh.js";import{n as F,t as I}from"./ParkingSessionFormProvider-sNxFUlgu.js";var L,R,z;function B(){return(B=e((()=>{L=d(),O(),A(),S(),f(),_(),x(),R=o(),z=({setLicensePlate:e})=>{let{close:t}=k(),{handleSubmit:r,reset:i}=D(),{saveLicensePlate:a,editLicensePlate:o,isLoadingAddLicensePlate:s,isLoadingEditLicensePlate:c,isErrorAddLicensePlate:l,isErrorEditLicensePlate:d}=g(),{licensePlates:f}=h(),p=b(),m=L.useCallback(async r=>{let s=f?.find(({vehicle_id:e})=>e===r.vehicle_id);try{r.visitor_name&&(s?s.visitor_name!==r.visitor_name&&await o({id:s.id,vehicle_id:s.vehicle_id,visitor_name:r.visitor_name}):await a({vehicle_id:r.vehicle_id,visitor_name:r.visitor_name})),e({...s,...r}),t(),i()}catch(e){u(e),p(n.parkingLicensePlate,`ParkingSessionAddLicensePlateSubmitButton.tsx`,{error:e})}},[f,t,p,i,e,a,o]);return R.jsx(C,{isError:l||d,isLoading:s||c,label:`Gereed`,onPress:r(m),testID:`ParkingSessionAddLicensePlateSubmitButton`})};try{z.displayName=`ParkingSessionAddLicensePlateSubmitButton`,z.__docgenInfo={description:``,displayName:`ParkingSessionAddLicensePlateSubmitButton`,filePath:`/Users/runner/work/1/s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,methods:[],props:{setLicensePlate:{defaultValue:null,declarations:[{fileName:`s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,name:`TypeLiteral`}],description:``,name:`setLicensePlate`,required:!0,tags:{},type:{name:`(licensePlate: Optional<ParkingLicensePlate, "id" | "visitor_name">) => void`}}},tags:{}}}catch{}})))()}var V,H;function U(){return(U=e((()=>{O(),w(),v(),B(),j(),te(),N(),f(),t(),r(),V=o(),H=()=>{let e=s(),{watch:t}=D(),n=p(),{field:{onChange:r}}=E({name:`licensePlate`}),{forced_license_plate_list:i}=e;return V.jsx(T,{grow:!0,children:V.jsx(y,{grow:1,gutter:`lg`,children:V.jsxs(ee,{defaultValues:{vehicle_id:t(`licensePlate`)?.vehicle_id},children:[!i&&V.jsxs(V.Fragment,{children:[V.jsx(M,{}),V.jsx(z,{setLicensePlate:r})]}),n?.scope===a.permitHolder&&V.jsx(P,{setLicensePlate:r})]})})})}})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{l(),c(),F(),U(),W=o(),G=Array.from({length:10},(e,t)=>({id:String(t+1),vehicle_id:`CAR${t+1}`,visitor_name:`Bezoeker ${t+1}`})),K={component:H,decorators:[e=>W.jsx(I,{children:W.jsx(e,{})})],parameters:{bottomSheet:{isOpen:!0}}},q={},J={parameters:{parking:{isLoadingLicensePlates:!0}}},Y={parameters:{parking:{licensePlates:[]}}},X={parameters:{parking:{currentPermit:{...m,forced_license_plate_list:!0}}}},Z={parameters:{parking:{licensePlates:G}}},Q=[`Default`,`Loading`,`NoSavedLicensePlates`,`ForceLicensePlateList`,`MaximumSavedLicensePlatesAvailable`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
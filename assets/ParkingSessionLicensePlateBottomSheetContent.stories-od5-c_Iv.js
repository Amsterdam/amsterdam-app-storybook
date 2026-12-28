import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Bi as t,Bt as n,Kt as r,Lr as i,Ls as a,Ri as o,Rt as s,Vt as c,Xi as l,Zi as u,a as d,c as f,i as p,l as m,o as h,s as g,tc as _}from"./iframe-yQ9uVgQS.js";import{n as v,t as y}from"./Column-Eqs4oLsK.js";import{n as b,t as x}from"./useTrackException-CvFLQOj-.js";import{n as S,t as C}from"./Button-M_a7vUPI.js";import{n as w,t as T}from"./Box-DObo53Jr.js";import{i as E,o as D,r as O}from"./index.esm-z1bhqOwh.js";import{n as k,t as A}from"./useBottomSheet-DMf412Ox.js";import{n as j,t as ee}from"./ParkingLicensePlateFormProvider-EvS5wohf.js";import{n as te,t as M}from"./ParkingSessionAddLicensePlate-dpi944S2.js";import{n as N,t as P}from"./ParkingSessionSelectLicensePlate-DPQh8Eme.js";import{n as F,t as I}from"./ParkingSessionFormProvider-UyhwHcZH.js";var L,R,z;function B(){return(B=e((()=>{L=_(),O(),A(),S(),p(),u(),x(),R=a(),z=({setLicensePlate:e})=>{let{close:t}=k(),{handleSubmit:n,reset:r}=D(),{saveLicensePlate:i,editLicensePlate:a,isLoadingAddLicensePlate:s,isLoadingEditLicensePlate:c,isErrorAddLicensePlate:u,isErrorEditLicensePlate:d}=g(),{licensePlates:f}=h(),p=b(),m=L.useCallback(async n=>{let s=f?.find(({vehicle_id:e})=>e===n.vehicle_id);try{n.visitor_name&&(s?s.visitor_name!==n.visitor_name&&await a({id:s.id,vehicle_id:s.vehicle_id,visitor_name:n.visitor_name}):await i({vehicle_id:n.vehicle_id,visitor_name:n.visitor_name})),e({...s,...n}),t(),r()}catch(e){l(e),p(o.parkingLicensePlate,`ParkingSessionAddLicensePlateSubmitButton.tsx`,{error:e})}},[f,t,p,r,e,i,a]);return R.jsx(C,{isError:u||d,isLoading:s||c,label:`Gereed`,onPress:n(m),testID:`ParkingSessionAddLicensePlateSubmitButton`})};try{z.displayName=`ParkingSessionAddLicensePlateSubmitButton`,z.__docgenInfo={description:``,displayName:`ParkingSessionAddLicensePlateSubmitButton`,filePath:`/Users/runner/work/1/s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,methods:[],props:{setLicensePlate:{defaultValue:null,declarations:[{fileName:`s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,name:`TypeLiteral`}],description:``,name:`setLicensePlate`,required:!0,tags:{},type:{name:`(licensePlate: Optional<ParkingLicensePlate, "id" | "visitor_name">) => void`}}},tags:{}}}catch{}})))()}var V,H;function U(){return(U=e((()=>{O(),w(),v(),B(),j(),te(),N(),p(),c(),n(),V=a(),H=()=>{let e=d(),{watch:t}=D(),n=r(),{field:{onChange:i}}=E({name:`licensePlate`}),{forced_license_plate_list:a}=e;return V.jsx(T,{grow:!0,children:V.jsx(y,{grow:1,gutter:`lg`,children:V.jsxs(ee,{defaultValues:{vehicle_id:t(`licensePlate`)?.vehicle_id},children:[!a&&V.jsxs(V.Fragment,{children:[V.jsx(M,{}),V.jsx(z,{setLicensePlate:i})]}),n?.scope===s.permitHolder&&V.jsx(P,{setLicensePlate:i})]})})})}})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),f(),F(),U(),W=a(),G=Array.from({length:10},(e,t)=>({id:String(t+1),vehicle_id:`CAR${t+1}`,visitor_name:`Bezoeker ${t+1}`})),K={component:H,decorators:[e=>W.jsx(I,{children:W.jsx(e,{})})],parameters:{bottomSheet:{isOpen:!0}}},q={},J={parameters:{parking:{isLoadingLicensePlates:!0}}},Y={parameters:{parking:{licensePlates:[]}}},X={parameters:{parking:{currentPermit:{...m,forced_license_plate_list:!0}}}},Z={parameters:{parking:{licensePlates:G}}},Q=[`Default`,`Loading`,`NoSavedLicensePlates`,`ForceLicensePlateList`,`MaximumSavedLicensePlatesAvailable`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Bc as t,Ea as n,Jt as r,Kt as i,Sc as a,Ta as o,Yt as s,a as c,c as l,en as u,ha as d,i as f,l as p,o as m,pa as h,s as g,si as _}from"./iframe-DOUU0ZrD.js";import{n as v,t as y}from"./Column-BnnYp7wS.js";import{n as b,t as x}from"./useTrackException-DX8hQB7N.js";import{n as S,t as C}from"./Button-DNPKNCSt.js";import{n as w,t as T}from"./Box-BBbezmaU.js";import{i as E,o as D,r as O}from"./index.esm-CPjubi4t.js";import{n as k,t as A}from"./useBottomSheet-CKLlXzrd.js";import{n as ee,t as te}from"./ParkingLicensePlateFormProvider-C3o4iWvy.js";import{n as j,t as M}from"./ParkingSessionAddLicensePlate-CKkJmj-F.js";import{n as N,t as P}from"./ParkingSessionSelectLicensePlate-Dd-8TZ3k.js";import{n as F,t as I}from"./ParkingSessionFormProvider-DzTzc6Rq.js";var L,R,z;function B(){return(B=e((()=>{L=t(),O(),A(),S(),f(),n(),x(),R=a(),z=({setLicensePlate:e})=>{let{close:t}=k(),{handleSubmit:n,reset:r}=D(),{saveLicensePlate:i,editLicensePlate:a,isLoadingAddLicensePlate:s,isLoadingEditLicensePlate:c,isErrorAddLicensePlate:l,isErrorEditLicensePlate:u}=g(),{licensePlates:d}=m(),f=b(),p=L.useCallback(async n=>{let s=d?.find(({vehicle_id:e})=>e===n.vehicle_id);try{n.visitor_name&&(s?s.visitor_name!==n.visitor_name&&await a({id:s.id,vehicle_id:s.vehicle_id,visitor_name:n.visitor_name}):await i({vehicle_id:n.vehicle_id,visitor_name:n.visitor_name})),e({...s,...n}),t(),r()}catch(e){o(e),f(h.parkingLicensePlate,`ParkingSessionAddLicensePlateSubmitButton.tsx`,{error:e})}},[d,t,f,r,e,i,a]);return R.jsx(C,{isError:l||u,isLoading:s||c,label:`Gereed`,onPress:n(p),testID:`ParkingSessionAddLicensePlateSubmitButton`})};try{z.displayName=`ParkingSessionAddLicensePlateSubmitButton`,z.__docgenInfo={description:``,displayName:`ParkingSessionAddLicensePlateSubmitButton`,filePath:`/Users/runner/work/1/s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,methods:[],props:{setLicensePlate:{defaultValue:null,declarations:[{fileName:`s/src/modules/parking/components/form/bottomsheet/ParkingSessionAddLicensePlateSubmitButton.tsx`,name:`TypeLiteral`}],description:``,name:`setLicensePlate`,required:!0,tags:{},type:{name:`(licensePlate: Optional<ParkingLicensePlate, "id" | "visitor_name">) => void`}}},tags:{}}}catch{}})))()}var V,H;function U(){return(U=e((()=>{O(),w(),v(),B(),ee(),j(),N(),f(),s(),r(),V=a(),H=()=>{let e=c(),{watch:t}=D(),n=u(),{field:{onChange:r}}=E({name:`licensePlate`}),{forced_license_plate_list:a}=e;return V.jsx(T,{grow:!0,children:V.jsx(y,{grow:1,gutter:`lg`,children:V.jsxs(te,{defaultValues:{vehicle_id:t(`licensePlate`)?.vehicle_id},children:[!a&&V.jsxs(V.Fragment,{children:[V.jsx(M,{}),V.jsx(z,{setLicensePlate:r})]}),n?.scope===i.permitHolder&&V.jsx(P,{setLicensePlate:r})]})})})}})))()}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{_(),l(),F(),U(),W=a(),G=Array.from({length:10},(e,t)=>({id:String(t+1),vehicle_id:`CAR${t+1}`,visitor_name:`Bezoeker ${t+1}`})),K={component:H,decorators:[e=>W.jsx(I,{children:W.jsx(e,{})})],parameters:{bottomSheet:{isOpen:!0}}},q={},J={parameters:{parking:{isLoadingLicensePlates:!0}}},Y={parameters:{parking:{licensePlates:[]}}},X={parameters:{parking:{currentPermit:{...p,forced_license_plate_list:!0}}}},Z={parameters:{parking:{licensePlates:G}}},Q=[`Default`,`Loading`,`NoSavedLicensePlates`,`ForceLicensePlateList`,`MaximumSavedLicensePlatesAvailable`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
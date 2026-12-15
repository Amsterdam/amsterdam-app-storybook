import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-CAfMLIKe.js";import{t as n}from"./jsx-runtime-BB9-612F.js";import{A as r,F as i,O as a,P as o}from"./service-BdAezOYC.js";import{n as s,t as c}from"./Column-DBnE2hYj.js";import{n as l,t as u}from"./Phrase-Bw7XLuTO.js";import{n as d,t as f}from"./Title-C6ZJJcea.js";import{n as p,t as m}from"./Row-BmfK4LfA.js";import{n as h,t as g}from"./Button-DiuLTy1L.js";import{n as _,t as v}from"./Box-BxbUKbkI.js";import{n as y,t as b}from"./SingleSelectable-C3B0p9Fv.js";import{n as x,t as S}from"./useBottomSheet-BEIXiLz5.js";import{n as C,t as w}from"./useGetSecureItem-DHL_yBUJ.js";var T,E;function D(){return(D=e((()=>{S(),h(),_(),y(),s(),p(),l(),d(),w(),r(),T=n(),E=({callback:e})=>{let{close:t}=x(),{item:n}=C(a.userPhone),{item:r}=C(a.userEmail);return(0,T.jsx)(v,{children:(0,T.jsxs)(c,{gutter:`md`,children:[(0,T.jsx)(f,{level:`h4`,text:`Wilt uw deze opgeslagen gegevens gebruiken?`}),(0,T.jsxs)(c,{gutter:`lg`,children:[!!n&&(0,T.jsx)(c,{gutter:`no`,children:(0,T.jsxs)(b,{children:[(0,T.jsx)(u,{accessible:!1,emphasis:`strong`,children:`Telefoonnummer`}),(0,T.jsx)(u,{accessible:!1,children:n})]})}),!!r&&(0,T.jsx)(c,{gutter:`no`,children:(0,T.jsxs)(b,{children:[(0,T.jsx)(u,{accessible:!1,emphasis:`strong`,children:`E-mailadres`}),(0,T.jsx)(u,{accessible:!1,children:r})]})}),(0,T.jsxs)(m,{align:`between`,flex:1,gutter:`md`,children:[(0,T.jsx)(g,{flex:1,label:`Ja, invullen`,onPress:()=>{e(),t()},testID:`UserBottomSheetPrefillDetailsPrefillButton`}),(0,T.jsx)(g,{flex:1,label:`Nee, bedankt`,onPress:t,testID:`UserBottomSheetPrefillDetailsCancelButton`,variant:`secondary`})]})]})]})})};try{E.displayName=`PrefillDetailsBottomSheetContent`,E.__docgenInfo={description:``,displayName:`PrefillDetailsBottomSheetContent`,filePath:`/Users/runner/work/1/s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,methods:[],props:{callback:{defaultValue:null,declarations:[{fileName:`s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,name:`TypeLiteral`}],description:``,name:`callback`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{o(),r(),D(),O=t(),k={component:E,render:({phone:e,email:t,...n})=>(i(a.userPhone,e??``),i(a.userEmail,t??``),(0,O.createElement)(E,{...n,key:(e??``)+(t??``)})),argTypes:{phone:{control:{type:`text`}},email:{control:{type:`text`}}}},A={args:{phone:`0612345678`,email:`test@amsterdam.nl`,callback:()=>null}},j={args:{phone:void 0,email:`test@amsterdam.nl`,callback:()=>null}},M={args:{phone:`0612345678`,email:void 0,callback:()=>null}},N=[`EmailAndPhone`,`EmailOnly`,`PhoneOnly`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: 'test@amsterdam.nl',
    callback: () => null
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    phone: undefined,
    email: 'test@amsterdam.nl',
    callback: () => null
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: undefined,
    callback: () => null
  }
}`,...M.parameters?.docs?.source}}}})))()}P();export{A as EmailAndPhone,j as EmailOnly,M as PhoneOnly,N as __namedExportsOrder,k as default};
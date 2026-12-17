import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{$s as t,An as n,Fs as r,In as i,Ln as a,Mn as o}from"./iframe-BRuvSDl2.js";import{n as s,t as c}from"./Column-DGNDJQMf.js";import{n as l,t as u}from"./Phrase-BQ1_qrw3.js";import{n as d,t as f}from"./Title-BgYTLePk.js";import{n as p,t as m}from"./Row-DS4l23k2.js";import{n as h,t as g}from"./Button-Z1xKXNoj.js";import{n as _,t as v}from"./Box-C31rOQoT.js";import{n as y,t as b}from"./SingleSelectable-DdSx6qmf.js";import{n as x,t as S}from"./useBottomSheet-oHF_w9bq.js";import{n as C,t as w}from"./useGetSecureItem-CvNV-2tq.js";var T,E;function D(){return(D=e((()=>{S(),h(),_(),y(),s(),p(),l(),d(),w(),o(),T=r(),E=({callback:e})=>{let{close:t}=x(),{item:r}=C(n.userPhone),{item:i}=C(n.userEmail);return T.jsx(v,{children:T.jsxs(c,{gutter:`md`,children:[T.jsx(f,{level:`h4`,text:`Wilt uw deze opgeslagen gegevens gebruiken?`}),T.jsxs(c,{gutter:`lg`,children:[!!r&&T.jsx(c,{gutter:`no`,children:T.jsxs(b,{children:[T.jsx(u,{accessible:!1,emphasis:`strong`,children:`Telefoonnummer`}),T.jsx(u,{accessible:!1,children:r})]})}),!!i&&T.jsx(c,{gutter:`no`,children:T.jsxs(b,{children:[T.jsx(u,{accessible:!1,emphasis:`strong`,children:`E-mailadres`}),T.jsx(u,{accessible:!1,children:i})]})}),T.jsxs(m,{align:`between`,flex:1,gutter:`md`,children:[T.jsx(g,{flex:1,label:`Ja, invullen`,onPress:()=>{e(),t()},testID:`UserBottomSheetPrefillDetailsPrefillButton`}),T.jsx(g,{flex:1,label:`Nee, bedankt`,onPress:t,testID:`UserBottomSheetPrefillDetailsCancelButton`,variant:`secondary`})]})]})]})})};try{E.displayName=`PrefillDetailsBottomSheetContent`,E.__docgenInfo={description:``,displayName:`PrefillDetailsBottomSheetContent`,filePath:`/Users/runner/work/1/s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,methods:[],props:{callback:{defaultValue:null,declarations:[{fileName:`s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,name:`TypeLiteral`}],description:``,name:`callback`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{i(),o(),D(),O=t(),k={component:E,render:({phone:e,email:t,...r})=>(a(n.userPhone,e??``),a(n.userEmail,t??``),O.createElement(E,{...r,key:(e??``)+(t??``)})),argTypes:{phone:{control:{type:`text`}},email:{control:{type:`text`}}}},A={args:{phone:`0612345678`,email:`test@amsterdam.nl`,callback:()=>null}},j={args:{phone:void 0,email:`test@amsterdam.nl`,callback:()=>null}},M={args:{phone:`0612345678`,email:void 0,callback:()=>null}},N=[`EmailAndPhone`,`EmailOnly`,`PhoneOnly`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
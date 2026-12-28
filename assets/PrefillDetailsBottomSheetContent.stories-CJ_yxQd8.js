import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{An as t,In as n,Ln as r,Ls as i,Mn as a,tc as o}from"./iframe-CmmnLaic.js";import{n as s,t as c}from"./Column-ySaXK18d.js";import{n as l,t as u}from"./Phrase-gvxwT4nC.js";import{n as d,t as f}from"./Title-CSP5qdBs.js";import{n as p,t as m}from"./Row-CtSoqPFx.js";import{n as h,t as g}from"./Button-CZs9jycp.js";import{n as _,t as v}from"./Box-CVdKZliC.js";import{n as y,t as b}from"./SingleSelectable-8gryKB_C.js";import{n as x,t as S}from"./useBottomSheet-DixGrvjc.js";import{n as C,t as w}from"./useGetSecureItem-CPEQZmEk.js";var T,E;function D(){return(D=e((()=>{S(),h(),_(),y(),s(),p(),l(),d(),w(),a(),T=i(),E=({callback:e})=>{let{close:n}=x(),{item:r}=C(t.userPhone),{item:i}=C(t.userEmail);return T.jsx(v,{children:T.jsxs(c,{gutter:`md`,children:[T.jsx(f,{level:`h4`,text:`Wilt uw deze opgeslagen gegevens gebruiken?`}),T.jsxs(c,{gutter:`lg`,children:[!!r&&T.jsx(c,{gutter:`no`,children:T.jsxs(b,{children:[T.jsx(u,{accessible:!1,emphasis:`strong`,children:`Telefoonnummer`}),T.jsx(u,{accessible:!1,children:r})]})}),!!i&&T.jsx(c,{gutter:`no`,children:T.jsxs(b,{children:[T.jsx(u,{accessible:!1,emphasis:`strong`,children:`E-mailadres`}),T.jsx(u,{accessible:!1,children:i})]})}),T.jsxs(m,{align:`between`,flex:1,gutter:`md`,children:[T.jsx(g,{flex:1,label:`Ja, invullen`,onPress:()=>{e(),n()},testID:`UserBottomSheetPrefillDetailsPrefillButton`}),T.jsx(g,{flex:1,label:`Nee, bedankt`,onPress:n,testID:`UserBottomSheetPrefillDetailsCancelButton`,variant:`secondary`})]})]})]})})};try{E.displayName=`PrefillDetailsBottomSheetContent`,E.__docgenInfo={description:``,displayName:`PrefillDetailsBottomSheetContent`,filePath:`/Users/runner/work/1/s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,methods:[],props:{callback:{defaultValue:null,declarations:[{fileName:`s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,name:`TypeLiteral`}],description:``,name:`callback`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var O,k,A,j,M,N;function P(){return(P=e((()=>{n(),a(),D(),O=o(),k={component:E,render:({phone:e,email:n,...i})=>(r(t.userPhone,e??``),r(t.userEmail,n??``),O.createElement(E,{...i,key:(e??``)+(n??``)})),argTypes:{phone:{control:{type:`text`}},email:{control:{type:`text`}}}},A={args:{phone:`0612345678`,email:`test@amsterdam.nl`,callback:()=>null}},j={args:{phone:void 0,email:`test@amsterdam.nl`,callback:()=>null}},M={args:{phone:`0612345678`,email:void 0,callback:()=>null}},N=[`EmailAndPhone`,`EmailOnly`,`PhoneOnly`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
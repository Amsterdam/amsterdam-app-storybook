import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-CAfMLIKe.js";import{t as n}from"./jsx-runtime-BB9-612F.js";import{A as r,F as i,O as a,P as o}from"./service-BdAezOYC.js";import{n as s,t as c}from"./Column-BW6tTep0.js";import{n as l,t as u}from"./Phrase-B1NODUA6.js";import{n as d,t as f}from"./Title-BKrq3V0e.js";import{n as p,t as m}from"./Row-R2XWbdUn.js";import{n as h,t as g}from"./Button-CJK5FPrA.js";import{n as _,t as v}from"./Box-529fdFgg.js";import{n as y,t as b}from"./useBottomSheet-BEIXiLz5.js";import{n as x,t as S}from"./useGetSecureItem-DHL_yBUJ.js";var C,w;function T(){return(T=e((()=>{b(),h(),_(),s(),p(),l(),d(),S(),r(),C=n(),w=({callback:e})=>{let{close:t}=y(),{item:n}=x(a.userPhone),{item:r}=x(a.userEmail);return(0,C.jsx)(v,{children:(0,C.jsxs)(c,{gutter:`md`,children:[(0,C.jsx)(f,{level:`h4`,text:`Wilt uw deze opgeslagen gegevens gebruiken?`}),(0,C.jsxs)(c,{gutter:`lg`,children:[!!n&&(0,C.jsxs)(c,{gutter:`no`,children:[(0,C.jsx)(u,{emphasis:`strong`,children:`Telefoonnummer`}),(0,C.jsx)(u,{children:n})]}),!!r&&(0,C.jsxs)(c,{gutter:`no`,children:[(0,C.jsx)(u,{emphasis:`strong`,children:`E-mailadres`}),(0,C.jsx)(u,{children:r})]}),(0,C.jsxs)(m,{align:`between`,flex:1,gutter:`md`,children:[(0,C.jsx)(g,{flex:1,label:`Ja, invullen`,onPress:()=>{e(),t()},testID:`UserBottomSheetPrefillDetailsPrefillButton`}),(0,C.jsx)(g,{flex:1,label:`Nee, bedankt`,onPress:t,testID:`UserBottomSheetPrefillDetailsCancelButton`,variant:`secondary`})]})]})]})})};try{w.displayName=`PrefillDetailsBottomSheetContent`,w.__docgenInfo={description:``,displayName:`PrefillDetailsBottomSheetContent`,filePath:`/Users/runner/work/1/s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,methods:[],props:{callback:{defaultValue:null,declarations:[{fileName:`s/src/modules/user/exports/PrefillDetailsBottomSheetContent.tsx`,name:`TypeLiteral`}],description:``,name:`callback`,required:!0,tags:{},type:{name:`() => void`}}},tags:{}}}catch{}})))()}var E,D,O,k,A,j;function M(){return(M=e((()=>{o(),r(),T(),E=t(),D={component:w,render:({phone:e,email:t,...n})=>(i(a.userPhone,e??``),i(a.userEmail,t??``),(0,E.createElement)(w,{...n,key:(e??``)+(t??``)})),argTypes:{phone:{control:{type:`text`}},email:{control:{type:`text`}}}},O={args:{phone:`0612345678`,email:`test@amsterdam.nl`,callback:()=>null}},k={args:{phone:void 0,email:`test@amsterdam.nl`,callback:()=>null}},A={args:{phone:`0612345678`,email:void 0,callback:()=>null}},j=[`EmailAndPhone`,`EmailOnly`,`PhoneOnly`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: 'test@amsterdam.nl',
    callback: () => null
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    phone: undefined,
    email: 'test@amsterdam.nl',
    callback: () => null
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: undefined,
    callback: () => null
  }
}`,...A.parameters?.docs?.source}}}})))()}M();export{O as EmailAndPhone,k as EmailOnly,A as PhoneOnly,j as __namedExportsOrder,D as default};
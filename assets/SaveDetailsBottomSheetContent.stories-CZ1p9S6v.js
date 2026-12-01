import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./jsx-runtime-BB9-612F.js";import{A as n,O as r}from"./service-8GS0gJ9-.js";import{n as i,t as a}from"./Column-D5Aa32ms.js";import{n as o,t as s}from"./Phrase-DnC4rtS6.js";import{n as c,t as l}from"./Title-E3SjvquL.js";import{n as u,t as d}from"./Row-C4DuP0r8.js";import{n as f,t as p}from"./Button-RYOu9cQB.js";import{n as m,t as h}from"./Box-B4kKwqhT.js";import{n as g,t as _}from"./Paragraph-o-z3lIs5.js";import{a as v,n as y,o as b,r as x}from"./index.esm-VbUden9Z.js";import{n as S,t as C}from"./useBottomSheet-BEIXiLz5.js";import{n as w,t as T}from"./useSetSecureItem-BS2-a-Xj.js";import{n as E,t as D}from"./useGetSecureItem-CeplaAFS.js";var O,k;function A(){return(A=e((()=>{x(),C(),f(),m(),i(),u(),g(),o(),c(),D(),T(),n(),O=t(),k=()=>{let{close:e}=S(),t=w(),{item:n}=E(r.userPhone),{item:i}=E(r.userEmail),{watch:o}=b(),c=o(`email`),u=o(`phone`),f=c!==i&&!!c,m=u!==n&&!!u;return(0,O.jsx)(h,{children:(0,O.jsxs)(a,{gutter:`md`,children:[(0,O.jsx)(l,{level:`h4`,text:`Wilt u deze gegevens opslaan?`}),(0,O.jsxs)(a,{gutter:`lg`,children:[!!m&&(0,O.jsxs)(a,{gutter:`no`,children:[(0,O.jsx)(s,{emphasis:`strong`,children:`Telefoonnummer`}),(0,O.jsx)(s,{children:u})]}),!!f&&(0,O.jsxs)(a,{gutter:`no`,children:[(0,O.jsx)(s,{emphasis:`strong`,children:`E-mailadres`}),(0,O.jsx)(s,{children:c})]}),(0,O.jsx)(_,{children:`U vindt deze gegevens onder ‘Mijn gegevens’ in uw profiel. U kunt ze altijd aanpassen.`}),(0,O.jsxs)(d,{align:`between`,flex:1,gutter:`md`,children:[(0,O.jsx)(p,{flex:1,label:`Opslaan`,onPress:()=>{f&&t(r.userEmail,c),m&&t(r.userPhone,u),e()},testID:`UserBottomSheetSaveDetailsSaveButton`}),(0,O.jsx)(p,{flex:1,label:`Niet nu`,onPress:e,testID:`UserBottomSheetSaveDetailsCancelButton`,variant:`secondary`})]})]})]})})}})))()}var j,M,N,P,F,I;function L(){return(L=e((()=>{x(),A(),j=t(),M={component:k,render:e=>{let t=v({values:{phone:e.phone,email:e.email}});return(0,j.jsx)(y,{...t,children:(0,j.jsx)(k,{})})},argTypes:{phone:{control:{type:`text`}},email:{control:{type:`text`}}}},N={args:{phone:`0612345678`,email:`test@amsterdam.nl`}},P={args:{phone:void 0,email:`test@amsterdam.nl`}},F={args:{phone:`0612345678`,email:void 0}},I=[`EmailAndPhone`,`EmailOnly`,`PhoneOnly`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: 'test@amsterdam.nl'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    phone: undefined,
    email: 'test@amsterdam.nl'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: undefined
  }
}`,...F.parameters?.docs?.source}}}})))()}L();export{N as EmailAndPhone,P as EmailOnly,F as PhoneOnly,I as __namedExportsOrder,M as default};
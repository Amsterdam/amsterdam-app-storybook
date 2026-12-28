import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{An as t,Ls as n,Mn as r}from"./iframe-CmmnLaic.js";import{n as i,t as a}from"./Column-ySaXK18d.js";import{n as o,t as s}from"./Phrase-gvxwT4nC.js";import{n as c,t as l}from"./Title-CSP5qdBs.js";import{n as u,t as d}from"./Row-CtSoqPFx.js";import{n as f,t as p}from"./Button-CZs9jycp.js";import{n as m,t as h}from"./Box-CVdKZliC.js";import{n as g,t as _}from"./Paragraph-Bf56EXbh.js";import{n as v,t as y}from"./SingleSelectable-8gryKB_C.js";import{a as b,n as x,o as S,r as C}from"./index.esm-BWRbX6bQ.js";import{n as w,t as T}from"./useBottomSheet-DixGrvjc.js";import{n as E,t as D}from"./useSetSecureItem-CsVmmMJd.js";import{n as O,t as k}from"./useGetSecureItem-CPEQZmEk.js";var A,j;function M(){return(M=e((()=>{C(),T(),f(),m(),v(),i(),u(),g(),o(),c(),k(),D(),r(),A=n(),j=()=>{let{close:e}=w(),n=E(),{item:r}=O(t.userPhone),{item:i}=O(t.userEmail),{watch:o}=S(),c=o(`email`),u=o(`phone`),f=c!==i&&!!c,m=u!==r&&!!u;return A.jsx(h,{children:A.jsxs(a,{gutter:`md`,children:[A.jsx(l,{level:`h4`,text:`Wilt u deze gegevens opslaan?`}),A.jsxs(a,{gutter:`lg`,children:[!!m&&A.jsx(a,{gutter:`no`,children:A.jsxs(y,{children:[A.jsx(s,{accessible:!1,emphasis:`strong`,children:`Telefoonnummer`}),A.jsx(s,{accessible:!1,children:u})]})}),!!f&&A.jsx(a,{gutter:`no`,children:A.jsxs(y,{children:[A.jsx(s,{accessible:!1,emphasis:`strong`,children:`E-mailadres`}),A.jsx(s,{accessible:!1,children:c})]})}),A.jsx(_,{children:`U vindt deze gegevens onder ‘Mijn gegevens’ in uw profiel. U kunt ze altijd aanpassen.`}),A.jsxs(d,{align:`between`,flex:1,gutter:`md`,children:[A.jsx(p,{flex:1,label:`Opslaan`,onPress:()=>{f&&n(t.userEmail,c),m&&n(t.userPhone,u),e()},testID:`UserBottomSheetSaveDetailsSaveButton`}),A.jsx(p,{flex:1,label:`Niet nu`,onPress:e,testID:`UserBottomSheetSaveDetailsCancelButton`,variant:`secondary`})]})]})]})})}})))()}var N,P,F,I,L,R;function z(){return(z=e((()=>{C(),M(),N=n(),P={component:j,render:e=>{let t=b({values:{phone:e.phone,email:e.email}});return N.jsx(x,{...t,children:N.jsx(j,{})})},argTypes:{phone:{control:{type:`text`}},email:{control:{type:`text`}}}},F={args:{phone:`0612345678`,email:`test@amsterdam.nl`}},I={args:{phone:void 0,email:`test@amsterdam.nl`}},L={args:{phone:`0612345678`,email:void 0}},R=[`EmailAndPhone`,`EmailOnly`,`PhoneOnly`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: 'test@amsterdam.nl'
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    phone: undefined,
    email: 'test@amsterdam.nl'
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    phone: '0612345678',
    email: undefined
  }
}`,...L.parameters?.docs?.source}}}})))()}z();export{F as EmailAndPhone,I as EmailOnly,L as PhoneOnly,R as __namedExportsOrder,P as default};
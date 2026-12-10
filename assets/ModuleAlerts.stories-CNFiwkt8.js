import{n as e}from"./rolldown-runtime-BCiCTKAo.js";import{t}from"./react-CAfMLIKe.js";import{t as n}from"./jsx-runtime-BB9-612F.js";import{_ as r,v as i}from"./getAllowedData-DDR7XQxK.js";import{n as a,t as o}from"./useDispatch-B5wSly9V.js";import{r as s,t as c}from"./types-CsIJzXCm.js";import{n as l,t as u}from"./moduleAlerts-qZFfG2Id.js";import{n as d,t as f}from"./ModuleAlerts-ChKzsa_Y.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{p=t(),d(),o(),i(),s(),l(),m=n(),h={body:`Gepland onderhoud vindt plaats op zondag tussen 02.00 en 04.00 uur.`,title:`Tijdelijk onderhoud`,type:c.info,id:`123`},g={body:`Gepland onderhoud vindt plaats op zondag tussen 02.00 en 04.00 uur.`,title:`Tijdelijk onderhoud`,type:c.info,url:`https://google.com`,urlLabel:`Lees meer`,id:`234`},_={body:`Door een storing is deze dienst tijdelijk niet beschikbaar.`,title:`Dienst tijdelijk niet beschikbaar`,type:c.warning,id:`345`},v={body:`Door een storing is deze dienst tijdelijk niet beschikbaar.`,title:`Dienst tijdelijk niet beschikbaar`,type:c.error,id:`456`},y=({alerts:e,moduleSlug:t})=>{let n=a();return(0,p.useEffect)(()=>{n(u([{moduleSlug:t,alerts:e}]))},[e,n,t]),(0,m.jsx)(f,{moduleSlug:t})},b=e=>({moduleSlug:t})=>(0,m.jsx)(y,{alerts:e,moduleSlug:t}),x={argTypes:{moduleSlug:{table:{disable:!0}}},component:f,tags:[`!autodocs`]},S={args:{moduleSlug:r.parking},render:b([h,_])},C={args:{moduleSlug:r.parking},render:b([])},w={args:{moduleSlug:r.parking},render:b([h])},T={args:{moduleSlug:r.parking},render:b([_])},E={args:{moduleSlug:r.parking},render:b([v])},D={args:{moduleSlug:r.parking},render:b([g])},O=[`Default`,`NoAlerts`,`InformationAlert`,`WarningAlert`,`ErrorAlert`,`ModuleAlertWithUrl`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    moduleSlug: ModuleSlug.parking
  },
  render: renderAlerts([informationAlert, warningAlert])
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    moduleSlug: ModuleSlug.parking
  },
  render: renderAlerts([])
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    moduleSlug: ModuleSlug.parking
  },
  render: renderAlerts([informationAlert])
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    moduleSlug: ModuleSlug.parking
  },
  render: renderAlerts([warningAlert])
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    moduleSlug: ModuleSlug.parking
  },
  render: renderAlerts([errorAlert])
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    moduleSlug: ModuleSlug.parking
  },
  render: renderAlerts([informationWithUrlAlert])
}`,...D.parameters?.docs?.source}}}})))()}k();export{S as Default,E as ErrorAlert,w as InformationAlert,D as ModuleAlertWithUrl,C as NoAlerts,T as WarningAlert,O as __namedExportsOrder,x as default};
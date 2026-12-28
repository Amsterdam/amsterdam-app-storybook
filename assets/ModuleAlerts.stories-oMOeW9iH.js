import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Gi as t,Ki as n,Ls as r,Q as i,Z as a,ai as o,et as s,nt as c,oi as l,tc as u}from"./iframe-yQ9uVgQS.js";import{n as d,t as f}from"./ModuleAlerts-CX_F7AY2.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{p=u(),d(),o(),n(),c(),i(),m=r(),h={body:`Gepland onderhoud vindt plaats op zondag tussen 02.00 en 04.00 uur.`,title:`Tijdelijk onderhoud`,type:s.info,id:`123`},g={body:`Gepland onderhoud vindt plaats op zondag tussen 02.00 en 04.00 uur.`,title:`Tijdelijk onderhoud`,type:s.info,url:`https://google.com`,urlLabel:`Lees meer`,id:`234`},_={body:`Door een storing is deze dienst tijdelijk niet beschikbaar.`,title:`Dienst tijdelijk niet beschikbaar`,type:s.warning,id:`345`},v={body:`Door een storing is deze dienst tijdelijk niet beschikbaar.`,title:`Dienst tijdelijk niet beschikbaar`,type:s.error,id:`456`},y=({alerts:e,moduleSlug:t})=>{let n=l();return p.useEffect(()=>{n(a([{moduleSlug:t,alerts:e}]))},[e,n,t]),m.jsx(f,{moduleSlug:t})},b=e=>({moduleSlug:t})=>m.jsx(y,{alerts:e,moduleSlug:t}),x={argTypes:{moduleSlug:{table:{disable:!0}}},component:f,tags:[`!autodocs`]},S={args:{moduleSlug:t.parking},render:b([h,_])},C={args:{moduleSlug:t.parking},render:b([])},w={args:{moduleSlug:t.parking},render:b([h])},T={args:{moduleSlug:t.parking},render:b([_])},E={args:{moduleSlug:t.parking},render:b([v])},D={args:{moduleSlug:t.parking},render:b([g])},O=[`Default`,`NoAlerts`,`InformationAlert`,`WarningAlert`,`ErrorAlert`,`ModuleAlertWithUrl`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
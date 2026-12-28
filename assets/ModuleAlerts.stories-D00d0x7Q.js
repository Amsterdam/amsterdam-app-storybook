import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{$ as t,Bc as n,Fi as r,Pi as i,Sc as a,ba as o,et as s,it as c,nt as l,xa as u}from"./iframe-DOUU0ZrD.js";import{n as d,t as f}from"./ModuleAlerts-DgEHhF1m.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{p=n(),d(),i(),u(),c(),s(),m=a(),h={body:`Gepland onderhoud vindt plaats op zondag tussen 02.00 en 04.00 uur.`,title:`Tijdelijk onderhoud`,type:l.info,id:`123`},g={body:`Gepland onderhoud vindt plaats op zondag tussen 02.00 en 04.00 uur.`,title:`Tijdelijk onderhoud`,type:l.info,url:`https://google.com`,urlLabel:`Lees meer`,id:`234`},_={body:`Door een storing is deze dienst tijdelijk niet beschikbaar.`,title:`Dienst tijdelijk niet beschikbaar`,type:l.warning,id:`345`},v={body:`Door een storing is deze dienst tijdelijk niet beschikbaar.`,title:`Dienst tijdelijk niet beschikbaar`,type:l.error,id:`456`},y=({alerts:e,moduleSlug:n})=>{let i=r();return p.useEffect(()=>{i(t([{moduleSlug:n,alerts:e}]))},[e,i,n]),m.jsx(f,{moduleSlug:n})},b=e=>({moduleSlug:t})=>m.jsx(y,{alerts:e,moduleSlug:t}),x={argTypes:{moduleSlug:{table:{disable:!0}}},component:f,tags:[`!autodocs`]},S={args:{moduleSlug:o.parking},render:b([h,_])},C={args:{moduleSlug:o.parking},render:b([])},w={args:{moduleSlug:o.parking},render:b([h])},T={args:{moduleSlug:o.parking},render:b([_])},E={args:{moduleSlug:o.parking},render:b([v])},D={args:{moduleSlug:o.parking},render:b([g])},O=[`Default`,`NoAlerts`,`InformationAlert`,`WarningAlert`,`ErrorAlert`,`ModuleAlertWithUrl`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
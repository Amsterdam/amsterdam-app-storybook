import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Ao as t,Ds as n,Gr as r,Ii as i,Li as a,Os as o,Sc as s,Si as c,Ti as l,Wr as u,ko as d,mo as f,wi as p,xi as m}from"./iframe-DOUU0ZrD.js";import{n as h,t as g}from"./Size-Bn2EVbUC.js";import{n as _,t as v}from"./useThemable-DgjkvZxm.js";import{n as y,t as b}from"./Phrase-DS5r4Lkn.js";import{n as x,t as S}from"./Row-DJZRvhxe.js";import{n as C,t as w}from"./Icon-BQtNiXIW.js";import{n as T,t as E}from"./Box-BBbezmaU.js";import{n as D,t as O}from"./useNavigation-jviHhm1d.js";import{n as k,r as A,t as j}from"./components-DNp0y2lW.js";import{i as M,n as N,o as P,r as F,s as I,t as L}from"./boat-charging-DN_sVWYC.js";var R;function z(){return(z=e((()=>{l(),R=(e,t,n)=>{if(!e)return``;switch(e.nrg_status){case c.Charging:return n?`Laden - ${n}`:`Laden`;case c.Starting:return`Het laden wordt gestart`;case c.Stopping:return`Het laden wordt gestopt`;case c.Completed:case c.Cancelled:return`Het laden is gestopt`;default:return t?`Start laden`:`Stekker aansluiten`}}})))()}var B,V,H,U,W;function G(){return(G=e((()=>{f(),T(),x(),C(),y(),O(),P(),F(),a(),z(),v(),B=s(),V=()=>{let{navigate:e}=D(),{session:t,isPluggedIn:n,chargingTimeVeryShortString:r}=I();return t?B.jsx(H,{onPress:()=>e(i.activeSessionDetails,{id:t.id}),text:R(t,n,r)}):null},H=({onPress:e,text:t})=>{let n=_(W);return B.jsx(d,{accessibilityLabel:t,accessibilityRole:`button`,onPress:e,style:n.container,children:B.jsx(E,{insetHorizontal:`md`,insetVertical:`sm`,children:B.jsxs(S,{align:`between`,gutter:`md`,children:[B.jsxs(S,{gutter:`sm`,children:[B.jsx(w,{color:`inverse`,isFilled:!0,name:`lightning`,size:`lg`}),B.jsx(b,{color:`inverse`,emphasis:`strong`,children:t})]}),B.jsx(w,{color:`inverse`,name:`chevron-right`})]})})})},U=()=>{let{activeSessions:e}=M(),{navigate:t}=D();return e?.length?e.length===1?B.jsx(L,{id:e[0].id,children:B.jsx(V,{})}):B.jsx(H,{onPress:()=>t(i.activeSessions),text:`${e.length} actieve laadsessies`}):null},W=({color:e})=>o.create({container:{backgroundColor:e.boatCharging.sessionBar.background}})})))()}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),r(),G(),l(),j(),F(),K=s(),q={created_date_time:`2026-01-01T10:00:00Z`,currency:`EUR`,email:`app@amsterdam.nl`,id:`session-1`,kwh:1,location:{address:{bagId:`address-1`,city:u.Amsterdam,number:1,postcode:`1011AB`,street:`Amstel`},available_sockets:1,id:`location-1`,max_kw:22,name:`Amstel`,status:m.OPERATIVE,total_sockets:2},nrg_status:c.Charging,socket_number:`1`,start_date_time:`2026-01-01T10:00:00Z`,station_id:`station-1`,status:p.ACTIVE,total_cost_incl_vat:1},J={component:U},Y={decorators:[e=>K.jsx(N,{chargingTimeVeryShortString:`1u 23m`,sessions:[q],children:K.jsx(e,{})})]},X={decorators:[e=>K.jsx(N,{sessions:[q,{...q,id:`session-2`},{...q,id:`session-3`}],children:K.jsx(e,{})})]},Z={decorators:[e=>K.jsx(k,{highlight:!0,children:K.jsx(g,{height:40,children:K.jsx(N,{sessions:[],children:K.jsx(e,{})})})})]},Q=[`SingleActiveSession`,`MultipleActiveSessions`,`NoActiveSessions`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <BoatChargingStorybookProvider chargingTimeVeryShortString="1u 23m" sessions={[session]}>
        <Story />
      </BoatChargingStorybookProvider>]
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <BoatChargingStorybookProvider sessions={[session, {
    ...session,
    id: 'session-2'
  }, {
    ...session,
    id: 'session-3'
  }]}>
        <Story />
      </BoatChargingStorybookProvider>]
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <Canvas highlight>
        <Size height={40}>
          <BoatChargingStorybookProvider sessions={[]}>
            <Story />
          </BoatChargingStorybookProvider>
        </Size>
      </Canvas>]
}`,...Z.parameters?.docs?.source}}}})))()}$();export{X as MultipleActiveSessions,Z as NoActiveSessions,Y as SingleActiveSession,Q as __namedExportsOrder,J as default};
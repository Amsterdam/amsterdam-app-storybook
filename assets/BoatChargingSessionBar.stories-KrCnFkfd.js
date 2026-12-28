import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Fi as t,Jr as n,Mi as r,Pi as i,Uo as a,Yr as o,Zc as s,as as c,da as l,fa as u,is as d,ji as f,nc as p,rc as m}from"./iframe-JNvnmXGL.js";import{n as h,t as g}from"./Size-Ck7pY5c4.js";import{n as _,t as v}from"./useThemable-DJaL0zW4.js";import{n as y,t as b}from"./Phrase-DMvjBsFn.js";import{n as x,t as S}from"./Row-8BpxSXRb.js";import{n as C,t as w}from"./Icon-B5oBWbdL.js";import{n as T,t as E}from"./Box-DiwX-jBg.js";import{n as D,t as O}from"./useNavigation-B7yA9QhO.js";import{n as k,r as A,t as j}from"./components-DEFM-x1Z.js";import{i as M,n as N,o as P,r as F,s as I,t as L}from"./boat-charging-ZLKLQpAh.js";var R;function z(){return(z=e((()=>{t(),R=(e,t,n)=>{if(!e)return``;switch(e.nrg_status){case r.Charging:return n?`Laden - ${n}`:`Laden`;case r.Starting:return`Het laden wordt gestart`;case r.Stopping:return`Het laden wordt gestopt`;case r.Completed:case r.Cancelled:return`Het laden is gestopt`;default:return t?`Start laden`:`Stekker aansluiten`}}})))()}var B,V,H,U,W;function G(){return(G=e((()=>{a(),T(),x(),C(),y(),O(),P(),F(),u(),z(),v(),B=s(),V=()=>{let{navigate:e}=D(),{session:t,isPluggedIn:n,chargingTimeVeryShortString:r}=I();return t?B.jsx(H,{onPress:()=>e(l.activeSessionDetails,{id:t.id}),text:R(t,n,r)}):null},H=({onPress:e,text:t})=>{let n=_(W);return B.jsx(d,{accessibilityLabel:t,accessibilityRole:`button`,onPress:e,style:n.container,children:B.jsx(E,{insetHorizontal:`md`,insetVertical:`sm`,children:B.jsxs(S,{align:`between`,gutter:`md`,children:[B.jsxs(S,{gutter:`sm`,children:[B.jsx(w,{color:`inverse`,isFilled:!0,name:`lightning`,size:`lg`}),B.jsx(b,{color:`inverse`,emphasis:`strong`,children:t})]}),B.jsx(w,{color:`inverse`,name:`chevron-right`})]})})})},U=()=>{let{activeSessions:e}=M(),{navigate:t}=D();return e?.length?e.length===1?B.jsx(L,{id:e[0].id,children:B.jsx(V,{})}):B.jsx(H,{onPress:()=>t(l.activeSessions),text:`${e.length} actieve laadsessies`}):null},W=({color:e})=>m.create({container:{backgroundColor:e.boatCharging.sessionBar.background}})})))()}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),o(),G(),t(),j(),F(),K=s(),q={created_date_time:`2026-01-01T10:00:00Z`,currency:`EUR`,email:`app@amsterdam.nl`,id:`session-1`,kwh:1,location:{address:{bagId:`address-1`,city:n.Amsterdam,number:1,postcode:`1011AB`,street:`Amstel`},available_sockets:1,id:`location-1`,max_kw:22,name:`Amstel`,status:f.OPERATIVE,total_sockets:2},nrg_status:r.Charging,socket_number:`1`,start_date_time:`2026-01-01T10:00:00Z`,station_id:`station-1`,status:i.ACTIVE,total_cost_incl_vat:1},J={component:U},Y={decorators:[e=>K.jsx(N,{chargingTimeVeryShortString:`1u 23m`,sessions:[q],children:K.jsx(e,{})})]},X={decorators:[e=>K.jsx(N,{sessions:[q,{...q,id:`session-2`},{...q,id:`session-3`}],children:K.jsx(e,{})})]},Z={decorators:[e=>K.jsx(k,{highlight:!0,children:K.jsx(g,{height:40,children:K.jsx(N,{sessions:[],children:K.jsx(e,{})})})})]},Q=[`SingleActiveSession`,`MultipleActiveSessions`,`NoActiveSessions`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
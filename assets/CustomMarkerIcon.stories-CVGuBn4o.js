import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{D as t,E as n,Gr as r,Ls as i,Xr as a,tc as o}from"./iframe-CmmnLaic.js";import{n as s,t as c}from"./Column-ySaXK18d.js";import{n as l,t as u}from"./Row-CtSoqPFx.js";import{n as d,t as f}from"./boatChargingPointStateMap-B8uDaRMT.js";import{n as p,t as m}from"./CustomMarkerIcon-BjsfBwml.js";var h,g,_,v,y;function b(){return(b=e((()=>{s(),l(),d(),a(),n(),p(),h=o(),g=i(),_={component:m,parameters:{backgrounds:{default:`custom-grey0`}}},v={render:e=>g.jsx(c,{gutter:`md`,children:[f[r.free],f[r.occupied],f[r.malfunction]].map(({icon:n})=>g.jsx(u,{gutter:`md`,children:Object.values(t.light.size.spacing).map(t=>h.createElement(m,{...e,icon:n,key:`${n.path}-${t}`,size:t}))},n.path))})},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Column gutter="md">
      {[boatChargingPointStateMap[BoatChargingPointState.free], boatChargingPointStateMap[BoatChargingPointState.occupied], boatChargingPointStateMap[BoatChargingPointState.malfunction]].map(({
      icon
    }) => <Row gutter="md" key={icon.path}>
          {Object.values(themes.light.size.spacing).map(size => <CustomMarkerIcon {...args} icon={icon} key={\`\${icon.path}-\${size}\`} size={size} />)}
        </Row>)}
    </Column>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Default,y as __namedExportsOrder,_ as default};
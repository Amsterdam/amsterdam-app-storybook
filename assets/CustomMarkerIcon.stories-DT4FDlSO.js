import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Bc as t,D as n,E as r,Sc as i,Ti as a,bi as o}from"./iframe-DOUU0ZrD.js";import{n as s,t as c}from"./Column-BnnYp7wS.js";import{n as l,t as u}from"./Row-DJZRvhxe.js";import{n as d,t as f}from"./boatChargingPointStateMap-DR18SShK.js";import{n as p,t as m}from"./CustomMarkerIcon-IPPwtFNU.js";var h,g,_,v,y;function b(){return(b=e((()=>{s(),l(),d(),a(),r(),p(),h=t(),g=i(),_={component:m,parameters:{backgrounds:{default:`custom-grey0`}}},v={render:e=>g.jsx(c,{gutter:`md`,children:[f[o.free],f[o.occupied],f[o.malfunction]].map(({icon:t})=>g.jsx(u,{gutter:`md`,children:Object.values(n.light.size.spacing).map(n=>h.createElement(m,{...e,icon:t,key:`${t.path}-${n}`,size:n}))},t.path))})},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Column gutter="md">
      {[boatChargingPointStateMap[BoatChargingPointState.free], boatChargingPointStateMap[BoatChargingPointState.occupied], boatChargingPointStateMap[BoatChargingPointState.malfunction]].map(({
      icon
    }) => <Row gutter="md" key={icon.path}>
          {Object.values(themes.light.size.spacing).map(size => <CustomMarkerIcon {...args} icon={icon} key={\`\${icon.path}-\${size}\`} size={size} />)}
        </Row>)}
    </Column>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Default,y as __namedExportsOrder,_ as default};
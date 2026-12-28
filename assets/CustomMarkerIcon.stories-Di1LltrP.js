import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Ai as t,D as n,E as r,Fi as i,Zc as a,hl as o}from"./iframe-JNvnmXGL.js";import{n as s,t as c}from"./Column-xeGixMKf.js";import{n as l,t as u}from"./Row-8BpxSXRb.js";import{n as d,t as f}from"./boatChargingPointStateMap-C6BASm7O.js";import{n as p,t as m}from"./CustomMarkerIcon-D3ScK_NG.js";var h,g,_,v,y;function b(){return(b=e((()=>{s(),l(),d(),i(),r(),p(),h=o(),g=a(),_={component:m,parameters:{backgrounds:{default:`custom-grey0`}}},v={render:e=>g.jsx(c,{gutter:`md`,children:[f[t.free],f[t.occupied],f[t.malfunction]].map(({icon:t})=>g.jsx(u,{gutter:`md`,children:Object.values(n.light.size.spacing).map(n=>h.createElement(m,{...e,icon:t,key:`${t.path}-${n}`,size:n}))},t.path))})},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Column gutter="md">
      {[boatChargingPointStateMap[BoatChargingPointState.free], boatChargingPointStateMap[BoatChargingPointState.occupied], boatChargingPointStateMap[BoatChargingPointState.malfunction]].map(({
      icon
    }) => <Row gutter="md" key={icon.path}>
          {Object.values(themes.light.size.spacing).map(size => <CustomMarkerIcon {...args} icon={icon} key={\`\${icon.path}-\${size}\`} size={size} />)}
        </Row>)}
    </Column>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Default,y as __namedExportsOrder,_ as default};
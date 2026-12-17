import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{$s as t,D as n,E as r,Fs as i,Gr as a,Xr as o}from"./iframe-BRuvSDl2.js";import{n as s,t as c}from"./Column-DGNDJQMf.js";import{n as l,t as u}from"./Row-DS4l23k2.js";import{n as d,t as f}from"./boatChargingPointStateMap-O5xX1LPY.js";import{n as p,t as m}from"./CustomMarkerIcon-C8BlTYF6.js";var h,g,_,v,y;function b(){return(b=e((()=>{s(),l(),d(),o(),r(),p(),h=t(),g=i(),_={component:m,parameters:{backgrounds:{default:`custom-grey0`}}},v={render:e=>g.jsx(c,{gutter:`md`,children:[f[a.free],f[a.occupied],f[a.malfunction]].map(({icon:t})=>g.jsx(u,{gutter:`md`,children:Object.values(n.light.size.spacing).map(n=>h.createElement(m,{...e,icon:t,key:`${t.path}-${n}`,size:n}))},t.path))})},y=[`Default`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <Column gutter="md">
      {[boatChargingPointStateMap[BoatChargingPointState.free], boatChargingPointStateMap[BoatChargingPointState.occupied], boatChargingPointStateMap[BoatChargingPointState.malfunction]].map(({
      icon
    }) => <Row gutter="md" key={icon.path}>
          {Object.values(themes.light.size.spacing).map(size => <CustomMarkerIcon {...args} icon={icon} key={\`\${icon.path}-\${size}\`} size={size} />)}
        </Row>)}
    </Column>
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Default,y as __namedExportsOrder,_ as default};
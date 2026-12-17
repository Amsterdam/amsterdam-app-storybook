import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Fs as t,Go as n,Gr as r,Oo as i,Wo as a,Xr as o,ko as s,za as c}from"./iframe-BRuvSDl2.js";import{n as l,t as u}from"./Row-DS4l23k2.js";import{i as d,n as f}from"./svgIcons-CLIovMwl.js";import{n as p,t as m}from"./boatChargingPointStateMap-O5xX1LPY.js";import{n as h,t as g}from"./CustomMarker-B5-4wMPo.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{c(),l(),d(),p(),o(),h(),_=t(),v={component:g,parameters:{backgrounds:{default:`custom-grey0`}}},y={render:e=>_.jsx(i,{style:S.container,children:_.jsxs(u,{gutter:`md`,children:[_.jsx(g,{...e,icon:m[r.free].icon}),_.jsx(g,{...e,icon:m[r.occupied].icon}),_.jsx(g,{...e,icon:m[r.malfunction].icon}),_.jsx(g,{...e,icon:{path:f[`question-mark-circle`].default.path}}),_.jsx(g,{...e,icon:{path:f.asterisk.default.path,pathColor:`red`}})]})})},b={render:e=>_.jsx(i,{style:S.container,children:_.jsx(u,{gutter:`md`,children:_.jsx(g,{...e})})}),args:{icon:{circleColor:`blue`,path:f.lightning.default.path,pathColor:`white`}}},x={render:e=>_.jsx(i,{style:S.container,children:_.jsx(u,{gutter:`md`,children:_.jsx(g,{...e})})}),args:{icon:{path:f.lightning.default.path,pathColor:`white`,colors:[`#ffff00`,`#ff0000`,`#0000ff`,`#00ff00`]}}},S=n.create({container:{backgroundColor:`#cdcdcd`,padding:24}}),C=[`Default`,`WithCustomIcon`,`WithCustomIconWithColors`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <View style={styles.container}>
      <Row gutter="md">
        <CustomMarker {...args} icon={boatChargingPointStateMap[BoatChargingPointState.free].icon} />
        <CustomMarker {...args} icon={boatChargingPointStateMap[BoatChargingPointState.occupied].icon} />
        <CustomMarker {...args} icon={boatChargingPointStateMap[BoatChargingPointState.malfunction].icon} />
        <CustomMarker {...args} icon={{
        path: SvgIconsConfig['question-mark-circle'].default.path
      }} />
        <CustomMarker {...args} icon={{
        path: SvgIconsConfig.asterisk.default.path,
        pathColor: 'red'
      }} />
      </Row>
    </View>
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <View style={styles.container}>
      <Row gutter="md">
        <CustomMarker {...args} />
      </Row>
    </View>,
  args: {
    icon: {
      circleColor: 'blue',
      path: SvgIconsConfig.lightning.default.path,
      pathColor: 'white'
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <View style={styles.container}>
      <Row gutter="md">
        <CustomMarker {...args} />
      </Row>
    </View>,
  args: {
    icon: {
      path: SvgIconsConfig.lightning.default.path,
      pathColor: 'white',
      colors: ['#ffff00', '#ff0000', '#0000ff', '#00ff00']
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}w();export{y as Default,b as WithCustomIcon,x as WithCustomIconWithColors,C as __namedExportsOrder,v as default};
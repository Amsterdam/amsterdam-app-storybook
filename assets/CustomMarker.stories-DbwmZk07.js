import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Ds as t,Os as n,Sc as r,Ti as i,bi as a,ds as o,fs as s,mo as c}from"./iframe-DOUU0ZrD.js";import{n as l,t as u}from"./Row-DJZRvhxe.js";import{i as d,n as f}from"./svgIcons-ODK4ID8y.js";import{n as p,t as m}from"./boatChargingPointStateMap-DR18SShK.js";import{n as h,t as g}from"./CustomMarker-C5dX8ziY.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{c(),l(),d(),p(),i(),h(),_=r(),v={component:g,parameters:{backgrounds:{default:`custom-grey0`}}},y={render:e=>_.jsx(o,{style:S.container,children:_.jsxs(u,{gutter:`md`,children:[_.jsx(g,{...e,icon:m[a.free].icon}),_.jsx(g,{...e,icon:m[a.occupied].icon}),_.jsx(g,{...e,icon:m[a.malfunction].icon}),_.jsx(g,{...e,icon:{path:f[`question-mark-circle`].default.path}}),_.jsx(g,{...e,icon:{path:f.asterisk.default.path,pathColor:`red`}})]})})},b={render:e=>_.jsx(o,{style:S.container,children:_.jsx(u,{gutter:`md`,children:_.jsx(g,{...e})})}),args:{icon:{circleColor:`blue`,path:f.lightning.default.path,pathColor:`white`}}},x={render:e=>_.jsx(o,{style:S.container,children:_.jsx(u,{gutter:`md`,children:_.jsx(g,{...e})})}),args:{icon:{path:f.lightning.default.path,pathColor:`white`,colors:[`#ffff00`,`#ff0000`,`#0000ff`,`#00ff00`]}}},S=n.create({container:{backgroundColor:`#cdcdcd`,padding:24}}),C=[`Default`,`WithCustomIcon`,`WithCustomIconWithColors`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
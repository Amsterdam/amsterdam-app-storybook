import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Fr as t,Fs as n,Ir as r}from"./iframe-BRuvSDl2.js";import{n as i,t as a}from"./VehicleInformation-CW1LRykE.js";import{r as o,t as s}from"./service.mock-BNVIxH5T.js";import{n as c,t as l}from"./ParkingLicensePlateFormProvider-DRdwiUZm.js";var u,d,f,p,m;function h(){return(h=e((()=>{t(),s(),c(),i(),u=n(),d={component:a,argTypes:{name:{control:!1}}},r(o),f={render:e=>u.jsx(l,{defaultValues:{vehicle_id:`12AB34`},children:u.jsx(a,{...e})})},p={render:e=>u.jsx(l,{defaultValues:{vehicle_id:`12AB346`},children:u.jsx(a,{...e})})},m=[`Success`,`Warning`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <ParkingLicensePlateFormProvider defaultValues={{
    vehicle_id: '12AB34'
  }}>
      <VehicleInformation {...args} />
    </ParkingLicensePlateFormProvider>
}`,...f.parameters?.docs?.source},description:{story:`When a license plate is found in the RDW register`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <ParkingLicensePlateFormProvider defaultValues={{
    vehicle_id: '12AB346'
  }}>
      <VehicleInformation {...args} />
    </ParkingLicensePlateFormProvider>
}`,...p.parameters?.docs?.source},description:{story:`When a license plate cannot be found in the RDW register or the length is not valid for a Dutch license plate`,...p.parameters?.docs?.description}}}})))()}h();export{f as Success,p as Warning,m as __namedExportsOrder,d as default};
import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Fs as t,Lr as n,d as r,u as i}from"./iframe-BRuvSDl2.js";import{n as a,t as o}from"./Column-DGNDJQMf.js";import{n as s,t as c}from"./ParkingLicensePlateFormProvider-DRdwiUZm.js";import{n as l,t as u}from"./ParkingSessionAddLicensePlateName-mwY2ngIA.js";var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),n(),i(),s(),l(),d=t(),f=Array.from({length:10},(e,t)=>({id:String(t+1),vehicle_id:`CAR${t+1}`,visitor_name:`Bezoeker ${t+1}`})),p=({children:e,defaultValues:t})=>d.jsx(c,{defaultValues:t,children:e}),m={component:u,decorators:[e=>d.jsx(p,{children:d.jsx(e,{})})]},h={args:{licensePlates:r}},g={args:{licensePlates:r},decorators:[e=>d.jsx(o,{gutter:`md`,children:d.jsx(p,{defaultValues:{vehicle_id:r[0].vehicle_id},children:d.jsx(e,{})})})]},_={args:{licensePlates:f}},v=[`Default`,`ExistingSavedPlate`,`MaximumReached`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    licensePlates: licensePlatesMock
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    licensePlates: licensePlatesMock
  },
  decorators: [(Story: FC) => <Column gutter="md">
        <FormDecorator defaultValues={{
      vehicle_id: licensePlatesMock[0].vehicle_id
    }}>
          <Story />
        </FormDecorator>
      </Column>]
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    licensePlates: maximumLicensePlates
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Default,g as ExistingSavedPlate,_ as MaximumReached,v as __namedExportsOrder,m as default};
import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{Gt as t,Jt as n,Wt as r,Yt as i,Zc as a,a as o,i as s}from"./iframe-JNvnmXGL.js";import{n as c,t as l}from"./Column-xeGixMKf.js";import{n as u,t as d}from"./Phrase-DMvjBsFn.js";import{n as f,t as p}from"./Title-8_Svn5BS.js";import{n as m,t as h}from"./Box-DiwX-jBg.js";import{n as g,t as _}from"./useNavigation-B7yA9QhO.js";import{n as v,t as y}from"./NavigationButton-CE8YMw1B.js";var b,x;function S(){return(S=e((()=>{v(),m(),c(),u(),f(),_(),s(),i(),t(),b=a(),x=({licensePlate:{activated_at:e,id:t,is_future:i,vehicle_id:a,visitor_name:s},number:c})=>{let{forced_license_plate_list:u}=o(),f=`${a}${s?` - `+s:``}`,{navigate:m}=g(),_=`${i?`-`:c+`.`}  ${f}`,v=i&&e?`Actief vanaf ${r(e,`D MMMM YYYY`)}`:void 0;return u?b.jsx(h,{insetHorizontal:`no`,insetVertical:`sm`,children:b.jsxs(l,{shrink:1,children:[b.jsx(p,{accessibilityLabel:`Kenteken ${f}`,color:`link`,level:`h5`,testID:`NavigationButtonTitle`,text:_}),!!v&&b.jsx(d,{children:v})]})}):b.jsx(y,{accessibilityLabel:`Kenteken ${f}`,chevronColor:`secondary`,chevronSize:`lg`,description:v,insetHorizontal:`no`,onPress:()=>{u||m(n.editLicensePlate,{licensePlateId:t})},testID:`LicensePlateListItemNavigationButton`,title:_})};try{x.displayName=`LicensePlateListItem`,x.__docgenInfo={description:``,displayName:`LicensePlateListItem`,filePath:`/Users/runner/work/1/s/src/modules/parking/components/license-plates/LicensePlateListItem.tsx`,methods:[],props:{licensePlate:{defaultValue:null,declarations:[{fileName:`s/src/modules/parking/components/license-plates/LicensePlateListItem.tsx`,name:`TypeLiteral`}],description:``,name:`licensePlate`,required:!0,tags:{},type:{name:`ParkingLicensePlate`}},number:{defaultValue:null,declarations:[{fileName:`s/src/modules/parking/components/license-plates/LicensePlateListItem.tsx`,name:`TypeLiteral`}],description:``,name:`number`,required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var C,w,T,E;function D(){return(D=e((()=>{S(),C={component:x},w={args:{licensePlate:{id:`3`,vehicle_id:`ABC123`,visitor_name:`John Doe`},number:`1`}},T={args:{licensePlate:{id:`3`,vehicle_id:`123ABC`,is_future:!0,activated_at:`2027-01-01`},number:`1`}},E=[`Default`,`Future`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    licensePlate: {
      id: '3',
      vehicle_id: 'ABC123',
      visitor_name: 'John Doe'
    },
    number: '1'
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    licensePlate: {
      id: '3',
      vehicle_id: '123ABC',
      is_future: true,
      activated_at: '2027-01-01'
    },
    number: '1'
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{w as Default,T as Future,E as __namedExportsOrder,C as default};
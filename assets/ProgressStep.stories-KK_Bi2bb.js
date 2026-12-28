import{n as e,r as t}from"./rolldown-runtime-DJdMvP4l.js";import{Bs as n,Uo as r,Vs as i,Zc as a,nc as o,rc as s}from"./iframe-JNvnmXGL.js";import{n as c,t as l}from"./Column-xeGixMKf.js";import{n as u,t as d}from"./Title-8_Svn5BS.js";import{n as f,t as p}from"./Paragraph-CX8Hy3rH.js";import{n as m,r as h,t as g}from"./components-DEFM-x1Z.js";import{n as _,t as v}from"./ProgressStep-BkXeWu7S.js";var y=t({CompletedStep:()=>C,CurrentStep:()=>S,ExpandedTimelineItem:()=>T,LastStep:()=>E,PlannedStep:()=>w,__namedExportsOrder:()=>O,default:()=>x}),b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{r(),c(),f(),u(),g(),_(),b=a(),x={component:v,tags:[`!autodocs`],decorators:[e=>b.jsx(m,{highlight:!0,maxWidth:`480px`,children:b.jsx(n,{style:D.storyContainer,children:b.jsx(e,{})})})],argTypes:{accessible:{control:`boolean`},children:{control:!1,table:{disable:!0}},isExpanded:{control:`boolean`},numberIndicator:{control:{type:`number`}},progressStatus:{control:{type:`select`},options:[`active`,`planned`,`done`]},progressStatusNextItem:{control:{type:`select`},options:[`active`,`planned`,`done`,void 0]},testID:{control:!1,table:{disable:!0}},variant:{control:{type:`select`},options:[`primary`,`secondary`]}},args:{children:b.jsxs(l,{gutter:`xs`,shrink:1,children:[b.jsx(d,{level:`h4`,text:`Step title`}),b.jsx(p,{children:`Brief guidance that helps people understand what happens in this step.`})]}),progressStatus:`active`,progressStatusNextItem:`planned`,variant:`secondary`,numberIndicator:2}},S={},C={args:{progressStatus:`done`,progressStatusNextItem:`done`}},w={args:{progressStatus:`planned`,progressStatusNextItem:`planned`,numberIndicator:3}},T={args:{children:b.jsxs(l,{gutter:`sm`,shrink:1,children:[b.jsx(d,{level:`h4`,text:`Permit review`}),b.jsx(p,{children:`Keep the connector visible while people review the details of the current milestone.`}),b.jsx(p,{color:`secondary`,children:`Add supporting details only when the expanded content helps someone decide what happens next.`})]}),isExpanded:!0,progressStatus:`active`,progressStatusNextItem:`planned`,variant:`primary`,numberIndicator:void 0}},E={args:{progressStatus:`done`,progressStatusNextItem:void 0}},D=s.create({storyContainer:{minHeight:220,padding:24}}),O=[`CurrentStep`,`CompletedStep`,`PlannedStep`,`ExpandedTimelineItem`,`LastStep`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    progressStatus: 'done',
    progressStatusNextItem: 'done'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    progressStatus: 'planned',
    progressStatusNextItem: 'planned',
    numberIndicator: 3
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Column gutter="sm" shrink={1}>
        <Title level="h4" text="Permit review" />
        <Paragraph>
          Keep the connector visible while people review the details of the
          current milestone.
        </Paragraph>
        <Paragraph color="secondary">
          Add supporting details only when the expanded content helps someone
          decide what happens next.
        </Paragraph>
      </Column>,
    isExpanded: true,
    progressStatus: 'active',
    progressStatusNextItem: 'planned',
    variant: 'primary',
    numberIndicator: undefined
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    progressStatus: 'done',
    progressStatusNextItem: undefined
  }
}`,...E.parameters?.docs?.source}}}})))()}export{k as n,y as t};
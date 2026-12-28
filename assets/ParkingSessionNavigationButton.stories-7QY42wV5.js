import{n as e}from"./rolldown-runtime-DJdMvP4l.js";import{$i as t,Gt as n,Ii as r,Li as i,Qi as a,Qt as o,Ti as s,Vi as c,Wt as l,Xi as u,Zc as d,Zi as f,Zt as p,aa as m,c as h,ea as g,ia as _,l as v,na as y,oa as b,ra as x,ta as S,wi as C}from"./iframe-JNvnmXGL.js";import{n as w,t as T}from"./ParkingSessionNavigationButton-lHS9nnuN.js";import{n as E,t as D}from"./withTimeFields-q2CmukIn.js";var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{w(),h(),o(),b(),s(),n(),c(),x(),r(),D(),O=d(),k={vehicle_id:`ABC123`,visitor_name:`John Doe`,created_date_time:`2026-06-16T12:12:00+01:00`,end_date_time:`2026-06-16T14:46:00+01:00`,no_endtime:!1,is_cancelled:!1,is_paid:!1,parking_cost:{currency:``,value:0},ps_right_id:0,remaining_time:0,report_code:``,start_date_time:`2026-06-16T12:12:00+01:00`,status:p.planned},A={vehicle_id:`ABC123`,visitor_name:`John Doe`,end_date_time:`2026-06-26T12:13:00+01:00`,no_endtime:!1,ps_right_id:0,remaining_time:0,report_code:``,start_date_time:`2026-06-26T12:12:00+01:00`,status:p.planned},j=(e,t)=>{let n=i(),r=C(i(e),n)<0,a=!!t&&C(i(t),n)>0;return r&&a?p.active:r&&!a?p.completed:p.planned},M={component:T,render:({parkingSession:e,startTime:t,endTime:n})=>O.jsx(T,{parkingSession:{...e,start_date_time:_(i(t)),end_date_time:n===void 0?e.end_date_time:_(i(n))}}),parameters:{controls:{exclude:[`parkingSession`],sort:`none`}},argTypes:{startTime:{control:`date`},endTime:{control:`date`}}},N=g(i()),P=(e,t,{maxDuration:n=1,noEndTime:r=!1,status:a=p.planned,visitor:o=!1,overruleStatus:s=!1}={})=>({args:{startTime:i(e).epochMilliseconds,endTime:r?void 0:i(t).epochMilliseconds,parkingSession:{...o?A:k,start_date_time:e,end_date_time:r?``:t,no_endtime:r,status:s||r?a:j(e,t)}},parameters:{parking:{currentPermit:{...v,max_session_length_in_days:n,no_endtime:r}}}}),F=(e,t)=>{let n=m(N,e,`day`);return P(l(E(n,{hours:10,minutes:12,seconds:0})),l(E(n,{hours:12,minutes:46,seconds:0})),t)},I=F(0),L=F(1),R=F(-1),z=F(-10),B=F(10),V=P(l(E(m(N,-1,`year`),{hours:10,minutes:12,seconds:0})),l(E(m(N,-1,`year`),{hours:12,minutes:46,seconds:0}))),H=P(l(E(m(N,1,`year`),{hours:10,minutes:12,seconds:0})),l(E(m(N,1,`year`),{hours:12,minutes:46,seconds:0}))),U=P(l(E(m(N,-1,`day`),{hours:22,minutes:12,seconds:0})),l(E(N,{hours:2,minutes:46,seconds:0}))),W=P(l(E(N,{hours:22,minutes:12,seconds:0})),l(E(m(N,1,`day`),{hours:2,minutes:46,seconds:0}))),G=P(l(E(m(N,1,`day`),{hours:22,minutes:12,seconds:0})),l(E(m(N,2,`day`),{hours:2,minutes:46,seconds:0}))),K=P(l(E(u(N),{hours:22,minutes:12,seconds:0})),l(E(S(m(N,1,`month`)),{hours:2,minutes:46,seconds:0}))),q=P(l(E(f(N),{hours:22,minutes:12,seconds:0})),l(E(y(m(N,1,`year`)),{hours:2,minutes:46,seconds:0}))),J=F(0,{status:p.active,overruleStatus:!0}),Y=P(l(E(N,{hours:10,minutes:12,seconds:0})),l(E(m(N,1,`day`),{hours:12,minutes:46,seconds:0})),{status:p.active}),X=F(0,{status:p.active,noEndTime:!0}),Z=F(-10,{status:p.active,noEndTime:!0}),Q=[`Default`,`Tomorrow`,`Yesterday`,`Past`,`Future`,`PreviousYear`,`NextYear`,`OvernightYesterday`,`OvernightToday`,`OvernightTomorrow`,`MonthBoundary`,`YearBoundary`,`ActiveUntilToday`,`ActiveUntilTomorrow`,`ActiveWithoutEndTimeToday`,`ActiveWithoutEndTimePast`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`createSameDayStory(0)`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`createSameDayStory(1)`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`createSameDayStory(-1)`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`createSameDayStory(-10)`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`createSameDayStory(10)`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(addDateTime(today, -1, 'year'), {
  hours: 10,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(addDateTime(today, -1, 'year'), {
  hours: 12,
  minutes: 46,
  seconds: 0
})))`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(addDateTime(today, 1, 'year'), {
  hours: 10,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(addDateTime(today, 1, 'year'), {
  hours: 12,
  minutes: 46,
  seconds: 0
})))`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(addDateTime(today, -1, 'day'), {
  hours: 22,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(today, {
  hours: 2,
  minutes: 46,
  seconds: 0
})))`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(today, {
  hours: 22,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(addDateTime(today, 1, 'day'), {
  hours: 2,
  minutes: 46,
  seconds: 0
})))`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(addDateTime(today, 1, 'day'), {
  hours: 22,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(addDateTime(today, 2, 'day'), {
  hours: 2,
  minutes: 46,
  seconds: 0
})))`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(endOfMonth(today), {
  hours: 22,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(startOfMonth(addDateTime(today, 1, 'month')), {
  hours: 2,
  minutes: 46,
  seconds: 0
})))`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(endOfYear(today), {
  hours: 22,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(startOfYear(addDateTime(today, 1, 'year')), {
  hours: 2,
  minutes: 46,
  seconds: 0
})))`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`createSameDayStory(0, {
  status: ParkingSessionStatus.active,
  overruleStatus: true
})`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`createStory(formatTemporal(withTimeFields(today, {
  hours: 10,
  minutes: 12,
  seconds: 0
})), formatTemporal(withTimeFields(addDateTime(today, 1, 'day'), {
  hours: 12,
  minutes: 46,
  seconds: 0
})), {
  status: ParkingSessionStatus.active
})`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`createSameDayStory(0, {
  status: ParkingSessionStatus.active,
  noEndTime: true
})`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`createSameDayStory(-10, {
  status: ParkingSessionStatus.active,
  noEndTime: true
})`,...Z.parameters?.docs?.source}}}})))()}$();export{J as ActiveUntilToday,Y as ActiveUntilTomorrow,Z as ActiveWithoutEndTimePast,X as ActiveWithoutEndTimeToday,I as Default,B as Future,K as MonthBoundary,H as NextYear,W as OvernightToday,G as OvernightTomorrow,U as OvernightYesterday,z as Past,V as PreviousYear,L as Tomorrow,q as YearBoundary,R as Yesterday,Q as __namedExportsOrder,M as default};
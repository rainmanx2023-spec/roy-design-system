import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{r as m}from"./index-CdfSBxeZ.js";import"./_commonjsHelpers-CqkleIqs.js";const U="_tablist_1mb7g_1",$="_tab_1mb7g_1",w="_active_1mb7g_23",D="_panel_1mb7g_32",c={tablist:U,tab:$,active:w,panel:D};function f({items:o,label:x,defaultTabId:_,onChange:p}){const r=m.useId(),b=o.find(e=>!e.disabled),[g,I]=m.useState(_??(b==null?void 0:b.id)),y=m.useRef([]),T=o.findIndex(e=>e.id===g),i=(e,a=!0)=>{var s;const t=o[e];!t||t.disabled||(I(t.id),p==null||p(t.id),a&&((s=y.current[e])==null||s.focus()))},j=(e,a)=>{const t=o.map((u,S)=>u.disabled?-1:S).filter(u=>u>=0),s=t.indexOf(a);e.key==="ArrowRight"?(e.preventDefault(),i(t[(s+1)%t.length])):e.key==="ArrowLeft"?(e.preventDefault(),i(t[(s-1+t.length)%t.length])):e.key==="Home"?(e.preventDefault(),i(t[0])):e.key==="End"&&(e.preventDefault(),i(t[t.length-1]))},l=o[T];return n.jsxs("div",{children:[n.jsx("div",{className:c.tablist,role:"tablist","aria-label":x,children:o.map((e,a)=>{const t=e.id===g;return n.jsx("button",{ref:s=>{y.current[a]=s},type:"button",role:"tab",id:`${r}-tab-${e.id}`,"aria-selected":t,"aria-controls":`${r}-panel-${e.id}`,tabIndex:t?0:-1,disabled:e.disabled,className:[c.tab,t?c.active:""].filter(Boolean).join(" "),onClick:()=>i(a,!1),onKeyDown:s=>j(s,a),children:e.label},e.id)})}),l&&n.jsx("div",{role:"tabpanel",id:`${r}-panel-${l.id}`,"aria-labelledby":`${r}-tab-${l.id}`,tabIndex:0,className:c.panel,children:l.content})]})}f.__docgenInfo={description:`Tabs following the WAI-ARIA APG pattern: roving tabindex, Arrow keys move,
Home/End jump, activation on focus (automatic activation).`,methods:[],displayName:"Tabs",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"TabItem"}],raw:"TabItem[]"},description:""},label:{required:!0,tsType:{name:"string"},description:'Accessible name for the tablist, e.g. "Account sections".'},defaultTabId:{required:!1,tsType:{name:"string"},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""}}};const O={title:"Components/Tabs",component:f},d={render:()=>n.jsx(f,{label:"Account sections",items:[{id:"positions",label:"Positions",content:n.jsx("p",{children:"Two open positions. XAUUSD long is up US$128.40."})},{id:"orders",label:"Orders",content:n.jsx("p",{children:"One pending limit order at 2,410.00."})},{id:"history",label:"History",content:n.jsx("p",{children:"Last closed trade: EURUSD short, +US$42.10."})},{id:"alerts",label:"Alerts",content:n.jsx("p",{children:"Alerts are off for this account."}),disabled:!0}]})};var v,A,h;d.parameters={...d.parameters,docs:{...(v=d.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <Tabs label="Account sections" items={[{
    id: 'positions',
    label: 'Positions',
    content: <p>Two open positions. XAUUSD long is up US$128.40.</p>
  }, {
    id: 'orders',
    label: 'Orders',
    content: <p>One pending limit order at 2,410.00.</p>
  }, {
    id: 'history',
    label: 'History',
    content: <p>Last closed trade: EURUSD short, +US$42.10.</p>
  }, {
    id: 'alerts',
    label: 'Alerts',
    content: <p>Alerts are off for this account.</p>,
    disabled: true
  }]} />
}`,...(h=(A=d.parameters)==null?void 0:A.docs)==null?void 0:h.source}}};const q=["AccountSections"];export{d as AccountSections,q as __namedExportsOrder,O as default};

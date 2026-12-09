import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{B as v}from"./Badge-D2gub2Yg.js";import{B as d}from"./Button-CjwXouO9.js";import"./index-CdfSBxeZ.js";import"./_commonjsHelpers-CqkleIqs.js";const g="_card_1up7a_1",j="_interactive_1up7a_11",B="_header_1up7a_13",N="_title_1up7a_14",S="_description_1up7a_15",b="_body_1up7a_16",C="_footer_1up7a_17",t={card:g,interactive:j,header:B,title:N,description:S,body:b,footer:C};function i({title:r,description:n,footer:o,interactive:y=!1,className:_,children:c,...x}){return e.jsxs("article",{className:[t.card,y?t.interactive:"",_??""].filter(Boolean).join(" "),...x,children:[(r||n)&&e.jsxs("header",{className:t.header,children:[r&&e.jsx("h3",{className:t.title,children:r}),n&&e.jsx("p",{className:t.description,children:n})]}),c&&e.jsx("div",{className:t.body,children:c}),o&&e.jsx("footer",{className:t.footer,children:o})]})}i.__docgenInfo={description:"",methods:[],displayName:"Card",props:{title:{required:!1,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},footer:{required:!1,tsType:{name:"ReactNode"},description:""},interactive:{required:!1,tsType:{name:"boolean"},description:"Makes the whole card a single interactive target via a stretched link/button child. Keep one primary action per card.",defaultValue:{value:"false",computed:!1}},children:{required:!1,tsType:{name:"ReactNode"},description:""}},composes:["Omit"]};const R={title:"Components/Card",component:i},s={render:()=>e.jsx("div",{style:{maxWidth:360},children:e.jsx(i,{title:"XAUUSD long",description:"Opened 09:41 · 0.10 lot",footer:e.jsxs(e.Fragment,{children:[e.jsx(d,{variant:"secondary",size:"sm",children:"Details"}),e.jsx(d,{size:"sm",children:"Close"})]}),children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsx("span",{style:{fontVariantNumeric:"tabular-nums",fontSize:20,fontWeight:600},children:"+US$128.40"}),e.jsx(v,{tone:"success",dot:!0,children:"Open"})]})})})},a={args:{title:"Account",description:"Balance and margin overview",children:"Equity US$12,480.22"}};var l,p,m;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 360
  }}>
      <Card title="XAUUSD long" description="Opened 09:41 · 0.10 lot" footer={<><Button variant="secondary" size="sm">Details</Button><Button size="sm">Close</Button></>}>
        <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
          <span style={{
          fontVariantNumeric: 'tabular-nums',
          fontSize: 20,
          fontWeight: 600
        }}>+US$128.40</span>
          <Badge tone="success" dot>Open</Badge>
        </div>
      </Card>
    </div>
}`,...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,f,h;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    title: 'Account',
    description: 'Balance and margin overview',
    children: 'Equity US$12,480.22'
  }
}`,...(h=(f=a.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};const T=["PositionSummary","Plain"];export{a as Plain,s as PositionSummary,T as __namedExportsOrder,R as default};

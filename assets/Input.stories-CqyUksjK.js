import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{r as p}from"./index-CdfSBxeZ.js";import"./_commonjsHelpers-CqkleIqs.js";const B="_field_12rzm_1",M="_label_12rzm_2",T="_control_12rzm_3",V="_disabled_12rzm_12",C="_hasError_12rzm_14",O="_input_12rzm_16",R="_suffix_12rzm_24",F="_hint_12rzm_25",k="_error_12rzm_26",e={field:B,label:M,control:T,disabled:V,hasError:C,input:O,suffix:R,hint:F,error:k},I=p.forwardRef(function({label:z,hint:l,error:s,suffix:d,id:v,className:N,disabled:m,...w},$){const q=p.useId(),a=v??q,c=l?`${a}-hint`:void 0,u=s?`${a}-error`:void 0,A=[u,c].filter(Boolean).join(" ")||void 0;return r.jsxs("div",{className:[e.field,N??""].filter(Boolean).join(" "),children:[r.jsx("label",{className:e.label,htmlFor:a,children:z}),r.jsxs("div",{className:[e.control,s?e.hasError:"",m?e.disabled:""].filter(Boolean).join(" "),children:[r.jsx("input",{ref:$,id:a,className:e.input,disabled:m,"aria-invalid":s?!0:void 0,"aria-describedby":A,...w}),d&&r.jsx("span",{className:e.suffix,"aria-hidden":"true",children:d})]}),s?r.jsx("p",{className:e.error,id:u,role:"alert",children:s}):l?r.jsx("p",{className:e.hint,id:c,children:l}):null]})});I.__docgenInfo={description:"",methods:[],displayName:"Input",props:{label:{required:!0,tsType:{name:"string"},description:""},hint:{required:!1,tsType:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},description:""},error:{required:!1,tsType:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]},description:""},suffix:{required:!1,tsType:{name:"string"},description:'Unit suffix shown inside the field, e.g. "USD". Announced via aria-describedby.'}},composes:["Omit"]};const L={title:"Components/Input",component:I,args:{label:"Amount",placeholder:"0.00"}},n={args:{suffix:"USD",inputMode:"decimal",hint:"Minimum deposit US$10."}},i={args:{suffix:"USD",defaultValue:"5",error:"Amount is below the US$10 minimum."}},o={args:{disabled:!0,defaultValue:"250.00",suffix:"USD"}},t={args:{label:"Email",type:"email",placeholder:"you@example.com",autoComplete:"email"}};var f,_,h;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    suffix: 'USD',
    inputMode: 'decimal',
    hint: 'Minimum deposit US$10.'
  }
}`,...(h=(_=n.parameters)==null?void 0:_.docs)==null?void 0:h.source}}};var x,b,g;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    suffix: 'USD',
    defaultValue: '5',
    error: 'Amount is below the US$10 minimum.'
  }
}`,...(g=(b=i.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var S,y,E;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: '250.00',
    suffix: 'USD'
  }
}`,...(E=(y=o.parameters)==null?void 0:y.docs)==null?void 0:E.source}}};var j,U,D;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
    autoComplete: 'email'
  }
}`,...(D=(U=t.parameters)==null?void 0:U.docs)==null?void 0:D.source}}};const P=["Default","ErrorState","Disabled","Email"];export{n as Default,o as Disabled,t as Email,i as ErrorState,P as __namedExportsOrder,L as default};

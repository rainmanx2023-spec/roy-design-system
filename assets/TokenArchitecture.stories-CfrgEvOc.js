import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{B as l}from"./Button-CjwXouO9.js";import{B as p}from"./Badge-D2gub2Yg.js";import"./index-CdfSBxeZ.js";import"./_commonjsHelpers-CqkleIqs.js";const v={title:"Foundations/Token architecture"},t=(a,s,c)=>e.jsxs("div",{style:{border:"1px solid var(--color-border)",borderRadius:"var(--radius-lg)",padding:"var(--space-4)",background:"var(--color-surface)"},children:[e.jsx("h3",{style:{margin:"0 0 4px",fontSize:"var(--font-size-lg)"},children:a}),e.jsx("p",{style:{margin:"0 0 8px",color:"var(--color-text-muted)",fontSize:"var(--font-size-sm)"},children:s}),e.jsx("code",{style:{fontSize:"var(--font-size-sm)"},children:c})]}),r={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--space-4)",maxWidth:720},children:[e.jsx("h2",{style:{margin:0,fontSize:"var(--font-size-2xl)"},children:"Three token layers, one source file"}),e.jsx("p",{style:{margin:0,color:"var(--color-text-muted)"},children:"tokens/tokens.json is the single source. The build resolves references into CSS variables, a typed TypeScript map, and the contrast checker input. Full write-up: docs/token-architecture.md."}),t("1 · Primitive","Raw values with no meaning: palettes, 4pt spacing, radius, type, motion. Components never reference primitives directly.","primitive.color.brand.700 = #0F766E"),t("2 · Semantic","Roles per color mode: color.text, color.accentBg, color.focusRing. Dark mode is a remapping of roles to different primitives, not a second design.","semantic.dark.color.text → {primitive.color.neutral.50}"),t("3 · Component","Per-component aliases: button.primaryBg, input.errorBorder, tabs.indicator. Change one component decision here, or change the semantic role to move everything together.","component.button.primaryBg → {semantic.color.accentBg}"),e.jsxs("div",{style:{display:"flex",gap:"var(--space-3)",alignItems:"center",flexWrap:"wrap"},children:[e.jsx(l,{children:"Primary button"}),e.jsx(p,{tone:"success",dot:!0,children:"Contrast gate: 36/36 pairs pass"})]}),e.jsx("p",{style:{margin:0,color:"var(--color-text-muted)",fontSize:"var(--font-size-sm)"},children:"Switch the Theme toolbar to dark: semantic tokens remap, component tokens follow, zero component CSS changes. A token edit that breaks WCAG contrast fails npm run verify before it can ship."})]})};var o,n,i;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-4)',
    maxWidth: 720
  }}>
      <h2 style={{
      margin: 0,
      fontSize: 'var(--font-size-2xl)'
    }}>Three token layers, one source file</h2>
      <p style={{
      margin: 0,
      color: 'var(--color-text-muted)'
    }}>
        tokens/tokens.json is the single source. The build resolves references into CSS variables,
        a typed TypeScript map, and the contrast checker input. Full write-up: docs/token-architecture.md.
      </p>
      {layer('1 · Primitive', 'Raw values with no meaning: palettes, 4pt spacing, radius, type, motion. Components never reference primitives directly.', 'primitive.color.brand.700 = #0F766E')}
      {layer('2 · Semantic', 'Roles per color mode: color.text, color.accentBg, color.focusRing. Dark mode is a remapping of roles to different primitives, not a second design.', 'semantic.dark.color.text → {primitive.color.neutral.50}')}
      {layer('3 · Component', 'Per-component aliases: button.primaryBg, input.errorBorder, tabs.indicator. Change one component decision here, or change the semantic role to move everything together.', 'component.button.primaryBg → {semantic.color.accentBg}')}
      <div style={{
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>
        <Button>Primary button</Button>
        <Badge tone="success" dot>Contrast gate: 36/36 pairs pass</Badge>
      </div>
      <p style={{
      margin: 0,
      color: 'var(--color-text-muted)',
      fontSize: 'var(--font-size-sm)'
    }}>
        Switch the Theme toolbar to dark: semantic tokens remap, component tokens follow, zero component CSS changes.
        A token edit that breaks WCAG contrast fails npm run verify before it can ship.
      </p>
    </div>
}`,...(i=(n=r.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};const f=["ThreeLayers"];export{r as ThreeLayers,f as __namedExportsOrder,v as default};

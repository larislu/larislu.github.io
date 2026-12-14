/// <reference types="react-scripts" />

// Plain (non-module) stylesheets imported for their side effects, e.g. import "./toolbox.css".
// Newer TypeScript checks side-effect imports (noUncheckedSideEffectImports) and
// react-scripts only declares *.module.css.
declare module "*.css";

import{j as e}from"./markdown-enr5cKGO.js";import{u,r as i}from"./react-vendor-G7qTxWDl.js";import{h as r,u as f,q as w,P as D,A as M,t as n,T as E,c as S,v as A,d as R}from"./index-hfTdCBNH.js";import"./codemirror-xDuySBu4.js";import"./highlight-84I_7d7Z.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]],P=r("Bug",C);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],_=r("Database",T);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]],q=r("FileCode",I);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M12 10v2",key:"hh53o1"}],["path",{d:"M16 10v6",key:"1d6xys"}]],V=r("FolderKanban",O);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],B=r("Globe",$),F=[{id:"api-doc",label:"API Documentation",format:"technical-doc",tags:["api","backend"],icon:B,content:`# API Endpoint: [Name]

- **Method:** \`POST\`
- **Endpoint:** \`/api/v1/resource\`
- **Auth:** Bearer JWT

## Request Headers
\`\`\`json
{
  "Content-Type": "application/json",
  "Authorization": "Bearer <token>"
}
\`\`\`

## Request Body
\`\`\`json
{
  "name": "example"
}
\`\`\`

## Response (200 OK)
\`\`\`json
{
  "status": "success",
  "data": {}
}
\`\`\`
`},{id:"db-note",label:"Database & ERD Note",format:"technical-doc",tags:["database","sql"],icon:_,content:`# Database Schema & Queries

## ERD Diagram
\`\`\`mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
\`\`\`

## Useful Queries
\`\`\`sql
SELECT id, email, created_at
FROM users
WHERE active = true
ORDER BY created_at DESC
LIMIT 50;
\`\`\`
`},{id:"config-lib",label:"Configuration Library",format:"code",tags:["config","devops"],icon:q,content:`# Service Configuration

## docker-compose.yml
\`\`\`yaml
services:
  app:
    image: node:22-alpine
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
\`\`\`

## Environment Variables
| Variable | Required | Description |
| :--- | :--- | :--- |
| \`DATABASE_URL\` | Yes | Primary DB connection string |
`},{id:"troubleshooting",label:"Troubleshooting Journal",format:"technical-doc",tags:["troubleshooting","bugfix"],icon:P,content:`# Troubleshooting: [Issue Summary]

- **Date:** ${new Date().toISOString().slice(0,10)}
- **Severity:** Medium

## Problem Description
Describe what failed and under what conditions.

## Error Message
\`\`\`text
Paste stack trace or error log here
\`\`\`

## Root Cause
Explain why it happened.

## Solution & Code Fix
\`\`\`typescript
// Fixed implementation
\`\`\`
`}];function K(){const g=u(()=>n.getAll(),[])??[],j=u(()=>R.notes.toArray(),[])??[],{setActiveSection:l,setSelectedNoteId:m}=f(),[y,x]=i.useState(null),[c,p]=i.useState(""),[h,b]=i.useState(""),a=g.filter(t=>!t.isArchived),s=a.find(t=>t.id===y)??a[0]??null,d=s?j.filter(t=>t.projectId===s.id&&t.deletedAt===null):[],v=async t=>{if(t.preventDefault(),!c.trim())return;const o=await n.create({name:c,description:h});x(o.id),p(""),b("")},k=async t=>{const o=await A.create({title:s?`${s.name} — ${t.label}`:t.label,content:t.content,format:t.format,projectId:(s==null?void 0:s.id)??null,tags:t.tags});l("all"),m(o.id)};return e.jsx("main",{className:"flex-1 overflow-y-auto bg-stone-50/50 p-6 md:p-8 dark:bg-stone-950",children:e.jsxs("div",{className:"mx-auto max-w-5xl space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx(w,{className:"h-5 w-5 text-amber-500"}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-xl font-bold text-stone-900 dark:text-stone-100",children:"Developer Workspace"}),e.jsx("p",{className:"text-xs text-stone-500 dark:text-stone-400",children:"Organize engineering projects, API specs, database schemas, configs, and troubleshooting logs."})]})]}),e.jsxs("section",{className:"grid grid-cols-1 gap-6 lg:grid-cols-3",children:[e.jsxs("div",{className:"rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900",children:[e.jsxs("h2",{className:"flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100",children:[e.jsx(V,{className:"h-4 w-4 text-amber-500"}),"Projects (",a.length,")"]}),e.jsxs("form",{onSubmit:v,className:"mt-3 space-y-2",children:[e.jsx("input",{type:"text",value:c,onChange:t=>p(t.target.value),placeholder:"New project name...",className:"w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-800"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("input",{type:"text",value:h,onChange:t=>b(t.target.value),placeholder:"Description (optional)",className:"flex-1 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-800"}),e.jsxs("button",{type:"submit",className:"inline-flex items-center gap-1 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600",children:[e.jsx(D,{className:"h-3.5 w-3.5"}),"Add"]})]})]}),e.jsx("div",{className:"mt-4 space-y-1",children:a.length===0?e.jsx("p",{className:"py-4 text-center text-xs text-stone-400",children:"Create a project to group technical docs."}):a.map(t=>e.jsxs("div",{className:S("group flex items-center justify-between rounded-lg px-3 py-2 text-xs",(s==null?void 0:s.id)===t.id?"bg-amber-500/15 font-semibold text-amber-700 dark:text-amber-300":"hover:bg-stone-100 dark:hover:bg-stone-800"),children:[e.jsx("button",{type:"button",onClick:()=>x(t.id),className:"flex-1 truncate text-left",children:t.name}),e.jsxs("div",{className:"hidden items-center gap-1 group-hover:flex",children:[e.jsx("button",{type:"button",title:"Archive project",onClick:()=>void n.update(t.id,{isArchived:!0}),className:"p-1 text-stone-400 hover:text-amber-500",children:e.jsx(M,{className:"h-3.5 w-3.5"})}),e.jsx("button",{type:"button",title:"Delete project",onClick:()=>void n.delete(t.id),className:"p-1 text-stone-400 hover:text-red-500",children:e.jsx(E,{className:"h-3.5 w-3.5"})})]})]},t.id))})]}),e.jsxs("div",{className:"space-y-6 lg:col-span-2",children:[e.jsxs("div",{className:"rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900",children:[e.jsxs("h2",{className:"text-sm font-semibold text-stone-900 dark:text-stone-100",children:["Create Technical Note ",s?`in "${s.name}"`:""]}),e.jsx("div",{className:"mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2",children:F.map(t=>{const o=t.icon;return e.jsxs("button",{type:"button",onClick:()=>void k(t),className:"flex items-center gap-3 rounded-xl border border-stone-200 p-3 text-left transition-colors hover:border-amber-400 hover:bg-amber-50/40 dark:border-stone-800 dark:hover:bg-amber-500/10",children:[e.jsx("div",{className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500",children:e.jsx(o,{className:"h-4 w-4"})}),e.jsxs("div",{children:[e.jsx("div",{className:"text-xs font-semibold text-stone-900 dark:text-stone-100",children:t.label}),e.jsx("div",{className:"text-[11px] text-stone-400",children:t.tags.map(N=>`#${N}`).join(" ")})]})]},t.id)})})]}),s&&e.jsxs("div",{className:"rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900",children:[e.jsxs("h2",{className:"text-sm font-semibold text-stone-900 dark:text-stone-100",children:[s.name," — Notes (",d.length,")"]}),s.description&&e.jsx("p",{className:"mt-1 text-xs text-stone-500",children:s.description}),e.jsx("div",{className:"mt-3 space-y-1.5",children:d.length===0?e.jsx("p",{className:"text-xs text-stone-400",children:"No notes linked to this project yet. Use a template above to create one."}):d.map(t=>e.jsxs("button",{type:"button",onClick:()=>{l("all"),m(t.id)},className:"flex w-full items-center justify-between rounded-lg border border-stone-100 px-3 py-2 text-left text-xs hover:border-amber-300 dark:border-stone-800",children:[e.jsx("span",{className:"font-medium text-stone-800 dark:text-stone-200",children:t.title}),e.jsx("span",{className:"text-[11px] text-stone-400",children:new Date(t.updatedAt).toLocaleDateString()})]},t.id))})]})]})]})]})})}export{K as DeveloperWorkspaceView};

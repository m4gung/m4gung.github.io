import{j as e}from"./markdown-enr5cKGO.js";import{u as S,r as o}from"./react-vendor-G7qTxWDl.js";import{h as M,i as U,W as P,P as A,T as L,j as p,c as N,D as C,k as I,F as E,l as F,m as T}from"./index-Dgf8I0bH.js";import"./codemirror-xDuySBu4.js";import"./highlight-84I_7d7Z.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],B=M("Save",R),u=`@startuml
actor User
participant "Spring Boot API" as API
database PostgreSQL

User -> API: Login Request
API -> PostgreSQL: Validate User
PostgreSQL --> API: User Data
API --> User: Authentication Result
@enduml`,c=`flowchart TD
    A[User] --> B[Frontend]
    B --> C[Spring Boot API]
    C --> D[(PostgreSQL)]`,j=[{label:"PlantUML Sequence",type:"plantuml",source:u},{label:"PlantUML Class",type:"plantuml",source:`@startuml
class Note {
  +id: UUID
  +title: String
  +save()
}
class Folder {
  +id: UUID
  +name: String
}
Folder "1" --> "*" Note
@enduml`},{label:"PlantUML Use Case",type:"plantuml",source:`@startuml
left to right direction
actor Developer
rectangle SuperNotes {
  Developer -- (Write Markdown)
  Developer -- (Render Diagrams)
  Developer -- (Export PDF)
}
@enduml`},{label:"Mermaid Flowchart",type:"mermaid",source:c},{label:"Mermaid Sequence",type:"mermaid",source:`sequenceDiagram
    User->>App: Create Note
    App->>IndexedDB: Save Locally
    IndexedDB-->>App: Ack`},{label:"Mermaid ER Diagram",type:"mermaid",source:`erDiagram
    FOLDER ||--o{ NOTE : contains
    NOTE ||--o{ NOTE_VERSION : tracks`}];function z(){var v;const m=U(t=>t.settings),b=(S(()=>p.getAll(),[])??[]).filter(t=>!t.title.startsWith("Cached ")),[g,x]=o.useState(void 0),[l,n]=o.useState("Authentication Flow"),[s,d]=o.useState("mermaid"),[a,r]=o.useState(c),[y,h]=o.useState(!1),k=m.theme==="dark"||m.theme==="system"&&typeof window<"u"&&((v=window.matchMedia)==null?void 0:v.call(window,"(prefers-color-scheme: dark)").matches),w=async()=>{const t=await p.saveDiagram({id:g,title:l.trim()||"Untitled Diagram",type:s,source:a,cachedSvg:null});x(t.id),h(!0),window.setTimeout(()=>h(!1),1500)},f=t=>{x(void 0),d(t),n(t==="plantuml"?"New PlantUML Diagram":"New Mermaid Diagram"),r(t==="plantuml"?u:c)};return e.jsxs("main",{className:"flex h-full flex-1 overflow-hidden bg-white dark:bg-stone-950",children:[e.jsxs("aside",{className:"hidden w-64 flex-col border-r border-stone-200 bg-stone-50/70 lg:flex dark:border-stone-800 dark:bg-stone-900/50",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-stone-200 px-4 py-3 dark:border-stone-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(P,{className:"h-4 w-4 text-amber-500"}),e.jsx("h1",{className:"text-sm font-semibold text-stone-900 dark:text-stone-100",children:"Diagram Studio"})]}),e.jsxs("div",{className:"flex gap-1",children:[e.jsxs("button",{type:"button",title:"New Mermaid",onClick:()=>f("mermaid"),className:"rounded-md bg-amber-500 px-2 py-1 text-[11px] font-semibold text-white hover:bg-amber-600",children:[e.jsx(A,{className:"inline h-3 w-3"})," MMD"]}),e.jsx("button",{type:"button",title:"New PlantUML",onClick:()=>f("plantuml"),className:"rounded-md border border-stone-300 px-2 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-200 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800",children:"PUML"})]})]}),e.jsx("div",{className:"flex-1 space-y-1 overflow-y-auto p-2",children:b.length===0?e.jsx("p",{className:"p-3 text-xs text-stone-400",children:"No saved diagrams yet. Click Save to store in IndexedDB."}):b.map(t=>e.jsxs("div",{className:N("group flex items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors",g===t.id?"bg-amber-500/15 font-medium text-amber-700 dark:text-amber-300":"text-stone-700 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-stone-800"),children:[e.jsxs("button",{type:"button",onClick:()=>{x(t.id),n(t.title),d(t.type),r(t.source)},className:"flex flex-1 flex-col truncate text-left",children:[e.jsx("span",{className:"truncate font-medium",children:t.title}),e.jsx("span",{className:"text-[10px] uppercase text-stone-400",children:t.type})]}),e.jsx("button",{type:"button","aria-label":`Delete ${t.title}`,onClick:()=>void p.delete(t.id),className:"hidden rounded p-1 text-stone-400 hover:text-red-500 group-hover:inline-flex",children:e.jsx(L,{className:"h-3.5 w-3.5"})})]},t.id))})]}),e.jsxs("div",{className:"flex flex-1 flex-col overflow-hidden",children:[e.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-2.5 dark:border-stone-800",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("input",{type:"text",value:l,onChange:t=>n(t.target.value),placeholder:"Diagram title",className:"rounded-lg border border-transparent bg-transparent px-2 py-1 text-sm font-semibold text-stone-900 focus:border-amber-400 focus:outline-none dark:text-stone-100"}),e.jsx("div",{className:"flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-xs dark:border-stone-800 dark:bg-stone-900",children:["mermaid","plantuml"].map(t=>e.jsx("button",{type:"button",onClick:()=>{d(t),t==="plantuml"&&!a.includes("@startuml")?r(u):t==="mermaid"&&a.includes("@startuml")&&r(c)},className:N("rounded-md px-2.5 py-1 font-medium uppercase",s===t?"bg-white text-amber-600 shadow-xs dark:bg-stone-800 dark:text-amber-400":"text-stone-500"),children:t},t))})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[e.jsxs("select",{"aria-label":"Load diagram template",defaultValue:"",onChange:t=>{const i=j.find(D=>D.label===t.target.value);i&&(d(i.type),r(i.source),n(i.label)),t.target.value=""},className:"rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs dark:border-stone-700 dark:bg-stone-900",children:[e.jsx("option",{value:"",disabled:!0,children:"Templates..."}),j.map(t=>e.jsx("option",{value:t.label,children:t.label},t.label))]}),e.jsxs("button",{type:"button",onClick:()=>I(a,l,s==="plantuml"?"puml":"mmd"),className:"inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800",children:[e.jsx(C,{className:"h-3.5 w-3.5"}),".",s==="plantuml"?"puml":"mmd"]}),e.jsxs("button",{type:"button",onClick:()=>void w(),className:"inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600",children:[e.jsx(B,{className:"h-3.5 w-3.5"}),y?"Saved!":"Save"]})]})]}),e.jsxs("div",{className:"grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-2",children:[e.jsxs("div",{className:"flex flex-col overflow-hidden border-b border-stone-200 p-4 lg:border-r lg:border-b-0 dark:border-stone-800",children:[e.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-xs font-medium text-stone-500",children:[e.jsx(E,{className:"h-3.5 w-3.5 text-amber-500"}),"Source (",s.toUpperCase(),")"]}),e.jsx("div",{className:"flex-1 overflow-y-auto",children:e.jsx(F,{value:a,onChange:r,isDark:k,fontSize:m.fontSize})})]}),e.jsx("div",{className:"overflow-y-auto p-4",children:e.jsx(T,{type:s,source:a,title:l})})]})]})]})}export{z as DiagramStudioView};

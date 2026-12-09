import {useEffect,useRef,type ReactNode,type ButtonHTMLAttributes} from 'react';
import {X} from 'lucide-react';
export const money=(cents:number)=>new Intl.NumberFormat('es-DO',{style:'currency',currency:'DOP'}).format(cents/100);
export const date=(value:string)=>new Intl.DateTimeFormat('es-DO',{dateStyle:'short',timeStyle:'short'}).format(new Date(value));
export const typeName={IN:'Entrada',OUT:'Salida',ADJUST:'Ajuste'};
export function Button({className='',variant='primary',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'secondary'|'danger'}){return <button {...props} className={`btn btn-${variant} ${className}`}/>;}
export function Field({label,children}:{label:string;children:ReactNode}){return <label className="field"><span>{label}</span>{children}</label>;}
export function Modal({title,onClose,children}:{title:string;onClose:()=>void;children:ReactNode}){const ref=useRef<HTMLDialogElement>(null);useEffect(()=>{const el=ref.current;el?.showModal();return()=>el?.close();},[]);return <dialog ref={ref} onCancel={e=>{e.preventDefault();onClose();}} className="modal"><div className="modal-head"><h2>{title}</h2><button type="button" aria-label="Cerrar" className="icon-btn" onClick={onClose}><X size={20}/></button></div>{children}</dialog>;}
export function ErrorText({error}:{error:unknown}){return error?<p role="alert" className="error">{error instanceof Error?error.message:String(error)}</p>:null;}
export function Empty({children}:{children:ReactNode}){return <div className="empty">{children}</div>;}
export function Header({title,description,action}:{title:string;description:string;action?:ReactNode}){return <div className="page-head"><div><div className="eyebrow">GESTIÓN OPERATIVA</div><h1>{title}</h1><p>{description}</p></div>{action}</div>;}
export function exportCsv(name:string,rows:(string|number)[][]){const esc=(v:string|number)=>{let s=String(v);if(typeof v==='string'&&/^[\s]*[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};const blob=new Blob(['\ufeff'+rows.map(r=>r.map(esc).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

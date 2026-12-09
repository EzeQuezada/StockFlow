import type {Session, Snapshot, ProductInput, MovementInput, MovementType} from '../types';
import {demo} from './demo';
import {useSession} from '../store/session';
const base=(import.meta.env.VITE_API_URL as string|undefined)?.replace(/\/$/,'');
export const isDemo=!base;
async function request<T>(path:string,method='GET',body?:unknown):Promise<T>{
 const token=useSession.getState().session?.token;
 const response=await fetch(`${base}${path}`,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!response.ok){const error=await response.json().catch(()=>({message:response.statusText}));if(response.status===401&&path!=='/auth/login')useSession.getState().setSession(null);throw new Error(Array.isArray(error.message)?error.message.join('; '):error.message||'Error de conexión');}
 return response.status===204?undefined as T:response.json();
}
function session(){const s=useSession.getState().session;if(!s)throw new Error('Inicie sesión.');return s;}
export const api={
 async login(email:string,password:string):Promise<Session>{return isDemo?demo.login(email,password):request('/auth/login','POST',{email,password});},
 async snapshot():Promise<Snapshot>{return isDemo?demo.snapshot(session()):request('/inventory/snapshot');},
 async product(p:ProductInput,id?:string){return isDemo?demo.product(session(),p,id):request(id?`/inventory/products/${id}`:'/inventory/products',id?'PATCH':'POST',p);},
 async category(name:string){return isDemo?demo.category(session(),name):request('/inventory/categories','POST',{name});},
 async supplier(input:{name:string;phone:string;rnc:string}){return isDemo?demo.supplier(session(),input):request('/inventory/suppliers','POST',input);},
 async reason(name:string,type:MovementType){return isDemo?demo.reason(session(),name,type):request('/inventory/reasons','POST',{name,type});},
 async movement(input:MovementInput){return isDemo?demo.movement(session(),input):request('/inventory/movements','POST',input);},
 reset(){if(isDemo)demo.reset(session());}
};

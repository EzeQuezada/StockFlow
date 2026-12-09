import type {Snapshot, ProductInput, MovementInput, MovementType, Session, User, Role} from '../types';
import {stockAfter} from './rules';
const key='stockflow-demo-v1';
const admin:User={id:'admin',name:'Administrador demo',email:'demo@stockflow.local',role:'ADMIN'};
const operator:User={id:'operator',name:'Operador demo',email:'operador@stockflow.local',role:'OPERATOR'};
const uid=()=>crypto.randomUUID();
const categories=[{id:'c1',name:'Materiales'},{id:'c2',name:'Repuestos'},{id:'c3',name:'Herramientas'},{id:'c4',name:'Consumibles'}];
const suppliers=[{id:'s1',name:'Suministros Industrial Demo',phone:'',rnc:''},{id:'s2',name:'Materiales del Este Demo',phone:'',rnc:''}];
const rows=[['CEM-001','Cemento gris','c1','saco',185,50,47500],['REP-001','Filtro hidráulico','c2','unidad',3,10,185000],['HER-001','Taladro industrial','c3','unidad',25,5,695000],['LUB-001','Aceite hidráulico','c4','galón',40,10,125000],['SEG-001','Guantes de seguridad','c4','par',12,15,35000]] as const;
const reasons=[{id:'r1',name:'Compra',type:'IN'},{id:'r2',name:'Devolución',type:'IN'},{id:'r3',name:'Consumo interno',type:'OUT'},{id:'r4',name:'Despacho',type:'OUT'},{id:'r5',name:'Conteo físico',type:'ADJUST'},{id:'r6',name:'Mercancía dañada',type:'ADJUST'}] as Snapshot['reasons'];
function initial():Snapshot {
 const products=rows.map(([sku,name,categoryId,unit,stock,minStock,costCents],i)=>({id:`p${i+1}`,sku,name,categoryId,unit,stock,minStock,costCents,brand:'',location:`Estante A${i+1}`,supplierId:i===0?'s2':'s1',active:true}));
 const movements=products.map((p,i)=>({id:`m${i+1}`,productId:p.id,type:'IN' as const,quantity:p.stock,delta:p.stock,before:0,after:p.stock,reason:'Compra',reference:`DEMO-${i+1}`,destination:'',actor:admin.name,createdAt:new Date(Date.now()-(i+1)*3600000).toISOString()}));
 return {products,categories,suppliers,movements:movements.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)),reasons,users:[admin,operator]};
}
export function readDemo():Snapshot { const saved=localStorage.getItem(key); if(saved) return JSON.parse(saved); const data=initial(); save(data); return data; }
function save(s:Snapshot){localStorage.setItem(key,JSON.stringify(s));}
function adminOnly(s:Session){if(s.user.role!=='ADMIN')throw new Error('Se requiere un administrador.');}
export const demo={
 login(email:string,password:string):Session {const u=[admin,operator].find(x=>x.email===email.toLowerCase());if(!u||password!=='Demo1234!')throw new Error('Credenciales incorrectas.');return {user:u,token:'local-demo'};},
 snapshot(session:Session){const data=readDemo();return {...data,users:session.user.role==='ADMIN'?data.users:[session.user]};},
 product(session:Session,p:ProductInput,id?:string){adminOnly(session);const s=readDemo();if(s.products.some(x=>x.id!==id&&x.sku.toUpperCase()===p.sku.toUpperCase()))throw new Error('El SKU ya existe.');if(!s.categories.some(x=>x.id===p.categoryId)||p.supplierId&&!s.suppliers.some(x=>x.id===p.supplierId))throw new Error('Categoría o proveedor inválido.');if(id&&!s.products.some(x=>x.id===id))throw new Error('Producto no encontrado.');const old=s.products.find(x=>x.id===id);if(old&&old.stock!==0&&(!p.active||old.unit!==p.unit))throw new Error('No se puede desactivar ni cambiar la unidad de un producto con existencias.');const value={...p,sku:p.sku.toUpperCase(),id:id??uid(),stock:id?s.products.find(x=>x.id===id)!.stock:0};s.products=id?s.products.map(x=>x.id===id?value:x):[...s.products,value];save(s);return value;},
 category(session:Session,name:string){adminOnly(session);const s=readDemo();if(s.categories.some(x=>x.name.toLowerCase()===name.toLowerCase()))throw new Error('Categoría duplicada.');s.categories.push({id:uid(),name});save(s);},
 supplier(session:Session,input:{name:string;phone:string;rnc:string}){adminOnly(session);const s=readDemo();if(s.suppliers.some(x=>x.name.toLowerCase()===input.name.toLowerCase()))throw new Error('Proveedor duplicado.');s.suppliers.push({id:uid(),...input});save(s);},
 reason(session:Session,name:string,type:MovementType){adminOnly(session);const s=readDemo();if(s.reasons.some(x=>x.type===type&&x.name.toLowerCase()===name.toLowerCase()))throw new Error('Motivo duplicado.');s.reasons.push({id:uid(),name,type});save(s);},
 movement(session:Session,input:MovementInput){const s=readDemo(),p=s.products.find(x=>x.id===input.productId);if(!p||!p.active)throw new Error('Producto no disponible.');if(p.stock!==input.expectedStock)throw new Error('Las existencias cambiaron. Recargue e intente nuevamente.');if(!s.reasons.some(x=>x.name===input.reason&&x.type===input.type))throw new Error('Motivo inválido.');if(input.type==='OUT'&&!input.destination.trim())throw new Error('Indique el destino.');const after=stockAfter(p.stock,input.type,input.quantity);if(after===p.stock)throw new Error('El ajuste no modifica las existencias.');s.movements.unshift({...input,id:uid(),before:p.stock,after,delta:after-p.stock,actor:session.user.name,createdAt:new Date().toISOString()});p.stock=after;save(s);},
 reset(session:Session){adminOnly(session);localStorage.removeItem(key);},
};

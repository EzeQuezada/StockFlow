import {BadRequestException,ConflictException,Injectable,NotFoundException} from '@nestjs/common';
import {Prisma,Role} from '@prisma/client';
import {PrismaService} from '../prisma.module';
import {Actor} from '../auth/auth.module';
import {CategoryDto,MovementDto,ProductDto,ReasonDto,SupplierDto} from './dto';
import {stockAfter} from './rules';
@Injectable()
export class InventoryService {
 constructor(private readonly db:PrismaService){}
 async snapshot(actor:Actor){const [products,categories,suppliers,movements,reasons,users]=await this.db.$transaction([this.db.product.findMany({orderBy:{name:'asc'}}),this.db.category.findMany({orderBy:{name:'asc'}}),this.db.supplier.findMany({orderBy:{name:'asc'}}),this.db.movement.findMany({orderBy:[{createdAt:'desc'},{id:'desc'}],include:{actor:{select:{name:true}}}}),this.db.movementReason.findMany({orderBy:{name:'asc'}}),this.db.user.findMany({where:actor.role===Role.ADMIN?{}:{id:actor.id},select:{id:true,name:true,email:true,role:true}})],{isolationLevel:Prisma.TransactionIsolationLevel.RepeatableRead});return {products,categories,suppliers,reasons,users,movements:movements.map(({actorId,actor,...m})=>({...m,actor:actor.name}))};}
 private cleanProduct(input:ProductDto){return {...input,sku:input.sku.trim().toUpperCase(),name:input.name.trim(),brand:input.brand.trim(),supplierId:input.supplierId??null,unit:input.unit.trim(),location:input.location.trim()};}
 createProduct(input:ProductDto){return this.db.product.create({data:this.cleanProduct(input)});}
 async updateProduct(id:string,input:ProductDto){const old=await this.db.product.findUnique({where:{id}});if(!old)throw new NotFoundException('Producto no encontrado.');if(!input.active&&old.stock!==0)throw new BadRequestException('No se puede desactivar un producto con existencias.');if(old.stock!==0&&old.unit!==input.unit.trim())throw new BadRequestException('No se puede cambiar la unidad con existencias.');const data=this.cleanProduct(input);try{return await this.db.product.update({where:{id,...(!input.active||old.unit!==data.unit?{stock:0}:{})},data});}catch(e){if(e instanceof Prisma.PrismaClientKnownRequestError&&e.code==='P2025')throw new ConflictException('Las existencias cambiaron. Recargue el producto.');throw e;}}
 createCategory(input:CategoryDto){return this.db.category.create({data:{name:input.name.trim()}});}
 createSupplier(input:SupplierDto){return this.db.supplier.create({data:{name:input.name.trim(),phone:input.phone.trim(),rnc:input.rnc.trim()}});}
 createReason(input:ReasonDto){return this.db.movementReason.create({data:{name:input.name.trim(),type:input.type}});}
 async movement(input:MovementDto,actor:Actor){
  if(input.type==='OUT'&&!input.destination.trim())throw new BadRequestException('Indique el destino de la mercancía.');
  for(let attempt=0;attempt<3;attempt++){
   try{return await this.db.$transaction(async tx=>{
    const p=await tx.product.findUnique({where:{id:input.productId}});if(!p||!p.active)throw new NotFoundException('Producto no disponible.');
    if(p.stock!==input.expectedStock)throw new ConflictException('Las existencias cambiaron. Recargue e intente nuevamente.');
    const reason=await tx.movementReason.findUnique({where:{type_name:{type:input.type,name:input.reason}}});if(!reason)throw new BadRequestException('Motivo inválido para este tipo de movimiento.');
    let after:number;try{after=stockAfter(p.stock,input.type,input.quantity);}catch(e){throw new BadRequestException((e as Error).message);}
    if(after===p.stock)throw new BadRequestException('El ajuste no modifica las existencias.');
    const updated=await tx.product.updateMany({where:{id:p.id,stock:p.stock,active:true},data:{stock:after}});if(updated.count!==1)throw new ConflictException('Las existencias cambiaron. Recargue e intente nuevamente.');
    const m=await tx.movement.create({data:{productId:input.productId,type:input.type,quantity:input.quantity,reason:input.reason,reference:input.reference.trim(),destination:input.type==='OUT'?input.destination.trim():'',before:p.stock,after,delta:after-p.stock,actorId:actor.id}});return {...m,actor:actor.name};
   },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});}catch(e){if(e instanceof Prisma.PrismaClientKnownRequestError&&e.code==='P2034'){if(attempt<2)continue;throw new ConflictException('Inventario ocupado. Intente nuevamente.');}throw e;}
  }
  throw new ConflictException('No se pudo registrar el movimiento.');
 }
}

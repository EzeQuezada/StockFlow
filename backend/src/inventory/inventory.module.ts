import {Body,Controller,Get,Module,Param,Patch,Post,Req,UseGuards} from '@nestjs/common';
import {AuthGuard,AuthModule,AuthRequest,requireAdmin} from '../auth/auth.module';
import {CategoryDto,MovementDto,ProductDto,ReasonDto,SupplierDto} from './dto';
import {InventoryService} from './inventory.service';
@Controller('inventory')
@UseGuards(AuthGuard)
class InventoryController {
 constructor(private readonly service:InventoryService){}
 @Get('snapshot') snapshot(@Req() req:AuthRequest){return this.service.snapshot(req.user);}
 @Post('products') product(@Req() req:AuthRequest,@Body() dto:ProductDto){requireAdmin(req.user);return this.service.createProduct(dto);}
 @Patch('products/:id') updateProduct(@Req() req:AuthRequest,@Param('id') id:string,@Body() dto:ProductDto){requireAdmin(req.user);return this.service.updateProduct(id,dto);}
 @Post('categories') category(@Req() req:AuthRequest,@Body() dto:CategoryDto){requireAdmin(req.user);return this.service.createCategory(dto);}
 @Post('suppliers') supplier(@Req() req:AuthRequest,@Body() dto:SupplierDto){requireAdmin(req.user);return this.service.createSupplier(dto);}
 @Post('reasons') reason(@Req() req:AuthRequest,@Body() dto:ReasonDto){requireAdmin(req.user);return this.service.createReason(dto);}
 @Post('movements') movement(@Req() req:AuthRequest,@Body() dto:MovementDto){return this.service.movement(dto,req.user);}
}
@Module({imports:[AuthModule],providers:[InventoryService],controllers:[InventoryController]})
export class InventoryModule {}

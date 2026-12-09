import 'dotenv/config';
import 'reflect-metadata';
import {ArgumentsHost,Catch,ExceptionFilter,Module,ValidationPipe} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {Prisma} from '@prisma/client';
import {PrismaModule} from './prisma.module';
import {AuthModule} from './auth/auth.module';
import {InventoryModule} from './inventory/inventory.module';
@Catch(Prisma.PrismaClientKnownRequestError)
class DatabaseFilter implements ExceptionFilter {
 catch(error:Prisma.PrismaClientKnownRequestError,host:ArgumentsHost){const response=host.switchToHttp().getResponse();const status=error.code==='P2002'?409:error.code==='P2003'?400:error.code==='P2025'?404:500;const message=error.code==='P2002'?'El registro o código ya existe.':error.code==='P2003'?'La categoría o proveedor no existe.':error.code==='P2025'?'Registro no encontrado.':'Error de base de datos.';response.status(status).json({statusCode:status,message});}
}
@Module({imports:[PrismaModule,AuthModule,InventoryModule]})
class AppModule {}
async function bootstrap(){const app=await NestFactory.create(AppModule);app.setGlobalPrefix('api');app.enableCors({origin:(process.env.FRONTEND_ORIGIN??'http://localhost:5173,http://127.0.0.1:5173').split(',').map(x=>x.trim())});app.useGlobalPipes(new ValidationPipe({whitelist:true,forbidNonWhitelisted:true,transform:true}));app.useGlobalFilters(new DatabaseFilter());app.enableShutdownHooks();await app.listen(Number(process.env.PORT??3000),'127.0.0.1');}
void bootstrap();

import {Body,CanActivate,Controller,ExecutionContext,ForbiddenException,Injectable,Module,Post,UnauthorizedException} from '@nestjs/common';
import {JwtModule,JwtService} from '@nestjs/jwt';
import {IsEmail,IsString,MaxLength,MinLength} from 'class-validator';
import {compare} from 'bcryptjs';
import {PrismaService} from '../prisma.module';
import {Role} from '@prisma/client';
export type Actor={id:string;name:string;email:string;role:Role};
export type AuthRequest={headers:{authorization?:string};user:Actor};
const selectUser={id:true,name:true,email:true,role:true} as const;
export class LoginDto {
 @IsEmail() @MaxLength(254) email!:string;
 @IsString() @MinLength(1) @MaxLength(128) password!:string;
}
@Injectable()
export class AuthGuard implements CanActivate {
 constructor(private readonly jwt:JwtService,private readonly db:PrismaService){}
 async canActivate(context:ExecutionContext){const req=context.switchToHttp().getRequest<AuthRequest>();const [scheme,token]=req.headers.authorization?.split(' ')??[];if(scheme!=='Bearer'||!token)throw new UnauthorizedException('Inicie sesión.');let sub:string;try{const payload=await this.jwt.verifyAsync<{sub:string}>(token,{algorithms:['HS256']});sub=payload.sub;if(typeof sub!=='string')throw new Error();}catch{throw new UnauthorizedException('Sesión inválida o expirada.');}const user=await this.db.user.findUnique({where:{id:sub},select:selectUser});if(!user)throw new UnauthorizedException('Usuario no disponible.');req.user=user;return true;}
}
export function requireAdmin(user:Actor){if(user.role!=='ADMIN')throw new ForbiddenException('Se requiere un administrador.');}
@Controller('auth')
class AuthController {
 constructor(private readonly db:PrismaService,private readonly jwt:JwtService){}
 @Post('login') async login(@Body() input:LoginDto){const user=await this.db.user.findUnique({where:{email:input.email.trim().toLowerCase()}});if(!user||!(await compare(input.password,user.passwordHash)))throw new UnauthorizedException('Credenciales incorrectas.');const {passwordHash,...publicUser}=user;return {user:publicUser,token:await this.jwt.signAsync({sub:user.id})};}
}
@Module({imports:[JwtModule.registerAsync({useFactory:()=>{const secret=process.env.JWT_SECRET;if(!secret||secret.length<32||secret.startsWith('replace_'))throw new Error('Configure JWT_SECRET con un secreto aleatorio de al menos 32 caracteres.');return {secret,signOptions:{algorithm:'HS256',expiresIn:'8h'}};}})],controllers:[AuthController],providers:[AuthGuard],exports:[AuthGuard]})
export class AuthModule {}

import {IsBoolean,IsEnum,IsInt,IsNotEmpty,IsOptional,IsString,Matches,Max,MaxLength,Min} from 'class-validator';
import {MovementType} from '@prisma/client';
export class ProductDto {
 @IsString() @Matches(/\S/) @MaxLength(50) sku!:string;
 @IsString() @Matches(/\S/) @MaxLength(150) name!:string;
 @IsString() @MaxLength(100) brand!:string;
 @IsString() @IsNotEmpty() categoryId!:string;
 @IsOptional() @IsString() @IsNotEmpty() supplierId?:string|null;
 @IsString() @Matches(/\S/) @MaxLength(30) unit!:string;
 @IsString() @MaxLength(100) location!:string;
 @IsInt() @Min(0) @Max(100000000) costCents!:number;
 @IsInt() @Min(0) @Max(100000000) minStock!:number;
 @IsBoolean() active!:boolean;
}
export class CategoryDto {
 @IsString() @Matches(/\S/) @MaxLength(100) name!:string;
}
export class SupplierDto extends CategoryDto {
 @IsString() @MaxLength(30) phone!:string;
 @IsString() @MaxLength(30) rnc!:string;
}
export class ReasonDto extends CategoryDto {
 @IsEnum(MovementType) type!:MovementType;
}
export class MovementDto {
 @IsString() @IsNotEmpty() productId!:string;
 @IsEnum(MovementType) type!:MovementType;
 @IsInt() @Min(0) @Max(100000000) quantity!:number;
 @IsInt() @Min(0) @Max(100000000) expectedStock!:number;
 @IsString() @Matches(/\S/) @MaxLength(100) reason!:string;
 @IsString() @MaxLength(200) reference!:string;
 @IsString() @MaxLength(150) destination!:string;
}

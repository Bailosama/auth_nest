import { IsNotEmpty, IsString } from "class-validator";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name : string;


    @IsString()
    @IsNotEmpty()
    description : string;


    @IsNotEmpty()
    price : number;

    @IsNotEmpty()
    stock : number;

    @IsNotEmpty()
    imageUrl : string;

    @IsString()
    @IsNotEmpty()
    categoryId : string;
}

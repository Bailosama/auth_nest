import { IsNotEmpty, IsString, IsEmail, MinLength } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty({message: 'Le nom ne doit pas être vide'})
    @IsString({message: 'Le nom doit être une chaîne de caractères'}) 
    lastname : string;
    @IsNotEmpty({message: 'Le prénom ne doit pas être vide'})
    @IsString({message: 'Le prénom doit être une chaîne de caractères'}) 
    firstname : string;
    @IsNotEmpty({message: 'L\'email ne doit pas être vide'})
    @IsString({message: 'L\'email doit être une chaîne de caractères'}) 
    @IsEmail() 
    email : string;
    @IsNotEmpty({message: 'Le mot de passe ne doit pas être vide'})
    @IsString({message: 'Le mot de passe doit être une chaîne de caractères'}) 
    @MinLength(6, {message: 'Le mot de passe doit contenir au moins 6 caractères'}) 
    password : string;
}

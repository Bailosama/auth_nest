import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class loginAuthDto {
    @IsNotEmpty({message: 'L\'email ne doit pas être vide'})
    @IsString({message: 'L\'email doit être une chaîne de caractères'}) 
    @IsEmail() 
    email: string;
    @IsNotEmpty({message: 'Le mot de passe ne doit pas être vide'})
    @IsString({message: 'Le mot de passe doit être une chaîne de caractères'}) 
    @MinLength(6, {message: 'Le mot de passe doit contenir au moins 6 caractères'}) 
    password: string;
}

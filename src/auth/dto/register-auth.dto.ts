import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class registerAuthDto {
    @IsString({message: 'Le nom doit être une chaîne de caractères'})
    @IsNotEmpty({message: 'Le nom ne doit pas être vide'})
    lastname : string;
    @IsString({message: 'Le prénom doit être une chaîne de caractères'})
    @IsNotEmpty({message: 'Le prénom ne doit pas être vide'})
    firstname : string;
    @IsEmail()
    @IsNotEmpty({message : "L'email ne doit pas être vide"})
    email : string;
    @IsString({message : "Le mot de passe doit être une chaîne de caractères"})
    @IsNotEmpty({message : "Le mot de passe ne doit pas être vide"})
    password : string;
    
}

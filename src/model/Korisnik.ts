export interface Korisnik{
    id? : number|string;
    username : string;
    password : string;
    roles : string[];
}
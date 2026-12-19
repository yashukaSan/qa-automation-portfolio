export function requiredEnv(name: string): string{
    const val = process.env[name];

    if(!val){
        throw new Error(`Missing env var ${name}. Cope .env.example to .enc annd fill it in`)
    };
    return val;        
}
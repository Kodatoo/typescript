import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "12345678",
    database: "celke",
    synchronize: true, // Cria tabelas automaticamente (bom para desenvolvimento)
    logging: true, //Mostra no terminal todos os comandos SQL executados
    entities: [Post, Category], //Informa quais entidades (tabelas) o TypeORM deve usar.
    subscribers: [],// eventos no banco, os "ouvintes"
    migrations: [],//Informa onde estão os arquivos de migration
})
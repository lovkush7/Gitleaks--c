import "reflect-metadata";
import {DataSource} from "typeorm"


const AppDataSource = new DataSource({
    type: "postgres",
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "lovkush",
    database: "testdb",
});

AppDataSource.initialize().then(async () =>{
    console.log("Data Source has been initialized!")
})
.catch((err) => {
    console.error("Error during Data Source initialization", err)
});
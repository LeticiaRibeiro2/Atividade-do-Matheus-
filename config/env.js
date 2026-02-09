import dotenv from "dotenv";

dotenv.config();

const env = {
    port: process.env.PORT || 3000,

    db:{
    port: process.env.db_HOST || "localhost",
    user: process.env.db_USER || "root",
    password: process.env.db_PASSWORD || "1234",
    database: process.db_NAME || "loja_db",
},
};

export  default env;
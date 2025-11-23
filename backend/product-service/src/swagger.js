import swaggerAutoGen from "swagger-autogen"
const doc={
    info:{
        title:" Product Service API",
        description:'Automatically generate swagger docs',
        version:"1.0.0"
    },
    host:"localhost:5002",
    schemes:["http"]
}
const outputFile="./swagger-output.json"
const endpointFiles=["./routes/product.routes.ts"]

swaggerAutoGen()( outputFile,endpointFiles,doc  )
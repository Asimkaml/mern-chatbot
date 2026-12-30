import { connect, disconnect } from 'mongoose';

// export default async function connectToDatabase() {
//     try{
//         await connect(process.env.MONGODB_URL);
//     }
//     catch(error){
//         throw new Error(`Failed to connect to the database: ${error}`);
//     }
// }

const connectToDatabase = async () => {
    try{
        await connect(process.env.MONGODB_URI as string);
    }
    catch(error){
        console.error(error);
        throw new Error(`Failed to connect to the MongoDB: ${error}`);
    }
}

const disconnectFromDatabase = async () =>{
    try{
        await disconnect();
    }
    catch(error){
        console.error(error);
        throw new Error(`Failed to disconnect from the MongoDB: ${error}`);
    }
}
export { connectToDatabase, disconnectFromDatabase };
// import mongoose from 'mongoose';
// import User from '../src/models/user.model'
// import {config} from 'dotenv';

// config();

// const migrate = async () => {
//     try{
//         const MONGODB_URI = process.env.MONGODB_URI as string;
//         await mongoose.connect(MONGODB_URI);

//         console.log('Connected to MongoDB');

//         const result = await User.updateMany(
//             { 
//                 name: {$exists: true},
//                 username: {$exists: false} 
//             },
//             { $rename: { 'name': 'username'}}
//         )
//         console.log("Migration completed");
//         console.log(`Matched documents: ${result.matchedCount}`);
//         console.log(`Modified documents: ${result.modifiedCount}`);
//     }
//     catch (error) {
//         console.error('Migration Failed:', error);
//     }   
//     finally{
//         await mongoose.disconnect();
//     }
// }

// migrate();


const migration = {
    id: "001-rename-name-to-username",

    description: "Rename user.name to user.username",

    async up(db) {
        const users = db.collection("users");

        // Rename the field.
        const result = await users.updateMany(
            {
                name: { $exists: true },
                username: { $exists: false }
            },
            {
                $rename: {
                    name: "username"
                }
            }
        );

        // Verify that no old fields remain.
        const remaining = await users.countDocuments({
            name: { $exists: true }
        });

        if (remaining > 0) {
            throw new Error(
                `Migration incomplete: ${remaining} documents still contain name.`
            );
        }

        return {
            matched: result.matchedCount,
            modified: result.modifiedCount
        };
    }
};

export default migration;
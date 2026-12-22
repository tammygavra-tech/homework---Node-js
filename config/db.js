import mongoose from 'mongoose'

const MONGO_URI = "mongodb://tammygavra_db_user:<password>@ac-iwkmj5d-shard-00-00.bmmvyvu.mongodb.net:27017,ac-iwkmj5d-shard-00-01.bmmvyvu.mongodb.net:27017,ac-iwkmj5d-shard-00-02.bmmvyvu.mongodb.net:27017/libraryDB?tls=true&authSource=admin"
export const connectDB = async () => {    
try {
        await mongoose.connect(MONGO_URI)
        console.log('MongoDB connected successfully')
    } 
    catch (err) {
        console.error(err.message)
    }
    }

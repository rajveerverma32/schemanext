import mongoosse from "mongoose";

type ConnectionObject = {
    isConnected?: number;
}

const connection: ConnectionObject = {};

async function dbConnect(): Promise<void> {
    if (connection.isConnected) {
        return;
    }

    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
        throw new Error("MONGODB_URI is not configured");
    }

    const db = await mongoosse.connect(mongoUri);
    connection.isConnected = db.connections[0].readyState;
}

export default dbConnect;
import mongoose from 'mongoose';

export const connectDB = async () => {
	try {
		const conn = await mongoose.connect(`mongodb://${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);
		console.log('Connected!');
	} catch (err) {
		console.log('Error connecting to MongoDB: ', err.message);
		process.exit(1);
	}
};

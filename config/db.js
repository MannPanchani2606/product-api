import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Connect to MongoDB using the connection string stored in environment variables
    // `useNewUrlParser` and `useUnifiedTopology` are options to avoid deprecation warnings
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

export default connectDB;

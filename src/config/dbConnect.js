const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.CONNECTION_STRING);

    console.log(
      `Database connected: ${connect.connection.host} | ${connect.connection.name}`
    );
  } catch (error) {
    console.error("Database connection failed ❌", error.message);
    process.exit(1); // stop the app if DB connection fails

  }
};

module.exports = dbConnect;

const app = require('./src/app');
const connectDB = require('./src/db/db');
require("dotenv").config()

connectDB();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:3000');
});
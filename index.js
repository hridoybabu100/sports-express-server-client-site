const express = require('express')
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();
app.use(cors());
app.use(express.json());
const port = process.env.SERVER_PORT || 5000

app.get('/', (req, res) => {
  res.send('Hello express js server port!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
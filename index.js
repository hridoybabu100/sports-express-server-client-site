const express = require('express')
const dns = require('node:dns').promises;
dns.setServers(['8.8.8.8', '8.8.4.4']);
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const port = process.env.SERVER_PORT || 5000


app.use(cors());
app.use(express.json());


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = process.env.NEXT_PUBLIC_MONGOBD_DATA_BASE_URL

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const db = client.db("SportDemo");
    const sportCollection = db.collection('SportCollection');
    const purchaseCollection = db.collection("Purchase");


    // jehetu purchase button theke click kore data ta pathabo tai post methosd use korte hbe.purchase button e new data create kora hoiche tai new collection create korechi.
    app.post("/purchase", async(req, res) => {
      const purchaseData = req.body;
      const result = await purchaseCollection.insertOne(purchaseData);
      res.send(purchaseData);
      
    })

    //purchase data gula dekhanur jonne get method use korte hbe. post korar por ekhn api create kore purchase route e dekhanur jonne api banate hbe.

    app.get("/purchase/:userId", async (req, res) => {
      const {userId} = req.params;
      const result = await purchaseCollection.find({userId}).toArray();
      res.send(result);

    })

    // delte korar jonne eibabe api call korte hbe.
    app.delete("/sports/:id", async(req, res) => {
      const {id} = req.params
      const result = await sportCollection.deleteOne({ _id : new ObjectId(id)})
      res.send(result)
    })

    //Edit korara jonne. first appi call kore data ke body theke ante hbe. then updated korte hbe.
    app.patch("/sports/:id", async (req, res) => {
      const {id} = req.params
      const updateData = req.body
      const result = await sportCollection.updateOne(
        {_id : new ObjectId(id)},
        {$set : updateData}
      )
      res.send(result)
    })

    // details dekhar jonne get korte hbe obbossoi. tobe detils e objcet id use korte hbe.
    app.get("/sports/:id", async(req, res) => {
      const {id} = req.params
      const result = await sportCollection.findOne({
        _id : new ObjectId(id)
      })
      res.send(result)

    })
    // get mainly data gula bk theke player page e dekhanur jonne.
    // eita jodi amra local host e search kori tahole amra data gula pabo. mainly eotai api 
    app.get("/sports", async(req, res) => {
      const result = await sportCollection.find().toArray();
      res.send(result)
    })

    //post mainly data gula bk a post kore fontt player e dekhanur jonne
    app.post('/sports', async(req, res)=> {
      const sportData = req.body
      // console.log('Sport data', sportData);
      
      const result = await sportCollection.insertOne(sportData)
      res.send(result);
    })
    
    
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('Hello express js server port!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
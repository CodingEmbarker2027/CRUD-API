const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.js');
const productRoute = require('./routes/productroute.js');
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: false}));

app.use("/api/products", productRoute);

app.get('/', (req, res) => {
    res.send("Hello from Node API");
});

mongoose.connect("mongodb+srv://redreaper624_db_user:qG4esUJSdzOHh1xH@backendapi.p1jszgg.mongodb.net/?appName=BackendAPI")
.then(() => {
    console.log("Connected to a database");
    app.listen(3000, () => {
        console.log("Listening on port 3000");
    });
})
.catch(() => {
    console.log("Could not connect to database");
});
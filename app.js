// app.js
const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send('Hello from the Azure DevOps automated pipeline!');
});

app.listen(port, () => {
    console.log(`App running on port ${port}`);
});

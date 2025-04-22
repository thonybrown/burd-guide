const express = require("express");
const path = require("path");

const app = express();


app.use("/static", express.static(path.resolve(__dirname, 'frontend', 'static')));

//With any route/path sent to the web server, it will send to the handler with index.html.
//Its essential for the SPA to work, since I will be using a "single page"

app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve(__dirname, 'frontend', 'index.html'));
})

//Starting up the server and assigning a port.

app.listen(process.env.PORT || 3060,() => console.log(`Running Server server on port ${process.env.PORT}!`));
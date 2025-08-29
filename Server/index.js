// const http = require("http");
// const express = require('express');
// const { log } = require("console");

// const app = express();

// app.get('/', (req,res) => {
//     res.send("Hello from Home page");
// })

// app.get('/about', (req,res) => {
//     res.send(`Hello ${req.query.name}`);
// })

// app.listen(8001, () => console.log("APP STarted"))
// // const upServer = http.createServer(app);

// upServer.listen(8001, () => console.log ("app started"))

// // const myServer = http.createServer((req , res) => {
// //     const log = `${Date.now()}: ${req.method} ${req.url} New Req Received\n`
//     const myUrl = url.parse(req.url, true)
//     console.log(myUrl);
//     fs.appendFile("log.txt", log , (err, data) => {
//         switch(myUrl.pathname){
//             case '/': if (req.method === "GET") {
//                 res.end("Hello dom")
//             } 
//             break
//             case '/about': 
//             const username = myUrl.query.myname;
//             const userId = myUrl.query.userId;
//             res.end(`Hi, ${username} ${userId}`)
//             case '/search':
//                 const search = myUrl.query.search_query;
//                 res.end("Here are your results for " + search)
//             break
//             case '/singup':
//                 if(req.method === "GET") res.end("This is a signup page");
//                 else if(req.method === "POST") res.end("Success")
//             default : res.end("404 !! ")
//         }
        
//     })
//     // console.log("New reg rec.");
//     // req.end("Hello from server");
// })

// myServer.listen(8000, () => console.log("Server Started"));

const express = require('express');
const app = express()

const port = 3000

app.get('/', (req,res) => {
    res.send("Hello World");
})

app.listen(port, () => {
    console.log(`App running on port ${port}`);
})
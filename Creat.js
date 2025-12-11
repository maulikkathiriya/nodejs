
// const http = require("http");

// const app = http.createServer((req,res)=>{
//     res.writeHead(200,{"Content":"text-plain"})
//     res.end(" Server is now heare on ")
// })

// app.listen(3333,()=>{
//    console.log("Server tart");
// })

// const http = require("http");


// const app = http.createServer((req,res) => {
//     res . writeHead(200, { "Context": "text plain" })


//     const data = {
//         name: "maulik",
//         age: "23",
//         password :"122344",
//     }

//     res.end(JSON.stringify(data));

// })

// app.listen(3333,()=>{
//    console.log("Server tart");
// })

const http = require("http");
  const user = require("./data.json");

const app = http.createServer((req,res) => {

    res . writeHead(200, ({ "Context": "text plain" }))


    res.end(JSON.stringify(user));

})

app.listen(3333,()=>{
   console.log("Server tart");
})



// const http = require("http");

// const app = http.createServer((req, res) => {

//     if (req.url === "/") {
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end("homepage");
//     } else if (req.url === "/about") {
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end("about page");
//     } else if (req.url === "/contact") {
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end("contact page");
//     } else if (req.url === "/login") {
//         res.writeHead(200, { "Content-Type": "text/plain" });
//         res.end("Login page");
//     } else {
//         res.writeHead(404, { "Content-Type": "text/html" });
//         res.end("404 not found");
//     }

// });

// app.listen(45555, () => {
//     console.log("Server start on port 45555");
// });

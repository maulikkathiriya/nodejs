const http = require("http");


const app = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, ({ "Content-Type": "text-plain" }))
        res.end("homepage");
    } 
    else if (req.url === "/about") {
        res.writeHead(200, ({ "Content-Type": "text-plain" }))
        res.end("about page");
    } 

    else if (req.url === "/contact") {
        res.writeHead(200, ({ "Content-Type": "text-plain" }))
        res.end("contact page");
    } 
    
    else if (req.url === "/login") {
        res.writeHead(200, ({ "Content-Type": "text-plain" }))
        res.end("Login page");
    }
    
    else {
        res.writeHead(404, ({ "Content-Type": "text-plain" }));
        res.end("404 not found");
    }

});

app.listen(3000, () => {
    console.log("Server start 3000");
});

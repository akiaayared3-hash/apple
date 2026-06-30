const http = require("http");
const fs = require("fs");
const path = require("path")
const mime = require("mime-types").lookup

const server = http.createServer((req, res) => {

  let filePath = req.url;
  if (req.url === "/") {
    filePath = "index.html"
  }
  let requestedFile = path.join(__dirname,"..", filePath)

  fs.readFile(requestedFile,(err,data) => {
      if (err) {
        res.writeHead(404,{"content-type":"text/plain"})
        return res.end("404 page is not found")
      }

      else {
         let fileType = mime(requestedFile) //

        res.writeHead(200,{ 
          "content-type":fileType
        })
        res.end(data)
      }
  })
});

server.listen(3000, () => {
  console.log("http://localhost:3000");
});

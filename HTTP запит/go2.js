// цей файл потрібно буде дописати...

// не звертайте увагу на цю функцію 
// вона потрібна для того, щоб коректно зчитувати вхідні данні
function readHttpLikeInput(){
    var fs = require("fs");
    var res = "";
    var buffer = Buffer.alloc ? Buffer.alloc(1) : new Buffer(1);
    let was10 = 0;
    for(;;){ 
        try { fs.readSync(0 /*stdin fd*/, buffer, 0, 1); } catch (e) {break; /* windows */}
        if(buffer[0] === 10 || buffer[0] === 13) {
            if (was10 > 10) 
                break;
            was10++;
        } else 
           was10 = 0;
        res += new String(buffer);
    }

    return res;
}

let contents = readHttpLikeInput();

// ось цю функцію, власне, і треба написати
function parseTcpStringAsHttpRequest(string) {

  let parts = string.split("\r\n\r\n");
  if (parts.length < 2) {
    parts = string.split("\n\n");
  }
  
  let headersPart = parts[0];

  let body = parts.slice(1).join("\r\n\r\n"); 

  let headerLines = headersPart.split(/\r?\n/);

  let startLine = headerLines[0];
  let startLineParts = startLine.split(" ");
  
  let method = startLineParts[0] || "";
  let uri = startLineParts[1] || "";

  let headers = {};
  for (let i = 1; i < headerLines.length; i++) {
    let line = headerLines[i];
    if (line.trim() === "") continue; 

    let colonIndex = line.indexOf(":");
    if (colonIndex !== -1) {
      let key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();
      headers[key] = value
    }
  }

  return {
    method: "...", 
    uri : "...", 
    headers:  "...", 
    body :"...", 
  };
}

http = parseTcpStringAsHttpRequest(contents); 
console.log(JSON.stringify(http, undefined, 2));
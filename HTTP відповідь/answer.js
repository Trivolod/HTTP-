function parseTcpStringAsHttpRequest(string) {
    let lines = string.split('\n');
    let firstLine = lines[0].split(' ');
    
    return {
        method: firstLine[0],
        uri: firstLine[1],
        headers: {},
        body: ""
    };
}


function outputHttpResponse(statusCode, statusMessage, headers, body) {
    let response = `HTTP/1.1 ${statusCode} ${statusMessage}\n`;
    response += `Date: Sun, 18 Oct 2012 10:36:20 GMT\n`;
    response += `Server: Apache/2.2.14 (Win32)\n`;
    response += `Content-Length: ${body.length}\n`;
    response += `Connection: Closed\n`;
    response += `Content-Type: text/html; charset=utf-8\n\n`;
    response += body + '\n';
    console.log(response);
}

function processHttpRequest(method, uri, headers, body) {
    if (!uri.startsWith('/sum')) {
        outputHttpResponse(404, 'Not Found', {}, 'not found');
        return;
    }
    if (method !== 'GET' || !uri.includes('?nums=')) {
        outputHttpResponse(400, 'Bad Request', {}, 'bad request');
        return;
    }

    let queryString = uri.split('?nums=')[1];
    if (!queryString) {
        outputHttpResponse(200, 'OK', {}, '0');
        return;
    }

    let numbers = queryString.split(',').map(Number);
    let sum = numbers.reduce((acc, curr) => acc + (isNaN(curr) ? 0 : curr), 0);

    outputHttpResponse(200, 'OK', {}, String(sum));
}

let contents = `GET /sum?nums=1,2,3 HTTP/1.1
Host: student.shpp.me]
`; 

let http = parseTcpStringAsHttpRequest(contents);
processHttpRequest(http.method, http.uri, http.headers, http.body);
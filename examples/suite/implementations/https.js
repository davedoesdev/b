
var https = require('https')
  , fs = require('fs')
  , resolve = require('path').resolve

var file = resolve(__dirname, '../../../Readme.md')

https.createServer({
  key: fs.readFileSync(__dirname+'/certs/server.key'),
  cert: fs.readFileSync(__dirname+'/certs/server.crt')
}, function(req, res){
	fs.createReadStream(file).pipe(res)
}).listen(4001)

module.exports = https.request

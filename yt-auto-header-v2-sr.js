// Shadowrocket shim: QX API -> SR API
const $prefs={valueForKey:k=>$persistentStore.read(k),setValueForKey:(v,k)=>$persistentStore.write(v,k)};
if(typeof $response!=="undefined"&&$response.body&&!$response.bodyBytes){$response.bodyBytes=$response.body instanceof Uint8Array?$response.body.buffer.slice($response.body.byteOffset,$response.body.byteOffset+$response.body.byteLength):new TextEncoder().encode($response.body).buffer;}
if(typeof $request!=="undefined"&&$request.body&&!$request.bodyBytes){$request.bodyBytes=$request.body instanceof Uint8Array?$request.body.buffer.slice($request.body.byteOffset,$request.body.byteOffset+$request.body.byteLength):new TextEncoder().encode($request.body).buffer;}
const _done=$done;$done=(o)=>{if(o&&o.bodyBytes){o={...o,body:new Uint8Array(o.bodyBytes)};delete o.bodyBytes;}_done(o||{});};
var headers = $request.headers || {};
var hasClientKey = false;
try {
  var config = JSON.parse($prefs.valueForKey("YouTubeConfig") || "{}");
  var platform = Object.keys(headers).some(function (name) {
    return name.toLowerCase() === "user-agent" && /music/i.test(headers[name]);
  }) ? "youtubeMusic" : "youtube";
  hasClientKey = !!(config[platform] && config[platform].clientKey);
} catch (e) {}
if (!hasClientKey) {
  Object.keys(headers).forEach(function (name) {
    if (name.toLowerCase() === "x-youtube-hot-hash-data") delete headers[name];
  });
  $done({ headers: headers });
} else {
  $done({});
}

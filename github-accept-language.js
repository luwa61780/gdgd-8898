// GitHub 429: set Accept-Language to en-us (self-written for QX, 2026-12-26)
// Original idea: chaoscard/proxyrules Github.lpx (Loon)
var headers = $request.headers;
var found = false;
for (var key in headers) {
  if (key.toLowerCase() === "accept-language") {
    headers[key] = "en-us";
    found = true;
  }
}
if (!found) headers["Accept-Language"] = "en-us";
$done({ headers: headers });

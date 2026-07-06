const STATE_KEY = "current-slide";
const VOTES_KEY = "votes-by-participant";
const PRESENTER_TOKEN = "change-discipline-demo";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return json({});
    }

    if (url.pathname === "/api/state") {
      if (request.method === "GET") return getState(env);
      if (request.method === "POST") return postState(request, env);
    }

    if (url.pathname === "/api/vote" && request.method === "POST") {
      return postVote(request, env);
    }

    if (url.pathname === "/api/votes" && request.method === "GET") {
      return getVotes(env);
    }

    return env.ASSETS.fetch(request);
  }
};

async function getState(env) {
  if (!env.SLIDE_STATE) {
    return json({ slide: 0, updatedAt: 0, error: "kv_not_bound" });
  }

  const raw = await env.SLIDE_STATE.get(STATE_KEY);
  return json(raw ? JSON.parse(raw) : { slide: 0, updatedAt: 0 });
}

async function postState(request, env) {
  if (request.headers.get("x-control-token") !== PRESENTER_TOKEN) {
    return json({ error: "unauthorized" }, 403);
  }

  if (!env.SLIDE_STATE) {
    return json({ error: "kv_not_bound" }, 500);
  }

  const body = await readJson(request);
  const data = {
    slide: Number.isInteger(body.slide) ? body.slide : 0,
    updatedAt: Date.now()
  };

  await env.SLIDE_STATE.put(STATE_KEY, JSON.stringify(data));
  return json(data);
}

async function postVote(request, env) {
  if (!env.SLIDE_STATE) {
    return json({ error: "kv_not_bound" }, 500);
  }

  const body = await readJson(request);
  const pollId = String(body.pollId || "").trim();
  const option = String(body.option || "").trim();
  const voterId = String(body.voterId || "").trim();

  if (!pollId || !option || !voterId) {
    return json({ error: "missing_fields" }, 400);
  }

  const raw = await env.SLIDE_STATE.get(VOTES_KEY);
  const votes = raw ? JSON.parse(raw) : {};
  votes[pollId] = votes[pollId] || {};
  votes[pollId][voterId] = option;

  await env.SLIDE_STATE.put(VOTES_KEY, JSON.stringify(votes));
  return json({ ok: true, pollId, option });
}

async function getVotes(env) {
  if (!env.SLIDE_STATE) {
    return json({ error: "kv_not_bound" }, 500);
  }

  const raw = await env.SLIDE_STATE.get(VOTES_KEY);
  const votesByParticipant = raw ? JSON.parse(raw) : {};
  const totals = {};

  Object.entries(votesByParticipant).forEach(([pollId, participants]) => {
    totals[pollId] = {};
    Object.values(participants).forEach((option) => {
      totals[pollId][option] = (totals[pollId][option] || 0) + 1;
    });
  });

  return json(totals);
}

async function readJson(request) {
  return request.json().catch(() => ({}));
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "content-type, x-control-token"
    }
  });
}

import { onRequest } from "./functions/api/views.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/views") {
      return onRequest({ request, env });
    }
    // Static requests must be forwarded to the asset binding, not index.html.
    return env.ASSETS.fetch(request);
  }
};

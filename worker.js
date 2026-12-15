export default {
    async fetch(request, env) {

        const authorization =
            request.headers.get("Authorization");

        if (!env.AUTH_USER || !env.AUTH_PASSWORD) {
            return new Response("Configuration error", {
                status: 503
            });
        }

        const expected = "Basic " + btoa(
            env.AUTH_USER + ":" + env.AUTH_PASSWORD
        );

        if (authorization !== expected) {
            return new Response("Authentication required", {
                status: 401,
                headers: {
                    "WWW-Authenticate":
                        'Basic realm="Circle of Fifths"',
                    "Cache-Control": "no-store"
                }
            });
        }

        const response = await env.ASSETS.fetch(request);
        const headers = new Headers(response.headers);

        headers.set("Cache-Control", "private, no-store");

        return new Response(response.body, {
            status: response.status,
            headers
        });
    }
};
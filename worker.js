export default {
  async fetch(request, env) {
    return new Response(env.ASSETS.fetch(request));
  }
};

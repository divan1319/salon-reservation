export default defineNuxtPlugin((nuxtApp) => {
  const token = useCookie("token");

  const api = $fetch.create({
    baseURL: "http://localhost:9001/api",
    headers: {
      "Content-Type": "application/json",
    },
    onRequest({ request, options, error }) {
      if (token.value) {
        options.headers.set("Authorization", `Bearer ${token.value}`);
      }
    },
    async onResponse({ response }) {
      //if (response.status === 401 || response.status === 403) {
      // await nuxtApp.runWithContext(() => navigateTo("/login"));
      //}
    },
  });

  return {
    provide: {
      api,
    },
  };
});

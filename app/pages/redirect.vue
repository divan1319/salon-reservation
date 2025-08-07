<template>
    <div></div>
</template>

<script setup lang="ts">
const { $api } = useNuxtApp();
const token = useCookie("token");

// Use useState to prevent duplicate API calls
const userData = useState("user-data", () => null);

onMounted(async () => {
    // Only make API call if we don't have cached data
    if (userData.value) return;

    try {
        const res = await $api("/user", {
            method: "GET",
        });
        userData.value = res;
    } catch (error) {
        console.error("Error fetching user:", error);
    }
});
</script>

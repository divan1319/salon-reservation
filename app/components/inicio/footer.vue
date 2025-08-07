<template>
    <footer
        :class="[
            'mt-auto h-max bottom-0 inset-x-0 bg-white border-t border-gray-200 dark:bg-neutral-900 dark:border-neutral-700',
            isAbsolute ? 'absolute' : '',
        ]"
    >
        <div class="w-full max-w-5xl py-6 mx-auto px-4 sm:px-6 lg:px-8">
            <!-- List -->
            <ul
                class="flex flex-wrap justify-center items-center whitespace-nowrap gap-3"
            >
                <li
                    class="inline-flex items-center relative text-xs text-gray-500 pe-3.5 last:pe-0 last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-gray-400 after:rounded-full after:-translate-y-1/2 dark:text-neutral-500 dark:after:bg-neutral-600"
                >
                    © 2025 Preline Labs.
                </li>
                <li
                    class="inline-flex items-center relative text-xs text-gray-500 pe-3.5 last:pe-0 last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-gray-400 after:rounded-full after:-translate-y-1/2 dark:text-neutral-500 dark:after:bg-neutral-600"
                >
                    <a
                        class="text-xs text-gray-500 underline-offset-4 hover:underline hover:text-gray-800 focus:outline-hidden focus:underline focus:text-gray-800 dark:text-neutral-500 dark:hover:text-neutral-200 dark:focus:text-neutral-200"
                        href="#"
                    >
                        Terms
                    </a>
                </li>
                <li
                    class="inline-flex items-center relative text-xs text-gray-500 pe-3.5 last:pe-0 last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-gray-400 after:rounded-full after:-translate-y-1/2 dark:text-neutral-500 dark:after:bg-neutral-600"
                >
                    <a
                        class="text-xs text-gray-500 underline-offset-4 hover:underline hover:text-gray-800 focus:outline-hidden focus:underline focus:text-gray-800 dark:text-neutral-500 dark:hover:text-neutral-200 dark:focus:text-neutral-200"
                        href="#"
                    >
                        Privacy
                    </a>
                </li>
                <li
                    class="inline-flex items-center relative text-xs text-gray-500 pe-3.5 last:pe-0 last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-gray-400 after:rounded-full after:-translate-y-1/2 dark:text-neutral-500 dark:after:bg-neutral-600"
                >
                    <a
                        class="text-xs text-gray-500 underline-offset-4 hover:underline hover:text-gray-800 focus:outline-hidden focus:underline focus:text-gray-800 dark:text-neutral-500 dark:hover:text-neutral-200 dark:focus:text-neutral-200"
                        href="#"
                    >
                        Your Privacy Choices
                    </a>
                </li>
                <li
                    class="inline-flex items-center relative text-xs text-gray-500 pe-3.5 last:pe-0 last:after:hidden after:absolute after:top-1/2 after:end-0 after:inline-block after:size-[3px] after:bg-gray-400 after:rounded-full after:-translate-y-1/2 dark:text-neutral-500 dark:after:bg-neutral-600"
                >
                    <div class="card flex items-center space-x-1">
                        <i class="pi pi-sun" />
                        <ToggleSwitch
                            v-model="isDarkMode"
                            @change="toggleDarkMode"
                        />
                        <i class="pi pi-moon" />
                    </div>
                </li>
            </ul>
        </div>
    </footer>
</template>
<script setup lang="ts">
const props = defineProps({
    isAbsolute: {
        type: Boolean,
        required: false,
        default: () => true,
    },
});
const isDarkMode = ref(false);

const hasDarkMode = computed(() => isDarkMode.value);

const toggleDarkMode = () => {
    document.documentElement.classList.toggle("app-dark");
};
</script>

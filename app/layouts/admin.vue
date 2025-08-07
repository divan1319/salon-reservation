<template>
    <header
        class="lg:ms-65 relative flex flex-wrap md:justify-start md:flex-nowrap z-50"
    >
        <div
            class="flex justify-between xl:grid xl:grid-cols-3 basis-full items-center w-full py-2.5 px-4 sm:px-7"
        >
            <div class="xl:col-span-1 flex items-center md:gap-x-3">
                <div class="lg:hidden">
                    <!-- Sidebar Toggle -->
                    <button
                        type="button"
                        class="w-7 h-9.5 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                    >
                        <svg
                            class="shrink-0 size-4"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path
                                d="M17 8L21 12L17 16M3 12H13M3 6H13M3 18H13"
                            />
                        </svg>
                    </button>
                    <!-- End Sidebar Toggle -->
                </div>
                <div class="lg:hidden ms-2"></div>
                <div class="hidden lg:block min-w-80 xl:w-full"></div>
            </div>

            <div class="xl:col-span-2 flex justify-end items-center gap-x-2">
                <div class="flex items-center">
                    <div class="relative inline-flex">
                        <button
                            type="button"
                            class="relative size-9.5 inline-flex justify-center items-center gap-x-2 rounded-lg border border-transparent text-gray-500 hover:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                            @click="toggleDarkMode"
                        >
                            <svg
                                class="shrink-0 size-4"
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <path
                                    d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"
                                />
                                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div
                    class="border-e border-gray-200 w-px h-6 mx-1.5 dark:border-neutral-700"
                ></div>

                <div class="relative inline-flex">
                    <button
                        type="button"
                        class="px-1.5 py-[5px] min-h-9.5 flex shrink-0 items-center gap-x-1 text-start text-gray-800 hover:bg-gray-100 rounded-lg focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
                    >
                        <span class="grow sm:block mx-1 max-w-32 truncate">
                            <span class="truncate text-sm font-medium">
                                James Collison
                            </span>
                        </span>
                        <svg
                            class="shrink-0 size-4 text-gray-500 dark:text-neutral-400"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </header>

    <aside
        class="w-65 -translate-x-full transition-all duration-300 transform hidden fixed inset-y-0 start-0 z-60 bg-white border-e border-gray-200 lg:block lg:translate-x-0 lg:end-auto lg:bottom-0 dark:bg-neutral-800 dark:border-neutral-700"
    >
        <div class="h-full p-2">
            <div
                class="relative h-full border border-dashed border-gray-300 rounded-xl overflow-hidden dark:border-surface-500 dark:bg-surface-800"
            >
                <div class="absolute inset-0 size-full">
                    <div class="p-2">
                        <Button label="Submit" />
                    </div>
                </div>
            </div>
        </div>

        <div class="lg:hidden absolute top-3 -end-3 z-10">
            <!-- Sidebar Close -->
            <button
                type="button"
                class="w-6 h-7 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-md border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:focus:bg-neutral-700"
            >
                <svg
                    class="shrink-0 size-4"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <polyline points="7 8 3 12 7 16" />
                    <line x1="21" x2="11" y1="12" y2="12" />
                    <line x1="21" x2="11" y1="6" y2="6" />
                    <line x1="21" x2="11" y1="18" y2="18" />
                </svg>
            </button>
            <!-- End Sidebar Close -->
        </div>
    </aside>

    <main id="content" class="lg:ps-65">
        <div class="p-2 sm:p-5 sm:py-0 md:pt-5 space-y-5">
            <div
                class="p-2 flex flex-col justify-center h-72 md:h-96 min-h-[calc(100vh-56px)] sm:min-h-[calc(100vh-103px)] bg-white border border-gray-200 shadow-2xs rounded-xl dark:bg-neutral-800 dark:border-neutral-700"
            >
                <div
                    class="relative h-full border border-dashed border-gray-300 rounded-xl overflow-hidden dark:border-surface-500"
                >
                    <div class="absolute inset-0 size-full">
                        <div class="p-2"></div>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>
<script setup lang="ts">
const date = ref(null);

function toggleDarkMode() {
    document.documentElement.classList.toggle("app-dark");
}
</script>

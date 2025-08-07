<template>
    <div>
        <InicioHeader />
        <main id="content" class="pb-23 sm:pb-16">
            <div
                class="py-10 lg:py-20 w-full max-w-[85rem] px-4 sm:px-6 lg:px-8 mx-auto"
            >
                <div class="w-full max-w-sm mx-auto">
                    <!-- Log In Details -->
                    <div class="space-y-8">
                        <div class="text-center">
                            <h2
                                class="font-medium text-xl text-gray-800 dark:text-neutral-200"
                            >
                                Log In
                            </h2>
                        </div>

                        <div class="space-y-3">
                            <FloatLabel variant="in">
                                <InputText
                                    v-model="stateForm.email"
                                    id="email"
                                    variant="filled"
                                    class="w-full"
                                />
                                <label for="email">Correo</label>
                            </FloatLabel>

                            <FloatLabel variant="in">
                                <InputText
                                    v-model="stateForm.password"
                                    id="password"
                                    type="password"
                                    variant="filled"
                                    class="w-full"
                                />
                                <label for="password">Contraseña</label>
                            </FloatLabel>
                        </div>

                        <div class="space-y-4">
                            <Button
                                type="button"
                                class="w-full"
                                @click="onSubmit"
                            >
                                Iniciar sesión
                            </Button>

                            <NuxtLink
                                class="py-3 px-4 relative w-full inline-flex justify-center items-center gap-x-1.5 sm:text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-2xs hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none focus:outline-hidden focus:bg-gray-50 dark:bg-neutral-900 dark:hover:bg-neutral-800 dark:focus:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-300"
                                to="/register"
                            >
                                Crear cuenta
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </main>
        <InicioFooter />
    </div>
</template>
<script setup lang="ts">
useHead({
    title: "Iniciar Sesión",
});

import { type DataResponse } from "~/types/auth";
const { $api } = useNuxtApp();
const toast = useToast();
const token = useCookie("token");

const stateForm = reactive({
    email: "",
    password: "",
});

const onSubmit = async () => {
    await $api<DataResponse>("/login", {
        method: "POST",
        body: toRaw(stateForm),
    })
        .then(async (data) => {
            console.log(data.data.token);
            token.value = data.data.token;

            toast.add({
                severity: "success",
                summary: "Inicio de sesión",
                detail: data.message,
                life: 3000,
            });

            await navigateTo("/redirect");
        })
        .catch((err) => {
            toast.add({
                severity: "error",
                summary: "Ocurrio un error",
                detail: err.data.message || "Error al iniciar sesión",
                life: 3000,
            });
        });
};
</script>

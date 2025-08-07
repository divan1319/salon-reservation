<template>
    <div>
        <InicioHeader />
        <main>
            <div
                class="py-10 lg:py-20 w-full max-w-[85rem] px-4 sm:px-6 lg:px-8 mx-auto"
            >
                <div class="w-full max-w-sm mx-auto">
                    <!-- Create Account Details -->
                    <div class="space-y-8">
                        <div class="text-center">
                            <h1
                                class="font-medium text-xl text-gray-800 dark:text-neutral-200"
                            >
                                Create an account
                            </h1>
                        </div>

                        <div class="space-y-5">
                            <div class="space-y-3">
                                <FloatLabel variant="in">
                                    <InputText
                                        id="email"
                                        variant="filled"
                                        class="w-full"
                                    />
                                    <label for="email">Correo</label>
                                </FloatLabel>

                                <FloatLabel variant="in">
                                    <InputText
                                        id="name"
                                        variant="filled"
                                        class="w-full"
                                    />
                                    <label for="name">Nombre</label>
                                </FloatLabel>
                                <FloatLabel variant="in">
                                    <InputText
                                        id="telephone"
                                        variant="filled"
                                        class="w-full"
                                    />
                                    <label for="telephone">Telefono</label>
                                </FloatLabel>
                                <FloatLabel variant="in">
                                    <InputText
                                        id="password"
                                        variant="filled"
                                        class="w-full"
                                    />
                                    <label for="password">Contraseña</label>
                                </FloatLabel>
                            </div>
                        </div>

                        <div class="space-y-4">
                            <Button type="button" class="w-full"
                                >Crer cuenta</Button
                            >

                            <p
                                class="text-center text-sm text-gray-500 dark:text-neutral-500"
                            >
                                Ya tienes una cuenta?
                                <NuxtLink
                                    class="text-[13px] text-gray-500 underline underline-offset-4 hover:text-indigo-600 focus:outline-hidden focus:text-indigo-600 dark:text-neutral-500 dark:hover:text-indigo-400 dark:focus:text-indigo-400"
                                    to="/login"
                                >
                                    Iniciar sesión
                                </NuxtLink>
                            </p>
                        </div>
                    </div>
                    <!-- End Create Account Details -->
                </div>
            </div>
        </main>
        <InicioFooter />
    </div>
</template>

<script setup>
useHead({
    title: "Registro",
});

const absolute = ref(false);
</script>

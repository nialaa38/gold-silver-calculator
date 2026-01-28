<template>
  <Login v-if="!isLoggedIn" @login-success="isLoggedIn = true" />
  <PurityCalculatorGrid v-else @logout="isLoggedIn = false" />
</template>

<script setup>
import { ref } from "vue";
import Login from "./components/Login.vue";
import PurityCalculatorGrid from "./components/PurityCalculatorGrid.vue";

const isLoggedIn = ref(false);
</script>

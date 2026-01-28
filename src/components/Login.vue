<template>
  <div class="login-box">
    <h2>Login</h2>

    <label>
      Username
      <input type="text" v-model="username" />
    </label>

    <label>
      Password
      <input type="password" v-model="password" />
    </label>

    <button @click="login">Login</button>

    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from "vue";

const emit = defineEmits(["login-success"]);

const username = ref("");
const password = ref("");
const error = ref("");

// 🔐 Hardcoded login (you can change this)
const VALID_USER = "admin";
const VALID_PASS = "1234";

function login() {
  if (username.value === VALID_USER && password.value === VALID_PASS) {
    emit("login-success");
  } else {
    error.value = "Invalid username or password";
  }
}
</script>

<style scoped>
.login-box {
  max-width: 350px;
  margin: 60px auto;
  padding: 25px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  font-family: Arial, sans-serif;
}

label {
  display: block;
  margin-bottom: 12px;
}

input {
  width: 100%;
  padding: 8px;
  margin-top: 4px;
}

button {
  width: 100%;
  padding: 10px;
  margin-top: 10px;
  background: #b8860b;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #9c7400;
}

.error {
  margin-top: 10px;
  color: red;
}
</style>

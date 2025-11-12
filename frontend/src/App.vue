<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/register">Registro</router-link>
      <router-link to="/verify">Verificar correo</router-link>
      <router-link to="/login">Iniciar sesión</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style>
.navbar {
  background: #20232a;
  padding: 10px;
  display: flex;
  justify-content: center;
  gap: 20px;
}
.navbar a {
  color: white;
  text-decoration: none;
}
.navbar a.router-link-active {
  color: #42b983;
}
</style>

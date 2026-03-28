<template>
  <main class="container">
    <form class="form">
      <h1>Contato</h1>
      <p>Preencha o formulário abaixo</p>

      <div class="campo">
        <label for="nome">Nome</label>
        <input
          type="text"
          id="nome"
          placeholder="Seu nome"
          v-model="form.nome"
        />
      </div>

      <div class="campo">
        <label for="email">E-mail</label>
        <input
          type="email"
          id="email"
          placeholder="Seu e-mail"
          v-model="form.email"
        />
      </div>

      <div class="campo">
        <label for="mensagem">Mensagem</label>
        <textarea
          id="mensagem"
          placeholder="Digite sua mensagem"
          v-model="form.mensagem"
        ></textarea>
      </div>

      <button type="submit" @click.prevent="enviar">
        Enviar
      </button>
    </form>
  </main>
</template>

<script>
export default {
  name: 'Contato',
  data() {
    return {
      form: {
        nome: '',
        email: '',
        mensagem: ''
      }
    }
  },
  methods: {
    enviar() {
      console.log(this.form)
      alert('Formulário enviado!')
    }
  }
}
</script>

<style>
/* CONTAINER CENTRAL */
.container {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* FORMULÁRIO */
.form {
  background: var(--secondary);
  padding: 40px;
  border-radius: 12px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
}

/* TÍTULOS */
.form h1 {
  margin-bottom: 10px;
}

.form p {
  margin-bottom: 25px;
  color: #d1e6e4;
}

/* CAMPOS */
.campo {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.campo label {
  margin-bottom: 6px;
  font-size: 14px;
}

.campo input,
.campo textarea {
  padding: 10px;
  border-radius: 6px;
  border: none;
  outline: none;
  font-size: 14px;
}

.campo textarea {
  resize: none;
  height: 100px;
}

/* BOTÃO */
button {
  margin-top: 10px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: var(--dark);
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #0f262a;
}
</style>

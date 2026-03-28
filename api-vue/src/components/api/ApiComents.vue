C

<style scoped>
/* Estilos principais */
h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 2.2rem;
}

/* Container de filtro */
input[type="text"] {
  display: block;
  margin: 20px auto;
  padding: 10px 15px;
  width: 90%;
  max-width: 300px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  text-align: center;
}

input[type="text"]:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

/* Container principal */
.template {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* Mensagens de estado */
.btnb {
  color: #1976d2 !important;
  background-color: #e3f2fd !important;
  border: 1px solid #bbdefb !important;
  font-weight: 500;
  text-align: center;
  padding: 15px;
  border-radius: 8px;
  margin: 20px 0;
}

p {
  text-align: center;
  padding: 15px;
  border-radius: 8px;
  margin: 20px 0;
}

p[v-if="loading"] {
  background-color: #e3f2fd;
  color: #1976d2;
  border: 1px solid #bbdefb;
  font-weight: 500;
}

p[v-if="error"] {
  background-color: #ffebee;
  color: #d32f2f;
  border: 1px solid #ffcdd2;
  font-weight: 500;
}

/* Container dos comentários */
div[v-if="!loading"] {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 30px 0;
}

/* Card de cada comentário */
.comentarios {
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #3498db;
  transition: all 0.3s ease;
}

.comentarios:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
  border-left-color: #2980b9;
}

.comentarios h1 {
  text-align: left;
  color: #2c3e50;
  font-size: 1.4rem;
  margin: 0 0 10px 0;
  padding-bottom: 10px;
  border-bottom: 1px solid #ecf0f1;
}

.comentarios p {
  text-align: left;
  color: #34495e;
  line-height: 1.6;
  margin: 0;
  background: none;
  border: none;
  padding: 0;
}

/* Botões */
button {
  display: inline-block;
  margin: 10px;
  padding: 10px 25px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(52, 152, 219, 0.3);
}

button:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.4);
}

button:active {
  transform: translateY(0);
  box-shadow: 0 2px 3px rgba(52, 152, 219, 0.3);
}

button:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* Botão de filtrar específico */
button:nth-of-type(1) {
  background-color: #27ae60;
  box-shadow: 0 2px 5px rgba(39, 174, 96, 0.3);
}

button:nth-of-type(1):hover {
  background-color: #219a52;
  box-shadow: 0 4px 8px rgba(39, 174, 96, 0.4);
}

/* Responsividade */
@media (max-width: 768px) {
  .template {
    padding: 15px;
  }
  
  h1 {
    font-size: 1.8rem;
  }
  
  .comentarios {
    padding: 15px;
  }
  
  .comentarios h1 {
    font-size: 1.2rem;
  }
  
  button {
    width: 90%;
    max-width: 300px;
    display: block;
    margin: 10px auto;
  }
}

@media (max-width: 480px) {
  h1 {
    font-size: 1.5rem;
  }
  
  .comentarios {
    padding: 12px;
  }
  
  .comentarios h1 {
    font-size: 1.1rem;
  }
}

/* Animações */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.comentarios {
  animation: fadeIn 0.5s ease-out;
}

/* Container dos botões */
.button-container {
  text-align: center;
  margin: 20px 0;
}
</style>
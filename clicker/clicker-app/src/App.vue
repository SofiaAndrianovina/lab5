<template>
  <div id="app">
    <h1>100 Независимых Кликеров</h1>
    
    <div class="clickers-grid">
      <Clicker 
        v-for="index in clickers" 
        :key="index"
        :amount="amount"
        :clickerId="index"
        @button-clicked="handleButtonClicked"
      >
        <button class="custom-btn">
          Кликер #{{ index }} (+{{ amount }})
        </button>
      </Clicker>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Clicker from './components/Clicker.vue';

const clickers = ref(Array.from({ length: 100 }, (_, i) => i + 1));

const amount = ref(1);

const handleButtonClicked = (clickerId) => {
  if (clickerId) {
    alert(`Clicker ${clickerId} clicked!`);
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #bf9ee0 100%;
  min-height: 100vh;
}

h1 {
  text-align: center;
  color: white;
  margin-bottom: 10px;
  font-size: 2.5em;
}

.clickers-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.custom-btn {
  font-size: 14px;
  padding: 10px 15px;
  cursor: pointer;
  background:#764ba2 100%;
  color: white;
  border: none;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-weight: bold;
  width: 100%;
}

.custom-btn:hover {
  transform: translateY(-2px);
}

.custom-btn:active {
  transform: translateY(0);
}
</style>
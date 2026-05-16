<template>
  <div id="app">
    <div class="todo-container">
      <h1>ToDo List</h1>

      <div class="add-todo">
        <input 
          v-model="newTodoTitle"
          @keyup.enter="addTodo"
          type="text"
          placeholder="Что нужно сделать?"
          :disabled="loading"
        />
        <button @click="addTodo" :disabled="!newTodoTitle.trim() || loading">
          {{ loading ? '...' : '+' }}
        </button>
      </div>

      <div class="todo-list" v-if="!loadingInitial">
        <TodoItem 
          v-for="todo in todos"
          :key="todo.id"
          :todo="todo"
          @toggle="toggleTodoStatus"
          @delete="confirmDelete"
        />
      </div>
      <div v-else>Загрузка...</div>

      <div class="stats" v-if="todos.length">
        <span>Всего: {{ todos.length }}</span>
        <span>Выполнено: {{ completedCount }}</span>
      </div>
    </div>

    <Popup ref="popupRef">
      <h3>Удалить задачу?</h3>
      <p>"{{ todoToDelete?.title }}"</p>
      <template #footer>
        <button @click="popupRef?.close()">Отмена</button>
        <button @click="deleteConfirmed">Удалить</button>
      </template>
    </Popup>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import TodoItem from './components/TodoItem.vue';
import Popup from './components/Popup.vue';
import { fetchTodos, createTodo, updateTodoStatus, deleteTodo } from './api.js';

const todos = ref([]);
const newTodoTitle = ref('');
const loading = ref(false);
const loadingInitial = ref(true);
const popupRef = ref(null);
const todoToDelete = ref(null);

const completedCount = computed(() => todos.value.filter(t => t.completed).length);

onMounted(async () => {
  const savedTodos = localStorage.getItem('todos');
  if (savedTodos) {
    todos.value = JSON.parse(savedTodos);
  }
  
  try {
    const apiTodos = await fetchTodos();
    if (apiTodos.length) {
      todos.value = apiTodos;
    }
  } catch (error) {
    console.error(error);
  } finally {
    loadingInitial.value = false;
  }
});

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos.value));
}

async function addTodo() {
  if (!newTodoTitle.value.trim()) return;
  
  loading.value = true;
  try {
    const newTodo = await createTodo(newTodoTitle.value.trim());
    todos.value.unshift(newTodo);
    newTodoTitle.value = '';
    saveToLocalStorage();
  } catch (error) {
    alert('Ошибка');
  } finally {
    loading.value = false;
  }
}

async function toggleTodoStatus(id, completed) {
  const todo = todos.value.find(t => t.id === id);
  if (!todo) return;
  
  const oldStatus = todo.completed;
  todo.completed = completed;
  saveToLocalStorage();
  
  try {
    await updateTodoStatus(id, completed);
  } catch (error) {
    todo.completed = oldStatus;
    saveToLocalStorage();
  }
}

function confirmDelete(id) {
  todoToDelete.value = todos.value.find(t => t.id === id);
  popupRef.value?.open();
}

async function deleteConfirmed() {
  if (!todoToDelete.value) return;
  
  const id = todoToDelete.value.id;
  const index = todos.value.findIndex(t => t.id === id);
  const deletedTodo = todos.value[index];
  
  todos.value.splice(index, 1);
  saveToLocalStorage();
  popupRef.value?.close();
  
  try {
    await deleteTodo(id);
  } catch (error) {
    todos.value.splice(index, 0, deletedTodo);
    saveToLocalStorage();
  }
}

watch(todos, () => {
  saveToLocalStorage();
}, { deep: true });
</script>

<style scoped>
#app {
  padding: 20px;
  background: #f0f2f5;
  min-height: 100vh;
}

.todo-container {
  max-width: 500px;
  margin: 0 auto;
  background: white;
  padding: 20px;
  border-radius: 8px;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.add-todo {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.add-todo input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.add-todo button {
  padding: 8px 16px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.add-todo button:disabled {
  opacity: 0.5;
}

.todo-list {
  margin-bottom: 20px;
}

.stats {
  display: flex;
  gap: 20px;
  justify-content: center;
  padding-top: 10px;
  border-top: 1px solid #eee;
}
</style>
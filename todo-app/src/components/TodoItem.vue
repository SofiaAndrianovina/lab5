<template>
  <div :style="{ display: 'flex', gap: '10px', padding: '8px', opacity: todo.completed ? 0.6 : 1 }">
    <input 
      type="checkbox" 
      :checked="todo.completed"
      @change="toggleStatus"
    />
    <span :style="{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none' }">
      {{ todo.title }}
    </span>
    <button @click="$emit('delete', todo.id)">-</button>
  </div>
</template>

<script setup>
const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['toggle', 'delete']);

const toggleStatus = () => {
  emit('toggle', props.todo.id, !props.todo.completed);
};
</script>
<template>
  <div class="clicker">
    <div class="counter">Счетчик: {{ count }}</div>
    
    <div @click="handleClick">
      <slot>
        <button class="default-btn">
          Нажми меня (+{{ amount }})
        </button>
      </slot>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue';

const props = defineProps({
  amount: {
    type: Number,
    default: 1
  },
  clickerId: {
    type: Number,
    default: null
  }
});

const emit = defineEmits(['button-clicked']);

const count = ref(0);

const handleClick = () => {
  count.value += props.amount;
  
  emit('button-clicked', props.clickerId);
};
</script>

<style scoped>
.clicker {
  margin: 15px;
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  background-color: #f9f9f9;
  transition: transform 0.2s;
}

.clicker:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

</style>
<template>
  <Teleport to="body">
    <div v-if="isOpen" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;justify-content:center;align-items:center;z-index:1000" @click.self="close">
      <div style="background:white;border-radius:8px;padding:20px;min-width:250px">
        <div style="text-align:right">
          <button @click="close" style="background:none;border:none;font-size:20px;cursor:pointer">×</button>
        </div>
        <div>
          <slot></slot>
        </div>
        <div v-if="$slots.footer" style="margin-top:16px;text-align:right">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from 'vue';

const isOpen = ref(false);

const open = () => {
  isOpen.value = true;
};

const close = () => {
  isOpen.value = false;
};

defineExpose({ open, close });
</script>
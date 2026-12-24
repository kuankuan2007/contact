<template>
  <button class="theme-button clear" @click="changeToNextTheme">
    <k-icon
      :id="
        {
          auto: 'os-follow',
          light: 'light',
          dark: 'night',
        }[themeValue]!
      "
      class="theme-button-icon"
    />
  </button>
</template>
<script setup lang="ts">
import KIcon from './KIcon.vue';
import { themeValue, themeValueList } from '@/scripts/theme';
function changeToNextTheme() {
  themeValue.value =
    themeValueList[(themeValueList.indexOf(themeValue.value) + 1) % themeValueList.length]!;
}
</script>
<style scoped lang="scss">
@use '@/styles/theme' as *;

button.theme-button {
  appearance: none;
  all: unset;
  position: fixed;
  top: 0.8em;
  left: 0.8em;
  font-size: 1.25em;
  cursor: pointer;
  @include motion.transition(0.3s);
  padding: 0.1em;
  border: 0.1em solid transparent;
  border-radius: 0.3em;
  opacity: 0.6;

  &:focus {
    opacity: 1;
    @include theme.use {
      border-color: theme.get('active-color');
    }
  }

  &:hover {
    opacity: 1;
    @include theme.use {
      color: theme.get('active-color');
    }
  }
}
</style>

<template>
  <yk-space dir="vertical" class="menu-bar" size="l">
    <router-link :to="item.path" v-for="item in navLinks" :key="item.path" class="menu-bar_nav">
      <yk-space align="center" size="l">
        <component :is="item.icon"></component>
        <yk-text>{{ item.name }}</yk-text>
      </yk-space>
    </router-link>
  </yk-space>
</template>

<script setup lang="ts" name="MenuBar">
import { navLinks } from '../../utils/menus';
</script>

<style lang="less" scoped>
.menu-bar {
  padding: @space-l;
  position:fixed;
  top: 72px;
  left: 8px;
  &_nav {
    width: 160px;
    height: 40px;
    border-radius: @radius-m;
    padding: 0 @space-l;
    display: flex;
    align-items: center;
    text-decoration: none;
    .yk-icon {
      color: @ecolor-5;
      width: 16px;
      height: 16px;
    }
    &:hover {
      background: @bg-color-l;

      .yk-text {
        font-weight: 600;
      }
    }
  }
  .router-link-active {
    background: @ecolor-4;
    .yk-icon {
      color: @font-color-l;
    }
    .yk-text {
      color: @font-color-l;
      font-weight: 600;
    }
  }
}
</style>
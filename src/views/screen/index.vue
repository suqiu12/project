<template>
  <div class="screen-page">
    <div class="screen-container">
      
      <!-- 1. 顶部区域 (导航栏/标题栏) -->
      <div class="screen-module header">
        <Top/>
      </div>

      <!-- 2. 底部左侧区域 -->
      <div class="screen-module left-panel">
        <Tourist class="chart-box tourist-box"/>
        <Sex class="chart-box sex-box"/>
        <Age class="chart-box age-box"/>
      </div>

      <!-- 3. 底部中间区域 (地图) -->
      <div class="screen-module center-panel">
        <Map class="chart-box map-box"/>
        <Line class="chart-box line-box"/>
      </div>

      <!-- 4. 底部右侧区域 -->
      <div class="screen-module right-panel">
        <Rank class="chart-box rank-box"/>
        <Year class="chart-box year-box"/>
        <Counter class="chart-box counter-box"/>
      </div>
      
    </div>
  </div>
</template>

<script setup lang="ts" name="screen">
//引入顶部子组件
import Top from './components/top/index.vue'
//引入底部左侧子组件
import Tourist from './components/tourist/index.vue'
import Sex from './components/sex/index.vue'
import Age from './components/age/index.vue'
//引入中间子组件
import Map from './components/map/index.vue'
import Line from './components/line/index.vue'
//引入右侧子组件
import Rank from './components/rank/index.vue'
import Year from './components/year/index.vue'
import Counter from './components/counter/index.vue'
</script>

<style scoped>
/* 1. 页面基础容器 */
.screen-page {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: #000;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 2. 大屏核心容器 */
.screen-container {
  aspect-ratio: 2560 / 1600; /* 保持设计稿比例 */
  width: 100%;
  height: 100%;
  max-width: 100vw;
  max-height: 100vh;
  background: #0d1929; /* 深色背景 */
  box-sizing: border-box;
  /* 整体边距 */
  /* padding: 10px;  */

  /* --- 核心 Grid 布局定义 --- */
  display: grid;
  /* 定义列：左(25%) - 中(50%) - 右(25%) */
  grid-template-columns: 25% 50% 25%;
  /* 定义行：顶部(80px) - 剩余空间(auto) */
  grid-template-rows: 50px auto;
  /* 区域间隙 */
  /* gap: 10px; */
}

/* 3. 通用模块样式 */
.screen-module {
  /* background: rgba(0, 140, 255, 0.05);
  border: 1px solid rgba(0, 140, 255, 0.3); */
  color: #fff;
  border-radius: 4px;
  position: relative;
  /* 如果你想在模块内部也用布局，建议在这里也加上 flex 或 grid */
  display: flex;
  flex-direction: column;
}

/* 4. 具体区域分配 */

.header {
  /* 从第1列开始，跨越3列 (占满一行) */
  grid-column: 1 / 4;
  grid-row: 1;
  /* 顶部样式微调 */
  background: rgba(0, 140, 255, 0.1);
  justify-content: center;
  align-items: center;
  font-size: 2vw;
  font-weight: bold;
  letter-spacing: 0.2em;
}

.left-panel {
  grid-column: 1;
  grid-row: 2;
  /* 如果内部需要堆叠多个图表，可以在这里嵌套 flex */
  display: flex;
  flex-direction: column;
  gap: 10px; /* 内部图表间距 */
  padding: 10px;
}
/* 通用图表容器样式 */
.chart-box {
  border-radius: 4px;
  overflow: hidden; /* 防止子组件内容溢出 */
  display: flex;
  flex-direction: column;
  
  /* 关键：子组件必须填满这个容器 */
  > * {
    flex: 1;
    width: 100%;
    height: 100%;
  }
}

/* --- 核心比例分配 --- */
.tourist-box {
  flex: 1.5; /* 占 1.5 份 */
}

.sex-box {
  flex: 1; /* 占 1 份 */
}

.age-box {
  flex: 1; /* 占 1 份 */
}
.map-box {
  flex:3;
}
.line-box {
  flex: 1;
}
.rank-box {
  flex: 1.5;
}
.year-box {
  flex: 1;
}
.counter-box {
  flex: 1;
}

.center-panel {
  grid-column: 2;
  grid-row: 2;
  /* 地图容器建议加上 padding，防止地图标签被边缘切割 */
  padding: 10px;
  display: flex;
}

.right-panel {
  grid-column: 3;
  grid-row: 2;
  /* 与左侧对称 */
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
}
</style>
/// <reference types="vite/client" />
// 全局声明nprogress模块，解决TS类型报错
declare module 'nprogress' {
  export function start(): void;
  export function done(): void;
  export function configure(options: {
    showSpinner?: boolean;
    easing?: string;
    speed?: number;
  }): void;
}
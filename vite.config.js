import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// برای GitHub Pages، مسیر پایه از نام ریپازیتوری گرفته می‌شود (در workflow تنظیم شده است)
export default defineConfig({ base: process.env.VITE_BASE ?? "/", plugins: [react()] });

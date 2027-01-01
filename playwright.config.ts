import { defineConfig, devices } from "@playwright/test";

// Cổng riêng để không đụng `npm run dev` đang chạy ở 3000.
const PORT = 3100;
const baseURL = `http://localhost:${PORT}`;

/** Kiểm thử trên bản production. Edge dùng chung nhân với Chromium (C-SCO-06). */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Chạy quá nhiều trình duyệt cùng lúc làm WebKit trên Windows chậm và trượt ngẫu nhiên.
  workers: process.env.CI ? undefined : 4,
  expect: { timeout: 10_000 },
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    // Mở trang /ui-kit trên bản production để kiểm thử component.
    env: { UI_KIT: "1" },
    url: baseURL,
    timeout: 180_000,
  },
});

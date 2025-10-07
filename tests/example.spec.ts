import { test, expect } from '@playwright/test';

test('ตรวจสอบฟอร์มการสมัครสมาชิก', async ({ page }) => {
await page.goto('http://localhost:8080/')

  await page.fill('input[name="fullName"]', 'Panachai Kantasan');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="password"]', '123456');

  const submitButton = page.locator('button[type="submit"]');
  await expect(submitButton).toBeEnabled();

  await submitButton.click();

  // ตรวจสอบข้อความยืนยัน
  const confirmationMessage = page.locator('.confirmation-message');
  await expect(confirmationMessage).toHaveText('สมัครสมาชิกสำเร็จ');
});

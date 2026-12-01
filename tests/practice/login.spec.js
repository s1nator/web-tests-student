import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopUpPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const main = new MainPage(page);
  const login = new LoginPopupPage(page);
  await main.open();
  await main.openLogin();

  await login.submit();

  await expect(login.emailError).toHaveText('Email обязателен');
  await expect(login.emailError).toBeVisible();
  await expect(login.passwordError).toHaveText('Пароль обязателен');
  await expect(login.passwordError).toBeVisible();
});

test('вход через API показывает email учебного аккаунта в профиле', async ({ authedPage }) => {
  const main = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const { email } = loadCredentials();
  await main.open();

  await main.openProfile();

  await expect(authedPage).toHaveURL(/\/my\/profile\/?$/);
  await expect(profile.email).toHaveText(email);
  await expect(profile.email).toBeVisible();
});

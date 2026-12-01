import { BasePage } from './basePage.js'


export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    this.popup = this.page.locator('form[data-marker="login-form"]');
    this.submitButton = this.popup.locator('[data-marker="login-submit-button"]');
    this.emailError = this.popup.locator('[data-marker="email-error"]');
    this.passwordError = this.popup.locator('[data-marker="password-error"]');
    this.reglink = this.popup.locator('[data-marker="register-link"]');
    this.email = this.popup.locator('[data-marker="email-field"]');
    this.password = this.popup.locator('[data-marker="password-field"]');
  }
  async submit() { 
    await this.submitButton.click();
  }
  async openRegistration() { 
    await this.reglink.click();
   }
}

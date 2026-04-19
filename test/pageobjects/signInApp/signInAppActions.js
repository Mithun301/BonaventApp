const signInLocators = require ("./signInAppLocators");
const signInData = require("../../../testData/signInData");


class SignInActions {
    async startApp() {
        await signInLocators.guestButton.waitForExist({ timeout: 5000 });
        await signInLocators.guestButton.click();
        await signInLocators.skipButton.click();
        await signInLocators.signInButton.click();
    }
    async validSignIn() {
        await signInLocators.emailInput.click();
        await signInLocators.emailInput.setValue(signInData.valid.Email);
        await signInLocators.passwordInput.click();
        await signInLocators.passwordInput.setValue(signInData.valid.Password);
        await driver.hideKeyboard();
        await signInLocators.signInButton.click();
        await signInLocators.homeScreen.waitForDisplayed({ timeout: 10000 });
      //  await expect(signInLocators.homeScreen).toBeDisplayed();

    }
    async InvalidEmail() {
        await signInLocators.emailInput.click();
        await signInLocators.emailInput.setValue(signInData.invalidEmail.Email);
        await signInLocators.passwordInput.click();
        await signInLocators.passwordInput.setValue(signInData.invalidEmail.Password);
        await driver.hideKeyboard();
        await signInLocators.signInButton.click();
        await signInLocators.errorMessage1.waitForDisplayed({ timeout: 5000 });
        await expect(signInLocators.errorMessage1).toBeDisplayed();
        
    }
    async InvalidPassword() {
        await signInLocators.emailInput.click();
        
        await signInLocators.emailInput.setValue(signInData.invalidPassword.Email);
        await signInLocators.passwordInput.click();
        
        await signInLocators.passwordInput.setValue(signInData.invalidPassword.Password);
        await driver.hideKeyboard();
        await signInLocators.signInButton.click();
        await signInLocators.errorMessage2.waitForDisplayed({ timeout: 10000 });
        await expect(signInLocators.errorMessage2).toBeDisplayed();
        
    }

}
module.exports =new SignInActions;
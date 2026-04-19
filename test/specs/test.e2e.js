  const signInActions = require("../pageobjects/signInApp/signInAppActions");
describe('Real Device Test', () => {

  beforeEach(async () => {
    await driver.terminateApp('com.bonavent.bonavent_app');
    await driver.activateApp('com.bonavent.bonavent_app');


    await signInActions.startApp();
  });

  it('invalid email', async () => {
    await signInActions.InvalidEmail();
  });

  it('invalid password', async () => {
    await signInActions.InvalidPassword();
  });

  it('valid login', async () => {
    await signInActions.validSignIn();
  });

});
class SignInAppLocator {
 get guestButton() {
        return $("~Guest");
    }   
    get skipButton() {  
        return $("~Skip");
    }
    get signInButton() {
        return $("~Sign In");
    }       
    get emailInput() {
        return $('//android.view.View[@content-desc="Enter your email"]/android.widget.EditText');
    }   
    get passwordInput() {
        return $('//android.view.View[@content-desc="Enter your password"]/android.widget.EditText');
    }
    get errorMessage1(){
        return $("~Error\nUser not found");
    }
    get errorMessage2(){
        return $("//android.view.View[@content-desc='Error\nPassword does not match']");
    }
    get homeScreen(){
       return $('new UiSelector().description("Hello, Mansur Nadim! Let\'s find the perfect car")');
    }
    
}
module.exports = new SignInAppLocator();

import LoginPage from "../pages/LoginPage";

describe('OrangeHRM Login Feature Test', () =>{

  it('login with correct data', () =>{
    LoginPage.visit()
    LoginPage.typeUsernameInput('Admin')
    LoginPage.typePasswordInput('admin123')
    LoginPage.clickLogin()
    LoginPage.shouldSeeDashboard()
  })

  it('login with correct username and incorrect password', () =>{
    LoginPage.visit()
    LoginPage.typeUsernameInput('Admin')
    LoginPage.typePasswordInput('katasandi')
    LoginPage.clickLogin()
    LoginPage.shouldSeeAlert()
  })

  it('login with incorrect username and correct password', () =>{
    LoginPage.visit()
    LoginPage.typeUsernameInput('User')
    LoginPage.typePasswordInput('admin123')
    LoginPage.clickLogin()
    LoginPage.shouldSeeAlert()
  })

  it('login with both username and password are incorrect', () =>{
    LoginPage.visit()
    LoginPage.typeUsernameInput('User')
    LoginPage.typePasswordInput('katasandi')
    LoginPage.clickLogin()
    LoginPage.shouldSeeAlert()
  })

  it('login with blank username, correct password', () =>{
    LoginPage.visit()
    LoginPage.typePasswordInput('admin123')
    LoginPage.clickLogin()
    LoginPage.shouldSeeBlankUsernameError()
  })

  it('login with correct username, blank password', () =>{
    LoginPage.visit()
    LoginPage.typeUsernameInput('Admin')
    LoginPage.clickLogin()
    LoginPage.shouldSeeBlankPasswordError()
  })

  it('login with blank username, blank password', () =>{
    LoginPage.visit()
    LoginPage.clickLogin()
    LoginPage.shouldSeeBlankPasswordError()
    LoginPage.shouldSeeBlankUsernameError()
  })

  it('verify "Forgot your password?" link navigation', () => {
    LoginPage.visit()
    LoginPage.clickForgotPw()
    LoginPage.shouldSeeResetPasswordPage()
  })

  it('check login case sensitivity: username in lowercase with correct password', () => {
    LoginPage.visit()
    LoginPage.typeUsernameInput('admin') // salah karena harusnya 'Admin'
    LoginPage.typePasswordInput('admin123')
    LoginPage.clickLogin()
    LoginPage.shouldSeeDashboard()
  })











})
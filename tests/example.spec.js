import {test} from '@playwright/test';

test('First test',async ({browser}) => 
{
     const var1= await browser.newContext();
     const var2= await var1.newPage();
     await var2.goto("https://www.rahulshettyacademy.com/client");
     await var2.locator("a[class='btn1']").click();
     await var2.locator("#firstName").fill("Sandhya");
     await var2.locator("input[id='lastName']").fill("ramireddygari");
     await var2.locator("input[id='userEmail']").fill("sandhyasandy2999@gmail.com");
     await var2.locator("input[id='userMobile']").fill("8309973949");
      const sel= await var2.locator("select[formcontrolname='occupation']").click();
     await sel.selectOption({Label: 'Student'});
     await var2.locator("input[value='Female']").click();
     await var2.locator("input#userPassword").fill("Sandy@96401");
     await var2.locator("#confirmPassword").fill();
     await var2.locator("input[type='checkbox']").check();
     await var2.locator("#login").click();

     


     
     

});
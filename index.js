const letters =
"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const numbers =
"0123456789".split("");

const symbols =
"!@#$%^&*()_+~|}{[]:;?><,./-=".split("");

const passwordEl1=document.getElementById("password1")
const passwordEl2=document.getElementById("password2")
function createPassword(charSet)
{
    const length=Number(document.getElementById("passwordLength").value)
    let pass1=""
    let pass2=""
    if(length < 4 || length > 50) {
    alert("Password length must be between 4 and 50");
    return;
    }
    for(let i=0;i<length;i++)
    {
        pass1+=charSet[Math.floor(Math.random()*charSet.length)]
        pass2+=charSet[Math.floor(Math.random()*charSet.length)]
    }
    passwordEl1.textContent=pass1
    passwordEl2.textContent=pass2
}
function generatePassword()
{
    let charSet=[...letters];

    if(document.getElementById("numbersToggle").checked)
    {
        charSet.push(...numbers);
    }
    if(document.getElementById("symbolsToggle").checked)
    {
        charSet.push(...symbols);
    }
    createPassword(charSet);
}
function regenerate()
{
    generatePassword()
}
function copyPassword(id,btn)
{
    const password=document.getElementById(id).textContent;
    navigator.clipboard.writeText(password);
    const img=btn.querySelector("img");
    img.src="https://png.pngtree.com/png-vector/20250214/ourmid/pngtree-green-check-mark-3d-glossy-icon-tick-symbol-success-choice-correct-png-image_15472922.png"
    setTimeout(function(){img.src="https://cdn-icons-png.flaticon.com/512/54/54702.png"},2000)
}
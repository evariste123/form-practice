let form1=document.getElementById("form1");
form1.addEventListener('submit',(e)=>{
    e.preventDefault();
    const firstName=document.getElementById("FirstName").value;
    const lastName=document.getElementById("lastName").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    const select=document.getElementById("select").value;
    const dot=document.getElementById("dot").value;
    const dot1=document.getElementById("dot1").value;
    const checkbox=document.getElementById("checkbox").value;
    const checkbox1=document.getElementById("checkbox1").value;
    const checkbox2=document.getElementById("checkbox2").value;
    const checkbox3=document.getElementById("checkbox3").value;
    const checkbox4=document.getElementById("checkbox4").value;
    console.log(firstName);
    console.log(lastName);
    console.log(email);
    console.log(password);
    console.log(dot);
    console.log(checkbox);
    console.log(checkbox1);
    console.log(checkbox2);
    console.log(checkbox3);
    console.log(checkbox4);
    console.log(dot1);
    {
        alert("you are login into your account💚");
    }
    form2.addEventListener('reset',()=>{
         const firstName=document.getElementById("FirstName").value;
    const lastName=document.getElementById("lastName").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    const select=document.getElementById("select").value;
    const dot=document.getElementById("dot").value;
    const dot1=document.getElementById("dot1").value;
    const checkbox=document.getElementById("checkbox").value;
    const checkbox1=document.getElementById("checkbox1").value;
    const checkbox2=document.getElementById("checkbox2").value;
    const checkbox3=document.getElementById("checkbox3").value;
    const checkbox4=document.getElementById("checkbox4").value;
  console.log(firstName);
    console.log(lastName);
    console.log(email);
    console.log(password);
    console.log(dot);
    console.log(checkbox);
    console.log(checkbox1);
    console.log(checkbox2);
    console.log(checkbox3);
    console.log(checkbox4);
    console.log(dot1);
    {
        alert("you have been reset🤍");
    }
    })
})
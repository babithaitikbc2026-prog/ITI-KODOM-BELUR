function login(){
	let user=document.getElementById("username").value;
	let pass=document.getElementById("password").value;
	if(user =="student"&&pass =="12345"){
	document.getElementById("massage").innerHTML="Login Successful! Welcome student.";
	document.getElementById("massage").style.color="green";
	}
else{
	document.getElementById("massage").innerHTML="Login error please enter Usernme and password!";
	document.getElementById("massage").style.color="red";
	}
return false;
}
function validateForm(){

  let name = document.getElementById("name").value;
  let roll = document.getElementById("roll").value;
  let department = document.getElementById("department").value;

  if(name === "" || roll === "" || department === ""){

    alert("Please fill all fields!");
    return false;
  }

  return true;
}
function handleDemoSubmit(event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const result = document.getElementById("form-result");

  if (!name) {
    result.textContent = "Please enter your name.";
    return;
  }

  result.textContent = `Thanks ${name}, this demo form was not actually submitted.`;
}

const form = $("#form");
const result = $("#result");
form.on("submit", (e) => {
  e.preventDefault()

  //formData
  const input = form.find("[name='celcius']").val().trim()
  const cc = parseFloat(input)

  //validation
  if (isNaN(cc) || Number(input) !== cc) {
    window.alert("please input number!")
    return
  }

  //process
  const div = $("<div>").text("Result :")
  const c = $("<p>").text("Celcius: " + cc)
  const f = $("<p>").text("Fahrenheit: " + ((cc * 9) / 5 + 32))
  const k = $("<p>").text("Kelvin: " + (cc + 273.15))
  const r = $("<p>").text("Reamur: " + ((cc * 4) / 5))

  div.append(c, f, k, r)
  result.append(div)

})

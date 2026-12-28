const form = document.getElementById("form");
const result = document.getElementById
  ("result");
form.addEventListener("submit", (event) => {
  event.preventDefault()
  const div = document.createElement("div")
  div.textContent = "Result :"
  const c = document.createElement("p");
  const f = document.createElement("p")
  const k = document.createElement("p")
  const r = document.createElement("p")

  const cc = parseFloat(event.target.celcius.value)

  c.textContent = "Celcius: " + cc
  f.textContent = "Fahrenheit: " + ((cc * 9) / 5 + 32)
  k.textContent = "Kelvin: " + (cc + 273.15)
  r.textContent = "Reamur: " + ((cc * 4) / 5)
  div.append(c, f, k, r)
  result.append(div)
})

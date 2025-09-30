// Hent data om en specifik karakter fra Star Wars API
fetch('https://swapi.dev/api/people/4/') // Darth Vader
  .then(response => response.json())      // konverter til JSON
  .then(data => {
    console.log(data); // Se strukturen i konsollen
    view(data);
  })
  .catch(error => {
    console.error('Fejl:', error);
  });

function view(data) {
  const output = document.getElementById('output');
  output.innerHTML = `
    <h2>Navn: ${data.name}</h2>
    <p>Højde: ${data.height} cm</p>
    <p>Fødselsår: ${data.birth_year}</p>
    <p>Køn: ${data.gender}</p>
  `;
}

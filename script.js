async function fetchPoke() {
  const pokemonName = document
    .getElementById("pokemonName")
    .value.toLowerCase();

  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch resource that you asked.");
  }

  const data = await response.json();
  const imageUrl = data.sprites.front_default;
  const imgElement = document.getElementById("image");

  imgElement.src = imageUrl;


  imgElement.style.display = "block";
}

async function searchMovie() {
  let movie = document.getElementById("movieInput").value.trim();

  if (movie === "") {
    alert("Enter movie name");
    return;
  }

  let apiKey = "70fb7ebb";

  try {
    let response = await fetch(
      `https://www.omdbapi.com/?s=${movie}&apikey=${apiKey}`
    );

    let data = await response.json();

    let resultDiv = document.getElementById("movieResult");
    resultDiv.innerHTML = "";

    if (data.Response === "False") {
      resultDiv.innerText = data.Error;
      return;
    }

    data.Search.forEach(movie => {
      let div = document.createElement("div");
      div.className = "movie";

      div.innerHTML = `
        <h3>${movie.Title}</h3>
        <p>Year: ${movie.Year}</p>
        <img src="${movie.Poster}" width="150">
      `;

      resultDiv.appendChild(div);
    });

  } catch (error) {
    document.getElementById("movieResult").innerText =
      "Error fetching movies";
  }
}

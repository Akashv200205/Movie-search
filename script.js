function scrollLeft(sectionId) {
  const container = document.getElementById(sectionId);
  container.scrollBy({ left: -300, behavior: 'smooth' });
}

function scrollRight(sectionId) {
  const container = document.getElementById(sectionId);
  container.scrollBy({ left: 300, behavior: 'smooth' });
}

async function searchBtn() {
  let movie = document.getElementById("Mname").value.trim();
  let result = document.getElementById("result");

  if (movie === '') {
    alert('Please enter movie name');
    return;
  }

  let apikey = "a83c3df5";
  let url = `https://www.omdbapi.com/?t=${encodeURIComponent(movie)}&apikey=${apikey}`;
  console.log(url);

  try {
    const rep = await fetch(url);
    const data = await rep.json();

    if (data.Response === 'True') {
      result.innerHTML = `
        <h2 class="text-white">${data.Title} (${data.Year})</h2>
        <p class="text-white"><strong>Genre:</strong> ${data.Genre}</p>
        <img class="w-40 h-[240px] shrink-0" src="${data.Poster}" alt="${data.Title} Poster" />
      `;
    } else {
      result.innerHTML = `<p>Movie not found!</p>`;
    }
  } catch (error) {
    console.error("Error fetching movie:", error);
    result.innerHTML = `<p>Error fetching movie details</p>
    `;
  }
}

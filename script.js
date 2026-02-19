const apiKey = "4abcbb69";

function searchMovie(){

    let movie = document.getElementById("movieInput").value;
    let list = document.getElementById("movieList");
    let details = document.getElementById("movieDetails");
    let loading = document.getElementById("loading");
    let error = document.getElementById("error");

    if(movie==="") return;

    loading.style.display="block";
    list.innerHTML="";
    details.innerHTML="";
    error.innerText="";

    // ⭐ IMPORTANT: s= gives related movies
    fetch(`https://www.omdbapi.com/?s=${movie}&apikey=${apiKey}`)
    .then(res=>res.json())
    .then(data=>{

        loading.style.display="none";

        if(data.Response==="False"){
            error.innerText="No movies found ❌";
            return;
        }

        data.Search.forEach(m=>{

            let div=document.createElement("div");
            div.className="movie-card";

            div.innerHTML=`
                <img src="${m.Poster}">
                <p>${m.Title}</p>
            `;

            // click → show details
            div.onclick=()=>showDetails(m.imdbID);

            list.appendChild(div);
        });

    });
}

function showDetails(id){

    let details=document.getElementById("movieDetails");

    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`)
    .then(res=>res.json())
    .then(data=>{

        details.innerHTML=`
            <h2>${data.Title}</h2>
            <p><b>Year:</b> ${data.Year}</p>
            <p><b>Genre:</b> ${data.Genre}</p>
            <p><b>Language:</b> ${data.Language}</p>
            <p><b>IMDB:</b> ⭐ ${data.imdbRating}</p>
            <p><b>Director:</b> ${data.Director}</p>
            <p><b>Actors:</b> ${data.Actors}</p>
            <p><b>Plot:</b> ${data.Plot}</p>
        `;
    });
}

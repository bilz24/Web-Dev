function searchNews(){

    let mainDiv = document.getElementById('main')
    let searchInput = document.getElementById('search').value
    mainDiv.innerHTML = ""
    fetch(`https://newsapi.org/v2/everything?q=${searchInput}&from=2025-06-08&sortBy=publishedAt&apiKey=618f994013b44fe598916b18374787a3`)
    .then(data => data.json())
    .then(data => {
        if(!data.articles.length) return mainDiv.innerHTML = `<h2>No results found for "${searchInput}"</h2>`;
        
        data.articles.map(article => {

            if (!article.urlToImage) return
            
            mainDiv.innnerHTML +=  `
            <div style="width: 18rem; border: 1px solid #ccc; margin: 10px; display: inline-block;">
    <img src="${article.urlToImage}" style="width: 100%; height: 150px;" >
        <h5 class="card-title">${article.author || "Unknown Author"}</h5>
        <p class="card-text">${article.title}</p>
    </div>`
})
})
.catch(err => {
    console.error("Error fetching news:", err);
    mainDiv.innerHTML = `<h2>Error fetching news. Please try again later.</h2>`;   
})
}
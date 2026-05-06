const form = document.querySelector('#searchmovies');
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const searchTerm = form.elements.query.value;
    const cinfig = {params : { q:searchTerm ,isfunny: "colt"}}
    const res = await axios.get(`https://api.tvmaze.com/search/shows`,cinfig);
   makeImage(res.data)
} )
const makeImage = (show) => {
    for(let result of show) {
        if(result.show.image){

         const img =  document.createElement('IMG');
    img.src = result.show.image?.medium;
    document.body.append(img);
    
        }
    }
}
async function searchBooks() {
  let query = document.getElementById("query").value;
  if (!query) {
    alert("Please type something!");
    return;
  }

  let url = https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=12;

  try {
    let response = await fetch(url);
    let data = await response.json();

    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = ""; // clear old results

    if (!data.items || data.items.length === 0) {
      resultsDiv.innerHTML = "<p>No books found!</p>";
      return;
    }

    data.items.forEach(item => {
      let book = item.volumeInfo || {};
      let card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${book.title || "No title"}</h3>
        <p><strong>Author:</strong> ${(book.authors || ["Unknown"]).join(", ")}</p>
        <p><strong>Published:</strong> ${book.publishedDate || "N/A"}</p>
        ${book.imageLinks ? <img src="${book.imageLinks.thumbnail}" alt="cover"> : ""}
        ${book.previewLink ? <p><a href="${book.previewLink}" target="_blank">Preview</a></p> : ""}
      `;
      resultsDiv.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    document.getElementById("results").innerHTML = "<p>There was an error. Check your internet.</p>";
  }
}
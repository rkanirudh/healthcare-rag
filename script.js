async function askQuery() {
  const query = document.getElementById("query").value;
  const responseDiv = document.getElementById("response");
  responseDiv.innerHTML = "⏳ Loading...";

  const res = await fetch("https://<your-nrogk-app-url>.onrender.com/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: query, top_k: 3 })
  });

  const data = await res.json();
  responseDiv.innerHTML = `<p><strong>Answer:</strong> ${data.answer}</p>`;
}


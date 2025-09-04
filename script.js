document
  .getElementById("showMessageBtn")
  .addEventListener("click", function () {
    document.getElementById("message").textContent =
      "Hei, dette er en melding fra hovedsiden!";
  });

document.getElementById("showWallpostBtn").addEventListener("click", function () {
  const wallpostList = document.getElementById("wallpostList");
  wallpostList.style.display = "block";
  wallpostList.innerHTML = `
    <ul>
      <li>Lorem wallpost code 1</li>
      <li>Lorem wallpost code 2</li>
      <li>Lorem wallpost code 3</li>
    </ul>
  `;
});

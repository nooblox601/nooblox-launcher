async function validateGame() {
  const input = document.getElementById("gameInput").value.trim();
  const status = document.getElementById("status");
  let placeId = null;

  if (/^\d+$/.test(input)) {
    placeId = input;
  } else if (input.includes("roblox.com/games/")) {
    const match = input.match(/games\/(\d+)/);
    if (match) placeId = match[1];
  }

  if (!placeId) {
    status.innerText = "Link ou ID inválido.";
    return;
  }

  try {
    const response = await fetch(
      `https://games.roblox.com/v1/games/multiget-place-details?placeIds=${placeId}`
    );
    const data = await response.json();

    if (data.length > 0) {
      status.innerText = "Jogo válido: " + data[0].name;
      window.currentPlaceId = placeId;
    } else {
      status.innerText = "Jogo não encontrado.";
    }
  } catch (err) {
    status.innerText = "Erro ao validar jogo.";
  }
}

function openGame() {
  if (window.currentPlaceId) {
    window.api.openGame(window.currentPlaceId);
  } else {
    document.getElementById("status").innerText = "Valide um jogo primeiro.";
  }
}

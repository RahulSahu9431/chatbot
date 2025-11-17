document.getElementById("send-btn").onclick = sendMessage;
document.getElementById("user-input").addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    const input = document.getElementById("user-input");
    const text = input.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    input.value = "";

    fetch("/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
    })
    .then(res => res.json())
    .then(data => {
        addMessage(data.reply, "bot");
    });
}

function addMessage(message, type) {
    const body = document.getElementById("chat-body");

    const msg = document.createElement("div");
    msg.className = `message ${type}`;
    msg.innerText = message;

    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
}

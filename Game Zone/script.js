
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("result").textContent =
            "Mulțumim, " + name + "! Mesajul a fost înregistrat.";

        form.reset();
    });
}

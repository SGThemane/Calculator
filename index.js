document.addEventListener("keydown", (e) => {
    const key = e.key;

    // Numbers (0–9) and operators
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        display.value += key;
    }

    // Enter = calculate
    else if (key === "Enter") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }

    // Backspace = delete last
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    // Escape = clear
    else if (key === "Escape") {
        display.value = "";
    }
});
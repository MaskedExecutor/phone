const readButton = document.querySelector("#read-button");
const prompt = document.querySelector("#prompt");
const promptText = document.querySelector("#prompt-text");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");

readButton.addEventListener("click", () => {
  const isExpanded = readButton.getAttribute("aria-expanded") === "true";
  readButton.setAttribute("aria-expanded", String(!isExpanded));
  prompt.hidden = isExpanded;
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(promptText.textContent);
    copyStatus.textContent = "Copied to clipboard.";
  } catch {
    const textArea = document.createElement("textarea");
    textArea.value = promptText.textContent;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.append(textArea);
    textArea.select();

    const copied = document.execCommand("copy");
    textArea.remove();
    copyStatus.textContent = copied
      ? "Copied to clipboard."
      : "Could not copy. Please select the prompt and copy it manually.";
  }
});

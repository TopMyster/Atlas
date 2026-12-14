async function findOnPage(searchText, isBackwards = false) {
  let queryOption = { active: true, lastFocusedWindow: true }

  const [tab] = await browser.tabs.query(queryOption)
  let result = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (search, backwards) => window.find(search, false, backwards, true),
    args: [searchText, isBackwards]
  })
}

const input = document.getElementById("userinput")

document.getElementById("next").addEventListener("click", () => {
  findOnPage(input.value)
})

document.getElementById("prev").addEventListener("click", () => {
  findOnPage(input.value, true)
})

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    findOnPage(input.value)
  }
})

async function findOnPage(searchText, isBackwards = false) {
  let queryOption = { active: true, lastFocusedWindow: true }

  const [tab] = await browser.tabs.query(queryOption)
  let result = await chrome.tabs.executeScript({
    target: { tabId: tab.id },
    func: (search, backwards) => window.find(search, false, backwards, true),
    arg: [searchText, isBackwards]
  })
}

const input = document.getElementById("input").value

document.getElementById("next").addEventListener("click", () => {
  findOnPage(input)
})

document.getElementById("prev").addEventListener("click", () => {
  findOnPage(input, true)
})

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    findOnPage(input)
  }
})

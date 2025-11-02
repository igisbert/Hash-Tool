const compare = document.getElementById('compare')
const result = document.getElementById('result')

compare.addEventListener('click', () => {
  compare.disabled = true
  compareHashes()
  compare.disabled = false
})

function compareHashes() {
  let hash1 = document.getElementById('hash1').value
  let hash2 = document.getElementById('hash2').value

  hash1 = hash1.trim()
  hash2 = hash2.trim()

  if (hash1 === '' || hash2 === '') {
    result.classList = "shake"
    setTimeout(() => {
      result.classList = ""
    }, 500)
    result.innerText = 'Introduce los hashes'
    return
  }
  if (hash1 === hash2) {
    result.classList = "success"
    result.innerText = 'Los hashes son iguales'
    return
  } else {
    result.classList = "error"
    result.innerText = 'Los hashes son diferentes'
    return
  }
}

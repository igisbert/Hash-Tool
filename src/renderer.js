// This file is required by the index.html file and will
// be executed in the renderer process for that window.
// No Node.js APIs are available in this process because
// `nodeIntegration` is turned off. Use `preload.js` to
// selectively enable features needed in the rendering
// process.

const inputData = document.getElementById('string');
const button = document.getElementById('gen');
const hashContainer  = document.getElementById('createdHashes');
const file = document.getElementById('file')

button.addEventListener('click', async () => {
  const data = inputData.value;
  const hashAlgorithms = ['MD5', 'SHA1', 'SHA256', 'SHA512', 'SHA3'];

  if (data === '') {
    inputData.classList.add('shake');
    setTimeout(() => {
      inputData.classList.remove('shake');
    }, 500);
    return;
  }

  const hashes = await window.electronAPI.createHash(data);

  hashContainer.innerHTML = '';
  hashContainer.classList.add('slide-in-bottom');
  setTimeout(() => {
    hashContainer.classList.remove('slide-in-bottom');
  }, 500);

  hashes.forEach((hash, index) => {
    const hashContainerDiv = document.createElement('div');
    hashContainerDiv.classList.add('hash-container');

    // Agregar un div contenedor para el tipo de hash y el hash
    const hashTypeAndContentDiv = document.createElement('div');
    hashTypeAndContentDiv.classList.add('hash-type-and-content');

    // Agregar un span para el tipo de hash
    const hashTypeSpan = document.createElement('span');
    hashTypeSpan.textContent = hashAlgorithms[index]+':'; // Obtener el tipo de hash
    hashTypeSpan.classList.add('hash-type'); // Agregar una clase para estilos si es necesario

    // Agregar un span para el texto del hash
    const hashTextSpan = document.createElement('span');
    hashTextSpan.textContent = hash;

    // Agregar los elementos al contenedor del tipo de hash y el hash
    hashTypeAndContentDiv.appendChild(hashTypeSpan);
    hashTypeAndContentDiv.appendChild(hashTextSpan);

    // Agregar un div contenedor para el botón
    const buttonContainerDiv = document.createElement('div');

    // Agregar un botón
    const copyButton = document.createElement('button');
    copyButton.classList.add('copy-button');
    copyButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="fill: currentColor;transform: ;msFilter:;"><path d="M14 8H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2h10c1.103 0 2-.897 2-2V10c0-1.103-.897-2-2-2z"></path><path d="M20 2H10a2 2 0 0 0-2 2v2h8a2 2 0 0 1 2 2v8h2a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"></path></svg>';
    copyButton.addEventListener('click', () => {
      // Lógica para copiar el hash al portapapeles
      navigator.clipboard.writeText(hash).then(() => {
        copyButton.classList.add('copied');
        setTimeout(() => {
          copyButton.classList.remove('copied');
        }, 2000);
      }).catch(err => {
      });
    });

    // Agregar el botón al contenedor del botón
    buttonContainerDiv.appendChild(copyButton);

    // Agregar los contenedores al contenedor principal
    hashContainerDiv.appendChild(hashTypeAndContentDiv);
    hashContainerDiv.appendChild(buttonContainerDiv);

    // Agregar el contenedor div al contenedor principal
    hashContainer.appendChild(hashContainerDiv);
  });
});

file.addEventListener('change', async (event) => {
  const file = event.target.files[0];
  const hashAlgorithms = ['MD5', 'SHA1', 'SHA256', 'SHA512', 'SHA3'];

  const path = file.path;

  const hashes = await window.electronAPI.createHashFile(path);

  console.log(hashes);

  hashContainer.innerHTML = '';
  hashContainer.classList.add('slide-in-bottom');
  setTimeout(() => {
    hashContainer.classList.remove('slide-in-bottom');
  }, 500);

  hashes.forEach((hash, index) => {
    const hashContainerDiv = document.createElement('div');
    hashContainerDiv.classList.add('hash-container');

    // Agregar un div contenedor para el tipo de hash y el hash
    const hashTypeAndContentDiv = document.createElement('div');
    hashTypeAndContentDiv.classList.add('hash-type-and-content');

    // Agregar un span para el tipo de hash
    const hashTypeSpan = document.createElement('span');
    hashTypeSpan.textContent = hashAlgorithms[index]+':'; // Obtener el tipo de hash
    hashTypeSpan.classList.add('hash-type'); // Agregar una clase para estilos si es necesario

    // Agregar un span para el texto del hash
    const hashTextSpan = document.createElement('span');
    hashTextSpan.textContent = hash;

    // Agregar los elementos al contenedor del tipo de hash y el hash
    hashTypeAndContentDiv.appendChild(hashTypeSpan);
    hashTypeAndContentDiv.appendChild(hashTextSpan);

    // Agregar un div contenedor para el botón
    const buttonContainerDiv = document.createElement('div');

    // Agregar un botón
    const copyButton = document.createElement('button');
    copyButton.classList.add('copy-button');
    copyButton.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" style="fill: currentColor;transform: ;msFilter:;"><path d="M14 8H4c-1.103 0-2 .897-2 2v10c0 1.103.897 2 2 2h10c1.103 0 2-.897 2-2V10c0-1.103-.897-2-2-2z"></path><path d="M20 2H10a2 2 0 0 0-2 2v2h8a2 2 0 0 1 2 2v8h2a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"></path></svg>';
    copyButton.addEventListener('click', () => {
      // Lógica para copiar el hash al portapapeles
      navigator.clipboard.writeText(hash).then(() => {
        copyButton.classList.add('copied');
        setTimeout(() => {
          copyButton.classList.remove('copied');
        }, 2000);
      }).catch(err => {
      });
    });

    // Agregar el botón al contenedor del botón
    buttonContainerDiv.appendChild(copyButton);

    // Agregar los contenedores al contenedor principal
    hashContainerDiv.appendChild(hashTypeAndContentDiv);
    hashContainerDiv.appendChild(buttonContainerDiv);

    // Agregar el contenedor div al contenedor principal
    hashContainer.appendChild(hashContainerDiv);
  });

})




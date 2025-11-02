// Modules to control application life and create native browser window
const { app, shell, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const { electronApp, optimizer } = require('@electron-toolkit/utils')
const CryptoJS = require('crypto-js')
const { createHash } = require('crypto');
const { readFile } = require('fs').promises;
const { sha3_512 } = require('js-sha3');
function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 900,
    minWidth: 950,
    minHeight: 800,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux'
      ? {
          icon: path.join(__dirname, '../resources/icon.png')
        }
      : {}),
    webPreferences: {
      contextIsolation: true, //!!!!
      preload: path.join(__dirname, 'preload.js'),
      sandbox: false
    }
  })
  //mainWindow.maximize();

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // and load the index.html of the app.
  mainWindow.loadFile(path.join(__dirname, 'index.html'))
}

//HandleCreateHash
async function handleCreateHashFromString(event, data) {
  const hashes = []
  const hashAlgorithms = ['MD5', 'SHA1', 'SHA256', 'SHA512', 'SHA3']

  hashAlgorithms.forEach((algorithm) => {
    const hash = CryptoJS[algorithm](data).toString(CryptoJS.enc.Hex)
    hashes.push(hash)
  })

  return hashes
}

async function handleCreateHashFromFile(event, filePath) {
  const hashes = []
  const hashAlgorithms = ['MD5', 'SHA1', 'SHA256', 'SHA512']
  try {
    // Lee el contenido del archivo
    const fileBuffer = await readFile(filePath);

    hashAlgorithms.forEach((algorithm) => {
      const hash = createHash(algorithm);
      hash.update(fileBuffer);
      const digest = hash.digest('hex');
      hashes.push(digest)
    })
    const sha3 = sha3_512(fileBuffer);
    hashes.push(sha3)
  } catch (error) {
    console.error('Error al calcular el hash:', error.message);
    throw error;
  }

  return hashes
}
// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.handle('createHash', handleCreateHashFromString)
  ipcMain.handle('createHashFile', handleCreateHashFromFile)

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.

//console.log(CryptoJS.SHA256("ola").toString(CryptoJS.enc.Hex))

/* ipcMain.on('encrypt-data', (event, data) => {
  // Realizar la encriptación usando CryptoJS
  const encryptedData = CryptoJS.SHA256(data).toString(CryptoJS.enc.Hex);

  // Enviar los datos encriptados de vuelta al proceso de renderizado
  mainWindow.webContents.send('encrypted-data', encryptedData);
}); */

const { app, BrowserWindow } = require("electron");


function createWindow() {
    const fenetre = new BrowserWindow({
        width: 1000,
        height: 700,


        webPreferences: {
            contextIsolation: true
        }
    });


    fenetre.loadFile("index.html");
}


app.whenReady().then(() => {
    createWindow();
});
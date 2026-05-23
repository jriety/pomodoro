import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('electronAPI', {
  showNotification: (title: string, body: string) => {
    const { Notification } = require('electron')
    if (Notification.isSupported()) {
      new Notification({ title, body }).show()
    }
  },
  onTrayToggle: (callback: () => void) => {
    ipcRenderer.on('tray-toggle', callback)
    return () => ipcRenderer.removeListener('tray-toggle', callback)
  }
})

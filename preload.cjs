const {contextBridge,ipcRenderer}=require('electron')
contextBridge.exposeInMainWorld('planetBackup',{
  save:(raw,reason)=>ipcRenderer.sendSync('snapshot',reason,raw),
  load:reason=>ipcRenderer.sendSync('snapshot',reason)
})

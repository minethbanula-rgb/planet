const fs=require('node:fs'),path=require('node:path')
module.exports=function snapshot(dir,reason,raw){
  if(!['upgrade-1.9.1','undo'].includes(reason))throw Error('Invalid snapshot')
  const dest=path.join(dir,reason+'.json')
  if(raw===undefined)return fs.existsSync(dest)?fs.readFileSync(dest,'utf8'):null
  if(typeof raw!=='string'||!Array.isArray(JSON.parse(raw).projects))throw Error('Invalid project data')
  fs.mkdirSync(dir,{recursive:true})
  const tmp=dest+'.tmp'
  fs.writeFileSync(tmp,raw,{encoding:'utf8',flush:true})
  if(fs.readFileSync(tmp,'utf8')!==raw)throw Error('Incomplete snapshot')
  fs.renameSync(tmp,dest)
  return true
}

// Sets Planet's icon and version details on Planet.exe without needing Wine.
const fs=require('node:fs'),path=require('node:path'),ResEdit=require('resedit')
exports.default=async ctx=>{
  if(ctx.electronPlatformName!=='win32')return
  const {version,author}=ctx.packager.appInfo,exe=path.join(ctx.appOutDir,ctx.packager.appInfo.productFilename+'.exe')
  const res=ResEdit.NtExecutableResource.from(ResEdit.NtExecutable.from(fs.readFileSync(exe),{ignoreCert:true}))
  const ico=ResEdit.Data.IconFile.from(fs.readFileSync(path.join(ctx.packager.projectDir,'planet.ico')))
  const groups=ResEdit.Resource.IconGroupEntry.fromEntries(res.entries)
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries,groups[0].id,groups[0].lang,ico.icons.map(i=>i.data))
  const vi=ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0],v=version.split('.').map(Number)
  vi.setFileVersion(v[0],v[1],v[2],0,1033);vi.setProductVersion(v[0],v[1],v[2],0,1033)
  vi.setStringValues({lang:1033,codepage:1200},{FileDescription:'Planet',ProductName:'Planet',CompanyName:'Mineth Banula',LegalCopyright:'© 2026 Mineth Banula',OriginalFilename:'Planet.exe',InternalName:'Planet'})
  vi.outputToResourceEntries(res.entries)
  const out=ResEdit.NtExecutable.from(fs.readFileSync(exe),{ignoreCert:true});res.outputResource(out)
  fs.writeFileSync(exe,Buffer.from(out.generate()))
}

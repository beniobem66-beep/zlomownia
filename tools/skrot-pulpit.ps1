# Tworzy skrot ZLOMOWNIA na pulpicie - uruchamia gre prosto ze zrodel (Electron z repo)
# Dzieki temu kazda zmiana w index.html i modelach dziala od razu, bez budowania.
$repo = 'G:\Lokalne Ai'
$electron = Join-Path $repo 'node_modules\electron\dist\electron.exe'
if (-not (Test-Path -LiteralPath $electron)) { Write-Error ('Brak Electrona: ' + $electron); exit 1 }
$desktop = [Environment]::GetFolderPath('Desktop')
Get-ChildItem $desktop -Filter '*.lnk' | Where-Object { $_.Name -like '*OMOWNIA*' } | Remove-Item -Force
$lnk = Join-Path $desktop 'ZLOMOWNIA.lnk'
$shell = New-Object -ComObject WScript.Shell
$s = $shell.CreateShortcut($lnk)
$s.TargetPath = $electron
$s.Arguments = '"' + $repo + '"'
$s.WorkingDirectory = $repo
$s.Description = 'ZLOMOWNIA - gra 3D (ze zrodel)'
$s.Save()
Write-Output ('SKROT: ' + $lnk)
Write-Output ('CEL: ' + $electron + ' ' + $repo)

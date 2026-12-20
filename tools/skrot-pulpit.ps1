# Tworzy skrot ZLOMOWNIA na pulpicie (ASCII-only, bez polskich znakow)
$exe = Get-ChildItem 'G:\Lokalne Ai\dist\win-unpacked' -Filter '*.exe' | Where-Object { $_.Name -notlike 'elevate*' } | Select-Object -First 1 -ExpandProperty FullName
$desktop = [Environment]::GetFolderPath('Desktop')
Get-ChildItem $desktop -Filter '*.lnk' | Where-Object { $_.Name -like '*OMOWNIA*' } | Remove-Item -Force
$lnk = Join-Path $desktop 'ZLOMOWNIA.lnk'
$shell = New-Object -ComObject WScript.Shell
$s = $shell.CreateShortcut($lnk)
$s.TargetPath = $exe
$s.WorkingDirectory = Split-Path $exe
$s.Description = 'ZLOMOWNIA - gra 3D'
$s.Save()
Write-Output ('SKROT: ' + $lnk)
Write-Output ('CEL: ' + $exe)

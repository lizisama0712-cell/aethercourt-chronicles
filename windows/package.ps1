param(
    [Parameter(Mandatory=$true)] [string] $WebViewSdk,
    [Parameter(Mandatory=$true)] [string] $Destination
)
$ErrorActionPreference='Stop'
$root=Split-Path -Parent $PSScriptRoot
$compiler=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$nodePath=(Get-Command node.exe).Source
$runtime=Join-Path $Destination 'runtime'
$licenses=Join-Path $runtime 'licenses'
New-Item -ItemType Directory -Force -Path $runtime,$licenses | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'licenses\Models.txt') -Destination $licenses -Force
Copy-Item -LiteralPath (Join-Path $root 'models\atelier\wear\CC0-1.0.txt') -Destination $licenses -Force
Copy-Item -LiteralPath $nodePath -Destination $runtime -Force
Copy-Item -LiteralPath (Join-Path (Split-Path -Parent $nodePath) 'LICENSE') -Destination (Join-Path $licenses 'Node.txt') -Force
Copy-Item -LiteralPath (Join-Path $root 'node_modules\three\LICENSE') -Destination (Join-Path $licenses 'Three.txt') -Force
Copy-Item -LiteralPath (Join-Path $root 'node_modules\ws\LICENSE') -Destination (Join-Path $licenses 'ws.txt') -Force
Copy-Item -LiteralPath (Join-Path $WebViewSdk 'LICENSE.txt') -Destination (Join-Path $licenses 'WebView2.txt') -Force
Copy-Item -LiteralPath (Join-Path $WebViewSdk 'NOTICE.txt') -Destination (Join-Path $licenses 'WebView2-notice.txt') -Force
Copy-Item -LiteralPath (Join-Path $WebViewSdk 'runtimes\win-x64\native\WebView2Loader.dll') -Destination $runtime -Force
foreach($name in 'Core','WinForms'){
    Copy-Item -LiteralPath (Join-Path $WebViewSdk "lib\net462\Microsoft.Web.WebView2.$name.dll") -Destination $runtime -Force
}
$game=Join-Path $runtime 'dist'
New-Item -Path $game -ItemType Directory -Force|Out-Null
Get-ChildItem -LiteralPath (Join-Path $root 'dist') | ForEach-Object {Copy-Item -LiteralPath $_.FullName -Destination $game -Recurse -Force}
Copy-Item -LiteralPath (Join-Path $root 'game-server.mjs') -Destination $runtime -Force
& (Join-Path $PSScriptRoot 'icon.ps1') -FilePath (Join-Path $runtime 'Sky.ico')
foreach ($mode in 'SOLO','LAN'){
    $name=if($mode -eq 'SOLO'){'空中圣阁.exe'}else{'局域网联机.exe'}
    & $compiler /nologo /target:winexe /optimize+ /platform:x64 /codepage:65001 "/out:$Destination\$name" "/define:$mode" "/win32icon:$runtime\Sky.ico" /r:System.Windows.Forms.dll /r:System.Drawing.dll "/r:$runtime\Microsoft.Web.WebView2.Core.dll" "/r:$runtime\Microsoft.Web.WebView2.WinForms.dll" "$PSScriptRoot\Player.cs"
    if($LASTEXITCODE -ne 0){throw '窗口程序编译失败'}
}

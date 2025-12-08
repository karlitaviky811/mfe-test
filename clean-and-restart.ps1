# Clean and restart all Angular apps for Native Federation singleton state
# Usage: Run this script from the workspace root in PowerShell

# Stop all running Angular dev servers
Get-Process ng -ErrorAction SilentlyContinue | Stop-Process -Force

# Clean dist and node_modules in root and all projects
Write-Host 'Cleaning dist and node_modules...'
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\dist
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\node_modules
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\projects\mf-host\dist
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\projects\mf-host\node_modules
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\projects\mfe1\dist
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\projects\mfe1\node_modules
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\projects\mfe-user\dist
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\projects\mfe-user\node_modules

# Reinstall dependencies
Write-Host 'Reinstalling dependencies...'
npm install

# Start all apps concurrently (host, mfe1, mfe-user)
Write-Host 'Starting all Angular apps...'
npm run start:all

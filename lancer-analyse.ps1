# Lance l'analyse SonarQube du projet (SonarQube doit tourner sur localhost:9000)
$token = Read-Host "Colle ton jeton SonarQube (sqa_...)"
Set-Location $PSScriptRoot
docker run --rm -v "${PWD}:/usr/src" sonarsource/sonar-scanner-cli -D"sonar.host.url=http://host.docker.internal:9000" -D"sonar.token=$token"
Write-Host "Termine. Ouvre http://localhost:9000 -> Projects -> Sonar Test JS"

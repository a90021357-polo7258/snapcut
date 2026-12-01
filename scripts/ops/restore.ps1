#Requires -Version 5.1
<#
.SYNOPSIS
    SNAP CUT 백업 복원 스크립트 (Windows PowerShell 5.1)
.DESCRIPTION
    지정한 백업 폴더의 db.dump(PostgreSQL)와 data.tar.gz(/data 볼륨)를 복원합니다.
    복원 전 사용자의 명시적 "YES" 입력을 요구합니다.
.EXAMPLE
    .\scripts\ops\restore.ps1 C:\Users\xeon\snapcut-backups\20261201_235000
#>
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [string]$BackupDir,
    [string]$PostgresContainer = "SnapOtter-postgres",
    [string]$AppContainer = "SnapOtter"
)

$ErrorActionPreference = "Stop"

function Find-DataVolume {
    $vol = docker volume ls --filter "label=com.docker.compose.volume=SnapOtter-data" --format "{{.Name}}" 2>$null | Select-Object -First 1
    if (-not [string]::IsNullOrWhiteSpace($vol)) {
        return $vol.Trim()
    }
    $vol = docker volume ls --format "{{.Name}}" 2>$null | Where-Object { $_ -match "SnapOtter-data$" } | Select-Object -First 1
    if (-not [string]::IsNullOrWhiteSpace($vol)) {
        return $vol.Trim()
    }
    throw "데이터 볼륨(SnapOtter-data)을 찾지 못했습니다. Docker Compose 서비스를 먼저 한 번 생성했는지 확인하세요."
}

$resolvedDir = (Resolve-Path -Path $BackupDir).Path
$dbDumpPath = Join-Path $resolvedDir "db.dump"
$dataTarPath = Join-Path $resolvedDir "data.tar.gz"

if (-not (Test-Path $dbDumpPath)) {
    throw "DB 백업 파일이 없습니다: $dbDumpPath"
}
if (-not (Test-Path $dataTarPath)) {
    throw "사용자 파일 백업이 없습니다: $dataTarPath"
}

Write-Host "=== SNAP CUT 백업 복원 ==="
Write-Host "복원 원본: $resolvedDir"
$confirm = Read-Host "기존 데이터를 덮어씁니다. 계속하려면 YES 입력"
if ($confirm -ne "YES") {
    Write-Host "복원을 취소했습니다."
    exit 1
}

Write-Host "앱 컨테이너($AppContainer)를 중지합니다 (postgres, redis 는 유지)..."
docker stop $AppContainer 2>$null | Out-Null

try {
    # 1. PostgreSQL 복원
    $pgUser = (docker exec $PostgresContainer printenv POSTGRES_USER 2>$null)
    if ([string]::IsNullOrWhiteSpace($pgUser)) { $pgUser = "snapotter" } else { $pgUser = $pgUser.Trim() }

    $pgDb = (docker exec $PostgresContainer printenv POSTGRES_DB 2>$null)
    if ([string]::IsNullOrWhiteSpace($pgDb)) { $pgDb = "snapotter" } else { $pgDb = $pgDb.Trim() }

    $ts = Get-Date -Format "yyyyMMdd_HHmmss"
    $dbDumpInContainer = "/tmp/snapcut_restore_$ts.dump"

    Write-Host "[1/2] PostgreSQL 복원 중 (컨테이너: $PostgresContainer, 사용자: $pgUser, DB: $pgDb)..."
    docker cp $dbDumpPath "${PostgresContainer}:${dbDumpInContainer}"
    if ($LASTEXITCODE -ne 0) {
        throw "db.dump 컨테이너 복사에 실패했습니다 (exit $LASTEXITCODE)."
    }

    try {
        docker exec $PostgresContainer pg_restore -U $pgUser -d $pgDb --clean --if-exists $dbDumpInContainer
        if ($LASTEXITCODE -ne 0) {
            throw "pg_restore 실행에 실패했습니다 (exit $LASTEXITCODE)."
        }
    } finally {
        docker exec $PostgresContainer rm -f $dbDumpInContainer 2>$null | Out-Null
    }

    # 2. 사용자 파일 복원 (/data/ai 는 유지하고 나머지 복원)
    $dataVolume = Find-DataVolume
    Write-Host "[2/2] 사용자 파일 복원 중 (볼륨: $dataVolume)..."
    docker run --rm `
        -v "${dataVolume}:/data" `
        -v "${resolvedDir}:/backup:ro" `
        alpine:3.21 `
        sh -c "find /data -mindepth 1 -maxdepth 1 ! -name ai -exec rm -rf {} + && tar -xzf /backup/data.tar.gz -C /data"
    if ($LASTEXITCODE -ne 0) {
        throw "사용자 파일 복원에 실패했습니다 (exit $LASTEXITCODE)."
    }
} finally {
    Write-Host "앱 컨테이너($AppContainer)를 다시 시작합니다..."
    docker start $AppContainer 2>$null | Out-Null
}

Write-Host ""
Write-Host "=== SNAP CUT 복원 완료 ==="
Write-Host "복원 원본: $resolvedDir"
Write-Host "안내: 복원 중 앱을 멈췄다가 다시 켰습니다."

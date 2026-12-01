#Requires -Version 5.1
<#
.SYNOPSIS
    SNAP CUT 운영 데이터(PostgreSQL DB + /data 사용자 파일) 백업 스크립트 (Windows PowerShell 5.1)
.DESCRIPTION
    - DB: SnapOtter-postgres 컨테이너에서 pg_dump (-Fc)로 db.dump 생성
    - 사용자 파일: compose 라벨 또는 볼륨 목록으로 data 볼륨을 찾아 /data/ai 를 제외하고 data.tar.gz 생성
    - 최근 7개 백업 폴더만 유지하고 오래된 백업 자동 삭제
    - 주의: docker/.env 는 백업에 포함되지 않으므로 별도 안전 보관 필요
#>
param(
    [string]$BackupRoot = "C:\Users\xeon\snapcut-backups",
    [string]$PostgresContainer = "SnapOtter-postgres",
    [int]$KeepCount = 7
)

$ErrorActionPreference = "Stop"

function Format-Bytes {
    param([long]$Bytes)
    if ($Bytes -ge 1GB) { return "{0:N2} GB" -f ($Bytes / 1GB) }
    if ($Bytes -ge 1MB) { return "{0:N2} MB" -f ($Bytes / 1MB) }
    if ($Bytes -ge 1KB) { return "{0:N2} KB" -f ($Bytes / 1KB) }
    return "$Bytes B"
}

function Find-DataVolume {
    # 1순위: Docker Compose 볼륨 라벨로 조회
    $vol = docker volume ls --filter "label=com.docker.compose.volume=SnapOtter-data" --format "{{.Name}}" 2>$null | Select-Object -First 1
    if (-not [string]::IsNullOrWhiteSpace($vol)) {
        return $vol.Trim()
    }
    # 2순위: 볼륨 이름 접미사로 조회
    $vol = docker volume ls --format "{{.Name}}" 2>$null | Where-Object { $_ -match "SnapOtter-data$" } | Select-Object -First 1
    if (-not [string]::IsNullOrWhiteSpace($vol)) {
        return $vol.Trim()
    }
    throw "데이터 볼륨(SnapOtter-data)을 찾지 못했습니다. Docker 컨테이너가 한 번 이상 생성되었는지 확인하세요."
}

# 1. 백업 폴더 준비
if (-not (Test-Path $BackupRoot)) {
    New-Item -ItemType Directory -Path $BackupRoot -Force | Out-Null
}

$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backupDir = Join-Path $BackupRoot $timestamp
New-Item -ItemType Directory -Path $backupDir -Force | Out-Null

Write-Host "=== SNAP CUT 백업 시작 ==="
Write-Host "백업 위치: $backupDir"

try {
    # 2. PostgreSQL DB 백업 (바이너리 손상 방지를 위해 컨테이너 내부에 덤프 후 docker cp)
    $pgUser = (docker exec $PostgresContainer printenv POSTGRES_USER 2>$null)
    if ([string]::IsNullOrWhiteSpace($pgUser)) { $pgUser = "snapotter" } else { $pgUser = $pgUser.Trim() }

    $pgDb = (docker exec $PostgresContainer printenv POSTGRES_DB 2>$null)
    if ([string]::IsNullOrWhiteSpace($pgDb)) { $pgDb = "snapotter" } else { $pgDb = $pgDb.Trim() }

    $dbDumpLocal = Join-Path $backupDir "db.dump"
    $dbDumpInContainer = "/tmp/snapcut_backup_$timestamp.dump"

    Write-Host "[1/3] PostgreSQL 백업 중 (컨테이너: $PostgresContainer, 사용자: $pgUser, DB: $pgDb)..."
    docker exec $PostgresContainer pg_dump -U $pgUser -d $pgDb -Fc -f $dbDumpInContainer
    if ($LASTEXITCODE -ne 0) {
        throw "pg_dump 실행에 실패했습니다 (exit $LASTEXITCODE)."
    }

    try {
        docker cp "${PostgresContainer}:${dbDumpInContainer}" $dbDumpLocal
        if ($LASTEXITCODE -ne 0) {
            throw "db.dump 복사에 실패했습니다 (exit $LASTEXITCODE)."
        }
    } finally {
        docker exec $PostgresContainer rm -f $dbDumpInContainer 2>$null | Out-Null
    }

    # 3. 사용자 파일 백업 (/data/ai 제외)
    $dataVolume = Find-DataVolume
    $dataTarLocal = Join-Path $backupDir "data.tar.gz"

    Write-Host "[2/3] 사용자 파일 백업 중 (볼륨: $dataVolume, /data/ai 제외)..."
    docker run --rm `
        -v "${dataVolume}:/data:ro" `
        -v "${backupDir}:/backup" `
        alpine:3.21 `
        sh -c "tar -czf /backup/data.tar.gz --exclude='./ai' -C /data ."
    if ($LASTEXITCODE -ne 0) {
        throw "사용자 파일 tar.gz 백업에 실패했습니다 (exit $LASTEXITCODE)."
    }
} catch {
    if (Test-Path $backupDir) {
        Remove-Item -Path $backupDir -Recurse -Force -ErrorAction SilentlyContinue
    }
    throw
}

# 4. 오래된 백업 정리 (최근 KeepCount개 유지)
Write-Host "[3/3] 오래된 백업 정리 중 (최근 ${KeepCount}개 유지)..."
$allBackups = Get-ChildItem -Path $BackupRoot -Directory |
    Where-Object { $_.Name -match '^\d{8}_\d{6}$' } |
    Sort-Object Name -Descending

$deletedCount = 0
if ($allBackups.Count -gt $KeepCount) {
    $toDelete = $allBackups | Select-Object -Skip $KeepCount
    foreach ($oldDir in $toDelete) {
        Remove-Item -Path $oldDir.FullName -Recurse -Force
        $deletedCount++
    }
}

# 5. 결과 출력
$dbSize = (Get-Item $dbDumpLocal).Length
$dataSize = (Get-Item $dataTarLocal).Length
$remainingCount = (Get-ChildItem -Path $BackupRoot -Directory | Where-Object { $_.Name -match '^\d{8}_\d{6}$' }).Count

Write-Host ""
Write-Host "=== SNAP CUT 백업 완료 ==="
Write-Host "저장 위치    : $backupDir"
Write-Host "DB 백업 크기 : $(Format-Bytes $dbSize) (db.dump)"
Write-Host "파일 백업 크기: $(Format-Bytes $dataSize) (data.tar.gz, /data/ai 제외)"
Write-Host "보관 중인 백업: ${remainingCount}개 (삭제됨: ${deletedCount}개)"
Write-Host "주의: docker/.env 는 백업에 포함되지 않으므로 별도로 안전하게 보관하세요."

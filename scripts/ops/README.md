# SNAP CUT 운영 백업 · 복원 · 서버 이전 가이드

Windows PowerShell 5.1 + Docker Desktop 자가 운영 환경을 기준으로 작성된 운영 스크립트 안내입니다.  
**인코딩 주의**: 한글 문자열이 PowerShell 5.1에서 깨지지 않도록 `.ps1` 파일은 반드시 **UTF-8 BOM**으로 저장해야 합니다.

> **중요 보안 안내 (`docker/.env`)**  
> `docker/.env` 파일(관리자 비밀번호, DB·Redis 비밀번호, 토스 결제 키, 서명 비밀키 등)은 **백업 파일에 포함되지 않습니다.**  
> 반드시 비밀번호 관리자나 별도 암호화 저장소에 따로 보관하세요.

---

## 1. 백업 실행 (`backup.ps1`)

```powershell
Set-Location "c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine"
.\scripts\ops\backup.ps1
```

- **저장 위치**: `C:\Users\xeon\snapcut-backups\YYYYMMDD_HHMMSS\` (폴더가 없으면 자동 생성)
- **백업 내용**:
  - `db.dump`: `SnapOtter-postgres` 컨테이너의 PostgreSQL 전체 덤프(`pg_dump -Fc`)
  - `data.tar.gz`: `/data` 볼륨의 사용자 파일·설정 (`/data/ai` AI 모델 폴더는 용량이 크고 Hugging Face에서 재설치 가능하므로 제외)
- **자동 보관 주기**: 최근 **7개** 백업 폴더만 유지하고, 그보다 오래된 백업 폴더는 자동 삭제합니다.

---

## 2. 복원 실행 (`restore.ps1`)

```powershell
Set-Location "c:\Users\xeon\Desktop\Anti-Gravity\nexus-workspace\5_ventures\26. media-micro-saas\1_core-engine"
.\scripts\ops\restore.ps1 C:\Users\xeon\snapcut-backups\20261201_235000
```

1. 실행하면 `기존 데이터를 덮어씁니다. 계속하려면 YES 입력` 안내가 나옵니다.
2. 대문자로 **`YES`** 를 입력해야 복원이 진행됩니다.
3. 복원 직전 앱 컨테이너(`SnapOtter`)를 자동으로 중지하고(`postgres`, `redis` 유지), `pg_restore --clean --if-exists`로 DB를 복원한 뒤 `/data/ai`를 제외한 `/data` 볼륨 파일을 복원합니다.
4. 복원이 끝나면(성공·실패 여부와 무관하게) `finally` 블록에서 앱 컨테이너(`SnapOtter`)를 자동으로 다시 켭니다.

---

## 3. PC 자가 운영 → 클라우드 서버로 이사하는 순서

1. **기존 PC에서 최신 백업 생성**
   ```powershell
   .\scripts\ops\backup.ps1
   ```
   생성된 `db.dump`, `data.tar.gz`와 별도 보관해 둔 `docker/.env`를 준비합니다.
2. **새 클라우드 서버 준비**
   - Docker / Docker Compose 설치 후 저장소 코드를 클론합니다.
   - `docker/.env.example`을 참고해 새 서버의 `docker/.env`를 생성합니다(도메인·결제 키·비밀번호 확인).
3. **새 서버에서 컨테이너 1차 기동 (볼륨·DB 초기화)**
   ```bash
   docker compose -f docker/docker-compose.yml up -d postgres redis
   ```
4. **백업 파일 전송 및 복원**
   - `db.dump`, `data.tar.gz`를 새 서버로 안전하게 전송(`scp` 등)합니다.
   - PostgreSQL에 `pg_restore --clean --if-exists`로 `db.dump`를 복원하고, `SnapOtter-data` 볼륨에 `data.tar.gz`를 풉니다.
5. **앱 기동 및 AI 기능 묶음 재설치**
   ```bash
   docker compose -f docker/docker-compose.yml up -d --build
   ```
   - 웹 관리자 화면(설정 → AI 기능)에서 필요한 AI 기능 묶음을 Hugging Face에서 다시 설치합니다.
6. **터널/DNS 전환**
   - 새 서버에서 정상 동작(로그인, 결제, 도구 실행)을 확인한 뒤 Cloudflare 터널 또는 DNS를 새 서버로 전환합니다.

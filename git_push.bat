@echo off
echo ========================================
echo   GitHub Push Helper
echo ========================================
echo.

REM Check if git is initialized
git status >nul 2>&1
if errorlevel 1 (
    echo Git repository not initialized!
    echo Initializing git...
    git init
    echo.
)

REM Show current status
echo Current status:
git status
echo.

REM Ask for commit message
set /p commit_msg="Enter commit message (or press Enter for default): "
if "%commit_msg%"=="" set commit_msg=Update: AI Architecture Design Platform

echo.
echo Adding all files...
git add .

echo.
echo Committing with message: "%commit_msg%"
git commit -m "%commit_msg%"

echo.
echo ========================================
echo Ready to push!
echo ========================================
echo.
echo If you haven't set up remote yet, run:
echo   git remote add origin https://github.com/USERNAME/REPO_NAME.git
echo.
echo Then run:
echo   git push -u origin main
echo.
echo Or if remote is already set:
echo   git push
echo.
echo ========================================
echo.

REM Ask if user wants to push now
set /p push_now="Do you want to push now? (y/n): "
if /i "%push_now%"=="y" (
    echo.
    echo Pushing to remote...
    git push
    echo.
    if errorlevel 1 (
        echo.
        echo Push failed! Common solutions:
        echo 1. Set remote: git remote add origin https://github.com/USERNAME/REPO.git
        echo 2. Use HTTPS: git remote set-url origin https://github.com/USERNAME/REPO.git
        echo 3. Create Personal Access Token on GitHub for password
        echo.
        echo See GITHUB_PUSH_GUIDE.md for detailed instructions
    ) else (
        echo.
        echo ========================================
        echo   Push successful!
        echo ========================================
    )
)

echo.
pause

@echo off
echo ========================================
echo   GitHub Repository Setup
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Git is installed!
echo.

REM Check if already initialized
git status >nul 2>&1
if errorlevel 1 (
    echo Initializing git repository...
    git init
    echo Git initialized!
    echo.
) else (
    echo Git repository already initialized.
    echo.
)

REM Check current remote
echo Checking current remote...
git remote -v
echo.

REM Ask for GitHub details
echo ========================================
echo   Enter your GitHub repository details
echo ========================================
echo.
set /p github_username="GitHub Username: "
set /p repo_name="Repository Name: "

echo.
echo Your repository URL will be:
echo https://github.com/%github_username%/%repo_name%.git
echo.

set /p confirm="Is this correct? (y/n): "
if /i not "%confirm%"=="y" (
    echo Setup cancelled.
    pause
    exit /b 0
)

REM Remove existing origin if exists
git remote remove origin >nul 2>&1

REM Add new origin
echo.
echo Adding remote origin...
git remote add origin https://github.com/%github_username%/%repo_name%.git

echo.
echo Remote added successfully!
echo.

REM Show remote
echo Current remote:
git remote -v
echo.

REM Create .gitignore if not exists
if not exist .gitignore (
    echo Creating .gitignore...
    echo node_modules/ > .gitignore
    echo .DS_Store >> .gitignore
    echo *.log >> .gitignore
    echo .env >> .gitignore
    echo .vscode/ >> .gitignore
    echo .gitignore created!
    echo.
)

REM Initial commit
echo ========================================
echo   Creating initial commit
echo ========================================
echo.

git add .
git commit -m "Initial commit: AI Architecture Design Platform"

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Make sure the repository exists on GitHub
echo 2. Run: git push -u origin main
echo.
echo When prompted for password, use your Personal Access Token
echo (NOT your GitHub password)
echo.
echo To create a token:
echo 1. Go to GitHub.com
echo 2. Settings ^> Developer settings ^> Personal access tokens
echo 3. Generate new token (classic)
echo 4. Select 'repo' scope
echo 5. Copy the token and use it as password
echo.
echo ========================================
echo.

set /p push_now="Do you want to push now? (y/n): "
if /i "%push_now%"=="y" (
    echo.
    echo Pushing to GitHub...
    echo.
    git branch -M main
    git push -u origin main
    echo.
    if errorlevel 1 (
        echo.
        echo Push failed!
        echo.
        echo Common issues:
        echo 1. Repository doesn't exist on GitHub - Create it first
        echo 2. Using wrong password - Use Personal Access Token
        echo 3. No internet connection
        echo.
        echo See GITHUB_PUSH_GUIDE.md for help
    ) else (
        echo.
        echo ========================================
        echo   SUCCESS! Code pushed to GitHub!
        echo ========================================
        echo.
        echo View your repository at:
        echo https://github.com/%github_username%/%repo_name%
    )
)

echo.
pause

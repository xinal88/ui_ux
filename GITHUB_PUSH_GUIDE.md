# GitHub Push Guide

## Lỗi hiện tại
Bạn đang gặp lỗi SSH authentication. Có 2 cách giải quyết:

## ✅ Cách 1: Sử dụng HTTPS (Khuyến nghị - Dễ nhất)

### Bước 1: Kiểm tra remote URL hiện tại
```bash
git remote -v
```

### Bước 2: Đổi từ SSH sang HTTPS
Nếu URL hiện tại là `git@github.com:username/repo.git`, đổi sang HTTPS:

```bash
git remote set-url origin https://github.com/USERNAME/REPO_NAME.git
```

**Thay thế:**
- `USERNAME` = GitHub username của bạn
- `REPO_NAME` = Tên repository của bạn

**Ví dụ:**
```bash
git remote set-url origin https://github.com/johndoe/ai-architecture.git
```

### Bước 3: Push code
```bash
git add .
git commit -m "Add landing page and workspace features"
git push origin main
```

Hoặc nếu branch là `master`:
```bash
git push origin master
```

### Bước 4: Nhập credentials
GitHub sẽ yêu cầu:
- **Username**: GitHub username của bạn
- **Password**: Personal Access Token (KHÔNG phải password thông thường)

#### Tạo Personal Access Token:
1. Vào GitHub.com
2. Click avatar → Settings
3. Scroll xuống → Developer settings
4. Personal access tokens → Tokens (classic)
5. Generate new token (classic)
6. Chọn scopes: `repo` (full control)
7. Generate token
8. **Copy token ngay** (chỉ hiện 1 lần!)
9. Dùng token này làm password khi push

---

## Cách 2: Setup SSH Key (Phức tạp hơn nhưng tiện lâu dài)

### Bước 1: Tạo SSH key mới
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Nhấn Enter 3 lần (để mặc định)

### Bước 2: Start SSH agent
```bash
# Windows (PowerShell)
Start-Service ssh-agent

# Windows (Git Bash)
eval "$(ssh-agent -s)"
```

### Bước 3: Add SSH key
```bash
ssh-add ~/.ssh/id_ed25519
```

### Bước 4: Copy public key
```bash
# Windows (PowerShell)
Get-Content ~/.ssh/id_ed25519.pub | clip

# Windows (Git Bash)
cat ~/.ssh/id_ed25519.pub | clip

# Hoặc xem và copy thủ công
cat ~/.ssh/id_ed25519.pub
```

### Bước 5: Add key vào GitHub
1. Vào GitHub.com
2. Click avatar → Settings
3. SSH and GPG keys
4. New SSH key
5. Paste key vào
6. Add SSH key

### Bước 6: Test connection
```bash
ssh -T git@github.com
```

Nếu thành công sẽ thấy:
```
Hi username! You've successfully authenticated...
```

### Bước 7: Push code
```bash
git add .
git commit -m "Add landing page and workspace features"
git push origin main
```

---

## 🚀 Quick Commands (Sau khi setup xong)

### Lần đầu push (nếu chưa có repo)
```bash
# Initialize git (nếu chưa có)
git init

# Add remote
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: AI Architecture Design Platform"

# Push
git branch -M main
git push -u origin main
```

### Push thay đổi mới
```bash
git add .
git commit -m "Your commit message"
git push
```

### Xem status
```bash
git status
```

### Xem history
```bash
git log --oneline
```

---

## 📝 Files to Commit

Tất cả files quan trọng:
- ✅ `landing.html` - Landing page
- ✅ `index.html` - Workspace
- ✅ `styles/landing.css` - Landing styles
- ✅ `styles/main.css` - Workspace styles
- ✅ `scripts/landing.js` - Landing JS
- ✅ `scripts/floor-plan.js` - Workspace JS
- ✅ `fonts/` - Font files
- ✅ `images/` - Image files
- ✅ `ui/Figma/` - Design references
- ✅ All documentation files

### Files to IGNORE (create .gitignore)
```
node_modules/
.DS_Store
*.log
.env
.vscode/
```

---

## ⚠️ Common Issues

### Issue 1: "fatal: not a git repository"
```bash
git init
```

### Issue 2: "Updates were rejected"
```bash
git pull origin main --rebase
git push origin main
```

### Issue 3: "Permission denied (publickey)"
→ Use HTTPS method (Cách 1)

### Issue 4: "Authentication failed"
→ Use Personal Access Token, not password

---

## 💡 Best Practices

1. **Commit often** với messages rõ ràng
2. **Pull before push** để tránh conflicts
3. **Use .gitignore** để không commit files không cần
4. **Branch strategy**: 
   - `main` - Production code
   - `develop` - Development code
   - `feature/xxx` - New features

---

## 🎯 Recommended: Use HTTPS

Vì đơn giản và nhanh, tôi khuyên dùng **Cách 1 (HTTPS)** với Personal Access Token.

### Quick Setup:
```bash
# 1. Set remote to HTTPS
git remote set-url origin https://github.com/USERNAME/REPO_NAME.git

# 2. Add and commit
git add .
git commit -m "Add AI Architecture Design Platform"

# 3. Push (sẽ hỏi username và token)
git push -u origin main
```

Khi push, nhập:
- Username: `your_github_username`
- Password: `ghp_xxxxxxxxxxxxx` (Personal Access Token)

---

## 📞 Need Help?

Nếu vẫn gặp lỗi, cho tôi biết:
1. Output của `git remote -v`
2. Output của `git status`
3. Error message đầy đủ

Tôi sẽ giúp bạn troubleshoot!

#!/bin/sh
# Đưa bản đã commit lên mạng (GitHub Pages). Chỉ đẩy bản hiện tại, không đẩy lịch sử hay email cá nhân.
set -e
cd "$(dirname "$0")"
export GIT_AUTHOR_NAME="HOA NAM" GIT_AUTHOR_EMAIL="364670646+thaoa6666-pixel@users.noreply.github.com"
export GIT_COMMITTER_NAME="$GIT_AUTHOR_NAME" GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
git fetch -q web 2>/dev/null || true
cha=$(git rev-parse -q --verify refs/remotes/web/main || true)
moi=$(git commit-tree 'HEAD^{tree}' ${cha:+-p $cha} -m "Cập nhật trang")
git push -q web "$moi:refs/heads/main"

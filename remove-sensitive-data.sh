#!/bin/bash

# This script removes sensitive files from git history
# WARNING: This rewrites git history!

echo "Removing sensitive files from git history..."

# Remove firebase-applet-config.json from all commits
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch firebase-applet-config.json" \
  --prune-empty --tag-name-filter cat -- --all

# Remove .firebaserc from all commits
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .firebaserc" \
  --prune-empty --tag-name-filter cat -- --all

echo "Cleaning up..."
rm -rf .git/refs/original/
git reflog expire --expire=now --all
git gc --prune=now --aggressive

echo "Done! Now force push with: git push origin --force --all"

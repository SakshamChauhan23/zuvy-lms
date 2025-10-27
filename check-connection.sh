#!/bin/bash

# Check Git and Netlify Connection Status

echo "=========================================="
echo "🔍 Git & Netlify Connection Check"
echo "=========================================="
echo ""

cd "/Users/apple/Zuvy Landing Page/Zuvy-AI/zuvy-nexus-admin"

echo "📍 Current Directory:"
pwd
echo ""

echo "=========================================="
echo "👤 Your Git Configuration"
echo "=========================================="
echo ""
echo "Name:  $(git config user.name)"
echo "Email: $(git config user.email)"
echo ""

echo "=========================================="
echo "🔗 Current Remote Repository"
echo "=========================================="
echo ""
git remote -v
echo ""

echo "=========================================="
echo "📦 Commits Ready to Push"
echo "=========================================="
echo ""
COMMITS=$(git log origin/main..HEAD --oneline)
if [ -z "$COMMITS" ]; then
    echo "✅ No commits to push (everything up to date)"
else
    echo "$COMMITS"
    echo ""
    COMMIT_COUNT=$(echo "$COMMITS" | wc -l | xargs)
    echo "Total: $COMMIT_COUNT commit(s) ready to push"
fi
echo ""

echo "=========================================="
echo "🔐 Testing Repository Access"
echo "=========================================="
echo ""
echo "Testing READ access..."
if git ls-remote origin > /dev/null 2>&1; then
    echo "✅ READ access: OK"
else
    echo "❌ READ access: FAILED"
    echo "   You cannot read from this repository"
fi
echo ""

echo "Testing WRITE access..."
if git push origin main --dry-run > /dev/null 2>&1; then
    echo "✅ WRITE access: OK"
    echo "   You CAN push to this repository!"
else
    echo "❌ WRITE access: FAILED"
    echo "   You CANNOT push to this repository"
    echo ""
    echo "   This means:"
    echo "   - You're not a collaborator on this repository, OR"
    echo "   - You need to authenticate, OR"
    echo "   - The remote URL is wrong"
fi
echo ""

echo "=========================================="
echo "🌐 Netlify Information"
echo "=========================================="
echo ""
echo "Your Netlify site: https://animated-jelly-7b93e0.netlify.app"
echo ""
echo "To check which repository Netlify is using:"
echo "  1. Go to: https://app.netlify.com/sites/animated-jelly-7b93e0/settings/deploys"
echo "  2. Look for 'Repository' under 'Continuous deployment'"
echo "  3. It will show the exact GitHub repository URL"
echo ""

echo "=========================================="
echo "📊 Summary"
echo "=========================================="
echo ""
echo "Current Git Remote:"
echo "  $(git remote get-url origin)"
echo ""
echo "Your Git User:"
echo "  $(git config user.name) <$(git config user.email)>"
echo ""
echo "Commits Ready:"
if [ -z "$COMMITS" ]; then
    echo "  0 commits"
else
    echo "  $COMMIT_COUNT commit(s)"
fi
echo ""

echo "=========================================="
echo "🔧 Next Steps"
echo "=========================================="
echo ""

# Check if remote matches GitHub username
REMOTE_URL=$(git remote get-url origin)
if [[ $REMOTE_URL == *"SakshamChauhan23"* ]]; then
    echo "✅ Remote matches your GitHub username (SakshamChauhan23)"
    echo ""
    echo "You should be able to push with:"
    echo "  git push origin main"
    echo ""
elif [[ $REMOTE_URL == *"designwithnarendra"* ]]; then
    echo "⚠️  Remote is 'designwithnarendra' but you are 'SakshamChauhan23'"
    echo ""
    echo "Options:"
    echo ""
    echo "1. If Netlify is connected to SakshamChauhan23's fork:"
    echo "   git remote set-url origin https://github.com/SakshamChauhan23/zuvy-nexus-admin.git"
    echo ""
    echo "2. If Netlify is connected to designwithnarendra:"
    echo "   - Ask to be added as a collaborator, OR"
    echo "   - Fork the repository and reconnect Netlify to your fork"
    echo ""
else
    echo "ℹ️  Remote: $REMOTE_URL"
    echo ""
    echo "Check your Netlify dashboard to confirm which repository it's using."
fi

echo "=========================================="
echo ""
echo "📖 For detailed instructions, see: VERIFY_AND_FIX_REMOTE.md"
echo ""

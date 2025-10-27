#!/bin/bash

# Push Adaptive Assessment Changes to GitHub/Netlify
# This will deploy all your new features to the live site

echo "=========================================="
echo "🚀 Pushing Adaptive Assessment System"
echo "=========================================="
echo ""
echo "This will deploy:"
echo "  ✅ Question Bank with AI Generator"
echo "  ✅ Assessment Management"
echo "  ✅ Analytics Dashboard"
echo "  ✅ Student Dashboard & Assessment Interface"
echo "  ✅ Navigation Hub Page"
echo ""
echo "Total: 37 files, 8,331 lines of code"
echo ""
echo "=========================================="
echo ""

cd "/Users/apple/Zuvy Landing Page/Zuvy-AI/zuvy-nexus-admin"

# Show current branch and status
echo "📍 Current branch:"
git branch --show-current
echo ""

# Show commits to be pushed
echo "📦 Commits ready to push:"
git log origin/main..HEAD --oneline
echo ""

# Ask for confirmation
read -p "Continue with push? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]
then
    echo ""
    echo "🔄 Pushing to GitHub..."
    echo ""

    # This will prompt for your GitHub credentials
    git push origin main

    if [ $? -eq 0 ]; then
        echo ""
        echo "=========================================="
        echo "✅ SUCCESS! Changes pushed to GitHub"
        echo "=========================================="
        echo ""
        echo "🌐 Netlify will auto-deploy in 2-5 minutes"
        echo ""
        echo "📋 Your features will be available at:"
        echo ""
        echo "Hub Page:"
        echo "  https://animated-jelly-7b93e0.netlify.app/adaptive-assessments"
        echo ""
        echo "Admin:"
        echo "  https://animated-jelly-7b93e0.netlify.app/admin/questions"
        echo "  https://animated-jelly-7b93e0.netlify.app/admin/assessments"
        echo "  https://animated-jelly-7b93e0.netlify.app/admin/analytics"
        echo ""
        echo "Student:"
        echo "  https://animated-jelly-7b93e0.netlify.app/student/dashboard"
        echo "  https://animated-jelly-7b93e0.netlify.app/student/assessment/session-1"
        echo "  https://animated-jelly-7b93e0.netlify.app/student/results/session-1"
        echo ""
        echo "=========================================="
        echo "📊 Check deployment status:"
        echo "  https://app.netlify.com/sites/animated-jelly-7b93e0/deploys"
        echo "=========================================="
    else
        echo ""
        echo "=========================================="
        echo "❌ Push failed!"
        echo "=========================================="
        echo ""
        echo "This is likely an authentication issue."
        echo ""
        echo "🔧 Solutions:"
        echo ""
        echo "1. Use GitHub Desktop (EASIEST):"
        echo "   - Download: https://desktop.github.com/"
        echo "   - Open the project"
        echo "   - Click 'Push origin'"
        echo ""
        echo "2. Create a Personal Access Token:"
        echo "   - Go to: https://github.com/settings/tokens"
        echo "   - Generate new token with 'repo' scope"
        echo "   - Run: git push https://TOKEN@github.com/designwithnarendra/zuvy-nexus-admin.git main"
        echo ""
        echo "3. Check repository access:"
        echo "   - Visit: https://github.com/designwithnarendra/zuvy-nexus-admin"
        echo "   - Verify you have write permissions"
        echo ""
        echo "=========================================="
        echo "📖 See PUSH_TO_NETLIFY.md for detailed instructions"
        echo "=========================================="
    fi
else
    echo ""
    echo "Push cancelled."
    echo ""
fi

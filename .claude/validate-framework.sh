#!/bin/bash

# Claude Code Framework Validation Hook
echo "🔍 MANDATORY FRAMEWORK CHECK:"
echo "================================"

# Check if CLAUDE.md exists
if [ ! -f "CLAUDE.md" ]; then
    echo "❌ ERROR: CLAUDE.md not found!"
    exit 1
fi

# Display the framework requirements
echo "📋 Required Framework: EXPLORE → PLAN → IMPLEMENT → TEST -> VERIFY"
echo ""

# Show key directives
echo "🎯 Key Directives:"
echo "- Read 2000+ lines for full context"
echo "- Single module focus"
echo "- Create todo lists with checkboxes"
echo "- Table-driven tests"
echo "- Never stop mid-task"
echo ""

# Display CLAUDE.md content
echo "📖 Reading CLAUDE.md..."
echo "========================"
cat CLAUDE.md
echo ""
echo "✅ Framework loaded. AI must follow this structure!"
echo "🚀 Proceeding with development task..."
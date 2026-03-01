#!/bin/bash

echo "🚀 منصة ذكاء المبيعات - البدء السريع"
echo "B2B Sales Intelligence Platform - Quick Start"
echo "=============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js غير مثبت. يرجى تثبيت Node.js 18+"
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

echo "✅ Node.js مثبت: $(node --version)"
echo ""

# Install dependencies
echo "📦 تثبيت المتطلبات..."
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ تم تثبيت المتطلبات بنجاح!"
echo "✅ Dependencies installed successfully!"
echo ""

# Start development server
echo "🎯 بدء خادم التطوير..."
echo "🎯 Starting development server..."
echo ""
echo "الرابط المحلي: http://localhost:5173"
echo "Local URL: http://localhost:5173"
echo ""
echo "اضغط Ctrl+C للإيقاف"
echo "Press Ctrl+C to stop"
echo ""

npm run dev

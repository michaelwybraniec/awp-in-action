#!/usr/bin/env node

// Build Analysis Script for Self-Optimizing Frontend App
// This script analyzes the production build and provides detailed insights

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
}

// Helper functions
const log = (message, color = colors.reset) => {
  console.log(`${color}${message}${colors.reset}`)
}

const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const formatPercentage = (value, total) => {
  return ((value / total) * 100).toFixed(2) + '%'
}

// File type detection
const getFileType = (filename) => {
  const ext = path.extname(filename).toLowerCase()
  const types = {
    '.html': 'HTML',
    '.js': 'JavaScript',
    '.css': 'CSS',
    '.png': 'Image (PNG)',
    '.jpg': 'Image (JPEG)',
    '.jpeg': 'Image (JPEG)',
    '.gif': 'Image (GIF)',
    '.svg': 'Image (SVG)',
    '.woff': 'Font (WOFF)',
    '.woff2': 'Font (WOFF2)',
    '.ttf': 'Font (TTF)',
    '.eot': 'Font (EOT)',
    '.json': 'JSON',
    '.xml': 'XML',
    '.txt': 'Text',
    '.ico': 'Icon',
    '.webp': 'Image (WebP)',
    '.avif': 'Image (AVIF)'
  }
  return types[ext] || 'Other'
}

// Recursively get all files in a directory
const getAllFiles = (dir, fileList = []) => {
  const files = fs.readdirSync(dir)
  
  files.forEach(file => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)
    
    if (stat.isDirectory()) {
      getAllFiles(filePath, fileList)
    } else {
      fileList.push(filePath)
    }
  })
  
  return fileList
}

// Analyze build directory
const analyzeBuild = (buildDir) => {
  if (!fs.existsSync(buildDir)) {
    log(`❌ Build directory '${buildDir}' not found!`, colors.red)
    process.exit(1)
  }

  log(`\n🔍 Analyzing build directory: ${buildDir}`, colors.cyan)
  log('=' * 60, colors.blue)

  const files = getAllFiles(buildDir)
  const analysis = {
    totalFiles: files.length,
    totalSize: 0,
    fileTypes: {},
    largestFiles: [],
    directories: {},
    recommendations: []
  }

  // Analyze each file
  files.forEach(filePath => {
    const relativePath = path.relative(buildDir, filePath)
    const stat = fs.statSync(filePath)
    const size = stat.size
    const fileType = getFileType(filePath)
    
    analysis.totalSize += size
    
    // Track file types
    if (!analysis.fileTypes[fileType]) {
      analysis.fileTypes[fileType] = { count: 0, size: 0 }
    }
    analysis.fileTypes[fileType].count++
    analysis.fileTypes[fileType].size += size
    
    // Track largest files
    analysis.largestFiles.push({
      path: relativePath,
      size: size,
      type: fileType
    })
    
    // Track directories
    const dir = path.dirname(relativePath)
    if (dir !== '.') {
      if (!analysis.directories[dir]) {
        analysis.directories[dir] = { count: 0, size: 0 }
      }
      analysis.directories[dir].count++
      analysis.directories[dir].size += size
    }
  })

  // Sort largest files
  analysis.largestFiles.sort((a, b) => b.size - a.size)

  // Generate recommendations
  generateRecommendations(analysis)

  return analysis
}

// Generate optimization recommendations
const generateRecommendations = (analysis) => {
  const { totalSize, fileTypes, largestFiles } = analysis

  // Size-based recommendations
  if (totalSize > 5 * 1024 * 1024) { // 5MB
    analysis.recommendations.push({
      type: 'warning',
      message: 'Build size is large (>5MB). Consider code splitting and lazy loading.'
    })
  }

  // JavaScript recommendations
  if (fileTypes['JavaScript'] && fileTypes['JavaScript'].size > 1024 * 1024) { // 1MB
    analysis.recommendations.push({
      type: 'warning',
      message: 'JavaScript bundle is large (>1MB). Consider splitting into smaller chunks.'
    })
  }

  // CSS recommendations
  if (fileTypes['CSS'] && fileTypes['CSS'].size > 200 * 1024) { // 200KB
    analysis.recommendations.push({
      type: 'warning',
      message: 'CSS bundle is large (>200KB). Consider purging unused styles.'
    })
  }

  // Image recommendations
  const imageTypes = ['Image (PNG)', 'Image (JPEG)', 'Image (GIF)', 'Image (SVG)']
  const totalImageSize = imageTypes.reduce((sum, type) => {
    return sum + (fileTypes[type] ? fileTypes[type].size : 0)
  }, 0)

  if (totalImageSize > 2 * 1024 * 1024) { // 2MB
    analysis.recommendations.push({
      type: 'warning',
      message: 'Images are large (>2MB). Consider optimization and modern formats (WebP, AVIF).'
    })
  }

  // Font recommendations
  if (fileTypes['Font (WOFF)'] || fileTypes['Font (WOFF2)'] || fileTypes['Font (TTF)']) {
    const totalFontSize = (fileTypes['Font (WOFF)']?.size || 0) + 
                         (fileTypes['Font (WOFF2)']?.size || 0) + 
                         (fileTypes['Font (TTF)']?.size || 0)
    
    if (totalFontSize > 500 * 1024) { // 500KB
      analysis.recommendations.push({
        type: 'warning',
        message: 'Fonts are large (>500KB). Consider font subsetting and WOFF2 format.'
      })
    }
  }

  // File count recommendations
  if (analysis.totalFiles > 100) {
    analysis.recommendations.push({
      type: 'info',
      message: 'High file count (>100). Consider bundling and optimization.'
    })
  }

  // Positive recommendations
  if (totalSize < 1024 * 1024) { // 1MB
    analysis.recommendations.push({
      type: 'success',
      message: 'Excellent! Build size is under 1MB.'
    })
  }

  if (fileTypes['Image (WebP)'] || fileTypes['Image (AVIF)']) {
    analysis.recommendations.push({
      type: 'success',
      message: 'Great! Using modern image formats (WebP/AVIF).'
    })
  }
}

// Display analysis results
const displayAnalysis = (analysis) => {
  const { totalFiles, totalSize, fileTypes, largestFiles, directories, recommendations } = analysis

  // Summary
  log(`\n📊 Build Analysis Summary`, colors.bright)
  log('=' * 40, colors.blue)
  log(`Total Files: ${totalFiles}`, colors.green)
  log(`Total Size: ${formatBytes(totalSize)}`, colors.green)

  // File types breakdown
  log(`\n📁 File Types Breakdown`, colors.bright)
  log('=' * 30, colors.blue)
  
  const sortedTypes = Object.entries(fileTypes)
    .sort(([,a], [,b]) => b.size - a.size)
  
  sortedTypes.forEach(([type, data]) => {
    const percentage = formatPercentage(data.size, totalSize)
    log(`${type.padEnd(20)} ${data.count.toString().padStart(3)} files  ${formatBytes(data.size).padStart(10)} (${percentage})`, colors.cyan)
  })

  // Largest files
  log(`\n🔝 Largest Files (Top 10)`, colors.bright)
  log('=' * 30, colors.blue)
  
  largestFiles.slice(0, 10).forEach((file, index) => {
    const percentage = formatPercentage(file.size, totalSize)
    log(`${(index + 1).toString().padStart(2)}. ${file.path.padEnd(40)} ${formatBytes(file.size).padStart(10)} (${percentage})`, colors.yellow)
  })

  // Directory breakdown
  if (Object.keys(directories).length > 0) {
    log(`\n📂 Directory Breakdown`, colors.bright)
    log('=' * 25, colors.blue)
    
    const sortedDirs = Object.entries(directories)
      .sort(([,a], [,b]) => b.size - a.size)
    
    sortedDirs.forEach(([dir, data]) => {
      const percentage = formatPercentage(data.size, totalSize)
      log(`${dir.padEnd(30)} ${data.count.toString().padStart(3)} files  ${formatBytes(data.size).padStart(10)} (${percentage})`, colors.magenta)
    })
  }

  // Recommendations
  log(`\n💡 Recommendations`, colors.bright)
  log('=' * 20, colors.blue)
  
  if (recommendations.length === 0) {
    log('✅ No specific recommendations. Build looks good!', colors.green)
  } else {
    recommendations.forEach(rec => {
      const icon = rec.type === 'success' ? '✅' : rec.type === 'warning' ? '⚠️' : 'ℹ️'
      const color = rec.type === 'success' ? colors.green : rec.type === 'warning' ? colors.yellow : colors.blue
      log(`${icon} ${rec.message}`, color)
    })
  }

  // Performance insights
  log(`\n⚡ Performance Insights`, colors.bright)
  log('=' * 25, colors.blue)
  
  const jsSize = fileTypes['JavaScript']?.size || 0
  const cssSize = fileTypes['CSS']?.size || 0
  const imageSize = (fileTypes['Image (PNG)']?.size || 0) + 
                   (fileTypes['Image (JPEG)']?.size || 0) + 
                   (fileTypes['Image (GIF)']?.size || 0) + 
                   (fileTypes['Image (SVG)']?.size || 0)
  
  log(`JavaScript: ${formatBytes(jsSize)} (${formatPercentage(jsSize, totalSize)})`, colors.cyan)
  log(`CSS: ${formatBytes(cssSize)} (${formatPercentage(cssSize, totalSize)})`, colors.cyan)
  log(`Images: ${formatBytes(imageSize)} (${formatPercentage(imageSize, totalSize)})`, colors.cyan)
  
  // Performance score
  let score = 100
  if (totalSize > 5 * 1024 * 1024) score -= 20
  if (jsSize > 1024 * 1024) score -= 15
  if (cssSize > 200 * 1024) score -= 10
  if (imageSize > 2 * 1024 * 1024) score -= 15
  if (analysis.totalFiles > 100) score -= 10
  
  const scoreColor = score >= 80 ? colors.green : score >= 60 ? colors.yellow : colors.red
  log(`\n🎯 Performance Score: ${score}/100`, scoreColor)
}

// Main execution
const main = () => {
  const buildDir = process.argv[2] || 'dist'
  
  try {
    const analysis = analyzeBuild(buildDir)
    displayAnalysis(analysis)
    
    // Save analysis to file
    const analysisFile = path.join(buildDir, 'build-analysis.json')
    fs.writeFileSync(analysisFile, JSON.stringify(analysis, null, 2))
    log(`\n💾 Analysis saved to: ${analysisFile}`, colors.green)
    
  } catch (error) {
    log(`❌ Error analyzing build: ${error.message}`, colors.red)
    process.exit(1)
  }
}

// Run the analysis
main()

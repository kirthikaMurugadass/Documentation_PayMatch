import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

/**
 * API route to serve translation JSON files
 * Handles paths like: /api/translations/overview/getting-started/en.json
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const resolvedParams = await params
    const filePath = resolvedParams.path
    
    if (!filePath || filePath.length === 0) {
      return NextResponse.json(
        { error: 'Invalid path' },
        { status: 400 }
      )
    }
    
    // Last segment is the language file (e.g., "en.json")
    const languageFile = filePath[filePath.length - 1]
    const language = languageFile?.replace('.json', '')
    const translationPath = filePath.slice(0, -1).join('/')
    
    // Construct the file path
    const fullPath = path.join(
      process.cwd(),
      'message',
      translationPath,
      `${language}.json`
    )
    
    // Check if file exists
    if (!fs.existsSync(fullPath)) {
      return NextResponse.json(
        { error: 'Translation file not found' },
        { status: 404 }
      )
    }
    
    // Read and return the JSON file
    const fileContent = fs.readFileSync(fullPath, 'utf-8')
    const json = JSON.parse(fileContent)
    
    return NextResponse.json(json, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
      },
    })
  } catch (error) {
    console.error('Error loading translation:', error)
    return NextResponse.json(
      { error: 'Failed to load translation' },
      { status: 500 }
    )
  }
}

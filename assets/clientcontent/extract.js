const fs = require('fs');
const execSync = require('child_process').execSync;

try {
  fs.copyFileSync('assets/clientcontent/Accolliance_Website_Content_Final (1).docx', 'assets/clientcontent/temp.zip');
  execSync('powershell -Command "Expand-Archive -Path \'assets/clientcontent/temp.zip\' -DestinationPath \'assets/clientcontent/doc_temp\' -Force"');
  const xml = fs.readFileSync('assets/clientcontent/doc_temp/word/document.xml', 'utf8');
  
  // Extract paragraphs with proper line breaks
  const text = xml
    .replace(/<\/w:p>/g, '\n')
    .replace(/<w:tab\/>/g, '\t')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

  fs.writeFileSync('assets/clientcontent/extracted_text.txt', text, 'utf8');
  console.log('Successfully extracted text to assets/clientcontent/extracted_text.txt');
} catch (e) {
  console.error('Error:', e);
}


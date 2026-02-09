$mdPath = "d:\One Drive\OneDrive - Amrita Vishwa Vidyapeetham\Desktop\lab_eval1-main\lab_evaluation_report.md"
$docxPath = "d:\One Drive\OneDrive - Amrita Vishwa Vidyapeetham\Desktop\lab_eval1-main\lab_evaluation_report.docx"

try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    
    $doc = $word.Documents.Add()
    $selection = $word.Selection
    
    $content = Get-Content -Path $mdPath -Raw
    
    # Simple formatting: Replace markdown headers with bold/larger text logic could be added here
    # For now, just dumping the text content.
    $selection.TypeText($content)
    
    $doc.SaveAs([ref]$docxPath)
    $doc.Close()
    
    $word.Quit()
    
    Write-Host "Successfully created Word document at $docxPath"
} catch {
    Write-Error "Failed to create Word document: $_"
    if ($word) { $word.Quit() }
}

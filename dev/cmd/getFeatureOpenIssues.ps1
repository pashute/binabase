param(
    [Parameter(Mandatory=$true)]
    [string]$IterationName
)

# Get all open issues with this iteration/feature in title or labels
$issues = gh issue list --repo pashute/binabase --search "$IterationName" --json number,title,state,labels

Write-Output $issues | ConvertFrom-Json | ForEach-Object {
    [PSCustomObject]@{
        Number = $_.number
        Title = $_.title
        State = $_.state
        Labels = ($_.labels | ForEach-Object { $_.name }) -join ", "
    }
}

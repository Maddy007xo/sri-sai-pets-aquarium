# Runs a command while asking Windows not to go to sleep (long test and
# Lighthouse runs were being cut off by sleep: ERR_NETWORK_IO_SUSPENDED).
# The request only lasts while this process runs; no power settings change.
#   powershell -ExecutionPolicy Bypass -File scripts/keep-awake.ps1 npx playwright test
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Command)

Add-Type -Namespace Win32 -Name Power -MemberDefinition @'
[System.Runtime.InteropServices.DllImport("kernel32.dll")]
public static extern uint SetThreadExecutionState(uint esFlags);
'@
$ES_CONTINUOUS = [uint32]"0x80000000"
$ES_SYSTEM_REQUIRED = [uint32]"0x00000001"
[void][Win32.Power]::SetThreadExecutionState($ES_CONTINUOUS -bor $ES_SYSTEM_REQUIRED)
try {
  & $Command[0] $Command[1..($Command.Length - 1)]
  $code = $LASTEXITCODE
} finally {
  [void][Win32.Power]::SetThreadExecutionState($ES_CONTINUOUS)
}
exit $code

# Reviews and phone preview

Seven customer reviews copied verbatim from the production project's shared/customer-reviews.ts, with its existing names, roles, source labels and six available photos. No rating or verification badge has been invented. Quotes remain fully readable in a swipeable, keyboard-accessible row with previous/next controls.

Phone link for the current Wi-Fi connection: http://10.16.37.153:5205/
Keep this computer awake and connected to the same Wi-Fi as the phone. This is a UI-only prototype, not a production server.

To restart the Wi-Fi preview later, run npm run dev:phone from this folder. It detects the current Wi-Fi IPv4 address and prints the new link.

The LAN server exposes only root HTML/CSS/JS and public assets. Server files, QA/backups, dotfiles and configuration paths are blocked. HTTP checks: landing/reviews script/photo returned 200; server code and QA file returned 403.

The initial firewall change required administrator access. Windows administrator approval was subsequently granted and the rule PrezloUI-LAN-5205 is now enabled: inbound TCP 5205, local address 10.16.37.153, local subnet only, scoped to Node. The preview returned HTTP 200 after enabling the rule. Phone confirmation is still pending. Equivalent rule command:

New-NetFirewallRule -DisplayName 'Prezlo UI phone preview 5205' -Direction Inbound -Action Allow -Protocol TCP -LocalPort 5205 -LocalAddress 10.16.37.153 -RemoteAddress LocalSubnet -Program (Get-Command node).Source -Profile Any

Remove that rule when no longer needed:
Remove-NetFirewallRule -DisplayName 'Prezlo UI phone preview 5205'

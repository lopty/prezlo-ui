import os from 'node:os';
const interfaces=os.networkInterfaces();
const wifi=Object.entries(interfaces).filter(([name])=>/wi-?fi|wireless/i.test(name)).flatMap(([,items])=>items||[]).find(i=>i.family==='IPv4'&&!i.internal);
if(!wifi)throw new Error('No active Wi-Fi IPv4 address found. Connect this computer to Wi-Fi first.');
process.env.PREZLO_UI_HOST=wifi.address;
process.env.PREZLO_UI_PORT='5205';
await import('./serve.mjs');

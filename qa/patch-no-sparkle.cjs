// Removes the sparkle shape everywhere: the agent shows the Prezlo mark, and the remaining "spark" uses get a plain target icon.
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(dir, f), "utf8"), write = (f, t) => fs.writeFileSync(path.join(dir, f), t);

let app = read("app.js");
const spark = `spark:'<path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>'`;
if (!app.includes(spark)) throw new Error("spark icon not found");
app = app.replace(spark, `spark:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/>'`);
write("app.js", app);

let exp = read("experience.js");
const before = (exp.match(/icon\('spark'\)/g) || []).length;
exp = exp.replace(/(agent-monogram">|agent-welcome-symbol">|agent-chat-bar"><span>)'\+icon\('spark'\)/g, "$1'+agentMark()");
exp += `\nfunction agentMark(){return '<img class="agent-mark" src="assets/mark.svg" alt="" width="18" height="18">'}\n`;
write("experience.js", exp);
console.log("experience.js spark uses:", before, "->", (exp.match(/icon\('spark'\)/g) || []).length, "left as target icon");

let land = read("landing.js");
land = land.replace('<span>✦</span> What would you like', '<img class="v-composer-mark" src="assets/mark.svg" alt="" width="14" height="14"> What would you like');
write("landing.js", land);

let css = read("experience.css");
if (!css.includes(".agent-mark{")) css += "\n.agent-mark{display:block;width:18px;height:18px;object-fit:contain}.agent-welcome-symbol .agent-mark{width:28px;height:28px}.v-composer-mark{display:inline-block;vertical-align:-2px;margin-right:4px}\n";
write("experience.css", css);
console.log("done");

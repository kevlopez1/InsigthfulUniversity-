import { type NextRequest, NextResponse } from "next/server"

const TELEGRAM_BOT_TOKEN = "8235486811:AAEdwCUOiClRgLB0tV2g-VsPbSleSQ40Ouw"

async function getTelegramChatId(): Promise<string | null> {
  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`)
    const data = await response.json()

    if (data.ok && data.result?.length > 0) {
      const lastUpdate = data.result[data.result.length - 1]
      return (lastUpdate.message?.chat?.id || lastUpdate.channel_post?.chat?.id)?.toString() || null
    }
  } catch (e) {
    console.error("[v0] Error getting Telegram chat ID:", e)
  }
  return null
}

async function sendToTelegram(message: string): Promise<boolean> {
  const chatId = await getTelegramChatId()
  if (!chatId) {
    console.log("[v0] No chat ID found for Telegram")
    return false
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    })
    const result = await response.json()
    console.log("[v0] Telegram response:", result.ok ? "success" : result.description)
    return result.ok
  } catch (e) {
    console.error("[v0] Telegram send error:", e)
    return false
  }
}

async function sendToGoogleSheets(data: Record<string, string>): Promise<boolean> {
  const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL
  if (!googleScriptUrl) {
    console.log("[v0] GOOGLE_SCRIPT_URL not configured")
    return false
  }

  try {
    const response = await fetch(googleScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    console.log("[v0] Google Sheets response status:", response.status)
    return response.ok
  } catch (e) {
    console.error("[v0] Google Sheets error:", e)
    return false
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const { nombre, email, whatsapp, ambicion, mensaje } = data
    const fecha = new Date().toLocaleString("es-ES", { timeZone: "America/La_Paz" })

    // Formato mensaje Telegram
    const telegramMessage = `
🎓 <b>NUEVA SOLICITUD H-OS</b>
━━━━━━━━━━━━━━━━━━
👤 <b>Nombre:</b> ${nombre}
📧 <b>Email:</b> ${email}
📱 <b>WhatsApp:</b> ${whatsapp}
🎯 <b>Ambición:</b> ${ambicion}
💬 <b>Mensaje:</b> ${mensaje || "Sin mensaje"}
━━━━━━━━━━━━━━━━━━
📅 ${fecha}
    `.trim()

    // Enviar en paralelo
    const [telegramSent, sheetsSent] = await Promise.all([
      sendToTelegram(telegramMessage),
      sendToGoogleSheets({ fecha, nombre, email, whatsapp, ambicion, mensaje: mensaje || "" }),
    ])

    console.log("[v0] Results - Telegram:", telegramSent, "Sheets:", sheetsSent)

    return NextResponse.json({
      success: true,
      message: "Solicitud procesada",
      sent: { telegram: telegramSent, sheets: sheetsSent },
      communities: {
        discord: "https://discord.gg/aW9rry2GD",
        telegram: "https://t.me/+amtyHolt2TJjMWZh",
        whatsapp: "https://chat.whatsapp.com/C07UTgiKwseARrmB3yHMmo",
      },
    })
  } catch (error) {
    console.error("[v0] Submit form error:", error)
    return NextResponse.json({ success: false, message: "Error al procesar" }, { status: 500 })
  }
}

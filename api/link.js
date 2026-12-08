
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { phone, idToken } = req.body || {};

    if (!phone || !idToken) {
      return res.status(400).json({
        success: false,
        message: "กรุณากรอกเบอร์โทรศัพท์และเชื่อมต่อ LINE"
      });
    }

    const channelId = process.env.LINE_LOGIN_CHANNEL_ID;
    const gasUrl = process.env.GAS_WEB_APP_URL;
    const gasSecret = process.env.GAS_INTERNAL_SECRET;

    if (!channelId || !gasUrl || !gasSecret) {
      throw new Error("Server environment is incomplete");
    }

    // ตรวจสอบ LINE ID Token
    const verifyResponse = await fetch(
      "https://api.line.me/oauth2/v2.1/verify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          id_token: String(idToken),
          client_id: channelId
        })
      }
    );

    const verified = await verifyResponse.json();

    if (!verifyResponse.ok || !verified.sub) {
      return res.status(401).json({
        success: false,
        message: "ไม่สามารถยืนยันบัญชี LINE ได้"
      });
    }

    // ส่งข้อมูลไป Google Apps Script
    const gasResponse = await fetch(gasUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "linkAccount",
        secret: gasSecret,
        phone: String(phone),
        lineUserId: verified.sub,
        idToken: String(idToken)
      })
    });

    const result = await gasResponse.json();

    return res
      .status(gasResponse.ok && result.success !== false ? 200 : 400)
      .json(result);

  } catch (error) {
    console.error("LINE linking error:", error);

    return res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการเชื่อมต่อ LINE"
    });
  }
}


export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { password } = req.body || {};

    if (!password) {
      return res.status(400).json({
        success: false,
        message: "กรุณากรอกรหัสผ่าน"
      });
    }

    const gasUrl = process.env.GAS_WEB_APP_URL;

    if (!gasUrl) {
      throw new Error("Missing GAS_WEB_APP_URL");
    }

    const response = await fetch(gasUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "adminLogin",
        password: String(password)
      })
    });

    const result = await response.json();

    return res.status(result.success ? 200 : 401).json(result);

  } catch (error) {
    console.error("Admin login error:", error);

    return res.status(500).json({
      success: false,
      message: "ไม่สามารถเข้าสู่ระบบได้"
    });
  }
}

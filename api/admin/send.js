
import { callGas } from "../_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { token, orderIds, message } = req.body || {};

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "กรุณาเข้าสู่ระบบแอดมินก่อน"
      });
    }

    if (!Array.isArray(orderIds) || orderIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "กรุณาเลือกออเดอร์ที่ต้องการแจ้งเตือน"
      });
    }

    if (!message || !String(message).trim()) {
      return res.status(400).json({
        success: false,
        message: "กรุณากรอกข้อความแจ้งเตือน"
      });
    }

    const result = await callGas("adminSend", {
      token: String(token),
      orderIds: orderIds.map(String),
      message: String(message).trim()
    });

    return res.status(200).json(result);

  } catch (error) {
    console.error("Admin LINE send error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "ไม่สามารถส่งข้อความ LINE ได้"
    });
  }
}

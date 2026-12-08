
import { callGas } from "../_lib.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  try {
    const { token } = req.body || {};

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "กรุณาเข้าสู่ระบบแอดมินก่อน"
      });
    }

    const result = await callGas("adminListOrders", {
      token: String(token)
    });

    return res.status(200).json(result);

  } catch (error) {
    console.error("Admin orders error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "ไม่สามารถโหลดรายการออเดอร์ได้"
    });
  }
}

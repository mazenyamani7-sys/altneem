import formidable from "formidable";
import fs from "fs";
import path from "path";

export const config = {
  api: {
    bodyParser: false,
  },
};

// ✅ الإعدادات الأمنية
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "application/pdf",
];

export default function handler(req, res) {
  const uploadDir = path.join(process.cwd(), "public/uploads");

  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = formidable({
    uploadDir,
    keepExtensions: true,

    maxFileSize: MAX_FILE_SIZE,

    filename: (name, ext, part) => {
      const timestamp = Date.now();
      return `${timestamp}_${part.originalFilename}`;
    },

    filter: function ({ mimetype }) {
      // ✅ السماح فقط بالأنواع المحددة
      return ALLOWED_MIME_TYPES.includes(mimetype);
    },
  });

  form.parse(req, (err, fields, files) => {
    // ❌ خطأ عام
    if (err) {
      return res.status(400).json({
        error: "فشل رفع الملف (نوع أو حجم غير مسموح)",
      });
    }

    const file = files.file;

    // ❌ لا يوجد ملف
    if (!file) {
      return res.status(400).json({
        error: "لم يتم اختيار ملف",
      });
    }

    // ✅ التحقق النهائي من النوع
    if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      fs.unlinkSync(file.filepath);
      return res.status(400).json({
        error: "نوع الملف غير مسموح",
      });
    }

    // ✅ التحقق من الحجم
    if (file.size > MAX_FILE_SIZE) {
      fs.unlinkSync(file.filepath);
      return res.status(400).json({
        error: "حجم الملف أكبر من المسموح (5MB)",
      });
    }

    // ✅ نجاح
    const fileName = path.basename(file.filepath);

    return res.status(200).json({
      filename: fileName,
      url: `/uploads/${fileName}`,
    });
  });
}
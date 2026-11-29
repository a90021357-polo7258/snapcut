/**
 * 서버 임시 결과 파일 보관 기간(약 1시간) 및 만료 안내 다국어 사전 (21개 언어)
 */
export interface RetentionNoticeCopy {
  autoDeleteHint: string;
  expiredMessage: string;
  backToTool: string;
}

const RETENTION_NOTICE_DICT: Record<string, RetentionNoticeCopy> = {
  ko: {
    autoDeleteHint: "결과 파일은 약 1시간 보관된 후 순차적으로 자동 삭제됩니다.",
    expiredMessage: "파일이 없거나 보관 기간(약 1시간)이 지났습니다. 다시 변환해 주세요.",
    backToTool: "도구 페이지로 돌아가기",
  },
  en: {
    autoDeleteHint: "Output files are stored for about 1 hour and then automatically deleted sequentially.",
    expiredMessage: "The file does not exist or has expired after the retention period (about 1 hour). Please convert it again.",
    backToTool: "Back to tool page",
  },
  ja: {
    autoDeleteHint: "結果ファイルは約1時間保管された後、順次自動削除されます。",
    expiredMessage: "ファイルが存在しないか、保管期間（約1時間）を過ぎました。もう一度変換してください。",
    backToTool: "ツールページに戻る",
  },
  "zh-CN": {
    autoDeleteHint: "结果文件将在保留约1小时后按序自动删除。",
    expiredMessage: "文件不存在或已超过保留期限（约1小时），请重新转换。",
    backToTool: "返回工具页面",
  },
  "zh-TW": {
    autoDeleteHint: "結果檔案將於保留約1小時後依序自動刪除。",
    expiredMessage: "檔案不存在或已超過保留期限（約1小時），請重新轉換。",
    backToTool: "返回工具頁面",
  },
  es: {
    autoDeleteHint: "Los archivos de salida se eliminan automáticamente después de aproximadamente 1 hora.",
    expiredMessage: "El archivo se eliminó tras finalizar el período de retención (aprox. 1 hora). Vuelve a convertirlo.",
    backToTool: "Volver a la herramienta",
  },
  fr: {
    autoDeleteHint: "Les fichiers générés sont automatiquement supprimés après environ 1 heure.",
    expiredMessage: "Ce fichier a été supprimé après la durée de conservation (environ 1 heure). Veuillez le convertir à nouveau.",
    backToTool: "Retourner à l'outil",
  },
  de: {
    autoDeleteHint: "Ergebnisdateien werden nach etwa 1 Stunde automatisch gelöscht.",
    expiredMessage: "Die Datei wurde nach Ablauf der Aufbewahrungsfrist (ca. 1 Stunde) gelöscht. Bitte konvertieren Sie sie erneut.",
    backToTool: "Zurück zum Tool",
  },
  "pt-BR": {
    autoDeleteHint: "Os arquivos de saída são excluídos automaticamente após cerca de 1 hora.",
    expiredMessage: "O arquivo foi excluído após o período de retenção (cerca de 1 hora). Converta novamente.",
    backToTool: "Voltar para a ferramenta",
  },
  it: {
    autoDeleteHint: "I file di output vengono eliminati automaticamente dopo circa 1 ora.",
    expiredMessage: "Il file è stato eliminato al termine del periodo di conservazione (circa 1 ora). Convertilo di nuovo.",
    backToTool: "Torna allo strumento",
  },
  nl: {
    autoDeleteHint: "Uitvoerbestanden worden na ongeveer 1 uur automatisch verwijderd.",
    expiredMessage: "Het bestand is na de bewaartermijn (ongeveer 1 uur) verwijderd. Converteer het opnieuw.",
    backToTool: "Terug naar de tool",
  },
  ru: {
    autoDeleteHint: "Готовые файлы автоматически удаляются примерно через 1 час.",
    expiredMessage: "Файл был удалён по истечении срока хранения (около 1 часа). Пожалуйста, выполните конвертацию снова.",
    backToTool: "Вернуться к инструменту",
  },
  pl: {
    autoDeleteHint: "Pliki wynikowe są automatycznie usuwane po około 1 godzinie.",
    expiredMessage: "Plik został usunięty po upływie okresu przechowywania (ok. 1 godziny). Przekonwertuj go ponownie.",
    backToTool: "Wróć do narzędzia",
  },
  sv: {
    autoDeleteHint: "Resultatfiler tas bort automatiskt efter cirka 1 timme.",
    expiredMessage: "Filen har tagits bort efter lagringstiden (cirka 1 timme). Konvertera den igen.",
    backToTool: "Tillbaka till verktyget",
  },
  tr: {
    autoDeleteHint: "Çıktı dosyaları yaklaşık 1 saat sonra otomatik olarak silinir.",
    expiredMessage: "Dosya saklama süresi (yaklaşık 1 saat) dolduğu için silindi. Lütfen tekrar dönüştürün.",
    backToTool: "Araç sayfasına dön",
  },
  uk: {
    autoDeleteHint: "Вихідні файли автоматично видаляються приблизно через 1 годину.",
    expiredMessage: "Файл було видалено після завершення терміну зберігання (близько 1 години). Будь ласка, конвертуйте ще раз.",
    backToTool: "Повернутися до інструмента",
  },
  vi: {
    autoDeleteHint: "Tệp kết quả sẽ tự động bị xóa sau khoảng 1 giờ.",
    expiredMessage: "Tệp đã bị xóa sau thời gian lưu trữ (khoảng 1 giờ). Vui lòng chuyển đổi lại.",
    backToTool: "Quay lại trang công cụ",
  },
  id: {
    autoDeleteHint: "File hasil akan dihapus otomatis setelah sekitar 1 jam.",
    expiredMessage: "File telah dihapus setelah masa penyimpanan (sekitar 1 jam) berakhir. Silakan konversi ulang.",
    backToTool: "Kembali ke halaman alat",
  },
  th: {
    autoDeleteHint: "ไฟล์ผลลัพธ์จะถูกลบโดยอัตโนมัติหลังจากประมาณ 1 ชั่วโมง",
    expiredMessage: "ไฟล์ถูกลบเนื่องจากครบกำหนดระยะเวลาเก็บรักษา (ประมาณ 1 ชั่วโมง) กรุณาแปลงไฟล์ใหม่อีกครั้ง",
    backToTool: "กลับไปที่หน้าเครื่องมือ",
  },
  ar: {
    autoDeleteHint: "يتم حذف ملفات النتائج تلقائيًا بعد حوالي ساعة واحدة.",
    expiredMessage: "تم حذف الملف بعد انتهاء مدة الاحتفاظ (حوالي ساعة واحدة). يرجى التحويل مرة أخرى.",
    backToTool: "العودة إلى صفحة الأداة",
  },
  hi: {
    autoDeleteHint: "परिणाम फ़ाइलें लगभग 1 घंटे बाद स्वचालित रूप से हटा दी जाती हैं।",
    expiredMessage: "सहेजने की अवधि (लगभग 1 घंटे) पूरी होने के बाद फ़ाइल हटा दी गई है। कृपया फिर से कन्वर्ट करें।",
    backToTool: "टूल पेज पर वापस जाएं",
  },
};

export function getRetentionNotice(locale?: string): RetentionNoticeCopy {
  if (!locale) return RETENTION_NOTICE_DICT.en;
  if (RETENTION_NOTICE_DICT[locale]) return RETENTION_NOTICE_DICT[locale];
  const base = locale.split("-")[0];
  return RETENTION_NOTICE_DICT[base] ?? RETENTION_NOTICE_DICT.en;
}

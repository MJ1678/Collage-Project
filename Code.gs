/**
 * คอลลาจรูป — เว็บแอปทำคอลลาจรูปและใส่ข้อความ
 * โฮสต์บน Google Apps Script (Web app)
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('คอลลาจรูป')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

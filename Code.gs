/**
 * คอลลาจรูป — เว็บแอปทำคอลลาจรูปและใส่ข้อความ
 * โฮสต์บน Google Apps Script (Web app)
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('คอลลาจรูป')
    .setFaviconUrl('https://mj1678.github.io/Collage-Project/favicon.png')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

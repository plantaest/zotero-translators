{
    "translatorID": "afef444c-7164-49eb-848c-a7947d93ad23",
    "label": "Phụ nữ Việt Nam",
    "creator": "",
    "target": "^https?://phunuvietnam\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 04:46:05"
}

function detectWeb(doc, url) {
    const metaArticlePublishedTimeContent = attr(doc, 'meta[property="article:published_time"]', 'content').trim();

    if (metaArticlePublishedTimeContent) {
        return 'newspaperArticle';
    }

    return false;
}

function doWeb(doc, url) {
    const translator = Zotero.loadTranslator('web');

    // Embedded Metadata
    translator.setTranslator('951c027d-74ac-47d4-a107-9c3069ab7b48');
    translator.setDocument(doc);

    translator.setHandler('itemDone', (obj, item) => {
        item.itemType = detectWeb(doc, url);

        item.creators = [];
        const rawAuthorsText = text(doc, '.detail-author .name');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Phụ nữ Việt Nam';

        item.complete();
    });

    translator.getTranslatorObject((trans) => {
        trans.doWeb(doc, url);
    });
}

/** BEGIN TEST CASES **/
var testCases = [
    {
        "type": "web",
        "url": "https://phunuvietnam.vn/ngon-tay-dau-nhuc-vi-dung-dien-thoai-qua-nhieu-co-the-ban-bi-sumaho-yubi-20250823094007737.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Minh Tú",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "điện thoại thông minh",
                        "type": 1
                    },
                    {
                        "tag": "ngón tay",
                        "type": 1
                    },
                    {
                        "tag": "sử dụng điện thoại",
                        "type": 1
                    }
                ],
                "title": "Ngón tay đau nhức vì dùng điện thoại quá nhiều? Có thể bạn bị \"sumaho yubi\"",
                "publicationTitle": "Phụ nữ Việt Nam",
                "date": "2025-08-23",
                "url": "https://phunuvietnam.vn/ngon-tay-dau-nhuc-vi-dung-dien-thoai-qua-nhieu-co-the-ban-bi-sumaho-yubi-20250823094007737.htm",
                "abstractNote": "Hàng ngày, hàng giờ phải đối mặt với hàng loạt tin nhắn Line, video YouTube và video ngắn TikTok không chỉ làm bạn mất bình tĩnh. Việc liên tục cầm nắm, gõ phím và vuốt màn hình cũng có thể gây hại cho cơ thể bạn.",
                "language": "vi",
                "libraryCatalog": "phunuvietnam.vn",
                "shortTitle": "Ngón tay đau nhức vì dùng điện thoại quá nhiều?"   
            }
        ]
    },
    {
        "type": "web",
        "url": "https://phunuvietnam.vn/san-phu-bi-vo-thai-ngoai-tu-cung-cong-an-xa-kip-thoi-hien-mau-cuu-song-20250822181836612.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Văn Long",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "công an xã",
                        "type": 1
                    },
                    {
                        "tag": "tinh thần trách nhiệm",
                        "type": 1
                    },
                    {
                        "tag": "tỉnh quảng bình",
                        "type": 1
                    }
                ],
                "title": "Sản phụ bị vỡ thai ngoài tử cung, công an xã kịp thời hiến máu cứu sống",
                "publicationTitle": "Phụ nữ Việt Nam",
                "date": "2025-08-22",
                "url": "https://phunuvietnam.vn/san-phu-bi-vo-thai-ngoai-tu-cung-cong-an-xa-kip-thoi-hien-mau-cuu-song-20250822181836612.htm",
                "abstractNote": "Trong tình huống khẩn cấp, hai cán bộ Công an xã Minh Hóa đã kịp thời có mặt, hiến máu cứu người. Nhờ đó, chị Thảo được truyền máu kịp thời, vượt qua cơn nguy kịch và đang dần hồi phục sức khỏe.",
                "language": "vi",
                "libraryCatalog": "phunuvietnam.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://phunuvietnam.vn/lao-cong-nhan-di-tich-lich-su-cap-quoc-gia-duong-truong-son-duong-ho-chi-minh-tren-dat-lao-20250822193457052.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Xuân Tú",
                        "creatorType": "author"
                    },
                    {
                        "name": "Bá Thành",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "di tích lịch sử",
                        "type": 1
                    },
                    {
                        "tag": "đường trường sơn",
                        "type": 1
                    },
                    {
                        "tag": "đường hồ chí minh",
                        "type": 1
                    },
                    {
                        "tag": "bộ quốc phòng",
                        "type": 1
                    },
                    {
                        "tag": "quốc gia lào",
                        "type": 1
                    }
                ],
                "title": "Lào công nhận Di tích Lịch sử cấp quốc gia \"Đường Trường Sơn-Đường Hồ Chí Minh trên đất Lào\"",
                "publicationTitle": "Phụ nữ Việt Nam",
                "date": "2025-08-22",
                "url": "https://phunuvietnam.vn/lao-cong-nhan-di-tich-lich-su-cap-quoc-gia-duong-truong-son-duong-ho-chi-minh-tren-dat-lao-20250822193457052.htm",
                "abstractNote": "Việc công nhận di tích không chỉ là sự ghi nhận đối với giá trị lịch sử và sự hy sinh to lớn của các thế hệ cách mạng đi trước, mà còn là biểu tượng trường tồn của tình đoàn kết đặc biệt Việt-Lào.",
                "language": "vi",
                "libraryCatalog": "phunuvietnam.vn"
            }
        ]
    }
]
/** END TEST CASES **/

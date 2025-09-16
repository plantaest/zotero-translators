{
    "translatorID": "6746cc25-8117-4a5b-ae51-46a33982e62c",
    "label": "Phụ nữ",
    "creator": "",
    "target": "^https?://(www\\.)?phunuonline\\.com\\.vn/",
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
        const rawAuthorsText = text(doc, '.content-fck-font-size p[style*="text-align: right"] strong');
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

        item.publicationTitle = 'Phụ nữ';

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
        "url": "https://www.phunuonline.com.vn/dan-ong-chi-yeu-chu-khong-thich-cuoi--a1557929.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lan Chi",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Đàn ông chỉ yêu chứ không thích cưới?",
                "date": "2025-08-21",
                "url": "https://www.phunuonline.com.vn/dan-ong-chi-yeu-chu-khong-thich-cuoi--a1557929.html",
                "abstractNote": "Cuộc sống bây giờ vội quá, người ta cũng vội khi yêu đương, mới gặp đã đòi đi khách sạn, mới yêu đã tính chuyện chia tài sản.",
                "language": "vi",
                "libraryCatalog": "www.phunuonline.com.vn",
                "publicationTitle": "Phụ nữ"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.phunuonline.com.vn/mot-lan-tu-choi-cho-muon-tien-mat-luon-tinh-ban-a1557708.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thiên Kim",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Một lần từ chối cho mượn tiền, mất luôn tình bạn",
                "date": "2025-08-15",
                "url": "https://www.phunuonline.com.vn/mot-lan-tu-choi-cho-muon-tien-mat-luon-tinh-ban-a1557708.html",
                "abstractNote": "Hơn 5 năm quen biết nhau, lúc nào bạn cũng ngập trong khó khăn và liên tục mượn tiền Thùy.",
                "language": "vi",
                "libraryCatalog": "www.phunuonline.com.vn",
                "publicationTitle": "Phụ nữ"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.phunuonline.com.vn/phuong-sai-gon-tphcm-khong-gian-cua-bieu-tuong-kien-truc-va-lich-su-a1557169.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "An Trịnh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Hoa Nguyễn",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Phường Sài Gòn – TPHCM: Không gian của biểu tượng kiến trúc và lịch sử",
                "date": "2025-08-20",
                "url": "https://www.phunuonline.com.vn/phuong-sai-gon-tphcm-khong-gian-cua-bieu-tuong-kien-truc-va-lich-su-a1557169.html",
                "abstractNote": "Nằm ở trung tâm TPHCM, phường Sài Gòn không chỉ có những công trình kiến trúc biểu tượng hơn trăm năm tuổi, mà còn lưu giữ những trang sử hào hùng.",
                "language": "vi",
                "libraryCatalog": "www.phunuonline.com.vn",
                "publicationTitle": "Phụ nữ",
                "shortTitle": "Phường Sài Gòn – TPHCM"
            }
        ]
    }
]
/** END TEST CASES **/

{
    "translatorID": "c6ca5dbb-b584-4b91-8455-ef261254c62b",
    "label": "Văn nghệ quân đội",
    "creator": "",
    "target": "^http?://vannghequandoi\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-23 03:48:17"
}

function detectWeb(doc, url) {
    const contentType = attr(doc, 'meta[property="og:type"]', 'content');

    if (contentType === 'article') {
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
        const authorExceptions = ['PV'];
        const div = Array.from(doc.querySelectorAll('.article-detail div'))
            .find(el => el.textContent.trim() === 'VNQD');

        if (div) {
            const rawAuthorsText = text(div.previousElementSibling, 'strong');
            const rawAuthors = rawAuthorsText
                .replace(/\(.*?\)|theo|ảnh/gi, '')
                .split(/-|,|;/)
                .map(s => s.trim())
                .filter(Boolean);
            for (const rawAuthor of rawAuthors) {
                const creator = {
                    lastName: authorExceptions.includes(rawAuthor)
                        ? rawAuthor
                        : ZU.capitalizeTitle(rawAuthor, true),
                    creatorType: 'author'
                };
                item.creators.push(creator);
            }
        }

        item.date = ZU.strToISO(text(doc, '.day-info span.f12'));

        item.language = 'vi';

        item.publicationTitle = 'Văn nghệ quân đội';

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
        "url": "http://vannghequandoi.com.vn/dong-chay/giu-tron-loi-the-doc-lap-hao-khi-tu-mua-thu-lich-su_17476.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "PV",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "\"Giữ trọn lời thề độc lập\" – Lời khắc ghi trường tồn",
                "section": "Dòng chảy",
                "url": "http://vannghequandoi.com.vn/dong-chay/giu-tron-loi-the-doc-lap-hao-khi-tu-mua-thu-lich-su_17476.html",
                "abstractNote": "Triển lãm chính thức khai mạc, mở ra hành trình kí ức sống động hướng tới Kỉ niệm 80 năm Cách mạng Tháng Tám và Quốc khánh Nước Cộng hòa Xã hội Chủ...",
                "language": "vi",
                "libraryCatalog": "vannghequandoi.com.vn",
                "date": "2025-08-13",
                "publicationTitle": "Văn nghệ quân đội"
            }
        ]
    },
    {
        "type": "web",
        "url": "http://vannghequandoi.com.vn/the-gioi/kiran-desai-viet-ve-co-don-trong-the-gioi-toan-cau-hoa_17495.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngô Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Kiran Desai: Viết về cô đơn trong thế giới toàn cầu hoá",
                "section": "Thế giới",
                "url": "http://vannghequandoi.com.vn/the-gioi/kiran-desai-viet-ve-co-don-trong-the-gioi-toan-cau-hoa_17495.html",
                "abstractNote": "Kiran Desai - tác giả của The Loneliness of Sonia and Sunny vừa lọt vào danh sách đề cử giải Booker 2025",
                "language": "vi",
                "libraryCatalog": "vannghequandoi.com.vn",
                "date": "2025-08-19",
                "publicationTitle": "Văn nghệ quân đội",
                "shortTitle": "Kiran Desai"
            }
        ]
    },
    {
        "type": "web",
        "url": "http://vannghequandoi.com.vn/cua-so-van-nghe/nhung-lan-gio-tay-bac-trao-giai-lan-2_17519.html",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Quang Minh",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Cửa sổ văn nghệ",
                        "type": 1
                    }
                ],
                "title": "“Những làn gió Tây Bắc” trao giải lần 2",
                "section": "Cửa sổ văn nghệ",
                "url": "http://vannghequandoi.com.vn/cua-so-van-nghe/nhung-lan-gio-tay-bac-trao-giai-lan-2_17519.html",
                "abstractNote": "47 tác phẩm (22 bài thơ, 14 truyện ngắn, 11 bài bút ký) của 33 tác giả đã được Hội đồng Chung khảo quyết định trao giải",
                "language": "vi",
                "libraryCatalog": "vannghequandoi.com.vn",
                "date": "2025-08-22",
                "publicationTitle": "Văn nghệ quân đội"
            }
        ]
    }
]
/** END TEST CASES **/

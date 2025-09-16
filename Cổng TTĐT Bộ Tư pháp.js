{
    "translatorID": "59e629a3-9c8c-4b70-9690-c7651512f8e9",
    "label": "Cổng Thông tin điện tử Bộ Tư pháp",
    "creator": "",
    "target": "^https?://moj\\.gov\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-10 09:12:57"
}

function detectWeb(doc, url) {
    const hasArticleRelatedNode = doc.querySelector('.content-news');

    if (hasArticleRelatedNode) {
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
        const rawAuthorsText = text(doc, '.news-content div[style*="text-align:right"] strong');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|\n.+$/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        const rawDate = text(doc, '.date');
        item.date = rawDate.replace(/(\d{2})\/(\d{2})\/(\d{4})/, "$3-$2-$1");

        item.language = 'vi';

        item.publicationTitle = 'Cổng Thông tin điện tử Bộ Tư pháp';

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
        "url": "https://moj.gov.vn/qt/tintuc/Pages/hoat-dong-cua-lanh-dao-bo.aspx?ItemID=7381",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thiên Thanh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Lãnh đạo Bộ bàn giao công tác xây dựng văn bản quy phạm pháp luật",
                "url": "http://moj.gov.vn/qt/tintuc/Pages/hoat-dong-cua-lanh-dao-bo.aspx?ItemID=7381",
                "language": "vi",
                "libraryCatalog": "moj.gov.vn",
                "date": "2025-09-10",
                "publicationTitle": "Cổng Thông tin điện tử Bộ Tư pháp"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://moj.gov.vn/qt/tintuc/Pages/nghien-cuu-trao-doi.aspx?ItemID=2777",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "TS. Nguyễn Văn Cương",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Giới thiệu Luật Chính phủ điện tử của Hàn Quốc (*)",
                "url": "http://moj.gov.vn/qt/tintuc/Pages/nghien-cuu-trao-doi.aspx?ItemID=2777",
                "language": "vi",
                "libraryCatalog": "moj.gov.vn",
                "date": "2025-09-04",
                "publicationTitle": "Cổng Thông tin điện tử Bộ Tư pháp"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://moj.gov.vn/qt/tintuc/Pages/van-ban-chinh-sach-moi.aspx?ItemID=5125",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Quy định tiêu chuẩn, định mức sử dụng máy móc, thiết bị chuyên dùng tại các đơn vị thuộc Bộ Tư pháp quản lý",
                "url": "http://moj.gov.vn/qt/tintuc/Pages/van-ban-chinh-sach-moi.aspx?ItemID=5125",
                "language": "vi",
                "libraryCatalog": "moj.gov.vn",
                "date": "2025-08-28",
                "publicationTitle": "Cổng Thông tin điện tử Bộ Tư pháp"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://moj.gov.vn/qt/tintuc/Pages/chi-dao-dieu-hanh.aspx?ItemID=5281",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "TLTĐ dự án Luật Phòng, chống tham nhũng",
                "url": "http://moj.gov.vn/qt/tintuc/Pages/chi-dao-dieu-hanh.aspx?ItemID=5281",
                "language": "vi",
                "libraryCatalog": "moj.gov.vn",
                "date": "2025-09-10",
                "publicationTitle": "Cổng Thông tin điện tử Bộ Tư pháp"
            }
        ]
    }
]
/** END TEST CASES **/

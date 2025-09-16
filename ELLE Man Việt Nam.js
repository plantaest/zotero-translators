{
    "translatorID": "76d1851d-768e-4610-99fe-de56dd992e42",
    "label": "ELLE Man Việt Nam",
    "creator": "",
    "target": "^https?://(www\\.)?elleman\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 04:27:57"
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
        const rawAuthorsText = attr(doc, 'meta[name="author"]', 'content');
        const rawAuthors = rawAuthorsText.split(/;/);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.language = 'vi';

        item.publicationTitle = 'ELLE Man Việt Nam';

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
        "url": "https://www.elleman.vn/phong-cach/style-guide/mac-do-cho-nam-gioi-hoi-dau-elleman-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "ELLE MAN Editor",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "7 tips thời trang cho chàng trai hói đầu",
                "publicationTitle": "ELLE Man Việt Nam",
                "date": "2025-09-02",
                "url": "https://www.elleman.vn/phong-cach/style-guide/mac-do-cho-nam-gioi-hoi-dau-elleman-2025/",
                "abstractNote": "Dù không còn mái tóc dày, bạn vẫ ghi điểm tuyệt đối với vẻ ngoài chỉn chu. Hãy cùng ELLE Man tìm hiểu 7 tips thời trang cho quý ông hói đầu.",
                "language": "vi",
                "libraryCatalog": "www.elleman.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.elleman.vn/du-doan-hoc/boi-tarot-thang-9-2025-tai-chinh-nhieu-khoi-sac/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Tuan Anh",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Bói Tarot tháng 9/2025: Tài chính nhiều khởi sắc",
                "publicationTitle": "ELLE Man Việt Nam",
                "date": "2025-09-01",
                "url": "https://www.elleman.vn/du-doan-hoc/boi-tarot-thang-9-2025-tai-chinh-nhieu-khoi-sac/",
                "abstractNote": "Tháng mới lại đến với nhiều điều mới mẻ và những đột phá mới. Hãy cùng ELLE Man bói rarot bạn nhé!",
                "language": "vi",
                "libraryCatalog": "www.elleman.vn",
                "shortTitle": "Bói Tarot tháng 9/2025"
            }
        ]
    }
]
/** END TEST CASES **/

{
    "translatorID": "98620961-3555-45d3-9e47-ee45e2e31ef4",
    "label": "Harper's Bazaar Việt Nam",
    "creator": "",
    "target": "^https?://bazaarvietnam\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-08-28 06:01:09"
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
        const rawAuthors = rawAuthorsText.split(';');
        for (const rawAuthor of rawAuthors) {
            const author = rawAuthor;
            const creator = ZU.cleanAuthor(author, 'author', true);
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = "Harper's Bazaar Việt Nam";

        item.language = 'vi';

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
        "url": "https://bazaarvietnam.vn/thua-loi-dep-tua-nhan-vat-cg-trong-phim-du-tan-truong-an/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Moonie H",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Thừa Lỗi đẹp tựa nhân vật CG trong phim Dữ Tấn Trường An",
                "publicationTitle": "Harper's Bazaar Việt Nam",
                "date": "2025-08-28",
                "url": "https://bazaarvietnam.vn/thua-loi-dep-tua-nhan-vat-cg-trong-phim-du-tan-truong-an/",
                "abstractNote": "\"Biến hình mượt như Venom\" là những cụm từ mỹ miều gần đây khán giả dành tặng cho tạo hình Huyền Y Khách của Thừa Lỗi trong Dữ Tấn Trường An.",
                "language": "vi",
                "libraryCatalog": "bazaarvietnam.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://bazaarvietnam.vn/tai-san-nha-sang-lap-pop-mart-tang-20-ty-do-la-my-vi-con-sot-labubu-chua-ha-nhiet/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Queenanie N",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Tài sản nhà sáng lập Pop Mart tăng 20 tỷ đô-la Mỹ vì cơn sốt Labubu chưa hạ nhiệt",
                "publicationTitle": "Harper's Bazaar Việt Nam",
                "date": "2025-08-28",
                "url": "https://bazaarvietnam.vn/tai-san-nha-sang-lap-pop-mart-tang-20-ty-do-la-my-vi-con-sot-labubu-chua-ha-nhiet/",
                "abstractNote": "Pop Mart dự kiến ​​thu về hơn 4 tỷ đô-la Mỹ doanh thu trong năm nay, và nhà sáng lập Wang Ning vô cùng lạc quan về tương lai của công ty",
                "language": "vi",
                "libraryCatalog": "bazaarvietnam.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://bazaarvietnam.vn/tu-vi-12-con-giap-thu-nam-ngay-28-8-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Vo Cong Trung",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "Tử vi 12 con giáp thứ Năm ngày 28/8/2025: 5 tuổi thu hút thịnh vượng",
                "publicationTitle": "Harper's Bazaar Việt Nam",
                "date": "2025-08-27",
                "url": "https://bazaarvietnam.vn/tu-vi-12-con-giap-thu-nam-ngay-28-8-2025/",
                "abstractNote": "Tử vi 12 con giáp thứ Năm ngày 28/8/2025. Đối với 5 con giáp sau đây, những thử thách sẽ diễn ra trong hôm nay và kéo dài đến hết tuần.",
                "language": "vi",
                "libraryCatalog": "bazaarvietnam.vn",
                "shortTitle": "Tử vi 12 con giáp thứ Năm ngày 28/8/2025"
            }
        ]
    }
]
/** END TEST CASES **/

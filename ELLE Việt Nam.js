{
    "translatorID": "22893d47-26a4-43c0-a4df-efaf8c9c47db",
    "label": "ELLE Việt Nam",
    "creator": "",
    "target": "^https?://(www\\.)?elle\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-03 03:57:49"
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

        item.publicationTitle = 'ELLE Việt Nam';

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
        "url": "https://www.elle.vn/the-gioi-van-hoa/phim-thanh-xuan-trung-quoc-hay-nhat-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "ELLE Feature Team",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "7 bộ phim thanh xuân Trung Quốc hay nhất 2025 khiến bạn rung động",
                "publicationTitle": "ELLE Việt Nam",
                "date": "2025-08-27",
                "url": "https://www.elle.vn/the-gioi-van-hoa/phim-thanh-xuan-trung-quoc-hay-nhat-2025/",
                "abstractNote": "Trong năm 2025, màn ảnh Hoa ngữ đã mang đến loạt phim thanh xuân chạm đến trái tim, từ tình bạn, tình yêu đến hành trình trưởng thành.",
                "language": "vi",
                "libraryCatalog": "www.elle.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.elle.vn/xu-huong-thoi-trang/phoi-do-bap-chan-to-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "ELLE Fashion Team 3",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "6 tips phối đồ hack dáng cho nàng bắp chân to",
                "publicationTitle": "ELLE Việt Nam",
                "date": "2025-09-02",
                "url": "https://www.elle.vn/xu-huong-thoi-trang/phoi-do-bap-chan-to-2025/",
                "abstractNote": "Với những cô nàng có bắp chân to, lựa chọn trang phục khéo léo sẽ giúp che khuyết điểm, tôn dáng và mang lại sự tự tin, cuốn hút.",
                "language": "vi",
                "libraryCatalog": "www.elle.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.elle.vn/bi-quyet-khoe-va-dep/loi-ich-bit-mat-ngu/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "ELLE Beauty Team",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "7 lợi ích của việc bịt mắt ngủ có thể bạn chưa biết",
                "publicationTitle": "ELLE Việt Nam",
                "date": "2025-09-03",
                "url": "https://www.elle.vn/bi-quyet-khoe-va-dep/loi-ich-bit-mat-ngu/",
                "abstractNote": "Dù là một vật dụng nhỏ bé, mặt nạ bịt mắt ngủ lại có thể tạo nên sự khác biệt lớn cho chất lượng giấc ngủ của bạn.",
                "language": "vi",
                "libraryCatalog": "www.elle.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://www.elle.vn/sub-magazine/miu-le-song-tron-ven-voi-hanh-phuc-gian-don/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [],
                "tags": [],
                "title": "Miu Lê: Sống trọn vẹn với hạnh phúc giản đơn",
                "publicationTitle": "ELLE Việt Nam",
                "url": "https://www.elle.vn/sub-magazine/miu-le-song-tron-ven-voi-hanh-phuc-gian-don",
                "abstractNote": "Miu Lê là một ca sĩ - diễn viên mang trong mình nguồn năng lượng tích cực hiếm thấy, không ngại làm mới bản thân.",
                "language": "vi",
                "libraryCatalog": "www.elle.vn",
                "shortTitle": "Miu Lê"
            }
        ]
    }
]
/** END TEST CASES **/

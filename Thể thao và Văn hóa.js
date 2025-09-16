{
    "translatorID": "bacdaf5f-6346-4a0d-b8f4-ef51b431bedd",
    "label": "Thể thao và Văn hóa",
    "creator": "",
    "target": "^https?://thethaovanhoa\\.vn/",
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
        const rawAuthorsText = text(doc, 'p.author.text-right');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh|\/.+$/gi, '')
            .split(/-|,|;/)
            .map(s => s.trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Thể thao và Văn hóa';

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
        "url": "https://thethaovanhoa.vn/bang-xep-hang-bong-chuyen-u21-the-gioi-2025-ngay-11-8-20250811081840457.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Sơn Tùng",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Bảng xếp hạng bóng chuyền",
                        "type": 1
                    },
                    {
                        "tag": "Bảng xếp hạng bóng chuyền U21 Việt Nam",
                        "type": 1
                    },
                    {
                        "tag": "U21 thế giới 2025",
                        "type": 1
                    },
                    {
                        "tag": "Bảng xếp hạng bóng chuyền U21 thế giới 2025 mới nhất",
                        "type": 1
                    }
                ],
                "title": "Bảng xếp hạng bóng chuyền U21 thế giới 2025 ngày 11/8",
                "publicationTitle": "Thể thao và Văn hóa",
                "section": "Thể thao",
                "date": "2025-08-11",
                "url": "https://thethaovanhoa.vn/bang-xep-hang-bong-chuyen-u21-the-gioi-2025-ngay-11-8-20250811081840457.htm",
                "abstractNote": "Bảng xếp hạng bóng chuyền U21 thế giới 2025 - Thethaovanhoa.vn cập nhật bảng xếp hạng bóng chuyền U21 thế giới 2025 mới nhất ngày hôm nay 11/8.",
                "language": "vi",
                "libraryCatalog": "thethaovanhoa.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thethaovanhoa.vn/ap-thap-nhiet-doi-da-manh-len-thanh-bao-bao-so-5-co-ten-quoc-te-la-kajiki-20250823090314129.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Thắng Trung",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "bão số 5",
                        "type": 1
                    },
                    {
                        "tag": "bão Kajiki",
                        "type": 1
                    }
                ],
                "title": "Áp thấp nhiệt đới đã mạnh lên thành bão - bão số 5 có tên quốc tế là Kajiki",
                "publicationTitle": "Thể thao và Văn hóa",
                "section": "Tin tức 24h",
                "date": "2025-08-23",
                "url": "https://thethaovanhoa.vn/ap-thap-nhiet-doi-da-manh-len-thanh-bao-bao-so-5-co-ten-quoc-te-la-kajiki-20250823090314129.htm",
                "abstractNote": "Theo Trung tâm Dự báo khí tượng thủy văn Quốc gia, sáng 23/8, áp thấp nhiệt đới trên vùng biển phía Đông khu vực Bắc Biển Đông đã mạnh lên thành bão - bão số 5 tên quốc tế là Kajiki.",
                "language": "vi",
                "libraryCatalog": "thethaovanhoa.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://thethaovanhoa.vn/duong-quoc-hoang-tam-biet-us-open-2025-sau-tran-thua-cuc-dang-tiec-truoc-co-thu-philippines-20250823052831478.htm",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Phương Chi",
                        "creatorType": "author"
                    }
                ],
                "tags": [
                    {
                        "tag": "Dương Quốc Hoàng",
                        "type": 1
                    },
                    {
                        "tag": "Hoàng Sao",
                        "type": 1
                    },
                    {
                        "tag": "US Open",
                        "type": 1
                    },
                    {
                        "tag": "US Open 2025",
                        "type": 1
                    },
                    {
                        "tag": "US Open Pool Championship 2025",
                        "type": 1
                    },
                    {
                        "tag": "Dương Quốc Hoàng bị loại",
                        "type": 1
                    },
                    {
                        "tag": "billiards 9 bi",
                        "type": 1
                    },
                    {
                        "tag": "Dương Quốc Hoàng vs Baoanan",
                        "type": 1
                    },
                    {
                        "tag": "kết quả billiards",
                        "type": 1
                    },
                    {
                        "tag": "kết quả US Open",
                        "type": 1
                    }
                ],
                "title": "Dương Quốc Hoàng tạm biệt US Open 2025 sau trận thua cực đáng tiếc trước cơ thủ Philippines",
                "publicationTitle": "Thể thao và Văn hóa",
                "section": "Billiards Snooker",
                "date": "2025-08-23",
                "url": "https://thethaovanhoa.vn/duong-quoc-hoang-tam-biet-us-open-2025-sau-tran-thua-cuc-dang-tiec-truoc-co-thu-philippines-20250823052831478.htm",
                "abstractNote": "Hành trình của cơ thủ Dương Quốc Hoàng (Hoàng Sao) tại US Open Pool Championship 2025 đã khép lại ở vòng 1/8 (Last 16) sau trận đấu đầy kịch tính với Michael Baoanan đến từ Philippines.",
                "language": "vi",
                "libraryCatalog": "thethaovanhoa.vn"
            }
        ]
    }
]
/** END TEST CASES **/

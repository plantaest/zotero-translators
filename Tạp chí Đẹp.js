{
    "translatorID": "062cc821-0b94-4c51-9e66-4b88ddcf79aa",
    "label": "Tạp chí Đẹp",
    "creator": "",
    "target": "^https?://dep\\.com\\.vn/",
    "minVersion": "3.0",
    "maxVersion": "",
    "priority": 100,
    "inRepository": true,
    "translatorType": 4,
    "browserSupport": "gcsibv",
    "lastUpdated": "2025-09-02 16:48:02"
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
        const rawAuthorsText = text(doc, '.bottom-post-meta__author');
        const rawAuthors = rawAuthorsText
            .replace(/\(.*?\)|theo|ảnh/gi, '')
            .split(/-|,|;/)
            .map(s => s
                .replace(/^.*:/, '')
                .trim())
            .filter(Boolean);
        for (const rawAuthor of rawAuthors) {
            const creator = { lastName: rawAuthor, creatorType: 'author' };
            item.creators.push(creator);
        }

        item.date = ZU.strToISO(item.date);

        item.publicationTitle = 'Tạp chí Đẹp';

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
        "url": "https://dep.com.vn/5-lua-chon-hoa-tiet-da-dong-vat-thay-the-da-bao-khong-the-thieu-trong-mua-thu-dong-2025/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Lâm Duy",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "5 lựa chọn họa tiết da động vật thay thế da báo không thể thiếu trong mùa thu đông 2025",
                "publicationTitle": "Tạp chí Đẹp",
                "date": "2025-08-25",
                "url": "https://dep.com.vn/5-lua-chon-hoa-tiet-da-dong-vat-thay-the-da-bao-khong-the-thieu-trong-mua-thu-dong-2025/",
                "abstractNote": "5 lựa chọn họa tiết da động vật thay thế da báo không thể thiếu trong mùa thu đông 2025",
                "language": "vi",
                "libraryCatalog": "dep.com.vn"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dep.com.vn/a80toquocdeplam-bao-nhan-dan-nguoi-linh-xuong-ngon-lua-yeu-nuoc-o-the-he-tre/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Ngọc Anh",
                        "creatorType": "author"
                    },
                    {
                        "name": "Báo Nhân Dân",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "#A80ToQuocDEPlam: Báo Nhân Dân – Người lĩnh xướng ngọn lửa yêu nước ở thế hệ trẻ",
                "publicationTitle": "Tạp chí Đẹp",
                "date": "2025-08-31",
                "url": "https://dep.com.vn/a80toquocdeplam-bao-nhan-dan-nguoi-linh-xuong-ngon-lua-yeu-nuoc-o-the-he-tre/",
                "abstractNote": "#A80ToQuocDEPlam: Báo Nhân Dân – Người lĩnh xướng ngọn lửa yêu nước ở thế hệ trẻ",
                "language": "vi",
                "libraryCatalog": "dep.com.vn",
                "shortTitle": "#A80ToQuocDEPlam"
            }
        ]
    },
    {
        "type": "web",
        "url": "https://dep.com.vn/nang-a-mai-thanh-ha-tai-xuat-dien-anh-voi-bo-anh-dam-chat-a-dong/",
        "items": [
            {
                "itemType": "newspaperArticle",
                "creators": [
                    {
                        "name": "Đẹp Entertainment",
                        "creatorType": "author"
                    }
                ],
                "tags": [],
                "title": "“Nàng Á” Mai Thanh Hà tái xuất điện ảnh với bộ ảnh đậm chất Á Đông",
                "publicationTitle": "Tạp chí Đẹp",
                "date": "2025-08-29",
                "url": "https://dep.com.vn/nang-a-mai-thanh-ha-tai-xuat-dien-anh-voi-bo-anh-dam-chat-a-dong/",
                "abstractNote": "“Nàng Á” Mai Thanh Hà tái xuất điện ảnh với bộ ảnh đậm chất Á Đông",
                "language": "vi",
                "libraryCatalog": "dep.com.vn"
            }
        ]
    }
]
/** END TEST CASES **/
